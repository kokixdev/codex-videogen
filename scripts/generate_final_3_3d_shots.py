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
    "Stylized 3D character design with expressive exaggerated cartoon features, smooth 3D skin shading with subsurface scattering, soft ambient occlusion, clean rounded forms, vibrant volumetric cinematic lighting, comic illustrative storytelling. "
)

SHOTS = [
    (
        "shot_17_split_contrast.png",
        STYLE_PREFIX +
        "Scene: Side-by-side split screen comparison of Rayan with a vertical glowing neon cyan laser divider line down the middle: "
        "LEFT SIDE: 'DAY 1' - 3D cartoon Rayan (Pixar animated movie style) slouching in an oversized dark hoodie, round puffy cheeks, mouth-breather jaw, soft recessed double chin, tired droopy cartoon eyes with dark circles. "
        "RIGHT SIDE: 'DAY 180' - Same 3D cartoon character ascended: standing upright in fitted black crewneck, sculpted chiseled razor-sharp jawline, hollow cheekbones, confident hooded hunter eyes. "
        "Both characters rendered in polished 3D CGI cartoon style with expressive features and rich subsurface skin lighting."
    ),
    (
        "shot_13_ice_water_debloat.png",
        STYLE_PREFIX +
        "Scene: Early morning sunrise in a modern bathroom. "
        "3D cartoon Rayan (Pixar animated movie style, athletic build in dark tank top, messy dark wavy hair) splashing his face with freezing ice water over the bathroom sink. "
        "Clear 3D cartoon water droplets and stylized crystalline ice cubes splashing dynamically into the air with motion blur. "
        "Golden morning sunlight streaming through the window creating warm rim lighting and sparkling water reflections on his skin. "
        "Determined, energized cartoon facial expression."
    ),
    (
        "shot_21_cafe_departure.png",
        STYLE_PREFIX +
        "Scene: Inside the sunlit coffee shop. "
        "3D cartoon Ascended Rayan (Pixar animated movie style, razor-sharp sculpted jawline, hollow cheekbones, fitted black crewneck, broad athletic shoulders) walking towards the camera with a calm, confident magnetic smile, carrying a paper takeaway coffee cup in one hand. "
        "In the background behind him at the wooden espresso counter, 3D cartoon Maya (curly dark bun, gold hoops, apron) is staring after him in stunned, speechless awe with wide cartoon eyes. "
        "Warm golden morning sunlight, rich cinematic 3D depth of field."
    )
]

def get_latest_img():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None, 0
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0], os.path.getmtime(files[0])

def generate_shot(filename, prompt):
    dest_path = os.path.join(TARGET_DIR, filename)
    print(f"\n=======================================================", flush=True)
    print(f"Generating {filename} in 3D Cartoon Style...", flush=True)
    print(f"Destination: {dest_path}", flush=True)
    print(f"=======================================================", flush=True)
    
    start_time = time.time()
    cmd = [
        "codex", "exec",
        "-m", "gpt-6-luna",
        "-c", "model_reasoning_effort=low",
        "-s", "danger-full-access",
        "-C", r"C:\Users\myoun\Desktop\codex-videogen",
        "--skip-git-repo-check",
        prompt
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
            shutil.copy2(found_img, os.path.join(d, filename))
        print(f"SUCCESS: Copied {filename} to all destinations", flush=True)
        return True
    else:
        print(f"FAILED to generate {filename}", flush=True)
        return False

if __name__ == "__main__":
    for fname, p in SHOTS:
        generate_shot(fname, p)
        time.sleep(2)
