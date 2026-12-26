#!/usr/bin/env python3
"""Verify actual encoded output cadence and decoding; report numerical loop clues."""
import argparse
from array import array
from fractions import Fraction
import hashlib
import json
from math import isfinite, log10, sqrt
from pathlib import Path
import re
import struct
import subprocess
import sys


def require(check,msg):
    if not check:
        raise ValueError(msg)


def json_output(args):
    return json.loads(subprocess.check_output(args))


def scan_atoms(p):
    tags=[]
    total=p.stat().st_size
    with p.open("rb") as f:
        while f.tell()<total:
            pos=f.tell()
            head=f.read(8)
            require(len(head)==8,"partial MP4 header")
            size,tag=struct.unpack(">I4s",head)
            minimum=8
            if size==1:
                ext=f.read(8)
                require(len(ext)==8,"partial extended MP4 header")
                size=struct.unpack(">Q",ext)[0]; minimum=16
            if size==0:
                size=total-pos
            require(minimum<=size<=total-pos,"unsupported/truncated MP4 atom")
            tags.append(tag.decode("ascii",errors="replace"))
            f.seek(pos+size)
    return tags


def picture_digests(p,n):
    cmd=["ffmpeg","-nostdin","-v","error","-xerror","-err_detect","explode","-i",str(p),
         "-map","0:v:0","-fps_mode","passthrough","-an","-f","framemd5","-"]
    with subprocess.Popen(cmd,stdout=subprocess.PIPE,text=True) as proc:
        lines=[l.rstrip().split(",")[-1].strip() for l in proc.stdout if not l.startswith("#") and l.strip()]
        require(proc.wait()==0 and len(lines)==n,"full picture decode failed or frame count changed")
    return {"actual_picture_hashes":len(set(lines)),
            "adjacent_identical_pictures":sum(a==b for a,b in zip(lines,lines[1:])),
            "last_first_identical":lines[-1]==lines[0]}


def seam_motion(p,n):
    w,h=90,160
    prefix=["ffmpeg","-nostdin","-v","error","-xerror","-err_detect","explode","-i",str(p),"-map","0:v:0"]
    with subprocess.Popen(prefix+["-vf",f"scale={w}:{h},format=gray","-fps_mode","passthrough",
                          "-f","rawvideo","-pix_fmt","gray","-"],stdout=subprocess.PIPE) as proc:
        first=second=previous=last=None
        count=0
        for count in range(n):
            b=proc.stdout.read(w*h)
            require(len(b)==w*h,"actual seam playback frame read failed")
            if count==0:
                first=b
            if count==1:
                second=b
            previous,last=last,b
        require(not proc.stdout.read(1) and proc.wait()==0 and count+1==n,"decode stream ended unexpectedly")
    def mae(a,b):
        return sum(abs(x-y) for x,y in zip(a,b))/(w*h)
    return {"pre":mae(previous,last),"wrap":mae(last,first),"post":mae(first,second),
            "units":"90x160 luma mean absolute change; compare visually, not a subjective pass/fail"}


def audio_measure(p):
    cmd=["ffmpeg","-nostdin","-hide_banner","-loglevel","info","-xerror","-err_detect","explode",
         "-i",str(p),"-map","0:a:0","-vn","-af","ebur128=peak=true","-f","null","-"]
    out=subprocess.run(cmd,check=True,stdout=subprocess.DEVNULL,stderr=subprocess.PIPE,text=True).stderr
    tail=out.rsplit("Integrated loudness:",1)[-1]
    loud=re.search(r"\bI:\s*(-?\d+(?:\.\d+)?)\s+LUFS",tail)
    true=re.search(r"\bPeak:\s*(-?\d+(?:\.\d+)?|-inf)\s+dBFS",tail,re.I)
    dynamic=re.search(r"\bLRA:\s*(\d+(?:\.\d+)?)\s+LU\b",tail)
    require(loud and true and dynamic,"could not measure decoded integrated loudness, range and true peak")
    return {"integrated_lufs":float(loud.group(1)),"decoded_true_peak_dbtp":true.group(1).lower(),
            "loudness_range_lu":float(dynamic.group(1))}


