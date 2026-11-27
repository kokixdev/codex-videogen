import os
import sys
import time
import glob
import shutil
import subprocess

TARGET_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\assets"
CODEX_IMG_DIR = r"C:\Users\myoun\.codex\generated_images"

def get_latest_codex_image():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0]

def generate_scene(scene_name, prompt):
    dest_path = os.path.join(TARGET_DIR, scene_name)
    print(f"\n=======================================================")
    print(f"Generating {scene_name}...")
    print(f"Destination: {dest_path}")
    print(f"=======================================================")
    
    t0 = time.time()
    
    # We pass the prompt to codex exec
    codex_prompt = (
        f"{prompt}\n\n"
        f"Save the generated image file to: {dest_path}\n"
        f"Verify the file exists at {dest_path} and report its size."
    )
    
    cmd = [
        "codex", "exec",
        "-m", "gpt-6-luna",
        "-c", "model_reasoning_effort=low",
        "-s", "danger-full-access",
        "-C", r"C:\Users\myoun\Desktop\codex-videogen",
        "--skip-git-repo-check",
        codex_prompt
    ]
    
    proc = subprocess.Popen(cmd, stdin=subprocess.DEVNULL, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True, encoding="utf-8", errors="replace")
    stdout, _ = proc.communicate()
    print(stdout[-500:] if len(stdout) > 500 else stdout)
    
    # Check if dest_path was created, or if a new file appeared in CODEX_IMG_DIR
    if os.path.exists(dest_path) and os.path.getmtime(dest_path) >= t0 - 10:
        size = os.path.getsize(dest_path)
        print(f"SUCCESS: {dest_path} generated ({size} bytes)")
        return True
    
    latest_img = get_latest_codex_image()
    if latest_img and os.path.getmtime(latest_img) >= t0 - 10:
        print(f"Found recently generated image in Codex cache: {latest_img}")
        shutil.copy2(latest_img, dest_path)
        print(f"Copied to {dest_path} ({os.path.getsize(dest_path)} bytes)")
        return True
        
    print(f"WARNING: File not created at {dest_path}")
    return False

if __name__ == "__main__":
    prompt_scene_02 = (
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, moody cinematic slate blue and charcoal palette. "
        "Scene: Close-up of 23-year-old South Asian young man named Rayan staring at his dark reflection in a rain-streaked apartment window at night. "
        "His facial features in the reflection show clear signs of poor facial posture: mouth-breathing jaw posture (slightly recessed chin, soft jawline), "
        "puffy lower cheeks, and tired droopy eyes with dark circles under them. Messy wavy dark hair, wearing a dark hoodie. "
        "Water droplets and rain trails streak across the glass. Atmospheric, emotional, deep self-realization moment."
    )
    success = generate_scene("scene_02_codex_luna.png", prompt_scene_02)
    sys.exit(0 if success else 1)
