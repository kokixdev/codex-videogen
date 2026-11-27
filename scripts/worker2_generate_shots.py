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

SHOTS_WORKER2 = [
    (
        "shot_15_masseter_tension.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Close-up 3D low-angle view of Rayan's jawline and neck in the mirror during targeted masseter muscle training and posture reset. His masseter muscles at the angle of his jaw are visibly tensed and flexing, chin held level, spine upright. Comic muscle tension lines and sweat droplets emphasize intense effort. "
        "Intense workout intensity, dramatic lighting, sharp jaw contours."
    ),
    (
        "shot_16_ascended_mirror.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Day 180 transformation: Rayan standing in front of the bathroom mirror looking at his new self. His cartoon features have completely ascended: an immaculate razor-sharp jawline, hollow cheekbones, debloated facial structure, and piercing hooded hunter eyes with a sharp intense gaze. Clean textured haircut. He wears a fitted black crewneck. "
        "Triumphant, dramatic rim lighting, sharp cel-shaded comic aesthetic."
    ),
    (
        "shot_17_split_contrast.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: A dramatic side-by-side 3D split-screen comparison of Rayan. "
        "On the LEFT (Day 1): Slumped posture in oversized worn dark hoodie, mouth-breathing jawline (recessed chin, soft double chin), puffy cheeks, tired droopy prey eyes with dark circles. "
        "On the RIGHT (Day 180): Upright alpha posture in fitted black crewneck, chiseled razor jawline, hollow cheekbones, forward cranial growth, piercing hooded hunter eyes, calm confident smirk. "
        "A glowing neon cyan vertical dividing line with biometric measurement calipers."
    ),
    (
        "shot_18_cafe_entrance.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: 3D dynamic wide shot of the upscale minimalist downtown café with large glass windows and warm morning sunlight streaming in. The glass entrance door swings open, and Ascended Rayan steps inside wearing a sleek fitted black knit crewneck sweater, shoulders square, chin held high. Café customers turn their heads in silence to look at him. "
        "Deep 3D perspective interior, warm morning sunlight, stylish comic cel-shading."
    ),
    (
        "shot_19_maya_shocked.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Close-up 3D shot of Maya working behind the wooden café espresso counter. She looks up and freezes in total, jaw-dropping shock and disbelief. Her ceramic coffee cup is stopped in midair halfway to her lips, coffee almost spilling. Her big cartoon eyes are wide with dilated pupils, unable to believe who is standing in front of her. "
        "Hilarious and dramatic cartoon shock expression, warm café background."
    ),
    (
        "shot_20_intense_eye_contact.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Dramatic 3D over-the-shoulder shot from behind Maya looking at Ascended Rayan standing across the counter. Rayan looks directly into her eyes with calm, stoic, piercing hooded hunter eyes and a subtle, effortless smirk. His razor jawline and hollow cheekbones catch the morning rim light. "
        "Cinematic comic climax, intense eye contact, deep depth of field."
    ),
    (
        "shot_21_outro_cta.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: The final viral call-to-action screen: In the center, a 3D glowing Potential AI app icon with holographic facial scan geometry. In bold condensed comic typography above: 'ARE YOU COOKED? OR JUST UNTUNED?' with glowing amber and cyan lettering. Below in a high-tech callout card: 'COMMENT POTENTIAL AI TO UNLOCK YOUR REAL SCORE'. "
        "Eye-catching, viral, high-contrast graphic novel UI screen."
    )
]

def generate_shot(filename, prompt):
    dest_path = os.path.join(TARGET_DIR, filename)
    if os.path.exists(dest_path) and os.path.getsize(dest_path) > 200000:
        print(f"Skipping {filename} (already exists)", flush=True)
        return True

    print(f"\n[Worker 2] Generating {filename}...", flush=True)
    t0 = time.time()
    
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
        # Look for newly created images with mtime > t0
        files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
        if files:
            files.sort(key=os.path.getmtime, reverse=True)
            for f in files[:5]:
                if os.path.getmtime(f) > t0:
                    time.sleep(1)
                    s = os.path.getsize(f)
                    if s > 200000:
                        found_img = f
                        break
        if found_img:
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
        print(f"[Worker 2] SUCCESS: {filename} written ({os.path.getsize(dest_path)} bytes)", flush=True)
        return True
    else:
        print(f"[Worker 2] FAILED: {filename}", flush=True)
        return False

if __name__ == "__main__":
    for filename, prompt in SHOTS_WORKER2:
        generate_shot(filename, prompt)
        time.sleep(1)
    print("\n[Worker 2] COMPLETE!")
