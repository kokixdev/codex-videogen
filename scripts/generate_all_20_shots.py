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

SHOTS = [
    (
        "shot_02_maya_breakup.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story (similar to Gorillaz meets European animated storybook): "
        "Character design: Stylized cartoon animation character with bold clean black ink contour outlines, cel-shaded coloring, big expressive cartoon eyes with white sclera and black pupils. "
        "Scene: In the modern apartment doorway, Maya stands turning her back to leave. She looks over her shoulder with cold, indifferent, tired cartoon eyes. Her mouth is slightly open saying hurtful words. She wears a stylish maroon winter jacket and dark scarf. In the background, the dim living room with soft warm lamp light recedes in deep 3D perspective. "
        "Moody cel-shaded lighting: high contrast shadows, cool blue doorway light."
    ),
    (
        "shot_03_rayan_slumped.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Character design: Stylized cartoon animation character with bold clean black ink contour outlines, cel-shaded coloring, big round expressive cartoon eyes with dark circles under them. "
        "Scene: 3D medium shot of 23-year-old South Asian man named Rayan sitting collapsed on a dark living room couch, head buried in his hands, completely broken and devastated. In front of him on the wooden coffee table is the silver apartment key and an untouched takeout box. Rain beats against the dark apartment window behind him with city lights outside. "
        "Atmospheric, emotional breakup aftermath, moody charcoal and slate blue palette."
    ),
    (
        "shot_04_window_reflection.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Character design: Stylized cartoon animation character with bold clean black ink contour outlines, cel-shaded coloring, big expressive cartoon eyes with tired droopy eyelids. "
        "Scene: Dramatic 3D close-up of Rayan staring at his dark reflection in the rain-streaked apartment window at night. In the glass reflection, his side profile flaws are highlighted: mouth-breathing jaw posture (recessed chin melting into his neck, soft weak jawline), puffy water-retaining lower cheeks, and dark bags under tired droopy eyes. Messy dark hair. Water droplets streak down the glass between him and his reflection. "
        "Cinematic cool blue and amber reflection lighting, deep self-realization moment."
    ),
    (
        "shot_05_biological_ghost.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Character design: Stylized cartoon animation character with bold clean black ink contour outlines, cel-shaded coloring, glowing faint outline. "
        "Scene: Conceptual psychological visual: Rayan stands in deep shadows looking like a 'biological ghost', his cartoon body semi-transparent and dissolving into static noise and dark room shadows. Behind him, subtle digital noise and facial outline fading away, symbolizing evolutionary facial eradication and becoming background noise. "
        "Moody dark aesthetic, faint cyan and charcoal silhouette."
    ),
    (
        "shot_06_brain_33ms_scan.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: High-tech 3D biometric skull hologram and neurological scan in stylized comic graphic novel style. In the center, a 3D cartoon human skull and facial profile with glowing neon cyan vector lines, facial symmetry grid lines, and calipers. In floating bold comic graphic elements, a digital millisecond stopwatch displays '00:33 MS' with text 'FACIAL EVALUATION'. "
        "Vibrant neon cyan, amber, and deep dark background."
    ),
    (
        "shot_07_background_noise.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: 3D European city street crowd scene with deep perspective receding into the background. In the foreground, people with strong forward facial growth are sharply in focus. In the center, Rayan with his recessed jaw and slumped dark hoodie stands ignored, his cartoon figure blurred and fading into visual 'background noise'. "
        "Dramatic one-point 3D perspective, glowing street lamps, comic cel-shading."
    ),
    (
        "shot_08_jaw_gadgets.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: In his dark bedroom at night, Rayan lies in bed illuminated by the harsh white-blue glow of his smartphone screen. On the phone screen, absurd internet scam jawline gadgets and rubber jaw chewers are displayed. Rayan looks at the screen with skeptical, desperate cartoon eyes, finger hovering over the screen. "
        "High contrast dark bedroom shadows, cel-shaded screen lighting."
    ),
    (
        "shot_09_selfie_upload.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Close-up 3D over-the-shoulder view: Rayan holding up his smartphone in the dark bedroom, taking a raw, unedited front-facing selfie. The bright glowing screen displays the Potential AI app interface with a camera viewfinder framing his face. Neon cyan light reflects intensely in his wide cartoon eyes. "
        "Dynamic smartphone perspective, glowing UI accents, comic cel-shading."
    ),
    (
        "shot_10_biometric_hud_scan.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Inside the Potential AI app screen: A detailed 3D cartoon wireframe mesh scans Rayan's facial features. A horizontal bright cyan laser scanline sweeps down his face. High-tech biometric HUD labels appear: 'Facial Symmetry: 42%', 'Gonial Angle: 138° (Recessed)', 'Canthal Tilt: Neutral'. High-tech futuristic comic dashboard. "
        "Vibrant neon cyan, electric blue, and dark UI backdrop."
    ),
    (
        "shot_11_diagnosis_card.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: The brutal cold truth: The Potential AI diagnostic results dashboard in bold comic graphic UI. In large bold stylized comic text: 'CURRENT SCORE: 3.4 / UNTUNED' in crimson red, contrasted with 'GENETIC CEILING: 8.9 / ASCENDED' in glowing cyan. Detailed diagnosis breakdown below: 'Severe Mouth Breather Recession, Dormant Masseters, Chronic Lymphatic Retention'. "
        "Sleek high-tech comic infographic UI."
    ),
    (
        "shot_12_lock_in.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Rayan puts his phone down on the nightstand and sits up on the edge of his bed. His cartoon face completely transforms in expression: no more self-pity or sadness, his eyes narrow into ferocious, razor-sharp focus and determination. He clenches his fists, locked in. Faint cyan rim light cuts across his face. "
        "Dramatic anime/comic lock-in moment, intense shadows."
    ),
    (
        "shot_13_ice_water_debloat.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: Day 1 of the protocol: Early morning in a modern bathroom. Rayan is splashing ice-cold water onto his face over the sink. Clear ice cubes and dynamic water droplets splash across the frame with energetic comic action splash lines. Through the cold water, his eyes are wide open with fierce discipline. "
        "Dynamic action comic angle, icy blue and white highlights, cel-shaded water droplets."
    ),
    (
        "shot_14_hard_mewing_profile.png",
        "Generate an image in vertical 9:16 aspect ratio in the exact stylized cartoon story animation style of world.wide.story: "
        "Scene: 3D anatomical cutaway / profile view of Rayan executing the hard mewing protocol. A stylized cartoon transparent cross-section shows his tongue firmly suctioned flat against the entire roof of the mouth (hard palate), with vector arrows illustrating the upward and forward force driving maxilla cranial forward growth. "
        "Educational high-tech comic diagram, clean line art, neon cyan vector arrows."
    ),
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

def get_latest_img():
    files = glob.glob(os.path.join(CODEX_IMG_DIR, "*", "*.png"))
    if not files:
        return None, 0
    files.sort(key=os.path.getmtime, reverse=True)
    return files[0], os.path.getmtime(files[0])

def generate_single_shot(filename, prompt):
    dest_path = os.path.join(TARGET_DIR, filename)
    if os.path.exists(dest_path) and os.path.getsize(dest_path) > 200000:
        print(f"Skipping {filename} (already exists: {os.path.getsize(dest_path)} bytes)", flush=True)
        return True

    print(f"\n=======================================================", flush=True)
    print(f"Generating {filename}...", flush=True)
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
    for _ in range(120): # up to 120s
        time.sleep(1)
        latest_file, latest_mtime = get_latest_img()
        if latest_file and latest_mtime > start_time:
            s1 = os.path.getsize(latest_file)
            time.sleep(1)
            s2 = os.path.getsize(latest_file)
            if s1 == s2 and s1 > 100000:
                found_img = latest_file
                print(f"Captured {filename}: {found_img} ({s2} bytes)", flush=True)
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
        print(f"SUCCESS: {filename} written to all destinations ({os.path.getsize(dest_path)} bytes)", flush=True)
        return True
    else:
        print(f"FAILED: {filename}", flush=True)
        return False

if __name__ == "__main__":
    for filename, prompt in SHOTS:
        generate_single_shot(filename, prompt)
        time.sleep(1)
    print("\nALL SHOTS COMPLETE!")
