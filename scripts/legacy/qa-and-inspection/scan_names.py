import os
import re

base_dir = r"C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank"

for folder in sorted(os.listdir(base_dir)):
    tsx_path = os.path.join(base_dir, folder, "Composition.tsx")
    if os.path.exists(tsx_path):
        with open(tsx_path, "r", encoding="utf-8") as f:
            content = f.read()
        
        # Look for the section below tier list
        # e.g. <div style={{color: "#ffffff", fontSize: ..., fontWeight: 800 ...}}>NAME</div>
        match = re.search(r'\{/\* Subtitle Info below Tier List \*/\}\s*\{!isSummary && \(\s*<div style=\{\{marginTop: \d+, textAlign: \'left\'\}\}>\s*<div [^>]*>(.*?)</div>\s*<div [^>]*>(.*?)</div>', content)
        if match:
            print(f"{folder:30s} -> Name: '{match.group(1)}' | Subtitle: '{match.group(2)}'")
        else:
            # check alternate match
            alt = re.findall(r'<div style=\{\{color: [^}]+fontSize: (\d+)[^}]+\}\}>([^<]+)</div>', content)
            print(f"{folder:30s} -> ALT MATCHES: {alt}")
