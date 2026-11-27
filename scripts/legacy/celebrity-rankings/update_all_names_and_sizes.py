import os
import re
import shutil

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_SRC = os.path.join(BASE_DIR, "remotion", "src")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")

ROSTER = [
    {"id": "john-model", "name": "MARLON", "sub": "AI MODEL GLOWUP", "comp": "JohnModelRankingVideo", "folder": "video 1"},
    {"id": "leonardo-model", "name": "LEONARDO DICAPRIO", "sub": "90s AESTHETIC", "comp": "LeonardoModelRankingVideo", "folder": "video 2"},
    {"id": "marlon-streamer", "name": "MARLON", "sub": "RED CARPET MOGGER", "comp": "MarlonStreamerRankingVideo", "folder": "video 3"},
    {"id": "tom-cruise", "name": "TOM CRUISE", "sub": "ACTION MOGGER", "comp": "TomCruiseRankingVideo", "folder": "video 4 - tom cruise"},
    {"id": "angelina-jolie", "name": "ANGELINA JOLIE", "sub": "SUPERMODEL QUEEN", "comp": "AngelinaJolieRankingVideo", "folder": "video 5 - angelina jolie"},
    {"id": "patrick-bateman", "name": "PATRICK BATEMAN", "sub": "WALL STREET MOGGER", "comp": "PatrickBatemanRankingVideo", "folder": "video 6 - patrick bateman"},
    {"id": "tony-stark", "name": "TONY STARK", "sub": "BILLIONAIRE MOGGER", "comp": "TonyStarkRankingVideo", "folder": "video 7 - tony stark"},
    {"id": "captain-america", "name": "STEVE ROGERS", "sub": "SUPER-SOLDIER MOGGER", "comp": "CaptainAmericaRankingVideo", "folder": "video 8 - captain america"},
    {"id": "thor", "name": "THOR ODINSON", "sub": "ASGARDIAN MOGGER", "comp": "ThorRankingVideo", "folder": "video 9 - thor"},
    {"id": "black-widow", "name": "NATASHA ROMANOFF", "sub": "AVENGER SIREN", "comp": "BlackWidowRankingVideo", "folder": "video 10 - black widow"},
    {"id": "spider-man", "name": "PETER PARKER", "sub": "BRITISH MOGGER", "comp": "SpiderManRankingVideo", "folder": "video 11 - spider man"},
    {"id": "thomas-shelby", "name": "THOMAS SHELBY", "sub": "PEAKY BLINDERS", "comp": "ThomasShelbyRankingVideo", "folder": "video 12 - thomas shelby"},
    {"id": "superman", "name": "CLARK KENT", "sub": "SUPERMAN MOGGER", "comp": "SupermanRankingVideo", "folder": "video 13 - superman"},
    {"id": "bruce-banner", "name": "BRUCE BANNER", "sub": "GAMMA GIGACHAD", "comp": "BruceBannerRankingVideo", "folder": "video 14 - bruce banner"},
    {"id": "loki", "name": "LOKI LAUFEYSON", "sub": "ASGARDIAN TRICKSTER", "comp": "LokiRankingVideo", "folder": "video 15 - loki"},
    {"id": "doctor-strange", "name": "STEPHEN STRANGE", "sub": "SORCERER SUPREME", "comp": "DoctorStrangeRankingVideo", "folder": "video 16 - doctor strange"},
    {"id": "thanos", "name": "THANOS", "sub": "COSMIC TITAN", "comp": "ThanosRankingVideo", "folder": "video 17 - thanos"},
    {"id": "brad-pitt", "name": "BRAD PITT", "sub": "CHAOS MOGGER", "comp": "BradPittRankingVideo", "folder": "video 18 - brad pitt"},
    {"id": "ryan-gosling", "name": "RYAN GOSLING", "sub": "LITERALLY ME", "comp": "RyanGoslingRankingVideo", "folder": "video 19 - ryan gosling"},
    {"id": "keanu-reeves", "name": "KEANU REEVES", "sub": "BABA YAGA MOGGER", "comp": "KeanuReevesRankingVideo", "folder": "video 20 - keanu reeves"},
    {"id": "timothee-chalamet", "name": "TIMOTHÉE CHALAMET", "sub": "DESERT MESSIAH", "comp": "TimotheeChalametRankingVideo", "folder": "video 21 - timothee chalamet"},
    {"id": "margot-robbie", "name": "MARGOT ROBBIE", "sub": "BARBIE QUEEN", "comp": "MargotRobbieRankingVideo", "folder": "video 22 - margot robbie"},
    {"id": "johnny-depp", "name": "JOHNNY DEPP", "sub": "PIRATE LORD", "comp": "JohnnyDeppRankingVideo", "folder": "video 23 - johnny depp"},
    {"id": "zendaya", "name": "ZENDAYA", "sub": "FASHION APEX", "comp": "ZendayaRankingVideo", "folder": "video 24 - zendaya"},
    {"id": "matthew-mcconaughey", "name": "MATTHEW MCCONAUGHEY", "sub": "INTERSTELLAR MOGGER", "comp": "MatthewMcconaugheyRankingVideo", "folder": "video 25 - matthew mcconaughey"},
    {"id": "heath-ledger", "name": "HEATH LEDGER", "sub": "AGENT OF CHAOS", "comp": "HeathLedgerRankingVideo", "folder": "video 26 - heath ledger"},
    {"id": "robert-pattinson", "name": "ROBERT PATTINSON", "sub": "SHADOW VIGILANTE", "comp": "RobertPattinsonRankingVideo", "folder": "video 27 - robert pattinson"},
    {"id": "tom", "name": "TOM THE CAT", "sub": "FELINE PREDATOR", "comp": "TomRankingVideo", "folder": "video 28 - tom"},
    {"id": "jerry", "name": "JERRY THE MOUSE", "sub": "CHEESE APEX", "comp": "JerryRankingVideo", "folder": "video 29 - jerry"},
    {"id": "winnie-the-pooh", "name": "WINNIE THE POOH", "sub": "HONEY GIGACHAD", "comp": "WinnieThePoohRankingVideo", "folder": "video 30 - winnie the pooh"},
    {"id": "shrek", "name": "SHREK", "sub": "SWAMP GIGACHAD", "comp": "ShrekRankingVideo", "folder": "video 31 - shrek"},
    {"id": "spongebob", "name": "SPONGEBOB", "sub": "BIKINI BOTTOM APEX", "comp": "SpongebobRankingVideo", "folder": "video 32 - spongebob"},
    {"id": "squidward", "name": "HANDSOME SQUIDWARD", "sub": "HANDSOME OCTOPUS", "comp": "SquidwardRankingVideo", "folder": "video 33 - squidward"},
    {"id": "buzz-lightyear", "name": "BUZZ LIGHTYEAR", "sub": "STAR COMMAND MOGGER", "comp": "BuzzLightyearRankingVideo", "folder": "video 34 - buzz lightyear"},
    {"id": "peter-griffin", "name": "PETER GRIFFIN", "sub": "QUAHOG GIGACHAD", "comp": "PeterGriffinRankingVideo", "folder": "video 35 - peter griffin"},
    {"id": "homer-simpson", "name": "HOMER SIMPSON", "sub": "SPRINGFIELD APEX", "comp": "HomerSimpsonRankingVideo", "folder": "video 36 - homer simpson"},
    {"id": "mario", "name": "SUPER MARIO", "sub": "ITALIAN MOGGER", "comp": "MarioRankingVideo", "folder": "video 37 - mario"},
    {"id": "sonic", "name": "SONIC THE HEDGEHOG", "sub": "HYPERSONIC MOGGER", "comp": "SonicRankingVideo", "folder": "video 38 - sonic"},
    {"id": "megamind", "name": "MEGAMIND", "sub": "COSMIC MOGGER", "comp": "MegamindRankingVideo", "folder": "video 39 - megamind"},
    {"id": "the-grinch", "name": "THE GRINCH", "sub": "WHOVILLE MOGGER", "comp": "TheGrinchRankingVideo", "folder": "video 40 - the grinch"},
]

