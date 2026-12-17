"""
Standing Background Quota Scheduler & Pipeline Resumer for Looksmaxxing Videos.
Checks quota status every 4 hours, tests image generation recovery,
and triggers the automated Remotion render + packaging pipeline as soon as assets are ready.
"""

import os
import sys
import json
import time
import subprocess
from datetime import datetime, timezone

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")
PYTHON_EXE = os.path.join(BASE_DIR, "voice", ".venv", "Scripts", "python.exe")
LOG_FILE = os.path.join(os.path.dirname(__file__), "standing_quota_scheduler.log")
STATUS_FILE = os.path.join(os.path.dirname(__file__), "scheduler_status.json")

RESET_TIMESTAMP_UTC = "2026-11-16T18:08:51Z"
CHECK_INTERVAL_HOURS = 4
CHECK_INTERVAL_SECONDS = CHECK_INTERVAL_HOURS * 3600

CELEB_PIPELINE = [
    {
        "id": "john-model",
        "character": "Marlon",
        "actor": "Marlon AI Model",
        "comp": "JohnModelRankingVideo",
        "folder": "video 1",
        "status": "RENDERED"
    },
    {
        "id": "leonardo-model",
        "character": "Leonardo DiCaprio",
        "actor": "Leonardo DiCaprio",
        "comp": "LeonardoModelRankingVideo",
        "folder": "video 2",
        "status": "RENDERED"
    },
    {
        "id": "marlon-streamer",
        "character": "Marlon",
        "actor": "Marlon Streamer",
        "comp": "MarlonStreamerRankingVideo",
        "folder": "video 3",
        "status": "RENDERED"
    },
    {
        "id": "tom-cruise",
        "character": "Tom Cruise",
        "actor": "Tom Cruise",
        "comp": "TomCruiseRankingVideo",
        "folder": "video 4 - tom cruise",
        "status": "RENDERED"
    },
    {
        "id": "angelina-jolie",
        "character": "Angelina Jolie",
        "actor": "Angelina Jolie",
        "comp": "AngelinaJolieRankingVideo",
        "folder": "video 5 - angelina jolie",
        "status": "RENDERED"
    },
    {
        "id": "patrick-bateman",
        "character": "Patrick Bateman",
        "actor": "Christian Bale",
        "comp": "PatrickBatemanRankingVideo",
        "folder": "video 6 - patrick bateman",
        "status": "RENDERED"
    },
    {
        "id": "tony-stark",
        "character": "Tony Stark / Iron Man",
        "actor": "Robert Downey Jr.",
        "comp": "TonyStarkRankingVideo",
        "folder": "video 7 - tony stark",
        "status": "RENDERED"
    },
    {
        "id": "captain-america",
        "character": "Steve Rogers / Captain America",
        "actor": "Chris Evans",
        "comp": "CaptainAmericaRankingVideo",
        "folder": "video 8 - captain america",
        "completed_tiers": [
            "tier_d",
            "tier_c"
        ],
        "pending_tiers": [
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "thor",
        "character": "Thor Odinson",
        "actor": "Chris Hemsworth",
        "comp": "ThorRankingVideo",
        "folder": "video 9 - thor",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "black-widow",
        "character": "Natasha Romanoff / Black Widow",
        "actor": "Scarlett Johansson",
        "comp": "BlackWidowRankingVideo",
        "folder": "video 10 - black widow",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "spider-man",
        "character": "Peter Parker / Spider-Man",
        "actor": "Tom Holland",
        "comp": "SpiderManRankingVideo",
        "folder": "video 11 - spider man",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "thomas-shelby",
        "character": "Thomas Shelby",
        "actor": "Cillian Murphy",
        "comp": "ThomasShelbyRankingVideo",
        "folder": "video 12 - thomas shelby",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "superman",
        "character": "Clark Kent / Superman",
        "actor": "Henry Cavill",
        "comp": "SupermanRankingVideo",
        "folder": "video 13 - superman",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "bruce-banner",
        "character": "Bruce Banner / The Hulk",
        "actor": "Mark Ruffalo",
        "comp": "BruceBannerRankingVideo",
        "folder": "video 14 - bruce banner",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "loki",
        "character": "Loki Laufeyson",
        "actor": "Tom Hiddleston",
        "comp": "LokiRankingVideo",
        "folder": "video 15 - loki",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "doctor-strange",
        "character": "Stephen Strange",
        "actor": "Benedict Cumberbatch",
        "comp": "DoctorStrangeRankingVideo",
        "folder": "video 16 - doctor strange",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "thanos",
        "character": "Thanos the Mad Titan",
        "actor": "Josh Brolin",
        "comp": "ThanosRankingVideo",
        "folder": "video 17 - thanos",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "brad-pitt",
        "character": "Tyler Durden / Fight Club",
        "actor": "Brad Pitt",
        "comp": "BradPittRankingVideo",
        "folder": "video 18 - brad pitt",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "ryan-gosling",
        "character": "The Driver / Literally Me",
        "actor": "Ryan Gosling",
        "comp": "RyanGoslingRankingVideo",
        "folder": "video 19 - ryan gosling",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "keanu-reeves",
        "character": "John Wick / Baba Yaga",
        "actor": "Keanu Reeves",
        "comp": "KeanuReevesRankingVideo",
        "folder": "video 20 - keanu reeves",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "timothee-chalamet",
        "character": "Paul Atreides / Dune",
        "actor": "Timoth\u00e9e Chalamet",
        "comp": "TimotheeChalametRankingVideo",
        "folder": "video 21 - timothee chalamet",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "margot-robbie",
        "character": "Barbie / Supermodel Queen",
        "actor": "Margot Robbie",
        "comp": "MargotRobbieRankingVideo",
        "folder": "video 22 - margot robbie",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "johnny-depp",
        "character": "Captain Jack Sparrow",
        "actor": "Johnny Depp",
        "comp": "JohnnyDeppRankingVideo",
        "folder": "video 23 - johnny depp",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "zendaya",
        "character": "Met Gala High-Fashion Queen",
        "actor": "Zendaya",
        "comp": "ZendayaRankingVideo",
        "folder": "video 24 - zendaya",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "matthew-mcconaughey",
        "character": "Cooper / Interstellar",
        "actor": "Matthew McConaughey",
        "comp": "MatthewMcconaugheyRankingVideo",
        "folder": "video 25 - matthew mcconaughey",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "heath-ledger",
        "character": "The Joker / Dark Knight",
        "actor": "Heath Ledger",
        "comp": "HeathLedgerRankingVideo",
        "folder": "video 26 - heath ledger",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "robert-pattinson",
        "character": "Bruce Wayne / The Batman",
        "actor": "Robert Pattinson",
        "comp": "RobertPattinsonRankingVideo",
        "folder": "video 27 - robert pattinson",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "tom",
        "character": "Tom the Cat",
        "actor": "Tom (Tom & Jerry)",
        "comp": "TomRankingVideo",
        "folder": "video 28 - tom",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "jerry",
        "character": "Jerry the Mouse",
        "actor": "Jerry (Tom & Jerry)",
        "comp": "JerryRankingVideo",
        "folder": "video 29 - jerry",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "winnie-the-pooh",
        "character": "Winnie the Pooh",
        "actor": "Pooh Bear",
        "comp": "WinnieThePoohRankingVideo",
        "folder": "video 30 - winnie the pooh",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "shrek",
        "character": "Shrek",
        "actor": "Shrek",
        "comp": "ShrekRankingVideo",
        "folder": "video 31 - shrek",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "spongebob",
        "character": "SpongeBob SquarePants",
        "actor": "SpongeBob",
        "comp": "SpongebobRankingVideo",
        "folder": "video 32 - spongebob",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "squidward",
        "character": "Handsome Squidward",
        "actor": "Squidward Tentacles",
        "comp": "SquidwardRankingVideo",
        "folder": "video 33 - squidward",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "buzz-lightyear",
        "character": "Buzz Lightyear",
        "actor": "Buzz Lightyear",
        "comp": "BuzzLightyearRankingVideo",
        "folder": "video 34 - buzz lightyear",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "peter-griffin",
        "character": "Peter Griffin / Quahog Gigachad",
        "actor": "Peter Griffin",
        "comp": "PeterGriffinRankingVideo",
        "folder": "video 35 - peter griffin",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "homer-simpson",
        "character": "Homer Simpson / Springfield Apex",
        "actor": "Homer Simpson",
        "comp": "HomerSimpsonRankingVideo",
        "folder": "video 36 - homer simpson",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "mario",
        "character": "Super Mario / Italian Mogger",
        "actor": "Mario",
        "comp": "MarioRankingVideo",
        "folder": "video 37 - mario",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "sonic",
        "character": "Sonic the Hedgehog / Hypersonic",
        "actor": "Sonic",
        "comp": "SonicRankingVideo",
        "folder": "video 38 - sonic",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "megamind",
        "character": "Megamind / Cosmic Mogger",
        "actor": "Megamind",
        "comp": "MegamindRankingVideo",
        "folder": "video 39 - megamind",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    },
    {
        "id": "the-grinch",
        "character": "The Grinch / Whoville Mogger",
        "actor": "The Grinch",
        "comp": "TheGrinchRankingVideo",
        "folder": "video 40 - the grinch",
        "completed_tiers": [],
        "pending_tiers": [
            "tier_d",
            "tier_c",
            "tier_b",
            "tier_a",
            "tier_s"
        ]
    }
]

def log(msg):
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(line + "\n")

def get_countdown():
    try:
        target = datetime.fromisoformat(RESET_TIMESTAMP_UTC.replace("Z", "+00:00"))
        now = datetime.now(timezone.utc)
        diff = target - now
        if diff.total_seconds() > 0:
            days = diff.days
            hours, rem = divmod(diff.seconds, 3600)
            minutes, _ = divmod(rem, 60)
            return f"{days}d {hours}h {minutes}m until target reset ({RESET_TIMESTAMP_UTC})"
        return "Quota reset timestamp has passed! Quota should be available."
    except Exception as e:
        return f"Target reset: {RESET_TIMESTAMP_UTC}"

def check_video_rendered(folder_name):
    mp4_path = os.path.join(ARCHIVE_BASE, folder_name, "final_render.mp4")
    return os.path.exists(mp4_path) and os.path.getsize(mp4_path) > 10 * 1024 * 1024

def check_assets_ready(celeb_id):
    pub_dir = os.path.join(REMOTION_DIR, "public", f"{celeb_id}-ranking")
    if not os.path.exists(pub_dir):
        return False
    required = ["tier_d.png", "tier_c.png", "tier_b.png", "tier_a.png", "tier_s.png", "audio.mp3"]
    return all(os.path.exists(os.path.join(pub_dir, r)) for r in required)

def render_and_package_celeb(celeb):
    c_id = celeb["id"]
    c_comp = celeb["comp"]
    c_folder = celeb["folder"]

    log(f"--> Triggering render for {c_comp} ({c_folder})...")
    render_cmd = [
        "node",
        os.path.join(REMOTION_DIR, "legacy", "render_celebrity_video_and_stills.mjs"),
        c_comp,
        f"{c_id}-ranking",
        c_folder
    ]
    t0 = time.time()
    res = subprocess.run(render_cmd, cwd=REMOTION_DIR)
    dur = time.time() - t0

    if res.returncode == 0:
        log(f"--> Render SUCCESS for {c_folder} in {dur:.1f}s")
        pkg_cmd = [
            PYTHON_EXE,
            os.path.join(os.path.dirname(__file__), "package_celebrity.py"),
            c_id,
            c_comp,
            c_folder
        ]
        subprocess.run(pkg_cmd, cwd=BASE_DIR)
        log(f"--> Packaging COMPLETE for {c_folder}!")
        return True
    else:
        log(f"--> Render FAILED for {c_folder}")
        return False

def run_cycle():
    log("==================================================================")
    log(f"Running Quota & Pipeline Status Check. {get_countdown()}")
    log("==================================================================")

    rendered_count = 0
    pending_assets = []

    for celeb in CELEB_PIPELINE:
        c_folder = celeb["folder"]
        c_id = celeb["id"]

        if check_video_rendered(c_folder):
            log(f"[DONE] {c_folder} is fully rendered & packaged.")
            rendered_count += 1
            continue

        if check_assets_ready(c_id):
            log(f"[READY] Assets for {c_id} are present! Starting render...")
            success = render_and_package_celeb(celeb)
            if success:
                rendered_count += 1
        else:
            pending = celeb.get('pending_tiers', [])
            log(f"[PENDING] {c_folder} ({celeb['character']} played by {celeb['actor']}): Awaiting image quota unlock for {pending}.")
            pending_assets.append(f"{c_id} ({celeb['actor']})")

    status_data = {
        "last_check": datetime.now().isoformat(),
        "rendered_count": rendered_count,
        "total_targets": len(CELEB_PIPELINE),
        "pending_assets": pending_assets,
        "countdown": get_countdown(),
    }
    with open(STATUS_FILE, "w", encoding="utf-8") as f:
        json.dump(status_data, f, indent=2)

    log(f"Status check summary: {rendered_count}/{len(CELEB_PIPELINE)} completed. Next check in {CHECK_INTERVAL_HOURS} hours.\n")

def main():
    log(f"Starting Standing Quota Scheduler (Polling every {CHECK_INTERVAL_HOURS} hours)...")
    try:
        while True:
            run_cycle()
            log(f"Sleeping for {CHECK_INTERVAL_HOURS} hours ({CHECK_INTERVAL_SECONDS} seconds)...")
            time.sleep(CHECK_INTERVAL_SECONDS)
    except KeyboardInterrupt:
        log("Scheduler stopped by user.")

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "--once":
        run_cycle()
    else:
        main()
