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

# Exact 3D CGI animated cartoon style matching shot_15_masseter_tension.png
STYLE_PREFIX = (
    "Generate an image in vertical 9:16 aspect ratio in 3D stylized cartoon animation style (high-end Pixar / DreamWorks / Illumination CGI animated feature film aesthetic): "
    "Stylized 3D character design with expressive exaggerated cartoon features, smooth 3D skin shading with subsurface scattering, soft ambient occlusion, clean rounded forms, vibrant volumetric cinematic lighting, comic illustrative storytelling. "
)

SHOTS = [
    (
        "shot_01_key_drop.png",
        STYLE_PREFIX +
        "Scene: Inside a dim, cozy modern apartment living room at 1:14 AM. "
        "In the foreground, a wooden coffee table with an untouched takeout container, and a 3D cartoon girl named Maya (warm olive skin, curly dark hair in a messy bun, gold hoop earrings, burgundy turtleneck sweater) standing by the table, coldly placing a silver apartment key down. "
        "Across the table, a 23-year-old 3D cartoon guy named Rayan (Day 1: mouth-breathing posture, puffy cheeks, soft recessed chin, tired droopy cartoon eyes with dark circles, wearing an oversized dark hoodie) sits slumped in complete disbelief and heartbreak. "
        "Behind them, large glass windows show dark rain streaking down with glowing city night streetlights. Dramatic, emotional 3D animated movie lighting."
    ),
    (
        "shot_03_rayan_slumped.png",
        STYLE_PREFIX +
        "Scene: 3D cartoon student Rayan (23 years old, messy wavy dark hair, oversized dark gray hoodie) collapsed completely forward on a worn living room couch, burying his face in his hands in total defeat and heartbreak. "
        "On the wooden table in front of him, the single silver apartment key sits under the soft amber glow of a table lamp. Moody deep blue shadows throughout the apartment. "
        "Highly expressive, emotional 3D animated character acting."
    ),
    (
        "shot_04_window_reflection.png",
        STYLE_PREFIX +
        "Scene: 3D cartoon Rayan standing in his dimly lit bathroom at night, looking into the mirror in shock. "
        "He has both hands gently squishing his puffy lower cheeks in horror, mouth slightly open breathing through his mouth. "
        "In the mirror reflection, his comical side profile flaws are clearly revealed: mouth-breathing jaw posture with a weak recessed chin melting into his neck, puffy water-retaining cheeks, and tired droopy eyes. "
        "Clear illustrative 3D cartoon storytelling, warm mirror lighting, comical self-realization expression."
    ),
    (
        "shot_05_biological_ghost.png",
        STYLE_PREFIX +
        "Scene: Close-up 3D cartoon side profile view of Rayan in the bathroom mirror, poking his soft recessed double chin with a finger in disbelief. "
        "Small comic sweat beads on his forehead, eyes wide in comic horror at his lack of bone definition. "
        "Subtle comic dotted lines highlight the weak recessed jawline angle. "
        "Vibrant 3D animated character shading with warm rim light and cool shadows."
    ),
    (
        "shot_08_jaw_gadgets.png",
        STYLE_PREFIX +
        "Scene: In his dark bedroom at night illuminated by screen glow, 3D cartoon Rayan sits on his bed surrounded by absurd scam internet jaw gadgets. "
        "He has an oversized, bright neon pink rubber jaw exerciser clamped between his teeth, biting down with an exaggerated strained cartoon expression and flying sweat droplets. "
        "On his bed are silly scam packages with fake muscle faces. Rayan looks fed up and ridiculous, about to toss the gadget into a nearby trash can. "
        "Comedic, funny 3D animation scene with dramatic screen lighting."
    ),
    (
        "shot_12_lock_in.png",
        STYLE_PREFIX +
        "Scene: 3D cartoon Rayan standing in his bedroom, locking in with fierce cartoon determination. "
        "He has his fists clenched, jaw set, and intense fire of resolve in his expressive cartoon eyes. "
        "He is wearing athletic training gear. On the bedroom wall behind him, a paper wall calendar is boldly marked with 'DAY 1 / 180' and a circle around it. "
        "Heroic, motivational low-angle 3D animated lighting with golden rim light."
    ),
    (
        "shot_14_hard_mewing_profile.png",
        STYLE_PREFIX +
        "Scene: 3D cartoon Rayan standing upright in front of the bathroom mirror demonstrating hard mewing. "
        "His head is held high with perfect cervical posture, lips sealed, teeth gently touching, and his tongue vacuum-sealed against the roof of his mouth. "
        "Comic stylized arrows indicate upward and forward maxilla pressure. His jawline is visibly tightening. "
        "Instructive, clean 3D animated graphic style with crisp lighting."
    ),
    (
        "shot_16_ascended_mirror.png",
        STYLE_PREFIX +
        "Scene: Day 180 transformation payoff: 3D cartoon Rayan standing in front of his bathroom mirror, wiping sweat with a dark towel and smiling with calm, confident stoicism. "
        "His features have fully ascended in 3D cartoon style: a razor-sharp sculpted jawline, hollow cheekbones, lean athletic neck and shoulders, and piercing hooded hunter eyes. "
        "Clean groomed wavy hair, wearing a fitted black crewneck. Triumphant warm golden morning rim lighting, Pixar-level polish."
    ),
    (
        "shot_17_split_contrast.png",
        STYLE_PREFIX +
        "Scene: Dramatic side-by-side 3D cartoon split-screen comparison of Rayan with a vertical glowing cyan laser divider line down the middle: "
        "LEFT SIDE: 'DAY 1' - 3D cartoon Rayan slouching in a baggy dark hoodie, soft puffy round cheeks, recessed chin, mouth-breather jaw, tired droopy eyes with dark circles. "
        "RIGHT SIDE: 'DAY 180' - Same 3D cartoon character ascended: upright posture in fitted black crewneck, chiseled razor-sharp jawline, hollow cheekbones, confident hooded hunter eyes. "
        "Crisp 3D animated character models on both sides, high contrast, vibrant lighting."
    ),
    (
        "shot_18_cafe_entrance.png",
        STYLE_PREFIX +
        "Scene: Wide 3D cartoon shot inside a sunlit, bustling downtown coffee shop. "
        "Ascended Rayan (razor-sharp jawline, hooded hunter eyes, broad shoulders in a sleek black crewneck) pushes open the glass door and walks in with effortless confidence. "
        "All the stylized 3D cartoon patrons sitting at the wooden tables stop talking and turn their heads in silence to look at him. "
        "Warm golden morning sunlight streaming through large glass windows, lush hanging plants, cinematic 3D depth."
    ),
    (
        "shot_22_mirror_question.png",
        STYLE_PREFIX +
        "Scene: Intense, cinematic 3D close-up of Ascended Rayan looking directly into the bathroom mirror at night, staring straight into the camera with piercing, confident hooded hunter eyes. "
        "His sculpted razor-sharp jawline and hollow cheekbones catch dramatic half-shadow lighting (chiaroscuro). A few water droplets on the mirror glass edge. "
        "Gripping, powerful 3D animated character stare, asking the viewer: Look in the mirror tonight."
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
