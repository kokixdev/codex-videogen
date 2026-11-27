import os
import glob
import json

base_dir = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

print("=== CHECKING SCRIPTS AND CALLOUTS IN ALL VIDEOS ===")
for folder in sorted(os.listdir(base_dir)):
    fpath = os.path.join(base_dir, folder)
    if not os.path.isdir(fpath):
        continue
    
    script_path = os.path.join(fpath, "script.txt")
    timing_path = os.path.join(fpath, "timing.json")
    
    script_text = ""
    if os.path.exists(script_path):
        with open(script_path, "r", encoding="utf-8") as f:
            script_text = f.read()
    
    callouts_summary = []
    if os.path.exists(timing_path):
        with open(timing_path, "r", encoding="utf-8") as f:
            tdata = json.load(f)
            for sc in tdata.get("scenes", []):
                for c in sc.get("callouts", []):
                    callouts_summary.append((c.get("text"), c.get("target"), c.get("label")))
    
    print(f"\n[{folder}]")
    print(f"  Script Length: {len(script_text)} chars | First 120 chars: {script_text[:120].strip()!r}")
    print(f"  Callouts ({len(callouts_summary)}):")
    for text, tgt, lbl in callouts_summary:
        print(f"    Text: {text!r} | Target: {tgt} | Label: {lbl}")
