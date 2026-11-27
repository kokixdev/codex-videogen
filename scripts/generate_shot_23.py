import os
import sys
import time
import glob
import shutil
import subprocess

TARGET_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\assets"
REMOTION_PUBLIC = r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\potential-ai-story"
REMOTION_ISOLATED = r"C:\Users\myoun\Desktop\codex-videogen\remotion\public_isolated\potential-ai-story"
CODEX_IMG_DIR = r"C:\Users\myoun\.codex\generated_images"

STYLE_PREFIX = (
    "Generate an image in vertical 9:16 aspect ratio in 3D stylized cartoon animation style (high-end Pixar / DreamWorks / Illumination CGI animated feature film aesthetic): "
    "Stylized 3D character design with expressive exaggerated cartoon features, smooth 3D skin shading with subsurface scattering, soft ambient occlusion, clean rounded forms, vibrant volumetric cinematic lighting. "
)

PROMPT = (
    STYLE_PREFIX +
    "Scene: Cinematic 3D cartoon outro. "
    "Ascended 3D cartoon Rayan (razor-sharp sculpted jawline, hollow cheekbones, piercing confident hooded eyes, fitted black crewneck, broad athletic shoulders) holds a sleek modern black smartphone towards the camera with a subtle confident smirk. "
    "The phone screen glows with high-tech biometric neon cyan and emerald light. "
    "Background is a stylish dark room with moody blue and golden ambient cinematic lighting and soft floating particles. "
    "NO WORDS, NO LETTERS, NO TEXT ON THE IMAGE, completely clean illustrative 3D animated movie render."
)

def get_latest_img():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None, 0
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0], os.path.getmtime(files[0])

def generate():
    dest_path = os.path.join(TARGET_DIR, "shot_23_outro_cta.png")
    print(f"Generating clean 3D cartoon shot_23_outro_cta.png...", flush=True)
    start_time = time.time()
    
    cmd = [
        "codex", "exec",
        "-m", "gpt-6-luna",
        "-c", "model_reasoning_effort=low",
        "-s", "danger-full-access",
        "-C", r"C:\Users\myoun\Desktop\codex-videogen",
        "--skip-git-repo-check",
        PROMPT
    ]
    
    proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
    
    found_img = None
    for _ in range(120):
        time.sleep(1)
        latest_file, latest_mtime = get_latest_img()
        if latest_file and latest_mtime > start_time:
            s1 = os.path.getsize(latest_file)
            time.sleep(1)
            s2 = os.path.getsize(latest_file)
            if s1 == s2 and s1 > 100000:
                found_img = latest_file
                print(f"Captured: {found_img} ({s2} bytes)", flush=True)
                break
                
    if proc.poll() is None:
        try:
            proc.terminate()
            time.sleep(1)
            if proc.poll() is None:
                proc.kill()
        except Exception:
            pass
            
    if found_img:
        shutil.copy2(found_img, dest_path)
        for d in [REMOTION_PUBLIC, REMOTION_ISOLATED]:
            os.makedirs(d, exist_ok=True)
            shutil.copy2(found_img, os.path.join(d, "shot_23_outro_cta.png"))
        print(f"SUCCESS: Replaced shot_23_outro_cta.png with clean 3D cartoon render!", flush=True)
        return True
    else:
        print(f"FAILED to generate shot_23", flush=True)
        return False

if __name__ == "__main__":
    generate()
