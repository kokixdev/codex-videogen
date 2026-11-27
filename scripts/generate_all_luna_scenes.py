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
    print(f"\n=======================================================", flush=True)
    print(f"Generating {scene_name}...", flush=True)
    print(f"Destination: {dest_path}", flush=True)
    print(f"=======================================================", flush=True)
    
    t0 = time.time()
    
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
    print(stdout[-400:] if len(stdout) > 400 else stdout, flush=True)
    
    if os.path.exists(dest_path) and os.path.getmtime(dest_path) >= t0 - 15:
        size = os.path.getsize(dest_path)
        print(f"SUCCESS: {dest_path} generated ({size} bytes)", flush=True)
        return True
    
    latest_img = get_latest_codex_image()
    if latest_img and os.path.getmtime(latest_img) >= t0 - 15:
        print(f"Found recently generated image in Codex cache: {latest_img}", flush=True)
        shutil.copy2(latest_img, dest_path)
        print(f"Copied to {dest_path} ({os.path.getsize(dest_path)} bytes)", flush=True)
        return True
        
    print(f"WARNING: File not created at {dest_path}", flush=True)
    return False

SCENES = [
    (
        "scene_03_codex_luna.png",
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, moody cinematic slate blue and charcoal palette with vibrant neon cyan accents. "
        "Scene: 23-year-old South Asian young man named Rayan sitting in his dark bedroom at night, holding up his glowing smartphone. "
        "The bright cyan light from the screen illuminates his face with dramatic rim light. On the phone screen and in floating holographic graphic novel elements, "
        "the Potential AI looksmaxxing app displays a 3D wireframe biometric facial scan over his portrait, showing high-tech HUD calipers, a facial symmetry grid, "
        "and digital metric readouts: 'Overall Score: 3.4', 'Genetic Ceiling: 8.9', 'Recessed Mandible', 'Prey Eyes Detected'. "
        "Rayan looks at the screen with intense focused shock and realization."
    ),
    (
        "scene_04_codex_luna.png",
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, moody cinematic slate blue, charcoal, and icy blue palette. "
        "Scene: Rayan executing the intense 180-day transformation protocol in front of a modern bathroom mirror. "
        "He is splashing ice-cold water on his face, with water droplets and mist flying dynamically across the frame with comic speed lines. "
        "Through the water droplets, his face shows raw ferocious determination: teeth clenched, masseter jaw muscles prominently tensed, "
        "tongue suctioned against the palate in strict mewing posture, eyes sharp and focused forward. Graphic novel action lines and high contrast shadows."
    ),
    (
        "scene_05_codex_luna.png",
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, high-contrast graphic novel aesthetic. "
        "Scene: A dramatic split-screen transformation comparison of Rayan. "
        "On the LEFT side: Day 1 Rayan - slumped forward in a worn dark hoodie, mouth-breathing jawline (recessed chin, undefined jaw), puffy lower cheeks, tired droopy prey eyes with dark bags under them, messy unkempt hair. "
        "On the RIGHT side: Day 180 Ascended Rayan - upright posture, razor-sharp chiseled jawline, hollow cheekbones, forward cranial growth, intense hooded hunter eyes, clean textured hairstyle, wearing a sleek fitted black crewneck. "
        "A glowing neon cyan vertical biometric dividing line separates the two sides with subtle holographic forward growth measurement arrows."
    ),
    (
        "scene_06_codex_luna.png",
        "Generate an image in vertical 9:16 aspect ratio in European indie graphic novel comic book style matching world.wide.story: "
        "Thick black hand-drawn ink contour lines (5px-8px line weight), cel-shaded colors, cinematic atmospheric lighting with warm coffee shop amber and cool morning window light. "
        "Scene: The climactic payoff moment in an upscale minimalist coffee shop. "
        "In the foreground, Maya sits at a wooden table frozen in pure disbelief and shock, her ceramic coffee cup frozen halfway to her lips as she stares wide-eyed. "
        "Across the table sits the transformed, ascended Rayan in a sharp fitted black knit crewneck sweater. "
        "He has an immaculate razor-sharp jawline, hollow cheekbones, piercing hooded hunter eyes, and calm stoic confidence, holding her gaze effortlessly. "
        "Morning sunlight cuts across the table through tall glass windows."
    )
]

if __name__ == "__main__":
    for scene_name, prompt in SCENES:
        generate_scene(scene_name, prompt)
        time.sleep(2)
