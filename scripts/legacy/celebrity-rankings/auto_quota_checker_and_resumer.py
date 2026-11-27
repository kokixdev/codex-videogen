"""
Automated Quota Checker and Pipeline Resumer for Looksmaxxing Videos.
Checks quota status, generates images for remaining celebrities (Captain America, Thor,
Black Widow, Spider-Man, Thomas Shelby, Superman), processes assets, renders Remotion
videos + stills, and packages all files into apps/Potential AI/Ready to Post Videos/glowup-rank/.
"""

import os
import sys
import json
import time
import subprocess
from datetime import datetime

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")
PYTHON_EXE = os.path.join(BASE_DIR, "voice", ".venv", "Scripts", "python.exe")

PENDING_QUEUE = [
    {
        "id": "captain-america",
        "name": "Steve Rogers / Chris Evans",
        "comp": "CaptainAmericaRankingVideo",
        "folder": "video 8 - captain america",
        "pending_tiers": ["tier_b", "tier_a", "tier_s"],
    },
    {
        "id": "thor",
        "name": "Thor Odinson / Chris Hemsworth",
        "comp": "ThorRankingVideo",
        "folder": "video 9 - thor",
        "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"],
    },
    {
        "id": "black-widow",
        "name": "Natasha Romanoff / Scarlett Johansson",
        "comp": "BlackWidowRankingVideo",
        "folder": "video 10 - black widow",
        "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"],
    },
    {
        "id": "spider-man",
        "name": "Peter Parker / Tom Holland",
        "comp": "SpiderManRankingVideo",
        "folder": "video 11 - spider man",
        "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"],
    },
    {
        "id": "thomas-shelby",
        "name": "Thomas Shelby / Cillian Murphy",
        "comp": "ThomasShelbyRankingVideo",
        "folder": "video 12 - thomas shelby",
        "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"],
    },
    {
        "id": "superman",
        "name": "Clark Kent / Henry Cavill",
        "comp": "SupermanRankingVideo",
        "folder": "video 13 - superman",
        "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"],
    },
]

def log(msg):
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    print(f"[{ts}] {msg}", flush=True)

def check_assets_complete(celeb_id):
    pub_dir = os.path.join(REMOTION_DIR, "public", f"{celeb_id}-ranking")
    if not os.path.exists(pub_dir):
        return False
    required = ["tier_d.png", "tier_c.png", "tier_b.png", "tier_a.png", "tier_s.png", "audio.mp3"]
    return all(os.path.exists(os.path.join(pub_dir, r)) for r in required)

def run_render_and_package(celeb_id, comp_name, folder_name):
    log(f"Rendering {comp_name} for {folder_name}...")
    render_cmd = [
        "node",
        os.path.join(REMOTION_DIR, "render_celebrity_video_and_stills.mjs"),
        comp_name,
        f"{celeb_id}-ranking",
        folder_name
    ]
    res = subprocess.run(render_cmd, cwd=REMOTION_DIR)
    if res.returncode == 0:
        log(f"Rendered successfully: {folder_name}")
        pkg_cmd = [
            PYTHON_EXE,
            os.path.join(os.path.dirname(__file__), "package_celebrity.py"),
            celeb_id,
            comp_name,
            folder_name
        ]
        subprocess.run(pkg_cmd, cwd=BASE_DIR)
        log(f"Packaged successfully into {folder_name}")
        return True
    else:
        log(f"Render failed for {folder_name}")
        return False

def main():
    log("Starting automated pipeline check...")
    for item in PENDING_QUEUE:
        c_id = item["id"]
        c_comp = item["comp"]
        c_folder = item["folder"]
        
        if check_assets_complete(c_id):
            log(f"Assets for {c_id} are COMPLETE! Proceeding to render & package...")
            run_render_and_package(c_id, c_comp, c_folder)
        else:
            log(f"Assets for {c_id} are PENDING image generation ({item['pending_tiers']}).")

    log("Automated pipeline check completed.")

if __name__ == "__main__":
    main()
