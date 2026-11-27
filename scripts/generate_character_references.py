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

def get_latest_img():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None, 0
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0], os.path.getmtime(files[0])

def generate_image(filename, prompt):
    dest_path = os.path.join(TARGET_DIR, filename)
    print(f"\n=======================================================", flush=True)
    print(f"Generating {filename}...", flush=True)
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
        print(f"FAILED to capture image for {filename}", flush=True)
        return False

if __name__ == "__main__":
    prompt_rayan = (
        "Generate a character model design sheet in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Clean bold black ink contour lines (5px-8px line weight), cel-shaded vibrant colors, expressive cartoon eyes with white sclera and black pupils. "
        "Character reference for RAYAN (23-year-old South Asian / Mediterranean young man): "
        "Show a side-by-side model comparison turnaround on a neutral dark production studio backdrop: "
        "LEFT: 'DAY 1 RAYAN' - mouth-breather facial posture with recessed chin melting into jaw, puffy lower cheeks, soft undefined jawline, dark circles under tired droopy cartoon eyes, unkempt messy wavy dark hair, wearing a loose faded dark gray hoodie. "
        "RIGHT: 'DAY 180 ASCENDED RAYAN' - same bone identity but radically transformed: sharp razor chiseled jawline with 118 degree gonial angle, hollow cheekbones, forward cranial growth, confident hooded hunter eyes, textured groomed wavy dark hair, strong upright athletic neck and shoulders, wearing a fitted black crewneck. "
        "Clean animation character sheet design."
    )
    generate_image("ref_rayan_guy.png", prompt_rayan)
    time.sleep(2)
    
    prompt_maya = (
        "Generate a character model design sheet in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Clean bold black ink contour lines (5px-8px line weight), cel-shaded vibrant colors, big expressive cartoon almond eyes with white sclera and dark pupils. "
        "Character reference for MAYA (22-year-old stylish young woman): "
        "Show a model turnaround sheet on a neutral warm studio backdrop: "
        "Facial features: Warm olive skin, wavy dark brown hair styled in a stylish messy top bun with loose curly face-framing strands, thin gold hoop earrings, expressive dark eyebrows. "
        "FIGURE 1 (Left): Breakup scene outfit - wearing a burgundy knit winter sweater, cold detached aloof facial expression looking to the side. "
        "FIGURE 2 (Right): Café barista scene - wearing a cream ribbed sweater under a brown canvas barista apron, animated shock reaction with jaw wide open and eyes wide in disbelief. "
        "Clean animation production turnaround sheet."
    )
    generate_image("ref_maya_girl.png", prompt_maya)
