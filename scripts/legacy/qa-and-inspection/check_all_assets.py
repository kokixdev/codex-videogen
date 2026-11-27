import os

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
celebs = [
    'tom-cruise',
    'angelina-jolie',
    'patrick-bateman',
    'tony-stark',
    'captain-america',
    'thor',
    'black-widow',
    'spider-man',
    'thomas-shelby',
    'superman'
]

print("=== CELEBRITY ASSET STATUS ===")
for c in celebs:
    p = os.path.join(base_dir, 'remotion', 'public', f'{c}-ranking')
    if os.path.exists(p):
        files = sorted(os.listdir(p))
        tiers = [f for f in files if f.startswith('tier_') and f.endswith('.png')]
        thumbs = [f for f in files if f.startswith('thumb_')]
        has_audio = 'audio.mp3' in files
        print(f"[{c}] Audio: {has_audio} | Tiers ({len(tiers)}): {tiers} | Thumbs ({len(thumbs)})")
    else:
        print(f"[{c}] Directory NOT FOUND")
