import os
import sys
import time
import glob
import shutil
import subprocess

TARGET_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\assets"
CODEX_IMG_DIR = r"C:\Users\myoun\.codex\generated_images"

def get_latest_img():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None, 0
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0], os.path.getmtime(files[0])

def generate_scene(filename, prompt):
    dest_path = os.path.join(TARGET_DIR, filename)
    print(f"\n=======================================================", flush=True)
    print(f"Generating {filename}...", flush=True)
    print(f"Destination: {dest_path}", flush=True)
    print(f"=======================================================", flush=True)
    
    initial_file, initial_mtime = get_latest_img()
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
    for _ in range(120): # up to 120 seconds
        time.sleep(1)
        latest_file, latest_mtime = get_latest_img()
        if latest_file and latest_mtime > start_time:
            s1 = os.path.getsize(latest_file)
            time.sleep(1)
            s2 = os.path.getsize(latest_file)
            if s1 == s2 and s1 > 100000:
                found_img = latest_file
                print(f"Captured generated image: {found_img} ({s2} bytes)", flush=True)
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
        for d in [
            r"C:\Users\myoun\Desktop\codex-videogen\remotion\public\potential-ai-story",
            r"C:\Users\myoun\Desktop\codex-videogen\remotion\public_isolated\potential-ai-story"
        ]:
            os.makedirs(d, exist_ok=True)
            shutil.copy2(found_img, os.path.join(d, filename))
        print(f"SUCCESS: Copied {filename} ({os.path.getsize(dest_path)} bytes) to all destinations", flush=True)
        return True
    else:
        print(f"FAILED: No new image detected for {filename}", flush=True)
        return False

if __name__ == "__main__":
    prompt_05 = (
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, high-contrast graphic novel aesthetic. "
        "Scene: A dramatic split-screen transformation comparison of Rayan. "
        "On the LEFT side: Day 1 Rayan - slumped forward in a worn dark hoodie, mouth-breathing jawline (recessed chin, undefined jaw), puffy lower cheeks, tired droopy prey eyes with dark bags under them, messy unkempt hair. "
        "On the RIGHT side: Day 180 Ascended Rayan - upright posture, razor-sharp chiseled jawline, hollow cheekbones, forward cranial growth, intense hooded hunter eyes, clean textured hairstyle, wearing a sleek fitted black crewneck. "
        "A glowing neon cyan vertical biometric dividing line separates the two sides with subtle holographic forward growth measurement arrows."
    )
    generate_scene("scene_05_codex_luna.png", prompt_05)
    time.sleep(2)
    
    prompt_06 = (
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, cinematic atmospheric lighting with warm coffee shop amber and cool morning window light. "
        "Scene: The climactic payoff moment in an upscale minimalist coffee shop. "
        "In the foreground, Maya sits at a wooden table frozen in pure disbelief and shock, her ceramic coffee cup frozen halfway to her lips as she stares wide-eyed. "
        "Across the table sits the transformed, ascended Rayan in a sharp fitted black knit crewneck sweater. "
        "He has an immaculate razor-sharp jawline, hollow cheekbones, piercing hooded hunter eyes, and calm stoic confidence, holding her gaze effortlessly. "
        "Morning sunlight cuts across the table through tall glass windows."
    )
    generate_scene("scene_06_codex_luna.png", prompt_06)
