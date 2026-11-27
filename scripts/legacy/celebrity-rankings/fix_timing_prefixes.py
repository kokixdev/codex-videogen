import json

files = [
    r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\doctor_strangeRankingTiming.json',
    r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 16 - doctor strange\timing.json',
    r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Ready to Post Videos\glowup-rank\video 16 - doctor strange\doctor_strangeRankingTiming.json',
]

for p in files:
    try:
        with open(p, 'r', encoding='utf-8') as f:
            content = f.read()
        fixed = content.replace('doctor-strange-ranking/', '')
        with open(p, 'w', encoding='utf-8') as f:
            f.write(fixed)
        print(f"Fixed {p}")
    except Exception as e:
        print(f"Error on {p}: {e}")