NEW_SUBTITLE_TEMPLATE = """          {{/* Subtitle Info below Tier List */}}
          {{!isSummary && (
            <div style={{{{marginTop: 18, textAlign: 'left'}}}}>
              <div
                style={{{{
                  color: '#ffffff',
                  fontSize: 24,
                  fontWeight: 900,
                  letterSpacing: '2px',
                  lineHeight: 1.15,
                  textShadow: '0 2px 8px rgba(0,0,0,0.7)',
                }}}}
              >
                {name}
              </div>
              <div
                style={{{{
                  color: 'rgba(255, 255, 255, 0.75)',
                  fontSize: 15,
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  marginTop: 4,
                  textShadow: '0 2px 6px rgba(0,0,0,0.6)',
                }}}}
              >
                {sub}
              </div>
            </div>
          )}}"""

def update_tsx_content(content, name, sub):
    # Regex to find the entire subtitle block
    pattern = r'\{/\* Subtitle Info below Tier List \*/\}\s*\{!isSummary && \(\s*<div style=\{\{marginTop: \d+, textAlign: \'left\'\}\}>[\s\S]*?</div>\s*\)\}'
    replacement = NEW_SUBTITLE_TEMPLATE.format(name=name, sub=sub)
    new_content, count = re.subn(pattern, replacement, content)
    return new_content, count

def process():
    print("Processing all 40 characters for enlarged name & canonical role...")
    updated_src = 0
    updated_archive = 0

    for item in ROSTER:
        c_id = item["id"]
        c_name = item["name"]
        c_sub = item["sub"]
        c_comp = item["comp"]
        c_folder = item["folder"]

        # 1. Update remotion/src/<comp>.tsx
        src_path = os.path.join(REMOTION_SRC, f"{c_comp}.tsx")
        if os.path.exists(src_path):
            with open(src_path, "r", encoding="utf-8") as f:
                content = f.read()
            new_content, count = update_tsx_content(content, c_name, c_sub)
            if count > 0:
                with open(src_path, "w", encoding="utf-8") as f:
                    f.write(new_content)
                updated_src += 1
                # print(f"[SRC OK] {c_comp}.tsx -> {c_name} | {c_sub}")
            else:
                print(f"[SRC NO MATCH] {c_comp}.tsx")
        else:
            print(f"[SRC MISSING] {src_path}")

        # 2. Update archive directory Composition.tsx
        archive_dir = os.path.join(ARCHIVE_BASE, c_folder)
        os.makedirs(archive_dir, exist_ok=True)
        archive_tsx = os.path.join(archive_dir, "Composition.tsx")

        if os.path.exists(archive_tsx):
            with open(archive_tsx, "r", encoding="utf-8") as f:
                content = f.read()
            new_content, count = update_tsx_content(content, c_name, c_sub)
            if count > 0:
                with open(archive_tsx, "w", encoding="utf-8") as f:
                    f.write(new_content)
                updated_archive += 1
            else:
                # If regex didn't match, copy from the freshly updated remotion/src
                shutil.copy2(src_path, archive_tsx)
                updated_archive += 1
        else:
            # Copy from remotion/src
            if os.path.exists(src_path):
                shutil.copy2(src_path, archive_tsx)
                updated_archive += 1

    print(f"\nDone! Updated {updated_src}/40 in remotion/src and {updated_archive}/40 in archive directories.")

if __name__ == "__main__":
    process()
