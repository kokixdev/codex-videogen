#!/usr/bin/env python3
"""Verify a muxed film and optionally scan an exact native frame sequence."""
import argparse, json, subprocess, re
from fractions import Fraction
from pathlib import Path

def run(*args):
    return subprocess.run(args, check=True, capture_output=True, text=True).stdout

def main():
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument("video",type=Path);p.add_argument("--expect-width",type=int);p.add_argument("--expect-height",type=int);p.add_argument("--expect-fps",type=float);p.add_argument("--expect-duration",type=float);p.add_argument("--allow-silent",action="store_true")
    p.add_argument("--frames",type=Path);p.add_argument("--source-fps",type=float);p.add_argument("--sheet",type=Path)
    a=p.parse_args()
    probe=json.loads(run("ffprobe","-v","error","-show_streams","-show_format","-of","json",str(a.video)))
    v=next(s for s in probe["streams"] if s["codec_type"]=="video")
    audio=next((s for s in probe["streams"] if s["codec_type"]=="audio"),None)
    fps=float(Fraction(v["r_frame_rate"]));duration=float(probe["format"]["duration"])
    print(f'{v["width"]}x{v["height"]} | {fps:g} fps | {duration:.3f}s | audio: {bool(audio)}')
    issues=[]
    for label,got,wanted in [("width",v["width"],a.expect_width),("height",v["height"],a.expect_height),("fps",fps,a.expect_fps),("duration",duration,a.expect_duration)]:
        if wanted is not None and abs(got-wanted)>(.12 if label=="duration" else .01):issues.append(f"{label}: {got} != {wanted}")
    if not audio and not a.allow_silent:issues.append("No audio stream")
    # Decode the complete delivered file. A valid header is not sufficient.
    cmd=["ffmpeg","-v","error","-xerror","-i",str(a.video),"-map","0:v:0"]
    if audio:cmd+=["-map","0:a:0"]
    subprocess.run(cmd+["-f","null","-"],check=True)
    if audio:
        r=subprocess.run(["ffmpeg","-hide_banner","-i",str(a.video),"-vn","-af","ebur128=peak=true","-f","null","-"],capture_output=True,text=True,check=True)
        print("\n".join(r.stderr.splitlines()[-13:-1]))
    if a.frames:
        if not a.source_fps or a.source_fps<=0:p.error("--frames requires positive --source-fps")
        from PIL import Image,ImageDraw,ImageStat,ImageChops
        f=sorted((q for q in a.frames.glob("f*.jpg") if re.fullmatch(r"f\d{6}\.jpg",q.name)),key=lambda q:int(q.stem[1:]))
        n=[int(q.stem[1:]) for q in f]; expected=round((a.expect_duration or duration)*a.source_fps)
        missing=sorted(set(range(expected))-set(n)); unexpected=sorted(set(n)-set(range(expected)))
        if missing:issues.append(f"Missing native frames: {missing[:20]} ({len(missing)} total)")
        if unexpected:issues.append(f"Unexpected native frames: {unexpected[:20]} ({len(unexpected)} total)")
        small=[];dark=[]
        for i,q in zip(n,f):
            with Image.open(q) as im: thumb=im.convert("RGB").resize((160,90))
            if sum(ImageStat.Stat(thumb).mean)/3<14:dark.append(i)
            small.append(thumb)
        def diff(x,y):return sum(ImageStat.Stat(ImageChops.difference(x,y)).mean)/3
        flashes=[]
        for j in range(1,len(small)-1):
            x,y,z=small[j-1:j+2];d1,d2=diff(x,y),diff(y,z)
            if d1>12 and d2>12 and diff(x,z)<.40*min(d1,d2):flashes.append(n[j])
        print(f"Native frames: {len(n)}/{expected}; dark candidates: {dark[:20]}; flash candidates: {flashes[:20]} (inspect intentionally dark frames/wipes)")
        if a.sheet and f:
            selection=sorted({round(j*(len(f)-1)/min(19,len(f)-1)) for j in range(min(20,len(f)))}) if len(f)>1 else [0]
            w=320;h=round(320*v["height"]/v["width"]);out=Image.new("RGB",(w*4,(h+23)*((len(selection)+3)//4)),(30,30,30));draw=ImageDraw.Draw(out)
            for k,j in enumerate(selection):
                with Image.open(f[j]) as im:out.paste(im.convert("RGB").resize((w,h)),(k%4*w,k//4*(h+23)))
                draw.text((k%4*w+4,k//4*(h+23)+h+2),f"{n[j]/a.source_fps:.2f}s",fill="white")
            a.sheet.parent.mkdir(parents=True,exist_ok=True);out.save(a.sheet)
    if issues:
        print("\n".join(issues));return 1
    print("Metadata and full decode passed. Inspect visual candidates and listen to the audio separately.")
    return 0
if __name__=="__main__":raise SystemExit(main())
