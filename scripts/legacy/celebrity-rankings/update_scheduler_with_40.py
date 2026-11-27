"""
Update Standing Quota Scheduler with All 40 Characters & Celebrities.
"""

import os
import json
import re

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
SCHEDULER_PY = os.path.join(os.path.dirname(__file__), "standing_quota_scheduler.py")

ROSTER_40 = [
    # Already Rendered (Videos 1-7)
    {"id": "john-model", "character": "Marlon", "actor": "Marlon AI Model", "comp": "JohnModelRankingVideo", "folder": "video 1", "status": "RENDERED"},
    {"id": "leonardo-model", "character": "Leonardo DiCaprio", "actor": "Leonardo DiCaprio", "comp": "LeonardoModelRankingVideo", "folder": "video 2", "status": "RENDERED"},
    {"id": "marlon-streamer", "character": "Marlon", "actor": "Marlon Streamer", "comp": "MarlonStreamerRankingVideo", "folder": "video 3", "status": "RENDERED"},
    {"id": "tom-cruise", "character": "Tom Cruise", "actor": "Tom Cruise", "comp": "TomCruiseRankingVideo", "folder": "video 4 - tom cruise", "status": "RENDERED"},
    {"id": "angelina-jolie", "character": "Angelina Jolie", "actor": "Angelina Jolie", "comp": "AngelinaJolieRankingVideo", "folder": "video 5 - angelina jolie", "status": "RENDERED"},
    {"id": "patrick-bateman", "character": "Patrick Bateman", "actor": "Christian Bale", "comp": "PatrickBatemanRankingVideo", "folder": "video 6 - patrick bateman", "status": "RENDERED"},
    {"id": "tony-stark", "character": "Tony Stark / Iron Man", "actor": "Robert Downey Jr.", "comp": "TonyStarkRankingVideo", "folder": "video 7 - tony stark", "status": "RENDERED"},
    
    # Marvel Avengers & Cinematic Icons (Videos 8-17)
    {"id": "captain-america", "character": "Steve Rogers / Captain America", "actor": "Chris Evans", "comp": "CaptainAmericaRankingVideo", "folder": "video 8 - captain america", "completed_tiers": ["tier_d", "tier_c"], "pending_tiers": ["tier_b", "tier_a", "tier_s"]},
    {"id": "thor", "character": "Thor Odinson", "actor": "Chris Hemsworth", "comp": "ThorRankingVideo", "folder": "video 9 - thor", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "black-widow", "character": "Natasha Romanoff / Black Widow", "actor": "Scarlett Johansson", "comp": "BlackWidowRankingVideo", "folder": "video 10 - black widow", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "spider-man", "character": "Peter Parker / Spider-Man", "actor": "Tom Holland", "comp": "SpiderManRankingVideo", "folder": "video 11 - spider man", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "thomas-shelby", "character": "Thomas Shelby", "actor": "Cillian Murphy", "comp": "ThomasShelbyRankingVideo", "folder": "video 12 - thomas shelby", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "superman", "character": "Clark Kent / Superman", "actor": "Henry Cavill", "comp": "SupermanRankingVideo", "folder": "video 13 - superman", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "bruce-banner", "character": "Bruce Banner / The Hulk", "actor": "Mark Ruffalo", "comp": "BruceBannerRankingVideo", "folder": "video 14 - bruce banner", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "loki", "character": "Loki Laufeyson", "actor": "Tom Hiddleston", "comp": "LokiRankingVideo", "folder": "video 15 - loki", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "doctor-strange", "character": "Stephen Strange", "actor": "Benedict Cumberbatch", "comp": "DoctorStrangeRankingVideo", "folder": "video 16 - doctor strange", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "thanos", "character": "Thanos the Mad Titan", "actor": "Josh Brolin", "comp": "ThanosRankingVideo", "folder": "video 17 - thanos", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},

    # Hollywood Actors & Movie Obsession (Videos 18-27)
    {"id": "brad-pitt", "character": "Tyler Durden / Fight Club", "actor": "Brad Pitt", "comp": "BradPittRankingVideo", "folder": "video 18 - brad pitt", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "ryan-gosling", "character": "The Driver / Literally Me", "actor": "Ryan Gosling", "comp": "RyanGoslingRankingVideo", "folder": "video 19 - ryan gosling", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "keanu-reeves", "character": "John Wick / Baba Yaga", "actor": "Keanu Reeves", "comp": "KeanuReevesRankingVideo", "folder": "video 20 - keanu reeves", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "timothee-chalamet", "character": "Paul Atreides / Dune", "actor": "Timothée Chalamet", "comp": "TimotheeChalametRankingVideo", "folder": "video 21 - timothee chalamet", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "margot-robbie", "character": "Barbie / Supermodel Queen", "actor": "Margot Robbie", "comp": "MargotRobbieRankingVideo", "folder": "video 22 - margot robbie", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "johnny-depp", "character": "Captain Jack Sparrow", "actor": "Johnny Depp", "comp": "JohnnyDeppRankingVideo", "folder": "video 23 - johnny depp", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "zendaya", "character": "Met Gala High-Fashion Queen", "actor": "Zendaya", "comp": "ZendayaRankingVideo", "folder": "video 24 - zendaya", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "matthew-mcconaughey", "character": "Cooper / Interstellar", "actor": "Matthew McConaughey", "comp": "MatthewMcconaugheyRankingVideo", "folder": "video 25 - matthew mcconaughey", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "heath-ledger", "character": "The Joker / Dark Knight", "actor": "Heath Ledger", "comp": "HeathLedgerRankingVideo", "folder": "video 26 - heath ledger", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "robert-pattinson", "character": "Bruce Wayne / The Batman", "actor": "Robert Pattinson", "comp": "RobertPattinsonRankingVideo", "folder": "video 27 - robert pattinson", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},

    # Pop-Culture & Cartoon Icons with Viral Roasting Vernacular (Videos 28-40)
    {"id": "tom", "character": "Tom the Cat", "actor": "Tom (Tom & Jerry)", "comp": "TomRankingVideo", "folder": "video 28 - tom", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "jerry", "character": "Jerry the Mouse", "actor": "Jerry (Tom & Jerry)", "comp": "JerryRankingVideo", "folder": "video 29 - jerry", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "winnie-the-pooh", "character": "Winnie the Pooh", "actor": "Pooh Bear", "comp": "WinnieThePoohRankingVideo", "folder": "video 30 - winnie the pooh", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "shrek", "character": "Shrek", "actor": "Shrek", "comp": "ShrekRankingVideo", "folder": "video 31 - shrek", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "spongebob", "character": "SpongeBob SquarePants", "actor": "SpongeBob", "comp": "SpongebobRankingVideo", "folder": "video 32 - spongebob", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "squidward", "character": "Handsome Squidward", "actor": "Squidward Tentacles", "comp": "SquidwardRankingVideo", "folder": "video 33 - squidward", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "buzz-lightyear", "character": "Buzz Lightyear", "actor": "Buzz Lightyear", "comp": "BuzzLightyearRankingVideo", "folder": "video 34 - buzz lightyear", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "peter-griffin", "character": "Peter Griffin / Quahog Gigachad", "actor": "Peter Griffin", "comp": "PeterGriffinRankingVideo", "folder": "video 35 - peter griffin", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "homer-simpson", "character": "Homer Simpson / Springfield Apex", "actor": "Homer Simpson", "comp": "HomerSimpsonRankingVideo", "folder": "video 36 - homer simpson", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "mario", "character": "Super Mario / Italian Mogger", "actor": "Mario", "comp": "MarioRankingVideo", "folder": "video 37 - mario", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "sonic", "character": "Sonic the Hedgehog / Hypersonic", "actor": "Sonic", "comp": "SonicRankingVideo", "folder": "video 38 - sonic", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "megamind", "character": "Megamind / Cosmic Mogger", "actor": "Megamind", "comp": "MegamindRankingVideo", "folder": "video 39 - megamind", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
    {"id": "the-grinch", "character": "The Grinch / Whoville Mogger", "actor": "The Grinch", "comp": "TheGrinchRankingVideo", "folder": "video 40 - the grinch", "completed_tiers": [], "pending_tiers": ["tier_d", "tier_c", "tier_b", "tier_a", "tier_s"]},
]

with open(SCHEDULER_PY, "r", encoding="utf-8") as f:
    code = f.read()

# Replace CELEB_PIPELINE with full ROSTER_40
roster_repr = json.dumps(ROSTER_40, indent=4)
start_tag = "CELEB_PIPELINE = ["
end_tag = "def log(msg):"

start_idx = code.find(start_tag)
end_idx = code.find(end_tag)

if start_idx != -1 and end_idx != -1:
    new_code = code[:start_idx] + f"CELEB_PIPELINE = {roster_repr}\n\n" + code[end_idx:]
    with open(SCHEDULER_PY, "w", encoding="utf-8") as f:
        f.write(new_code)
    print(f"Successfully updated standing_quota_scheduler.py with all {len(ROSTER_40)} characters!")
else:
    print("Could not find markers in standing_quota_scheduler.py")

print(f"Updated standing_quota_scheduler.py with all {len(ROSTER_40)} characters!")
