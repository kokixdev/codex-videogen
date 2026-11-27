import os
import json
from PIL import Image

def analyze():
    print("=== INSPECTING PORTRAIT DIMENSIONS ===")
    for folder in ['leonardo-model-ranking', 'tony-stark-ranking', 'tom-cruise-ranking', 'angelina-jolie-ranking']:
        p = rf"C:\Users\myoun\Desktop\codex-videogen\remotion\public\{folder}\tier_d.png"
        if os.path.exists(p):
            im = Image.open(p)
            print(f"{folder}: {im.size} (aspect ratio {im.size[0]/im.size[1]:.2f})")

    print("\n=== INSPECTING CALLOUTS IN TIMING FILES ===")
    timing_files = [
        "leonardoRankingTiming.json",
        "tom_cruiseRankingTiming.json",
        "angelina_jolieRankingTiming.json",
        "patrick_batemanRankingTiming.json",
        "tony_starkRankingTiming.json",
    ]
    for tf in timing_files:
        p = os.path.join(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src", tf)
        if os.path.exists(p):
            with open(p, "r", encoding="utf-8") as f:
                d = json.load(f)
            print(f"\n--- {tf} ---")
            for sc in d.get("scenes", []):
                callouts = sc.get("callouts", [])
                if callouts:
                    print(f"Scene: {sc.get('name')} (Frames {sc.get('startFrame')}-{sc.get('endFrame')})")
                    for c in callouts:
                        print(f"  Target: {c.get('target')} | Label: {c.get('label')} | Text: {c.get('text')!r}")

if __name__ == "__main__":
    analyze()
