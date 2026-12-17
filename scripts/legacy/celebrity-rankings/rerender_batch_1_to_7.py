import os
import subprocess
import time

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")

JOBS = [
    ("LeonardoModelRankingVideo", "leonardo-model-ranking", "video 2"),
    ("MarlonStreamerRankingVideo", "marlon-streamer-ranking", "video 3"),
    ("JohnModelRankingVideo", "john-model-ranking", "video 1"),
]

for comp_id, pub_fld, folder in JOBS:
    print(f"\n=======================================================")
    print(f"Re-rendering with verified anatomical callouts: {comp_id} ({folder})")
    print(f"=======================================================")
    
    cmd = [
        "node",
        os.path.join(REMOTION_DIR, "legacy", "render_celebrity_video_and_stills.mjs"),
        comp_id,
        pub_fld,
        folder
    ]
    t0 = time.time()
    res = subprocess.run(cmd, cwd=REMOTION_DIR)
    dur = time.time() - t0
    
    if res.returncode == 0:
        print(f"--> SUCCESS in {dur:.1f}s for {folder}!")
    else:
        print(f"--> FAILED for {folder} with code {res.returncode}")

print("\nBatch re-render complete!")
