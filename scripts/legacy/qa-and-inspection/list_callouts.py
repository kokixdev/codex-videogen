import json
import os

base = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src'
files = ['johnRankingTiming.json', 'leonardoRankingTiming.json', 'marlonStreamerTiming.json']

for fname in files:
    print('==============================')
    print(fname)
    print('==============================')
    p = os.path.join(base, fname)
    with open(p, 'r', encoding='utf-8') as f:
        d = json.load(f)
    for s in d['scenes']:
        if 'callouts' in s:
            for c in s['callouts']:
                t_str = c['text'].replace('\n', ' ')
                print(f"{s['id']:12} | {t_str:28} | target: {c['target']} | label: {c['label']}")
