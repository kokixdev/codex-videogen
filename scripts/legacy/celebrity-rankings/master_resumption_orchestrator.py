"""
Master Resumption Orchestrator for Potential AI Looksmaxxing Ranking Videos (Videos 7 to 13)
This script orchestrates the asset verification, asset processing, Remotion video rendering,
stills extraction, and packaging for all remaining celebrities once image assets are generated.
"""

import os
import sys
import json
import subprocess
import time

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")
PYTHON_EXE = os.path.join(BASE_DIR, "voice", ".venv", "Scripts", "python.exe")

CELEBRITY_CONFIG = [
    {
        "id": "tony-stark",
        "comp": "TonyStarkRankingVideo",
        "folder": "video 7 - tony stark",
        "name": "Tony Stark / Robert Downey Jr.",
    },
    {
        "id": "captain-america",
        "comp": "CaptainAmericaRankingVideo",
        "folder": "video 8 - captain america",
        "name": "Steve Rogers / Chris Evans",
    },
    {
        "id": "thor",
        "comp": "ThorRankingVideo",
        "folder": "video 9 - thor",
        "name": "Thor / Chris Hemsworth",
    },
    {
        "id": "black-widow",
        "comp": "BlackWidowRankingVideo",
        "folder": "video 10 - black widow",
        "name": "Scarlett Johansson / Black Widow",
    },
    {
        "id": "spider-man",
        "comp": "SpiderManRankingVideo",
        "folder": "video 11 - spider man",
        "name": "Tom Holland / Peter Parker",
    },
    {
        "id": "thomas-shelby",
        "comp": "ThomasShelbyRankingVideo",
        "folder": "video 12 - thomas shelby",
        "name": "Cillian Murphy / Thomas Shelby",
    },
    {
        "id": "superman",
        "comp": "SupermanRankingVideo",
        "folder": "video 13 - superman",
        "name": "Henry Cavill / Superman",
    },
]

def render_and_package(celeb_id, comp_name, folder_name):
    print(f"\n==================================================================")
    print(f"Executing Pipeline for: {celeb_id} -> {folder_name}")
    print(f"==================================================================")

    # 1. Render Video and Stills
    render_cmd = [
        "node",
        os.path.join(REMOTION_DIR, "legacy", "render_celebrity_video_and_stills.mjs"),
        comp_name,
        f"{celeb_id}-ranking",
        folder_name
    ]
    print(f"1. Rendering Remotion composition ({comp_name})...")
    res = subprocess.run(render_cmd, cwd=REMOTION_DIR)
    if res.returncode != 0:
        print(f"Error rendering {comp_name}")
        return False

    # 2. Package
    print(f"2. Packaging assets into {folder_name}...")
    pkg_cmd = [
        PYTHON_EXE,
        os.path.join(os.path.dirname(__file__), "package_celebrity.py"),
        celeb_id,
        comp_name,
        folder_name
    ]
    subprocess.run(pkg_cmd, cwd=BASE_DIR)

    # 3. Verify final render with ffprobe
    mp4_path = os.path.join(ARCHIVE_BASE, folder_name, "final_render.mp4")
    if os.path.exists(mp4_path):
        size_mb = os.path.getsize(mp4_path) / (1024 * 1024)
        print(f"3. Verification: {mp4_path} exists ({size_mb:.2f} MB)")
        probe_cmd = [
            "ffprobe", "-v", "error",
            "-show_entries", "format=duration,size:stream=width,height,r_frame_rate,nb_frames",
            "-of", "json", mp4_path
        ]
        probe_res = subprocess.run(probe_cmd, capture_output=True, text=True)
        if probe_res.returncode == 0:
            print("   ffprobe output:")
            print("  ", probe_res.stdout.strip())
        return True
    else:
        print(f"Error: {mp4_path} not found!")
        return False

if __name__ == "__main__":
    if len(sys.argv) > 1:
        target = sys.argv[1]
        for cfg in CELEBRITY_CONFIG:
            if cfg["id"] == target:
                render_and_package(cfg["id"], cfg["comp"], cfg["folder"])
                break
    else:
        print("Usage: python master_resumption_orchestrator.py <celebrity_id>")
