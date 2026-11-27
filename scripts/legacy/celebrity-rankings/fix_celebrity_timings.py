import os
import json

base_src = r'C:\Users\myoun\Desktop\codex-videogen\remotion\src'

celebrities = [
    {"slug": "tom_cruise"},
    {"slug": "angelina_jolie"},
    {"slug": "patrick_bateman"},
    {"slug": "tony_stark"},
    {"slug": "captain_america"},
    {"slug": "thor"},
    {"slug": "black_widow"},
    {"slug": "spider_man"},
    {"slug": "thomas_shelby"},
    {"slug": "superman"},
]

for celeb in celebrities:
    p = os.path.join(base_src, f"{celeb['slug']}RankingTiming.json")
    if not os.path.exists(p):
        print(f"File not found: {p}")
        continue
    
    with open(p, 'r', encoding='utf-8') as f:
        data = json.load(f)
    
    scenes = data.get('scenes', [])
    for sc in scenes:
        # 1. Map start/end to startFrame/endFrame
        if 'start' in sc and 'startFrame' not in sc:
            sc['startFrame'] = sc['start']
        if 'end' in sc and 'endFrame' not in sc:
            sc['endFrame'] = sc['end']
            
        # 2. Add image and prevImage
        if sc['id'] == 'hook':
            sc['image'] = 'tier_d.png'
        elif sc['id'] == 'item_tier_c':
            sc['image'] = 'tier_c.png'
            sc['prevImage'] = 'tier_d.png'
            if 'wipe' in sc:
                sc['cardDrop'] = {'tier': 'C', 'start': sc['wipe']['end'] - 3, 'end': sc['wipe']['end'] + 21}
        elif sc['id'] == 'item_tier_b':
            sc['image'] = 'tier_b.png'
            sc['prevImage'] = 'tier_c.png'
            if 'wipe' in sc:
                sc['cardDrop'] = {'tier': 'B', 'start': sc['wipe']['end'] - 3, 'end': sc['wipe']['end'] + 21}
        elif sc['id'] == 'item_tier_a':
            sc['image'] = 'tier_a.png'
            sc['prevImage'] = 'tier_b.png'
            if 'wipe' in sc:
                sc['cardDrop'] = {'tier': 'A', 'start': sc['wipe']['end'] - 3, 'end': sc['wipe']['end'] + 21}
        elif sc['id'] == 'item_tier_s':
            sc['image'] = 'tier_s.png'
            sc['prevImage'] = 'tier_a.png'
            if 'wipe' in sc:
                sc['cardDrop'] = {'tier': 'S', 'start': sc['wipe']['end'] - 3, 'end': sc['wipe']['end'] + 21}
        elif sc['id'] in ('outro_cta', 'cta'):
            sc['id'] = 'cta'
            
    with open(p, 'w', encoding='utf-8') as f:
        json.dump(data, f, indent=2)
    print(f"Fixed timing schema for {celeb['slug']}")

print("All 10 celebrity timing files successfully converted to match JohnModel schema!")
