import os
import glob
import re

print("=== CHECKING remotion/src/*RankingVideo.tsx ===")
for p in sorted(glob.glob(r"C:\Users\myoun\Desktop\codex-videogen\remotion\src\*RankingVideo.tsx")):
    fname = os.path.basename(p)
    with open(p, "r", encoding="utf-8") as f:
        c = f.read()
    # Match the enlarged block
    m = re.search(r'fontSize:\s*(\d+)[\s\S]*?>\s*([A-Z0-9\sÉ]+?)\s*</div>\s*<div[\s\S]*?fontSize:\s*(\d+)[\s\S]*?>\s*([A-Z0-9\s\-/]+?)\s*</div>', c)
    if m:
        print(f"{fname:34s} -> Size: {m.group(1)}px | Name: '{m.group(2)}' | Sub: '{m.group(4)}' ({m.group(3)}px)")
    else:
        print(f"{fname:34s} -> NO MATCH")

print("\n=== CHECKING apps/Potential AI/Ready to Post Videos/glowup-rank/*/Composition.tsx ===")
for p in sorted(glob.glob(r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\*\Composition.tsx")):
    folder = os.path.basename(os.path.dirname(p))
    with open(p, "r", encoding="utf-8") as f:
        c = f.read()
    m = re.search(r'fontSize:\s*(\d+)[\s\S]*?>\s*([A-Z0-9\sÉ]+?)\s*</div>\s*<div[\s\S]*?fontSize:\s*(\d+)[\s\S]*?>\s*([A-Z0-9\s\-/]+?)\s*</div>', c)
    if m:
        print(f"{folder:34s} -> Size: {m.group(1)}px | Name: '{m.group(2)}' | Sub: '{m.group(4)}' ({m.group(3)}px)")
    else:
        print(f"{folder:34s} -> NO MATCH")
