import os
import json
import subprocess
import glob
import re

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

REQUIRED_TERMS = [
    "cooked", "untuned", "prey", "hunter", "canthal tilt", 
    "debloat", "glass skin", "jaw", "growth", "cheekbone", 
    "mogger", "POTENTIAL AI"
]

folders = sorted(os.listdir(BASE_DIR))

report = []

for folder in folders:
    folder_path = os.path.join(BASE_DIR, folder)
    if not os.path.isdir(folder_path):
        continue
    
    status = {"folder": folder, "checks": {}, "issues": []}
    
    # 1. Check final_render.mp4
    mp4_path = os.path.join(folder_path, "final_render.mp4")
    if os.path.exists(mp4_path):
        size_mb = os.path.getsize(mp4_path) / (1024 * 1024)
        probe_cmd = [
            "ffprobe", "-v", "error",
            "-select_streams", "v:0",
            "-show_entries", "stream=width,height,r_frame_rate,nb_frames,duration",
            "-show_entries", "format=duration,size",
            "-of", "json", mp4_path
        ]
        res = subprocess.run(probe_cmd, capture_output=True, text=True)
        if res.returncode == 0:
            data = json.loads(res.stdout)
            stream = data.get("streams", [{}])[0]
            fmt = data.get("format", {})
            w = stream.get("width")
            h = stream.get("height")
            fps = stream.get("r_frame_rate")
            frames = stream.get("nb_frames")
            dur = float(fmt.get("duration", 0))
            status["checks"]["video"] = {
                "exists": True,
                "resolution": f"{w}x{h}",
                "fps": fps,
                "frames": frames,
                "duration": f"{dur:.2f}s",
                "size_mb": f"{size_mb:.2f} MB",
                "valid_format": (w == 1080 and h == 1920 and fps == "30/1")
            }
        else:
            status["checks"]["video"] = {"exists": True, "error": "ffprobe failed"}
    else:
        status["checks"]["video"] = {"exists": False}

    # 2. Check Composition.tsx
    tsx_path = os.path.join(folder_path, "Composition.tsx")
    status["checks"]["composition_tsx"] = os.path.exists(tsx_path)

    # 3. Check captions.json
    cap_path = os.path.join(folder_path, "captions.json")
    if os.path.exists(cap_path):
        try:
            with open(cap_path, "r", encoding="utf-8") as f:
                caps = json.load(f)
            status["checks"]["captions"] = {"exists": True, "count": len(caps)}
        except Exception as e:
            status["checks"]["captions"] = {"exists": True, "error": str(e)}
    else:
        status["checks"]["captions"] = {"exists": False}

    # 4. Check timing.json and outer-margin callouts
    timing_path = os.path.join(folder_path, "timing.json")
    if os.path.exists(timing_path):
        try:
            with open(timing_path, "r", encoding="utf-8") as f:
                timing = json.load(f)
            scenes = timing.get("scenes", [])
            callout_count = 0
            face_overlaps = 0
            for sc in scenes:
                for c in sc.get("callouts", []):
                    callout_count += 1
                    lx = c.get("label", {}).get("x", 0)
                    # face safe area is 280 to 790
                    if 280 < lx < 790:
                        face_overlaps += 1
            status["checks"]["timing"] = {
                "exists": True,
                "scenes": len(scenes),
                "callout_count": callout_count,
                "face_overlaps": face_overlaps,
                "safe_margins": (face_overlaps == 0)
            }
        except Exception as e:
            status["checks"]["timing"] = {"exists": True, "error": str(e)}
    else:
        status["checks"]["timing"] = {"exists": False}

    # 5. Check script.txt and 2026 Looksmaxxing Language
    script_path = os.path.join(folder_path, "script.txt")
    if os.path.exists(script_path):
        with open(script_path, "r", encoding="utf-8") as f:
            script_text = f.read().lower()
        matched_terms = [t for t in REQUIRED_TERMS if t.lower() in script_text]
        status["checks"]["script"] = {
            "exists": True,
            "char_count": len(script_text),
            "matched_terms_count": f"{len(matched_terms)}/{len(REQUIRED_TERMS)}",
            "matched_terms": matched_terms,
            "passed_language_check": len(matched_terms) >= 7
        }
    else:
        status["checks"]["script"] = {"exists": False}

    # 6. Check verification stills
    stills_dir = os.path.join(folder_path, "assets", "stills")
    if os.path.exists(stills_dir):
        stills = [s for s in os.listdir(stills_dir) if s.endswith(".png")]
        status["checks"]["stills"] = {"exists": True, "count": len(stills), "files": stills}
    else:
        status["checks"]["stills"] = {"exists": False, "count": 0}

    report.append(status)

print(json.dumps(report, indent=2))
