import os
import subprocess

VIDEO_PATH = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\potential_ai_story.mp4"
PREVIEW_DIR = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\previews"

TIMESTAMPS = [
    ("preview_01_hook_breakup.jpg", "00:00:02"),
    ("preview_02_maya_cold_walkout.jpg", "00:00:04.5"),
    ("preview_03_maya_shocked_hook.jpg", "00:00:07.5"),
    ("preview_04_window_reflection.jpg", "00:00:13.5"),
    ("preview_07_mouth_breather_xray.jpg", "00:00:20"),
    ("preview_08_jaw_gadgets.jpg", "00:00:24"),
    ("preview_06_real_person_scan.jpg", "00:00:27"),
    ("preview_11_diagnosis_card.jpg", "00:00:30.5"),
    ("preview_10_app_protocol_roadmap.jpg", "00:00:34.5"),
    ("preview_12_lock_in_clean_rayan.jpg", "00:00:38"),
    ("preview_13_cold_water_submersion.jpg", "00:00:41"),
    ("preview_14_mewing_maxilla_clean_rayan.jpg", "00:00:44"),
    ("preview_15_masseter_tension.jpg", "00:00:47.5"),
    ("preview_16_ascended_mirror.jpg", "00:00:51"),
    ("preview_17_split_contrast.jpg", "00:00:54"),
    ("preview_18_cafe_entrance.jpg", "00:00:57"),
    ("preview_19b_coffee_splatter_closeup.jpg", "00:00:59.5"),
    ("preview_19_maya_frozen_drop.jpg", "00:01:01.5"),
    ("preview_21_cafe_departure.jpg", "00:01:03.5"),
    ("preview_22_mirror_question_clean.jpg", "00:01:06.5"),
    ("preview_23_outro_authentic_app_cta.jpg", "00:01:10.5"),
]

def extract():
    os.makedirs(PREVIEW_DIR, exist_ok=True)
    if not os.path.exists(VIDEO_PATH):
        print("Video file not found!")
        return
        
    for name, ts in TIMESTAMPS:
        out_file = os.path.join(PREVIEW_DIR, name)
        cmd = [
            "ffmpeg", "-y", "-ss", ts, "-i", VIDEO_PATH,
            "-vframes", "1", "-q:v", "2", out_file
        ]
        res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE)
        if os.path.exists(out_file):
            print(f"Extracted {name} at {ts} ({os.path.getsize(out_file)} bytes)")
        else:
            print(f"Failed to extract {name}")

if __name__ == "__main__":
    extract()
