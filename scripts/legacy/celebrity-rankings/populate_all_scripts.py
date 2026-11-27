import os
import re

md_path = r"C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\10_looksmaxxing_celebrity_ranking_scripts.md"
archive_base = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

with open(md_path, 'r', encoding='utf-8') as f:
    content = f.read()

# Split by celebrity sections
sections = re.split(r'## 🎬 \d+\. ', content)[1:]

for sec in sections:
    lines = sec.strip().split('\n')
    header = lines[0]
    folder_match = re.search(r'- \*\*Folder\*\*:\s*`([^`]+)`', sec)
    if not folder_match:
        continue
    folder_name = folder_match.group(1).strip()
    dest_dir = os.path.join(archive_base, folder_name)
    os.makedirs(dest_dir, exist_ok=True)
    
    script_path = os.path.join(dest_dir, "script.txt")
    with open(script_path, 'w', encoding='utf-8') as sf:
        sf.write(f"=== {header} ===\n\n")
        sf.write(sec)
    print(f"Wrote script.txt for {folder_name}")

print("All celebrity script.txt files populated successfully!")
