import os
import re

SRC_DIR = r"C:\Users\myoun\Desktop\codex-videogen\remotion\src"

CELEB_NAMES = {
    "TomCruiseRankingVideo.tsx": ("TOM CRUISE", "ACTION MOGGER"),
    "AngelinaJolieRankingVideo.tsx": ("ANGELINA JOLIE", "SUPERMODEL QUEEN"),
    "PatrickBatemanRankingVideo.tsx": ("PATRICK BATEMAN", "WALL STREET MOGGER"),
    "TonyStarkRankingVideo.tsx": ("TONY STARK", "BILLIONAIRE MOGGER"),
    "CaptainAmericaRankingVideo.tsx": ("STEVE ROGERS", "SUPER-SOLDIER MOGGER"),
    "ThorRankingVideo.tsx": ("THOR", "ASGARDIAN MOGGER"),
    "BlackWidowRankingVideo.tsx": ("NATASHA ROMANOFF", "AVENGER SIREN"),
    "SpiderManRankingVideo.tsx": ("PETER PARKER", "BRITISH MOGGER"),
    "ThomasShelbyRankingVideo.tsx": ("THOMAS SHELBY", "PEAKY BLINDERS"),
    "SupermanRankingVideo.tsx": ("CLARK KENT", "SUPERMAN MOGGER"),
    "JohnModelRankingVideo.tsx": ("MARLON", "AI MODEL"),
    "LeonardoModelRankingVideo.tsx": ("LEONARDO", "90s AESTHETIC"),
    "MarlonStreamerRankingVideo.tsx": ("MARLON", "RED CARPET MOGGER"),
}

for filename, (char_name, subtitle) in CELEB_NAMES.items():
    filepath = os.path.join(SRC_DIR, filename)
    if not os.path.exists(filepath):
        print(f"Skipping {filename} (not found)")
        continue
    
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()

    # 1. Update Model Name and Subtitle below Ranking Cards
    # Find MARLON and MODEL TRANSFORMATION
    content = re.sub(
        r'<div[^>]*>\s*MARLON\s*</div>\s*<div[^>]*>\s*MODEL TRANSFORMATION\s*</div>',
        f'<div style={{{{color: "#ffffff", fontSize: 18, fontWeight: 800, letterSpacing: "2px", textShadow: "0 2px 6px rgba(0,0,0,0.5)"}}}}>{char_name}</div>\n              <div style={{{{color: "rgba(255, 255, 255, 0.7)", fontSize: 13, fontWeight: 600, letterSpacing: "1.5px", marginTop: 2}}}}>{subtitle}</div>',
        content
    )

    # 2. Fix Callout obstruction behind left 5 ranking cards:
    # Look for const boxX = c.label.x; const boxY = c.label.y;
    callout_search = """          const targetX = c.target.x;
          const targetY = c.target.y;
          const boxX = c.label.x;
          const boxY = c.label.y;

          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;"""

    callout_replace = """          const targetX = c.target.x;
          const targetY = c.target.y;
          const rawBoxX = c.label.x;
          const rawBoxY = c.label.y;

          // Guard: Never allow callouts to sit behind the left 5 ranking cards (x: 0-380, y: 220-750)
          const isBehindLeftCards = rawBoxX < 380 && rawBoxY < 750;
          const boxX = isBehindLeftCards ? 780 : rawBoxX;
          const boxY = isBehindLeftCards ? Math.max(rawBoxY, 320) : rawBoxY;

          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;"""

    if callout_search in content:
        content = content.replace(callout_search, callout_replace)
    else:
        # Regex replacement if whitespace slightly differs
        content = re.sub(
            r'const targetX = c\.target\.x;\s*const targetY = c\.target\.y;\s*const boxX = c\.label\.x;\s*const boxY = c\.label\.y;\s*const isBoxOnRight = boxX > targetX;\s*const boxHeight = c\.text\.includes\(\'\\n\'\) \? 74 : 52;\s*const boxWidth = 220;\s*const lineStartX = isBoxOnRight \? boxX : boxX \+ boxWidth;\s*const lineStartY = boxY \+ boxHeight / 2;',
            callout_replace,
            content
        )

    # Increase Callout zIndex to 35 so it never sits behind other graphic layers
    content = re.sub(r'zIndex:\s*25,(\s*\}\}\s*>\s*<svg)', r'zIndex: 35,\1', content)

    # 3. Fix Subtitle {w.text} -> {w.word || w.text} and word spacing margin
    content = content.replace("margin: '0 7px'", "margin: '0 12px'")
    content = re.sub(
        r'<span\b([^>]*)>\s*\{w\.text\}\s*</span>',
        r'<span\1>{w.word || w.text}</span>',
        content
    )

    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)

    print(f"Updated {filename}: Model Name -> {char_name}, Callout Safe-Routing -> OK, Subtitles -> OK")

print("\nAll ranking video components updated successfully!")
