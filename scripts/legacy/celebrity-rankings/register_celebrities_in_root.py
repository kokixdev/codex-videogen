import os
import json

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
remotion_src = os.path.join(base_dir, "remotion", "src")
root_tsx_path = os.path.join(remotion_src, "Root.tsx")

celebrities = [
    {"id": "tom-cruise", "name": "Tom Cruise", "slug": "tom_cruise", "comp": "TomCruiseRankingVideo"},
    {"id": "angelina-jolie", "name": "Angelina Jolie", "slug": "angelina_jolie", "comp": "AngelinaJolieRankingVideo"},
    {"id": "patrick-bateman", "name": "Patrick Bateman", "slug": "patrick_bateman", "comp": "PatrickBatemanRankingVideo"},
    {"id": "tony-stark", "name": "Tony Stark", "slug": "tony_stark", "comp": "TonyStarkRankingVideo"},
    {"id": "captain-america", "name": "Captain America", "slug": "captain_america", "comp": "CaptainAmericaRankingVideo"},
    {"id": "thor", "name": "Thor", "slug": "thor", "comp": "ThorRankingVideo"},
    {"id": "black-widow", "name": "Black Widow", "slug": "black_widow", "comp": "BlackWidowRankingVideo"},
    {"id": "spider-man", "name": "Spider-Man", "slug": "spider_man", "comp": "SpiderManRankingVideo"},
    {"id": "thomas-shelby", "name": "Thomas Shelby", "slug": "thomas_shelby", "comp": "ThomasShelbyRankingVideo"},
    {"id": "superman", "name": "Superman", "slug": "superman", "comp": "SupermanRankingVideo"},
]

with open(root_tsx_path, "r", encoding="utf-8") as f:
    root_code = f.read()

# 1. Add imports if not present
new_imports = []
for c in celebrities:
    imp = f"import {{{c['comp']}}} from './{c['comp']}';"
    if imp not in root_code:
        new_imports.append(imp)

if new_imports:
    marker = "import {MarlonStreamerRankingVideo} from './MarlonStreamerRankingVideo';"
    root_code = root_code.replace(marker, marker + "\n" + "\n".join(new_imports))

# 2. Add Composition tags
new_comps = []
for c in celebrities:
    timing_file = os.path.join(remotion_src, f"{c['slug']}RankingTiming.json")
    if os.path.exists(timing_file):
        with open(timing_file, "r", encoding="utf-8") as tf:
            td = json.load(tf)
        frames = td.get("totalFrames", 2500)
    else:
        frames = 2500
    comp_tag = f'    <Composition id="{c["comp"]}" component={{{c["comp"]}}} durationInFrames={{{frames}}} fps={{30}} width={{1080}} height={{1920}} />'
    if f'id="{c["comp"]}"' not in root_code:
        new_comps.append(comp_tag)

if new_comps:
    comp_marker = '<Composition id="MarlonStreamerRankingVideo" component={MarlonStreamerRankingVideo} durationInFrames={2560} fps={30} width={1080} height={1920} />'
    root_code = root_code.replace(comp_marker, comp_marker + "\n" + "\n".join(new_comps))

with open(root_tsx_path, "w", encoding="utf-8") as f:
    f.write(root_code)

print("Registered all 10 celebrity compositions in Root.tsx successfully!")
