import json

data = json.load(open(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\words_v2.json", encoding="utf-8"))
words = data["words"]
total_dur = 151.425

# Narrative anchor words for the 23 shots:
# 1. shot_01_key_drop: 0.00 to Maya saying "broke him" / key clink (~12.8s)
# 2. shot_02_maya_breakup: "She didn't shout. That was worse." (~15.82s)
# 3. shot_03_rayan_slumped: "Rayan sat folded into the couch..." (~18.42s)
# 4. shot_04_window_reflection: "He caught his reflection in the dark, rain-streaked window..." (~23.22s)
# 5. shot_05_biological_ghost: "He had become a biological ghost..." (~33.04s)
# 6. shot_06_real_face_scan: "In evolutionary psychology, it's called Facial Eradication. The human brain scans..." (~35.08s)
# 7. shot_07_background_noise: "flags you as background noise..." (~47.50s)
# 8. shot_08_jaw_gadgets: "Desperate, Rayan was one click from buying another fake internet jaw gadget..." (~52.52s)
# 9. shot_09_selfie_upload: "Instead, he uploaded a raw selfie into Potential AI..." (~58.36s)
# 10. shot_10_biometric_hud_scan: "The app gave him the cold, mathematical truth..." (~63.86s)
# 11. shot_11_diagnosis_card: "Current facial score: 3.4. Genetic potential: 8.9..." (~67.50s)
# 12. shot_12_lock_in: "Rayan stopped coping, and locked in..." (~78.34s)
# 13. shot_13_ice_water_debloat: "Every morning: ice-cold water debloating..." (~86.80s)
# 14. shot_14_hard_mewing_profile: "Hard mewing posture: tongue vacuum-sealed..." (~91.50s)
# 15. shot_15_masseter_tension: "Targeted masseter tension, and cervical posture resets..." (~97.20s)
# 16. shot_16_ascended_mirror: "Week by week, the soft outline vanished. His jawline sharpened..." (~102.84s)
# 17. shot_17_split_contrast: "And his eyes shifted from timid prey into a piercing, hooded hunter gaze..." (~110.48s)
# 18. shot_18_cafe_entrance: "Six months later, Rayan walked back into that same downtown café..." (~115.18s)
# 19. shot_19_maya_shocked: "Maya looked up from behind the counter. Her coffee cup stopped in mid-air..." (~127.50s)
# 20. shot_20_intense_eye_contact: "She didn't see the boy she walked away from. She saw a man..." (~134.50s)
# 21. shot_21_cafe_departure: "claimed his genetic ceiling..." (~138.50s)
# 22. shot_22_mirror_question: "So look in the mirror tonight. Are you actually cooked? Or are you just untapped?" (~141.50s)
# 23. shot_23_outro_cta: "Comment POTENTIAL AI below, and find out your real score." (~147.00s to 151.425s)

timeline = [
    { "id": "shot_01_key_drop", "file": "shot_01_key_drop.png", "start": 0.00, "end": 15.50, "cameraType": "push" },
    { "id": "shot_02_maya_breakup", "file": "shot_02_maya_breakup.png", "start": 15.50, "end": 18.40, "cameraType": "pull" },
    { "id": "shot_03_rayan_slumped", "file": "shot_03_rayan_slumped.png", "start": 18.40, "end": 23.20, "cameraType": "push" },
    { "id": "shot_04_window_reflection", "file": "shot_04_window_reflection.png", "start": 23.20, "end": 33.00, "cameraType": "jitter" },
    { "id": "shot_05_biological_ghost", "file": "shot_05_biological_ghost.png", "start": 33.00, "end": 37.00, "cameraType": "pull" },
    { "id": "shot_06_real_face_scan", "file": "shot_06_real_face_scan.png", "start": 37.00, "end": 47.50, "cameraType": "push", "scan": True },
    { "id": "shot_07_background_noise", "file": "shot_07_background_noise.png", "start": 47.50, "end": 52.50, "cameraType": "pull" },
    { "id": "shot_08_jaw_gadgets", "file": "shot_08_jaw_gadgets.png", "start": 52.50, "end": 58.30, "cameraType": "push" },
    { "id": "shot_09_selfie_upload", "file": "shot_09_selfie_upload.png", "start": 58.30, "end": 63.80, "cameraType": "push" },
    { "id": "shot_10_biometric_hud_scan", "file": "shot_10_biometric_hud_scan.png", "start": 63.80, "end": 68.00, "cameraType": "push", "scan": True },
    { "id": "shot_11_diagnosis_card", "file": "shot_11_diagnosis_card.png", "start": 68.00, "end": 78.30, "cameraType": "pull" },
    { "id": "shot_12_lock_in", "file": "shot_12_lock_in.png", "start": 78.30, "end": 86.80, "cameraType": "push" },
    { "id": "shot_13_ice_water_debloat", "file": "shot_13_ice_water_debloat.png", "start": 86.80, "end": 91.50, "cameraType": "action" },
    { "id": "shot_14_hard_mewing_profile", "file": "shot_14_hard_mewing_profile.png", "start": 91.50, "end": 97.20, "cameraType": "push" },
    { "id": "shot_15_masseter_tension", "file": "shot_15_masseter_tension.png", "start": 97.20, "end": 102.80, "cameraType": "action" },
    { "id": "shot_16_ascended_mirror", "file": "shot_16_ascended_mirror.png", "start": 102.80, "end": 110.40, "cameraType": "push" },
    { "id": "shot_17_split_contrast", "file": "shot_17_split_contrast.png", "start": 110.40, "end": 115.10, "cameraType": "pull" },
    { "id": "shot_18_cafe_entrance", "file": "shot_18_cafe_entrance.png", "start": 115.10, "end": 127.40, "cameraType": "push" },
    { "id": "shot_19_maya_shocked", "file": "shot_19_maya_shocked.png", "start": 127.40, "end": 134.50, "cameraType": "action" },
    { "id": "shot_20_intense_eye_contact", "file": "shot_20_intense_eye_contact.png", "start": 134.50, "end": 138.50, "cameraType": "push" },
    { "id": "shot_21_cafe_departure", "file": "shot_21_cafe_departure.png", "start": 138.50, "end": 142.00, "cameraType": "push" },
    { "id": "shot_22_mirror_question", "file": "shot_22_mirror_question.png", "start": 142.00, "end": 146.80, "cameraType": "action" },
    { "id": "shot_23_outro_cta", "file": "shot_23_outro_cta.png", "start": 146.80, "end": round(total_dur, 2), "cameraType": "push" },
]

for s in timeline:
    dur = round(s["end"] - s["start"], 2)
    print(f"{s['id']:28} | {s['start']:6.2f}s -> {s['end']:6.2f}s ({dur}s) | file: {s['file']}")

open(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\potential ai story\timeline_v3.json", "w", encoding="utf-8").write(json.dumps(timeline, indent=2))
