import os
import glob
import json
import shutil

remotion_src = r"C:\Users\myoun\Desktop\codex-videogen\remotion\src"
apps_base = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

def classify_and_map_callout(text, index_in_scene=0):
    t = text.upper().replace("\n", " ").strip()
    
    # 1. Hair / Forehead
    if any(k in t for k in ["HAIR", "CURTAIN", "FLOW", "VOLUME", "HAIRLINE", "NORWOOD"]):
        return {"x": 520, "y": 480}, {"x": 780, "y": 440}
    
    # 2. Eyes / Brow / Canthal Tilt / Gaze
    if any(k in t for k in ["EYE", "EYES", "CANTHAL", "HUNTER", "GAZE", "SIREN", "PREDATOR", "HOODED"]):
        # If there are two eye-related callouts in the same scene or second callout
        lbl_y = 660 if index_in_scene > 0 else 710
        return {"x": 650, "y": 750}, {"x": 780, "y": lbl_y}
    
    # 3. Neck / Submental / Chin Rolls
    if any(k in t for k in ["NECK", "NECKLINE", "SUBLINGUAL", "DOUBLE CHIN", "CHIN ROLL"]):
        return {"x": 540, "y": 1290}, {"x": 780, "y": 1240}
    
    # 4. Chin / Chin Cleft / Grooves
    if any(k in t for k in ["CHIN", "CLEFT", "BEARD", "GOATEE", "MUSTACHE"]):
        return {"x": 540, "y": 1200}, {"x": 780, "y": 1160}
    
    # 5. Jawline / Mandible / Gonial Angle / Razor / Growth
    if any(k in t for k in ["JAW", "JAWLINE", "MANDIBLE", "GONIAL", "LOWER THIRD", "FORWARD GROWTH", "GROWTH", "MUZZLE", "RAZOR-SHARP", "RAZOR SQUARE"]):
        return {"x": 730, "y": 1120}, {"x": 780, "y": 1080}
    
    # 6. Cheeks / Buccal / Facial Bloat / Sebum / Sebum / Hollows
    if any(k in t for k in ["CHEEK", "CHEEKBONE", "CHEEKBONES", "BUCCAL", "ZYGOMATIC", "HOLLOW", "BLOAT", "SEBUM", "RETENTION", "FATIGUE", "SOOT", "PALENESS", "SHADOWS"]):
        lbl_y = 890 if index_in_scene == 0 else 940
        return {"x": 710, "y": 950}, {"x": 780, "y": lbl_y}
    
    # 7. Skin Cleared / Barrier Reset / Glass Skin / Debloat
    if any(k in t for k in ["SKIN", "BARRIER", "GLASS", "GLOW", "PORES", "FUR", "COAT", "DEHYDRATION", "LYMPHATIC", "DEBLOAT", "CLEAN"]):
        return {"x": 540, "y": 890}, {"x": 780, "y": 840}
    
    # 8. Symmetry / Ratio / Mogger / Apex / Default
    return {"x": 540, "y": 880}, {"x": 780, "y": 840}

print("=== UPDATING ANATOMICAL CALLOUTS ACROSS ALL TIMING FILES ===")

timing_files = glob.glob(os.path.join(remotion_src, "*RankingTiming.json"))
updated_count = 0

for tf in timing_files:
    fname = os.path.basename(tf)
    with open(tf, "r", encoding="utf-8") as f:
        data = json.load(f)
    
    modified = False
    for sc in data.get("scenes", []):
        callouts = sc.get("callouts", [])
        for i, c in enumerate(callouts):
            txt = c.get("text", "")
            tgt, lbl = classify_and_map_callout(txt, index_in_scene=i)
            c["target"] = tgt
            c["label"] = lbl
            modified = True
            
    if modified:
        with open(tf, "w", encoding="utf-8") as f:
            json.dump(data, f, indent=2)
        updated_count += 1
        print(f"Updated: {fname}")

print(f"Updated {updated_count} files in remotion/src.")

# Now sync to apps folders
folder_map = {
    "john": "video 1",
    "leonardo": "video 2",
    "marlon": "video 3",
    "tom_cruise": "video 4 - tom cruise",
    "angelina_jolie": "video 5 - angelina jolie",
    "patrick_bateman": "video 6 - patrick bateman",
    "tony_stark": "video 7 - tony stark",
    "captain_america": "video 8 - captain america",
    "thor": "video 9 - thor",
    "black_widow": "video 10 - black widow",
    "spider_man": "video 11 - spider man",
    "thomas_shelby": "video 12 - thomas shelby",
    "superman": "video 13 - superman",
    "bruce_banner": "video 14 - bruce banner",
    "loki": "video 15 - loki",
    "doctor_strange": "video 16 - doctor strange",
    "thanos": "video 17 - thanos",
    "brad_pitt": "video 18 - brad pitt",
    "ryan_gosling": "video 19 - ryan gosling",
    "keanu_reeves": "video 20 - keanu reeves",
    "timothee_chalamet": "video 21 - timothee chalamet",
    "margot_robbie": "video 22 - margot robbie",
    "johnny_depp": "video 23 - johnny depp",
    "zendaya": "video 24 - zendaya",
    "matthew_mcconaughey": "video 25 - matthew mcconaughey",
    "heath_ledger": "video 26 - heath ledger",
    "robert_pattinson": "video 27 - robert pattinson",
    "tom": "video 28 - tom",
    "jerry": "video 29 - jerry",
    "winnie_the_pooh": "video 30 - winnie the pooh",
    "shrek": "video 31 - shrek",
    "spongebob": "video 32 - spongebob",
    "squidward": "video 33 - squidward",
    "buzz_lightyear": "video 34 - buzz lightyear",
    "peter_griffin": "video 35 - peter griffin",
    "homer_simpson": "video 36 - homer simpson",
    "mario": "video 37 - mario",
    "sonic": "video 38 - sonic",
    "megamind": "video 39 - megamind",
    "the_grinch": "video 40 - the grinch",
}

print("\n=== SYNCING TO APPS FOLDERS ===")
for prefix, fld in folder_map.items():
    dest_dir = os.path.join(apps_base, fld)
    if not os.path.exists(dest_dir):
        print(f"Skipping missing dest: {dest_dir}")
        continue
    
    src_timing = os.path.join(remotion_src, f"{prefix}RankingTiming.json")
    src_captions = os.path.join(remotion_src, f"{prefix}RankingCaptions.json")
    
    if os.path.exists(src_timing):
        # Write both generic timing.json and prefixed timing json
        shutil.copy2(src_timing, os.path.join(dest_dir, "timing.json"))
        shutil.copy2(src_timing, os.path.join(dest_dir, f"{prefix}RankingTiming.json"))
        print(f"Synced timing -> {fld}")
        
    if os.path.exists(src_captions):
        shutil.copy2(src_captions, os.path.join(dest_dir, "captions.json"))
        shutil.copy2(src_captions, os.path.join(dest_dir, f"{prefix}RankingCaptions.json"))
        print(f"Synced captions -> {fld}")

print("\n=== COMPLETE ANATOMICAL CALLOUT SYNC FINISHED ===")
