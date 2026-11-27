import json

with open(r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\spider_manRankingCaptions.json', 'r', encoding='utf-8') as f:
    data = json.load(f)

for i, w in enumerate(data['words']):
    text = w['word'].lower()
    if any(k in text for k in ['step', 'one', 'two', 'three', 'finally', 'from', 'comment']):
        print(f"{i}: {w['word']} ({w['start']}s, frame {int(w['start']*30)})")
