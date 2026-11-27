import json

with open(r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\potentialAIStoryWords.json') as f:
    data = json.load(f)

words = data['words']

# Let's map phrases to find key start times
phrases = [
    ("shot_01_key_drop", "The first thing"),
    ("shot_02_maya_breakup", "I don't feel attracted"),
    ("shot_03_rayan_slumped", "Ryan sat folded"),
    ("shot_04_window_reflection", "He caught his reflection"),
    ("shot_05_biological_ghost", "He had become a biological ghost"),
    ("shot_06_brain_33ms_scan", "The human brain scans"),
    ("shot_07_background_noise", "If your features lack"),
    ("shot_08_jaw_gadgets", "Desperate, Ryan was one click"),
    ("shot_09_selfie_upload", "Instead, he uploaded a raw selfie"),
    ("shot_10_biometric_hud_scan", "The app gave him"),
    ("shot_11_diagnosis_card", "Diagnosis, severe mouth"),
    ("shot_12_lock_in", "Ryan stopped coping"),
    ("shot_13_ice_water_debloat", "Every morning, ice cold"),
    ("shot_14_hard_mewing_profile", "Art Mewing posture"),
    ("shot_15_masseter_tension", "Targeted misceter tension"),
    ("shot_16_ascended_mirror", "Week by week"),
    ("shot_17_split_contrast", "And his eyes shifted"),
    ("shot_18_cafe_entrance", "Six months later"),
    ("shot_19_maya_shocked", "Maya looked up"),
    ("shot_20_intense_eye_contact", "Eye contact held"),
    ("shot_21_outro_cta", "So look in the mirror")
]

shot_timings = []
last_idx = 0

for shot_name, phrase in phrases:
    tokens = phrase.lower().split()
    first_token = tokens[0].replace(',', '').replace('.', '')
    found_time = None
    for i in range(last_idx, len(words)):
        w = words[i]['word'].lower().replace(',', '').replace('.', '')
        if w == first_token:
            found_time = words[i]['start']
            last_idx = i + 1
            break
    if found_time is not None:
        shot_timings.append((shot_name, found_time))
    else:
        print(f"Could not find marker for {shot_name}: {phrase}")

print("\nComputed Shot Timings:")
for i, (name, t) in enumerate(shot_timings):
    next_t = shot_timings[i+1][1] if i + 1 < len(shot_timings) else 134.1
    print(f"{{ id: '{name}', start: {t:0.2f}, end: {next_t:0.2f}, duration: {(next_t - t):0.2f}s }},")
