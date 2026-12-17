import os
import subprocess
import sys
import time

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")
PYTHON_EXE = os.path.join(BASE_DIR, "voice", ".venv", "Scripts", "python.exe")

TARGETS = [
    ("tony-stark", "TonyStarkRankingVideo", "video 7 - tony stark"),
    ("tom-cruise", "TomCruiseRankingVideo", "video 4 - tom cruise"),
    ("angelina-jolie", "AngelinaJolieRankingVideo", "video 5 - angelina jolie"),
]

for celeb_id, comp_name, folder_name in TARGETS:
    print(f"\n==================================================================")
    print(f"Starting Render & Package: {comp_name} ({folder_name})")
    print(f"==================================================================")
    
    cmd = [
        "node",
        os.path.join(REMOTION_DIR, "legacy", "render_celebrity_video_and_stills.mjs"),
        comp_name,
        f"{celeb_id}-ranking",
        folder_name
    ]
    t0 = time.time()
    res = subprocess.run(cmd, cwd=REMOTION_DIR)
    dur = time.time() - t0
    if res.returncode == 0:
        print(f"Successfully rendered and packaged {folder_name} in {dur:.1f}s")
        # Verify ffprobe
        mp4_path = os.path.join(ARCHIVE_BASE, folder_name, "final_render.mp4")
        if os.path.exists(mp4_path):
            size_mb = os.path.getsize(mp4_path) / (1024 * 1024)
            print(f"Verification: {mp4_path} ({size_mb:.2f} MB)")
            probe_cmd = [
                "ffprobe", "-v", "error",
                "-show_entries", "format=duration,size:stream=width,height,r_frame_rate,nb_frames",
                "-of", "json", mp4_path
            ]
            probe_res = subprocess.run(probe_cmd, capture_output=True, text=True)
            if probe_res.returncode == 0:
                print("ffprobe stream verification:")
                print(probe_res.stdout.strip())
    else:
        print(f"FAILED rendering {folder_name}")

print("\nAll batch renders finished!")
