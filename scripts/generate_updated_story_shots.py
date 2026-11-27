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

SHOTS_TO_GENERATE = [
    (
        "shot_01_key_drop.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Character consistency reference: "
        "- RAYAN: 23-year-old South Asian / Mediterranean young man, messy wavy dark hair, warm olive tan skin, thick expressive eyebrows, mouth-breather jaw posture (slightly puffy round lower face, recessed chin, tired droopy cartoon eyes with dark circles), wearing a dark gray oversized hoodie. "
        "- MAYA: 22-year-old young woman, olive skin, dark wavy brown hair in a messy bun with stray curls, thin gold hoop earrings, wearing a burgundy knit turtleneck sweater. "
        "Scene: 1:14 AM breakup moment in a dim apartment living room. On the wooden coffee table in the foreground sits an untouched takeout dinner box, and Maya's hand has just placed a shiny silver apartment key on the table. Maya stands by the table looking down at Rayan with a cold, detached, apologetic expression. Rayan sits slumped on the dark couch across the table in shock and disbelief, staring at the key with wide hurt cartoon eyes. In the background, large glass windows show dark rain streaking down with glowing city night streetlights outside. "
        "Moody, emotional cel-shaded lighting with warm amber lamp and cool rain blue."
    ),
    (
        "shot_06_real_face_scan.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "NO SKELETON, NO SKULL BONES, NO BLUE ANATOMICAL BONE CUTAWAY. "
        "Character consistency: Rayan (Day 1) - 23-year-old South Asian / Mediterranean young man with messy wavy dark hair, tired droopy cartoon eyes, soft recessed chin, wearing a dark gray hoodie. "
        "Scene: Close-up 3D view of Rayan holding up his modern smartphone in front of him, actively scanning his REAL face with the Potential AI mobile application. "
        "On the smartphone screen, Rayan's real cartoon face is framed inside a clean neon cyan and white facial scanning reticle box. A horizontal laser scanning bar sweeps across his face. Digital UI overlay tags on screen read: '33ms BIOMETRIC SCAN', 'FACIAL SYMMETRY: 42%', 'GONIAL ANGLE: 138° (RECESSED)'. Subtle floating cyan data points connect his jawline and cheekbones on his real face. Rayan looks into the phone camera with anxious curiosity. "
        "Cinematic cel-shaded lighting: bright cool smartphone screen glow illuminating Rayan's face against a dim nighttime bedroom background."
    ),
    (
        "shot_11_diagnosis_card.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "DO NOT USE THE WORD UNTUNED. "
        "Scene: A sleek, high-tech Potential AI mobile app diagnosis card interface floating in 3D perspective against a dark slate background with subtle glowing cyan grid lines. "
        "Card contents: "
        "At the top: Potential AI glowing logo with 'BIOMETRIC DIAGNOSIS COMPLETE'. "
        "In the center, two comparison score badges: "
        "Badge 1 (Amber / Red accent): 'CURRENT SCORE: 3.4 / UNTAPPED' with subtext 'Mouth-breather recession, lymphatic retention'. "
        "Badge 2 (Vibrant Cyan / Gold accent): 'GENETIC CEILING: 8.9 / ASCENDED' with subtext 'Forward maxilla potential, hollow cheekbones'. "
        "A 3D radial gauge meter displays the ascension gap from 3.4 to 8.9. "
        "Clean, bold graphic design with comic ink borders and subtle neon bloom."
    ),
    (
        "shot_21_cafe_departure.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Character consistency: Day 180 Ascended Rayan - 23-year-old South Asian / Mediterranean young man, immaculate razor chiseled jawline, hollow cheekbones, hooded hunter eyes, stylish wavy dark hair, broad shoulders, athletic posture, wearing a sleek fitted black crewneck. "
        "Scene: Inside the sunlit downtown coffee shop. Rayan stands at the wooden counter, picking up his takeaway coffee cup with calm effortless grace. He has a subtle, self-assured smirk on his face. In the background behind the espresso machine, Maya stares after him in total stunned silence, and other café patrons turn their heads to look at him. Warm golden morning sunlight streams through the large café windows. "
        "Vibrant cel-shaded anime graphic novel aesthetic."
    ),
    (
        "shot_22_mirror_question.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Extreme cinematic 3D close-up of a bathroom mirror at night. "
        "In the mirror reflection, a direct, intense gaze of Rayan looking straight out at the viewer through the glass with piercing, hooded hunter eyes. Dramatic moody lighting: half of his face is in warm soft light, the other half in deep cinematic shadow, emphasizing the razor-sharp angular contour of his jawline and cheekbone. Water droplets on the glass mirror edge. "
        "Caption text embedded at bottom: 'LOOK IN THE MIRROR TONIGHT'. "
        "Intense, gripping, high-contrast graphic novel cel-shading."
    ),
    (
        "shot_23_outro_cta.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "DO NOT USE THE WORD UNTUNED. "
        "Scene: Viral high-impact CTA end card for Potential AI. "
        "In the center, the sleek neon cyan glowing Potential AI app icon (stylized geometric ascending face profile). "
        "Above the icon, bold italic stylized text with black outlines: "
        "'ARE YOU COOKED?' (in fiery energetic white/red) "
        "'OR JUST UNTAPPED?' (in glowing golden yellow). "
        "Below the icon, a prominent rounded button pill: "
        "'COMMENT \"POTENTIAL AI\"' (in bold cyan letters) with subtext 'To unlock your real genetic ceiling score'. "
        "Dynamic speed lines radiating from the center, dark slate background with floating atmospheric cyan dust particles."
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
    print(f"Generating {filename}...", flush=True)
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
        for d in [REMOTION_PUBLIC, REMOTION_ISOLATED]:
            os.makedirs(d, exist_ok=True)
            shutil.copy2(found_img, os.path.join(d, filename))
        print(f"SUCCESS: Copied {filename} to all destinations", flush=True)
        return True
    else:
        print(f"FAILED: No new image detected for {filename}", flush=True)
        return False

if __name__ == "__main__":
    for fname, p in SHOTS_TO_GENERATE:
        generate_shot(fname, p)
        time.sleep(2)