def dbfs(x):
    return 20*log10(x) if x>0 else "-inf"


def float_pcm(raw):
    decoded=array("f")
    decoded.frombytes(raw)
    if sys.byteorder!="little":
        decoded.byteswap()
    return decoded


def pcm_levels(samples):
    return {
        "peak_dbfs":dbfs(max(map(abs,samples),default=0)),
        "rms_dbfs":dbfs(sqrt(sum(x*x for x in samples)/max(1,len(samples)))),
    }


def audio_seam(p,duration,rate,channels):
    """Read actual AAC-presented PCM at the seam and propose bounded listening checks."""
    frame_bytes=channels*4
    wanted=duration*rate
    require(wanted.denominator==1,"seam must end on an exact audio sample")
    wanted=int(wanted)
    window=max(1,rate//50)   # 20 ms per side.
    step=max(1,rate//100)    # 10 ms near-activity windows, diagnostic not a gate.
    require(wanted>window*2,"audio too short for the two diagnostic windows")
    cmd=["ffmpeg","-nostdin","-v","error","-xerror","-err_detect","explode","-i",str(p),
         "-map","0:a:0","-vn","-af",f"atrim=end_sample={wanted}","-f","f32le","-c:a","pcm_f32le","-"]
    first,last,pending,total=b"",b"",b"",0
    clipping,activity_offset=0,0
    thresholds={-50:10**(-50/20),-60:10**(-60/20)}
    activity={d:[] for d in thresholds}
    def measure(b):
        nonlocal activity_offset
        x=float_pcm(b)
        rms=sqrt(sum(f*f for f in x)/len(x))
        end=activity_offset+len(x)//channels
        for d,threshold in thresholds.items():
            if rms>=threshold:
                if not activity[d]:
                    activity[d]=[activity_offset,end]
                else:
                    activity[d][1]=end
        activity_offset=end
    with subprocess.Popen(cmd,stdout=subprocess.PIPE) as proc:
        while part:=proc.stdout.read(frame_bytes*4096):
            require(len(part)%frame_bytes==0,"truncated decoded audio sample")
            raw=float_pcm(part)
            require(all(map(isfinite,raw)),"nonfinite decoded audio sample")
            clipping+=sum(abs(v)>=1 for v in raw)
            if len(first)<window*frame_bytes:
                first=(first+part)[:window*frame_bytes]
            last=(last+part)[-window*frame_bytes:]
            total+=len(part)
            pending+=part
            take=step*frame_bytes
            offset=0
            while len(pending)-offset>=take:
                measure(pending[offset:offset+take])
                offset+=take
            pending=pending[offset:]
        if pending:
            measure(pending)
        require(proc.wait()==0 and total==wanted*frame_bytes,"could not decode expected presented audio")
    a,b=float_pcm(last),float_pcm(first)
    active={}
    for threshold,ends in activity.items():
        active[str(threshold)]=({"first_window_start_s":ends[0]/rate,"last_window_end_s":ends[1]/rate,
                                 "cyclic_quiet_window_gap_s":(wanted-ends[1]+ends[0])/rate}
                                if ends else None)
    return {"window_ms":window*1000/rate,"decoded_presented_samples_per_channel":wanted,
            "tail":pcm_levels(a),"head":pcm_levels(b),"float_samples_at_or_above_full_scale":clipping,
            "sample_step_at_join_dbfs_per_channel":[dbfs(abs(b[j]-a[-channels+j])) for j in range(channels)],
            "activity_rms_threshold_dbfs":active,
            "note":"~10 ms RMS activity windows, any signal (not speech diarization); encoded AAC -> presented PCM. Inspect/listen to the wrap; these values are diagnostic."}


def verify(p,fps,duration,width,height,audio,max_mib=None,codec=None,loop=False,max_peak=-1.0):
    require(min(fps,width,height)>0 and width*16==height*9 and duration>0,"invalid expected portrait format")
    exact_n=duration*fps
    require(exact_n.denominator==1,"runtime isn't integer-count at requested frame rate")
    n=int(exact_n)
    require(n>=3,"need at least three frames")
    tags=scan_atoms(p)
    require("moov" in tags and "mdat" in tags and tags.index("moov")<tags.index("mdat"),"MP4 faststart required")
    s=json_output(["ffprobe","-v","error","-show_streams","-of","json",str(p)])["streams"]
    vs=[x for x in s if x["codec_type"]=="video"]; aus=[x for x in s if x["codec_type"]=="audio"]
    require(len(vs)==1 and len(aus)==int(audio),"unexpected track count")
    v=vs[0]
    require((v["width"],v["height"])==(width,height),"not the claimed resolution")
    if codec:
        require(v["codec_name"]==codec,"unexpected video codec")
    if max_mib:
        require(p.stat().st_size<=max_mib*1024*1024,"output exceeds byte cap")
    tb=Fraction(v["time_base"])
    require(int(v["duration_ts"])*tb==duration,"video duration isn't exact")
    pinfo=json_output(["ffprobe","-v","error","-select_streams","v:0","-show_frames","-show_entries",
                       "frame=best_effort_timestamp","-of","json",str(p)])["frames"]
    require(len(pinfo)==n and all(int(x["best_effort_timestamp"])*tb==Fraction(i,fps)
                                 for i,x in enumerate(pinfo)),"decoded PTS isn't the required native CFR [0,T)")
    with p.open("rb") as handle:
        digest=hashlib.file_digest(handle,"sha256").hexdigest()
    info={"size":[width,height],"fps":fps,"duration":str(duration),"frames":n,
          "pts_exact":True,"faststart":True,"codec":v["codec_name"],"pix_fmt":v.get("pix_fmt"),
          "bytes":p.stat().st_size,"sha256":digest,"picture":picture_digests(p,n)}
    if audio:
        a=aus[0]; atb=Fraction(a["time_base"])
        declared=int(a["duration_ts"])*atb
        require(int(a["start_pts"])*atb==0,"audio must start at the intended zero PTS")
        if loop:
            require((duration*int(a["sample_rate"])).denominator==1,
                    "choose a loop endpoint on the actual audio sample grid")
            require(declared==duration,
                    "loop audio must declare exact duration; check trim and MP4 movie timescale")
        else:
            require(abs(declared-duration)<=Fraction(1,1000),"non-loop audio/video duration mismatch")
        info["audio"]=audio_measure(p)
        require(float(info["audio"]["decoded_true_peak_dbtp"])<=max_peak,"decoded true peak above configured limit")
    if loop:
        info["seam_motion"]=seam_motion(p,n)
        if audio:
            info["seam_audio"]=audio_seam(p,duration,int(a["sample_rate"]),int(a["channels"]))
            require(info["seam_audio"]["float_samples_at_or_above_full_scale"]==0,
                    "actual loop audio sample reaches or exceeds full scale")
    return info


def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("file",type=Path)
    p.add_argument("--fps",type=int,required=True)
    p.add_argument("--duration",type=Fraction,required=True)
    p.add_argument("--width",type=int,required=True)
    p.add_argument("--height",type=int,required=True)
    p.add_argument("--audio",action="store_true")
    p.add_argument("--codec")
    p.add_argument("--max-mib",type=float)
    p.add_argument("--loop",action="store_true")
    p.add_argument("--max-true-peak",type=float,default=-1.0)
    a=p.parse_args()
    result=verify(a.file,a.fps,a.duration,a.width,a.height,a.audio,a.max_mib,a.codec,a.loop,a.max_true_peak)
    print(json.dumps(result,indent=2))


if __name__=="__main__":
    main()
