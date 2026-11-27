import os
import sys
import subprocess
import json
import time

anchor = r"C:\Users\myoun\Desktop\codex-videogen\remotion\work\keanu_reeves_tier_a_raw.png"
work_dir = r"C:\Users\myoun\Desktop\codex-videogen\remotion\work"
assets_dir = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 20 - keanu reeves\assets"

tiers = [
    ("tier_d", "prompt_keanu_reeves_tier_d.txt"),
    ("tier_c", "prompt_keanu_reeves_tier_c.txt"),
    ("tier_b", "prompt_keanu_reeves_tier_b.txt"),
    ("tier_s", "prompt_keanu_reeves_tier_s.txt"),
]

for tier_name, prompt_file in tiers:
    out_path = os.path.join(assets_dir, f"{tier_name}_raw.png")
    prompt_path = os.path.join(work_dir, prompt_file)
    with open(prompt_path, "r", encoding="utf-8") as f:
        prompt_text = f.read()

    print(f"\n==========================================")
    print(f"Generating Keanu Reeves {tier_name}...")
    print(f"==========================================")
    cmd = ["codex", "exec", "--skip-git-repo-check", "-i", anchor]
    p = subprocess.run(cmd, input=prompt_text, text=True, capture_output=True, shell=True)
    print("STDOUT:", p.stdout[-500:] if p.stdout else "")
    if p.stderr:
        print("STDERR:", p.stderr[-300:])
    
    if os.path.exists(out_path):
        print(f"SUCCESS: {out_path} created ({os.path.getsize(out_path)} bytes)")
    else:
        # Check if saved in current dir or find recent png/jpg
        print(f"Checking for output...")
