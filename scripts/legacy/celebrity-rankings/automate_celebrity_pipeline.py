import os
import subprocess
import json
import time

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
remotion_dir = os.path.join(base_dir, "remotion")
python_exe = os.path.join(base_dir, "voice", ".venv", "Scripts", "python.exe")
ffprobe_path = os.path.join(base_dir, "tools", "ffmpeg", "bin", "ffprobe.exe")
archive_base = os.path.join(base_dir, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")

CELEBRITIES = [
    {"num": 4, "id": "tom-cruise", "name": "Tom Cruise", "comp": "TomCruiseRankingVideo", "folder": "video 4 - tom cruise"},
    {"num": 5, "id": "angelina-jolie", "name": "Angelina Jolie", "comp": "AngelinaJolieRankingVideo", "folder": "video 5 - angelina jolie"},
    {"num": 6, "id": "patrick-bateman", "name": "Patrick Bateman", "comp": "PatrickBatemanRankingVideo", "folder": "video 6 - patrick bateman"},
    {"num": 7, "id": "tony-stark", "name": "Tony Stark", "comp": "TonyStarkRankingVideo", "folder": "video 7 - tony stark"},
    {"num": 8, "id": "captain-america", "name": "Captain America", "comp": "CaptainAmericaRankingVideo", "folder": "video 8 - captain america"},
    {"num": 9, "id": "thor", "name": "Thor", "comp": "ThorRankingVideo", "folder": "video 9 - thor"},
    {"num": 10, "id": "black-widow", "name": "Black Widow", "comp": "BlackWidowRankingVideo", "folder": "video 10 - black widow"},
    {"num": 11, "id": "spider-man", "name": "Spider-Man", "comp": "SpiderManRankingVideo", "folder": "video 11 - spider man"},
    {"num": 12, "id": "thomas-shelby", "name": "Thomas Shelby", "comp": "ThomasShelbyRankingVideo", "folder": "video 12 - thomas shelby"},
    {"num": 13, "id": "superman", "name": "Superman", "comp": "SupermanRankingVideo", "folder": "video 13 - superman"},
]

def render_and_package_celeb(celeb):
    print(f"\n=======================================================")
    print(f"AUTOMATING: {celeb['name']} ({celeb['comp']})")
    print(f"=======================================================")
    
    # 1. Render Video and Stills
    node_cmd = f'cd /d "{remotion_dir}" && node legacy/render_celebrity_video_and_stills.mjs {celeb["comp"]} {celeb["id"]}-ranking "{celeb["folder"]}"'
    subprocess.run(f'cmd /c "{node_cmd}"', shell=True)
    
    # 2. Package Archive
    pkg_cmd = f'"{python_exe}" "{os.path.join(os.path.dirname(__file__), "package_celebrity.py")}" {celeb["id"]} {celeb["comp"]} "{celeb["folder"]}"'
    subprocess.run(pkg_cmd, shell=True)
    
    # 3. Verify with ffprobe
    mp4_path = os.path.join(archive_base, celeb["folder"], "final_render.mp4")
    if os.path.exists(mp4_path):
        cmd = [ffprobe_path, "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height,r_frame_rate,duration,nb_frames", "-of", "json", mp4_path]
        res = subprocess.run(cmd, capture_output=True, text=True)
        v = json.loads(res.stdout)["streams"][0]
        size_mb = round(os.path.getsize(mp4_path) / (1024 * 1024), 2)
        print(f"VERIFIED {celeb['folder']}: {v['width']}x{v['height']}, {v['r_frame_rate']} fps, {float(v['duration']):.2f}s, {v['nb_frames']} frames, {size_mb} MB")
        return True
    else:
        print(f"ERROR: {mp4_path} not found!")
        return False

if __name__ == "__main__":
    print("Automation pipeline script ready.")
