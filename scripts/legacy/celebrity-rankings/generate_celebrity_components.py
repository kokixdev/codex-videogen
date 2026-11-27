import os

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
remotion_src = os.path.join(base_dir, "remotion", "src")
root_tsx_path = os.path.join(remotion_src, "Root.tsx")

with open(os.path.join(remotion_src, "JohnModelRankingVideo.tsx"), "r", encoding="utf-8") as f:
    template = f.read()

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

for celeb in celebrities:
    comp_code = template
    comp_code = comp_code.replace("import timingData from './johnRankingTiming.json';", f"import timingData from './{celeb['slug']}RankingTiming.json';")
    comp_code = comp_code.replace("import captionsData from './johnRankingCaptions.json';", f"import captionsData from './{celeb['slug']}RankingCaptions.json';")
    comp_code = comp_code.replace("john-model-ranking/", f"{celeb['id']}-ranking/")
    comp_code = comp_code.replace("export const JohnModelRankingVideo: React.FC = () => {", f"export const {celeb['comp']}: React.FC = () => {{")
    
    out_path = os.path.join(remotion_src, f"{celeb['comp']}.tsx")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write(comp_code)
    print(f"Created {celeb['comp']}.tsx")

print("All 10 celebrity Remotion TSX components generated successfully!")
