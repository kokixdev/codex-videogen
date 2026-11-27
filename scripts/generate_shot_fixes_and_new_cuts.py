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
    "Generate an image in vertical 9:16 aspect ratio in 3D stylized cartoon animation style (Pixar / DreamWorks / Illumination CGI animated feature film aesthetic): "
    "Stylized 3D character design with expressive exaggerated cartoon features, smooth 3D skin shading with subsurface scattering, soft ambient occlusion, clean rounded forms, vibrant volumetric cinematic lighting, comic illustrative storytelling. "
)

SHOTS = [
    # 1. FIX: shot_12_lock_in (Clean-shaven 23yo Rayan, NO BEARD, messy dark wavy hair)
    (
        "shot_12_lock_in.png",
        STYLE_PREFIX +
        "Scene: 23-year-old 3D cartoon Rayan (clean-shaven young guy, NO BEARD, messy wavy dark brown hair, olive skin, athletic build) standing in his bedroom locking in with fierce cartoon determination. "
        "He has his fists clenched, jaw set, and intense fire of resolve in his expressive cartoon eyes. "
        "He is wearing a sleek athletic dark compression shirt. On the bedroom wall behind him, a paper wall calendar is boldly marked with 'DAY 1 / 180' and a red circle around it. "
        "Heroic, motivational low-angle 3D animated lighting with golden morning rim light."
    ),
    # 2. FIX: shot_14_hard_mewing_profile (23yo slim/athletic Rayan, NO POT BELLY, upright posture)
    (
        "shot_14_hard_mewing_profile.png",
        STYLE_PREFIX +
        "Scene: 23-year-old 3D cartoon student Rayan (lean athletic build, messy dark wavy hair, olive skin, clean-shaven) standing upright in front of his bathroom mirror demonstrating hard mewing. "
        "His head is held high with perfect cervical posture, lips sealed, teeth lightly together, tongue vacuum-sealed against the roof of his mouth. "
        "Stylized glowing cartoon arrows point upward and forward into the maxilla palate bone. "
        "Instructive, clean 3D animated graphic style with crisp lighting and perfect character anatomy."
    ),
    # 3. FIX: shot_22_mirror_question (Ascended clean-shaven Rayan, NO GOATEE, razor jawline)
    (
        "shot_22_mirror_question.png",
        STYLE_PREFIX +
        "Scene: Intense, cinematic 3D close-up of Ascended Rayan (23-year-old, clean-shaven with sharp bone definition, NO GOATEE, sculpted razor-sharp jawline, hollow cheekbones, groomed wavy hair) looking directly into the bathroom mirror at night, staring straight into the camera with piercing, confident hooded hunter eyes. "
        "Dramatic half-shadow lighting (chiaroscuro) catching the razor edge of his jawline. A few water droplets on the mirror glass edge. "
        "Gripping, powerful 3D animated character stare: Look in the mirror tonight."
    ),
    # 4. NEW: shot_02_maya_cold_walkout (Maya leaving apartment)
    (
        "shot_02_maya_cold_walkout.png",
        STYLE_PREFIX +
        "Scene: Inside the dimly lit apartment doorway at night. "
        "3D cartoon Maya (curly dark hair in a bun, gold hoop earrings, burgundy turtleneck sweater) has her hand on the metal door handle, turning her head back over her shoulder with a cold, disappointed expression. "
        "Outside the open door, a dark city corridor and night rain on window glass. "
        "Dramatic emotional 3D lighting, cinematic depth."
    ),
    # 5. NEW: shot_07_mouth_breather_xray (Educational cartoon mouth-breather diagram)
    (
        "shot_07_mouth_breather_xray.png",
        STYLE_PREFIX +
        "Scene: Educational 3D cartoon anatomical breakdown diagram of Rayan's side profile. "
        "Comical stylized illustration highlighting mouth-breathing flaws: dropped low tongue position, backward recessed lower jaw, and puffy cheek tissue. "
        "Stylized glowing red arrows indicate downward craniofacial collapse and mouth breathing airflow. "
        "Clean, high-end 3D animated infographic style with clear comic visual cues."
    ),
    # 6. NEW: shot_10_app_protocol_roadmap (Potential AI 180-Day Protocol Roadmap)
    (
        "shot_10_app_protocol_roadmap.png",
        STYLE_PREFIX +
        "Scene: High-tech 3D close-up of a modern smartphone held in hand displaying the Potential AI app interface. "
        "On the dark OLED screen, an interactive '180-DAY ASCENSION PROTOCOL' dashboard is displayed with glowing cyan progress bars, daily checkmarks for 'Maxilla Tongue Posture', 'Cold Water Face Routine', and 'Masseter Tension Reset', and a glowing streak counter 'DAY 1 / 180'. "
        "Polished, vibrant 3D mobile app visualization with neon cyan and emerald glow."
    ),
    # 7. NEW: shot_15b_progress_day90 (Day 90 progress mirror check)
    (
        "shot_15b_progress_day90.png",
        STYLE_PREFIX +
        "Scene: Day 90 halfway milestone. 3D cartoon Rayan standing in his sunlit bathroom, turning his head slightly to inspect his profile in the mirror with emerging confidence. "
        "His cheekbones are noticeably hollowing out and his jawline is tightening and emerging from the puffiness. "
        "Clean groomed wavy hair, wearing a dark athletic t-shirt. Warm morning sunlight streaming in."
    ),
    # 8. NEW: shot_19b_coffee_splatter_closeup (Ceramic cup slipping and splashing)
    (
        "shot_19b_coffee_splatter_closeup.png",
        STYLE_PREFIX +
        "Scene: Extreme slow-motion close-up at the coffee shop wooden counter. "
        "A ceramic coffee cup slipping out of feminine hands with gold ring, hitting the wooden counter surface. "
        "Rich dark brown coffee splashing dramatically into the air in frozen suspended droplets with volumetric morning sunlight catching the liquid. "
        "Cinematic slow-motion 3D animation feel."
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
