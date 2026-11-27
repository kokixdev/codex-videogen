"""
Generate 40 Complete Roster of Looksmaxxing Ranking Videos (Videos 14 to 40)
Generates:
1. Viral funny looksmaxxing scripts tailored to 27 new characters (Marvel Avengers, Hollywood Icons, Fictional/Cartoons).
2. Local Kokoro ONNX voiceovers (audio.mp3).
3. Local Faster-Whisper word-level alignments (captions.json and timing.json).
4. Remotion TSX components with non-overlapping callout layout, character names below cards, and styled subtitles.
5. Registration in Root.tsx.
6. Self-contained ready-to-post archive directories under apps/Potential AI/Ready to Post Videos/glowup-rank/.
7. Update standing_quota_scheduler.py to manage the entire 40-video roster.
"""

import os
import sys
import subprocess
import json
import re
import numpy as np
import soundfile as sf
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

BASE_DIR = r"C:\Users\myoun\Desktop\codex-videogen"
REMOTION_DIR = os.path.join(BASE_DIR, "remotion")
REMOTION_SRC = os.path.join(REMOTION_DIR, "src")
ARCHIVE_BASE = os.path.join(BASE_DIR, "apps", "Potential AI", "Ready to Post Videos", "glowup-rank")
FFMPEG_EXE = os.path.join(BASE_DIR, "tools", "ffmpeg", "bin", "ffmpeg.exe")

ONNX_PATH = os.path.join(REMOTION_DIR, "work", "kokoro-model", "kokoro-v1.0.onnx")
VOICES_PATH = os.path.join(REMOTION_DIR, "work", "kokoro-model", "voices-v1.0.bin")
WHISPER_PATH = os.path.join(BASE_DIR, "engine", "models", "whisper-base.en")

print("Initializing Kokoro ONNX and Faster-Whisper models...")
kokoro = Kokoro(ONNX_PATH, VOICES_PATH)
whisper_model = WhisperModel(WHISPER_PATH, device="cpu", compute_type="int8")

VOICE = "am_adam"
SPEED = 1.15
SAMPLE_RATE = 24000
PAUSE = np.zeros(int(SAMPLE_RATE * 0.28), dtype=np.float32)

NEW_ROSTER = [
    # --- Marvel Avengers & Villains ---
    {
        "id": "bruce-banner",
        "slug": "bruce_banner",
        "comp": "BruceBannerRankingVideo",
        "folder": "video 14 - bruce banner",
        "name": "BRUCE BANNER",
        "subtitle": "GAMMA MOGGER",
        "character": "Bruce Banner / The Hulk",
        "actor": "Mark Ruffalo",
        "paragraphs": [
            "Could Bruce Banner actually pull off peak superhero mogger status without turning green?",
            "Right now, he is sitting at a 2.0 in D-tier.",
            "Gamma radiation fatigue, tired dark undereye circles, and massive lab bloat.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the cortisol and clear the uneven lab skin.",
            "A complete barrier hydration reset reveals flawless glass skin.",
            "His facial symmetry is waking up, jumping him straight to a 4.5 in C-tier.",
            "Step two: sculpt the jawline.",
            "Proper tongue posture and chewing resistance tighten the neck and carve out a razor-sharp square jaw.",
            "No more recessed stress posture. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the eye area.",
            "We hood the eyelids, eliminate upper eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those exhausted prey eyes are now focused hunter eyes with a piercing resolute gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Clean textured scientist fade, razor-sharp gonial angles, and deep hollow cheekbones.",
            "He just achieved certified gamma mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "GAMMA LAB BLOAT", "target": {"x": 580, "y": 680}, "label": {"x": 780, "y": 640}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 560}, "label": {"x": 780, "y": 520}}
            ],
            "tier_c": [{"text": "BARRIER RESET", "target": {"x": 560, "y": 670}, "label": {"x": 780, "y": 630}}],
            "tier_b": [{"text": "SQUARE MANDIBLE", "target": {"x": 520, "y": 800}, "label": {"x": 780, "y": 760}}, {"text": "TIGHT SUBLINGUAL", "target": {"x": 540, "y": 880}, "label": {"x": 780, "y": 840}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 550}, "label": {"x": 780, "y": 510}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 545}, "label": {"x": 780, "y": 580}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 670}, "label": {"x": 780, "y": 630}}, {"text": "PEAK GOLDEN RATIO", "target": {"x": 500, "y": 620}, "label": {"x": 780, "y": 700}}]
        }
    },
    {
        "id": "loki",
        "slug": "loki",
        "comp": "LokiRankingVideo",
        "folder": "video 15 - loki",
        "name": "LOKI",
        "subtitle": "GOD OF MISCHIEF",
        "character": "Loki Laufeyson",
        "actor": "Tom Hiddleston",
        "paragraphs": [
            "Could Loki actually mog his brother Thor without relying on illusion magic?",
            "Right now, the God of Mischief is sitting at a 2.0 in D-tier.",
            "Asgardian dungeon paleness, greasy hairline separation, and tired downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: detox the royal skin and clear out the dull winter tone.",
            "A rich hydration barrier brings out immaculate radiant glass skin.",
            "His princely bone structure is breaking through, jumping him straight to a 4.5 in C-tier.",
            "Step two: sharpen the mandible.",
            "Mewing posture and forward growth tighten the submental tissue, carving out a lethal aristocratic jawline.",
            "Zero softness left on the chin. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the mischief gaze.",
            "We drop the brow ridge, eliminate eyelid exposure, and lock in a razor-sharp positive canthal tilt.",
            "Those fatigued prey eyes are now icy emerald hunter eyes with an intense predator gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Sleek royal black textured volume, sculpted hollow cheekbone shadows, and supreme Asgardian symmetry.",
            "He just achieved certified god-tier mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "DUNGEON PALENESS", "target": {"x": 570, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "GLASS SKIN RESET", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ARISTOCRATIC JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT NECKLINE", "target": {"x": 540, "y": 870}, "label": {"x": 780, "y": 830}}],
            "tier_a": [{"text": "HOODED EMERALD EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "CANTHAL ASCENT", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "SUPREME ASGARDIAN", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "doctor-strange",
        "slug": "doctor_strange",
        "comp": "DoctorStrangeRankingVideo",
        "folder": "video 16 - doctor strange",
        "name": "STEPHEN STRANGE",
        "subtitle": "SORCERER SUPREME",
        "character": "Stephen Strange",
        "actor": "Benedict Cumberbatch",
        "paragraphs": [
            "Could Doctor Strange actually mog the entire Marvel multiverse with pure facial genetics?",
            "Right now, Stephen Strange is sitting at a 2.0 in D-tier.",
            "Severe multiverse sleep deprivation, dull dehydrated skin, and heavy eye bags from viewing fourteen million timelines.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: reverse the temporal exhaustion with ice debloating and barrier hydration.",
            "Deep lymphatic drainage flushes out all puffiness, revealing flawless glass skin.",
            "His British high-cheekbone framing emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the sorcerer mandible.",
            "Tongue-to-palate posture and forward facial growth sculpt a razor-sharp angular jawline and immaculate goatee alignment.",
            "Zero submental softness. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the eye of Agamotto gaze.",
            "We compact the eye shape, eliminate droopy eyelid exposure, and lock in a sharp positive canthal tilt.",
            "Those fatigued prey eyes are now intense mystic hunter eyes with piercing astral clarity.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Silver-temple textured volume, sculpted hollow cheekbone contours, and immaculate Kamar-Taj high-fashion symmetry.",
            "He just achieved certified Sorcerer Supreme mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "MULTIVERSE FATIGUE", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "PREY EYE BAGS", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "LYMPHATIC RESET", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ANGULAR MANDIBLE", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "CHISELED GOATEE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "MYSTIC HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "DEEP HOLLOW CHEEKS", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "SUPREME SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "thanos",
        "slug": "thanos",
        "comp": "ThanosRankingVideo",
        "folder": "video 17 - thanos",
        "name": "THANOS",
        "subtitle": "TITAN MOGGER",
        "character": "Thanos the Mad Titan",
        "actor": "Josh Brolin",
        "paragraphs": [
            "Could Thanos actually wipe out half the universe purely by facial bone structure?",
            "Right now, the Mad Titan is sitting at a 2.0 in D-tier.",
            "Heavy purple water retention, asymmetrical chin grooves, and tired drooping Titan prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the cosmic sodium bloat with an ice bath reset.",
            "Pore refinement and debloating leave a smooth, pristine lavender glass skin glow.",
            "His titanic skull symmetry starts showing through, jumping him straight to a 4.5 in C-tier.",
            "Step two: the ultimate jawline balance.",
            "Proper mandibular alignment and forward jaw expansion carve out an ultra-wide chiseled chin with textbook vertical striations.",
            "No neck softness anywhere. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the cosmic gaze.",
            "We compact the brow ridge, eliminate eyelid exposure, and lock in an intimidating positive canthal tilt.",
            "Those fatigued prey eyes are now ruthless cosmic hunter eyes with an undeniable warlord stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Golden battle armor framing, razor-sharp zygomatic cheekbones, and perfectly balanced facial thirds across the universe.",
            "He just achieved certified inevitable mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "PURPLE WATER BLOAT", "target": {"x": 590, "y": 680}, "label": {"x": 780, "y": 640}},
                {"text": "DROOPY PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "SMOOTH TITAN SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "WIDE CHISELED CHIN", "target": {"x": 530, "y": 800}, "label": {"x": 780, "y": 760}}, {"text": "ZERO NECK SOFTNESS", "target": {"x": 550, "y": 890}, "label": {"x": 780, "y": 850}}],
            "tier_a": [{"text": "WARLORD HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "CANTHAL DOMINANCE", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "ZYGOMATIC DEFINITION", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "INEVITABLE SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },

    # --- Hollywood Icons & Cult Classics ---
    {
        "id": "brad-pitt",
        "slug": "brad_pitt",
        "comp": "BradPittRankingVideo",
        "folder": "video 18 - brad pitt",
        "name": "BRAD PITT",
        "subtitle": "FIGHT CLUB MOGGER",
        "character": "Tyler Durden",
        "actor": "Brad Pitt",
        "paragraphs": [
            "Could Brad Pitt reach the undisputed pinnacle of 90s shredded looksmaxxing aesthetics?",
            "Right now, he is sitting at an unoptimized 2.0 in D-tier.",
            "Morning beer bloat, rough dehydrated skin, and tired downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the facial water retention and rebuild the skin barrier.",
            "Pure cold therapy and hydration bring out effortless golden-hour glass skin.",
            "His iconic facial bone structure begins to awaken, jumping him straight to a 4.5 in C-tier.",
            "Step two: the Tyler Durden mandible.",
            "Chewing resistance and textbook tongue posture carve out a legendary razor-sharp square jaw with deep gonial angles.",
            "The neck is completely tight and sculpted. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the eye area.",
            "We drop the brow, eliminate upper eyelid exposure, and lock in an aggressive positive canthal tilt.",
            "Those fatigued prey eyes are now razor-sharp hooded hunter eyes with an intoxicating charismatic gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Signature bleached textured spike, hollow sculpted cheekbone shadows, and textbook Hollywood golden ratio symmetry.",
            "He just achieved certified ultimate mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "MORNING WATER BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "GOLDEN GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "RAZOR SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "DEEP GONIAL ANGLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "DEEP HOLLOW CHEEKS", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PEAK 90S SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "ryan-gosling",
        "slug": "ryan_gosling",
        "comp": "RyanGoslingRankingVideo",
        "folder": "video 19 - ryan gosling",
        "name": "RYAN GOSLING",
        "subtitle": "LITERALLY ME MOGGER",
        "character": "The Driver",
        "actor": "Ryan Gosling",
        "paragraphs": [
            "Could Ryan Gosling actually prove that he is literally the ultimate sigma mogger?",
            "Right now, he is sitting at a 2.0 in D-tier.",
            "Late-night diner bloat, uneven dehydrated skin, and tired droopy prey eyes from driving all night.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: debloat the lower face and reset the skin barrier with cold compression.",
            "Inflammation vanishes, unlocking smooth, hydrated glass skin with an effortless glow.",
            "His facial symmetry is immediately noticeable, jumping him straight to a 4.5 in C-tier.",
            "Step two: the silent mandible.",
            "Mewing tongue posture and forward facial growth sculpt a razor-sharp square jaw and clean masculine chin cleft.",
            "Zero submental softness. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the synthwave gaze.",
            "We compact the eye aperture, eliminate eyelid exposure, and lock in a sharp positive canthal tilt.",
            "Those fatigued prey eyes are now icy hooded hunter eyes with an intense stoic stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Classic side-part textured volume, satin scorpion bomber jacket framing, and sculpted hollow cheekbones.",
            "He just achieved certified literally-me mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "LATE NIGHT BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "SMOOTH GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SQUARE MANDIBLE", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT JAW CONTOUR", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PEAK STOIC SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "keanu-reeves",
        "slug": "keanu_reeves",
        "comp": "KeanuReevesRankingVideo",
        "folder": "video 20 - keanu reeves",
        "name": "KEANU REEVES",
        "subtitle": "BABA YAGA MOGGER",
        "character": "John Wick",
        "actor": "Keanu Reeves",
        "paragraphs": [
            "Could Keanu Reeves actually pull off the ultimate immortal assassin mogger rating?",
            "Right now, John Wick is sitting at an unoptimized 2.0 in D-tier.",
            "Combat fatigue, patchy beard dryness, and heavy undereye shadows from dodging the High Table.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: cleanse the battlefield grit and replenish deep cellular hydration.",
            "All puffiness disappears, revealing pristine glass skin with a timeless healthy radiance.",
            "His striking facial bone structure emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the assassin jawline.",
            "Proper tongue posture and jaw sculpting carve out a textbook razor-sharp square jaw and immaculate tailored beard line.",
            "Zero neck softness left. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the Baba Yaga gaze.",
            "We hood the brows, eliminate eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those tired prey eyes are now razor-sharp predator hunter eyes with a lethal focused gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Flowing dark textured mane, tailored charcoal Continental three-piece suit, and deep sculpted hollow cheekbones.",
            "He just achieved certified legendary mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "COMBAT WATER BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "TIMELESS GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ASSASSIN JAWLINE", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAILORED BEARD LINE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "PREDATOR HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "IMMORTAL SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "timothee-chalamet",
        "slug": "timothee_chalamet",
        "comp": "TimotheeChalametRankingVideo",
        "folder": "video 21 - timothee chalamet",
        "name": "TIMOTHEE CHALAMET",
        "subtitle": "DESERT KWISATZ",
        "character": "Paul Atreides",
        "actor": "Timothée Chalamet",
        "paragraphs": [
            "Could Timothée Chalamet ascend from soft high-fashion boy to the ultimate desert apex mogger?",
            "Right now, Paul Atreides is sitting at a 2.0 in D-tier.",
            "Arrakis spice dehydration, morning water puffiness, and tired droopy prey eyes from sandstorm exposure.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: deep moisture replenishment and facial ice debloating.",
            "Flushes out all dull redness, unlocking luminous Parisian glass skin with a pristine barrier.",
            "His razor-sharp French bone structure emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the Atreides jawline.",
            "Forward tongue posture and jaw sculpting carve out a razor-sharp square jaw and sculpted chin projection.",
            "Zero softness under the chin. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the voice of the Kwisatz Haderach.",
            "We drop the brow, eliminate upper eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those tired prey eyes are now electric blue-within-blue hooded hunter eyes with an omniscient gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Windswept curls with high-fashion texture, tailored dark stillsuit collar framing, and razor-sharp hollow cheekbones.",
            "He just achieved certified galactic emperor mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "SPICE DEHYDRATION", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "SANDSTORM PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "PARISIAN GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ATREIDES JAWLINE", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT MANDIBLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "BLUE HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "RAZOR CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "EMPEROR SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "margot-robbie",
        "slug": "margot_robbie",
        "comp": "MargotRobbieRankingVideo",
        "folder": "video 22 - margot robbie",
        "name": "MARGOT ROBBIE",
        "subtitle": "BARBIE QUEEN",
        "character": "Barbie",
        "actor": "Margot Robbie",
        "paragraphs": [
            "Could Margot Robbie actually reach the absolute mathematical ceiling of female supermodel aesthetics?",
            "Right now, she is sitting at an unoptimized 2.0 in D-tier.",
            "Heavy studio makeup fatigue, morning water puffiness, and tired downward-sloping prey eyes.",
            "She is completely cooked... or is she just untuned?",
            "Let's fix one flaw at a time and see how far she ascends.",
            "Step one: cleanse all heavy cosmetic buildup and hydrate the deep dermal barrier.",
            "Ice rolling eliminates every ounce of bloat, unveiling luminous radiant glass skin.",
            "Her natural Australian bone structure breaks through, jumping her straight to a 4.5 in C-tier.",
            "Step two: the supermodel jawline.",
            "Proper tongue posture and zygomatic alignment carve out a clean sculpted jaw and elegant feminine chin definition.",
            "Zero submental softness. Now she is locked in at a 6.5 in B-tier.",
            "Step three: the siren eye area.",
            "We elevate the outer corners, eliminate drooping upper lids, and lock in a sharp positive canthal tilt.",
            "Those fatigued prey eyes are now piercing almond siren eyes with hypnotic camera dominance.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Golden blonde blowout with immaculate volume, high sculpted cheekbone shadows, and textbook golden ratio symmetry.",
            "She just achieved certified iconic queen mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "STUDIO MAKEUP BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "RADIANT GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SCULPTED JAWLINE", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "FEMININE CHIN TAPER", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "ALMOND SIREN EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HIGH CHEEKBONE GLOW", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PEAK BARBIE SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "johnny-depp",
        "slug": "johnny_depp",
        "comp": "JohnnyDeppRankingVideo",
        "folder": "video 23 - johnny depp",
        "name": "JOHNNY DEPP",
        "subtitle": "PIRATE MOGGER",
        "character": "Captain Jack Sparrow",
        "actor": "Johnny Depp",
        "paragraphs": [
            "Could Johnny Depp restore his legendary 90s razor-sharp cheekbone aesthetics?",
            "Right now, Captain Jack is sitting at an unoptimized 2.0 in D-tier.",
            "Heavy Caribbean rum bloat, weathered sun dehydration, and tired droopy pirate prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the sea salt water retention and restore deep dermal hydration.",
            "Ice debloating eliminates all puffiness, uncovering clean, glowing glass skin.",
            "His legendary cheekbone structure begins to surface, jumping him straight to a 4.5 in C-tier.",
            "Step two: the rogue mandible.",
            "Mewing tongue posture and jaw sculpting carve out a lethal razor-sharp square jaw and immaculate braided goatee alignment.",
            "Zero softness under the chin. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the captain gaze.",
            "We drop the brow, eliminate eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those tired prey eyes are now smoldering hooded hunter eyes with an intoxicating charismatic gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Signature textured dark hair with Bohemian flair, deep sculpted hollow cheekbone hollows, and textbook vintage symmetry.",
            "He just achieved certified ultimate pirate mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "RUM SODIUM BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "CLEAN GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "LETHAL RAZOR JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "SHARP CHIN GROOVE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "SMOLDERING HUNTER", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "DEEP HOLLOW CHEEKS", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PIRATE KING SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "zendaya",
        "slug": "zendaya",
        "comp": "ZendayaRankingVideo",
        "folder": "video 24 - zendaya",
        "name": "ZENDAYA",
        "subtitle": "EDITORIAL QUEEN",
        "character": "High Fashion Mogger",
        "actor": "Zendaya",
        "paragraphs": [
            "Could Zendaya actually redefine the highest standard of editorial Met Gala facial symmetry?",
            "Right now, she is sitting at an unoptimized 2.0 in D-tier.",
            "Heavy red-carpet exhaustion, travel fluid retention, and tired downward-sloping prey eyes.",
            "She is completely cooked... or is she just untuned?",
            "Let's fix one flaw at a time and see how far she ascends.",
            "Step one: flush out the travel puffiness with cold jade rolling and pure barrier hydration.",
            "All dullness is replaced with radiant, ultra-clean golden glass skin.",
            "Her hyper-defined bone structure emerges, jumping her straight to a 4.5 in C-tier.",
            "Step two: the runway mandible.",
            "Proper tongue posture and forward facial growth sculpt a textbook razor-sharp square jaw and flawless neck taper.",
            "Zero submental softness. Now she is locked in at a 6.5 in B-tier.",
            "Step three: the high-fashion gaze.",
            "We elevate the outer corners, eliminate drooping eyelids, and lock in an iconic positive canthal tilt.",
            "Those fatigued prey eyes are now razor-sharp feline siren eyes that completely dominate the camera.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Sleek architectural updo, sculpted hollow cheekbone shadows, and textbook runway golden ratio symmetry.",
            "She just achieved certified Met Gala supreme mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "TRAVEL FLUID RETENTION", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "GOLDEN GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "RUNWAY SHARP JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT NECKLINE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "FELINE SIREN EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "EDITORIAL SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "matthew-mcconaughey",
        "slug": "matthew_mcconaughey",
        "comp": "MatthewMcconaugheyRankingVideo",
        "folder": "video 25 - matthew mcconaughey",
        "name": "MATTHEW MCCONAUGHEY",
        "subtitle": "INTERSTELLAR MOGGER",
        "character": "Cooper / Rust Cohle",
        "actor": "Matthew McConaughey",
        "paragraphs": [
            "Could Matthew McConaughey actually mog through space and time with pure Texas facial genetics?",
            "Right now, he is sitting at an unoptimized 2.0 in D-tier.",
            "Deep space gravitational bloat, sun-baked dehydration, and tired downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the gravitational fluid retention and restore cellular skin hydration.",
            "Puffiness vanishes, unlocking warm, radiant Southern glass skin with a healthy bronze glow.",
            "His rugged masculine bone structure awakens, jumping him straight to a 4.5 in C-tier.",
            "Step two: the alright alright mandible.",
            "Chewing resistance and tongue-to-palate posture sculpt a razor-sharp square jaw and clean masculine chin projection.",
            "Zero softness left under the jaw. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the cosmic gaze.",
            "We hood the eyelids, eliminate upper eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those fatigued prey eyes are now razor-sharp deep-space hunter eyes with an unshakable focused stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Signature textured wavy flow, sculpted hollow cheekbone shadows, and textbook rugged Hollywood symmetry.",
            "He just achieved certified interstellar mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "GRAVITY FLUID BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "BRONZE GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SQUARE RUGGED JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT MANDIBLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "DEEP SPACE HUNTER", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "INTERSTELLAR SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "heath-ledger",
        "slug": "heath_ledger",
        "comp": "HeathLedgerRankingVideo",
        "folder": "video 26 - heath ledger",
        "name": "HEATH LEDGER",
        "subtitle": "LEGENDARY MOGGER",
        "character": "The Joker",
        "actor": "Heath Ledger",
        "paragraphs": [
            "Could Heath Ledger restore the ultimate iconic golden-era Hollywood facial symmetry?",
            "Right now, he is sitting at an unoptimized 2.0 in D-tier.",
            "Gotham makeup exhaustion, morning facial puffiness, and tired downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: cleanse all stage greasepaint and restore deep cellular hydration.",
            "Ice rolling flushes out all inflammation, unlocking pristine, radiant glass skin.",
            "His natural Australian bone structure comes through, jumping him straight to a 4.5 in C-tier.",
            "Step two: the legendary jawline.",
            "Proper tongue posture and forward facial growth carve out a razor-sharp square jaw and prominent masculine chin.",
            "Zero softness left under the neck. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the hypnotic gaze.",
            "We drop the brow, eliminate eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those tired prey eyes are now magnetic hooded hunter eyes with an unforgettable charismatic stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Classic blonde waves with natural volume, deep sculpted hollow cheekbone contours, and textbook golden ratio symmetry.",
            "He just achieved certified legendary mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "STAGE MAKEUP BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "PRISTINE GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SQUARE MASCULINE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT NECKLINE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "MAGNETIC HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "TIMELESS SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "robert-pattinson",
        "slug": "robert_pattinson",
        "comp": "RobertPattinsonRankingVideo",
        "folder": "video 27 - robert pattinson",
        "name": "ROBERT PATTINSON",
        "subtitle": "BATMAN MOGGER",
        "character": "Bruce Wayne / Batman",
        "actor": "Robert Pattinson",
        "paragraphs": [
            "Could Robert Pattinson actually possess the most chiseled Gothic jawline in cinematic history?",
            "Right now, Bruce Wayne is sitting at an unoptimized 2.0 in D-tier.",
            "Vampire paleness, cowl moisture retention, and exhausted dark circles from patrolling Gotham all night.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the nocturnal water retention and restore deep dermal hydration.",
            "All under-eye congestion vanishes, revealing immaculate porcelain glass skin.",
            "His British aristocratic bone structure starts to emerge, jumping him straight to a 4.5 in C-tier.",
            "Step two: the cowl-slaying mandible.",
            "Chewing resistance and textbook tongue posture carve out a legendary razor-sharp square jaw and lethal gonial angles.",
            "Zero softness anywhere on the neck. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the dark knight gaze.",
            "We hood the heavy brows, eliminate eyelid exposure, and lock in an aggressive positive canthal tilt.",
            "Those fatigued prey eyes are now piercing hooded hunter eyes with an intense predator stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Signature messy Gothic textured hair, sculpted hollow cheekbone shadows, and textbook Dior high-fashion symmetry.",
            "He just achieved certified Vengeance mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "NOCTURNAL COWL BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TIRED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "PORCELAIN GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "LETHAL GOTHIC JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "SHARP GONIAL ANGLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "DEEP HOLLOW CHEEKS", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "DIOR APEX SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },

    # --- Pop-Culture & Cartoon Icons with Viral Roasting Vernacular ---
    {
        "id": "tom",
        "slug": "tom",
        "comp": "TomRankingVideo",
        "folder": "video 28 - tom",
        "name": "TOM THE CAT",
        "subtitle": "GIGACHAD FELINE",
        "character": "Tom Cat",
        "actor": "Tom (Tom & Jerry)",
        "paragraphs": [
            "Could Tom the Cat stop chasing Jerry and actually become the undisputed apex mogger of the household?",
            "Right now, Tom is sitting at an embarrassing 2.0 in D-tier.",
            "Heavy whole-milk bloat, asymmetrical drooping whiskers, and terrified wide prey feline eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the dairy water retention and debloat the feline jowls.",
            "Deep grooming and hydration unlock sleek, debloated, lustrous glass fur.",
            "His predatory skull structure begins to awaken, jumping him straight to a 4.5 in C-tier.",
            "Step two: the predator mandible.",
            "Proper tongue posture and jaw sculpting carve out a razor-sharp square feline jaw and sculpted chin projection.",
            "No more recessed mouth-breather cat profile. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the apex hunter eyes.",
            "We drop the brow ridge, eliminate wide prey sclera exposure, and lock in an aggressive positive canthal tilt.",
            "Those scared prey eyes are now icy emerald hooded hunter eyes locked dead forward.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Sleek aerodynamic ear symmetry, deep sculpted hollow cheekbone shadows, and an ultra-sharp tailored feline jaw.",
            "Jerry never stood a chance. Tom just achieved certified gigachad feline mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "HEAVY WHOLE-MILK BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "TERRIFIED PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "LUSTROUS GLASS FUR", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SQUARE FELINE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TIGHT SUBLINGUAL", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED EMERALD EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "GIGACHAD FELINE", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "jerry",
        "slug": "jerry",
        "comp": "JerryRankingVideo",
        "folder": "video 29 - jerry",
        "name": "JERRY THE MOUSE",
        "subtitle": "SIGMA MICRO-MOGGER",
        "character": "Jerry Mouse",
        "actor": "Jerry (Tom & Jerry)",
        "paragraphs": [
            "Could Jerry the Mouse actually mog every rodent in animation history with pure facial bone structure?",
            "Right now, Jerry is sitting at a 2.0 in D-tier.",
            "Severe cheddar cheese sodium bloat, chubby recessed cheeks, and cartoonish prey rodent eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the aged-gouda water retention and reset the fur barrier.",
            "Puffiness vanishes, unlocking an ultra-clean, sleek, golden-brown glass coat.",
            "His compact skull symmetry emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the sigma rodent mandible.",
            "Mewing posture and forward jaw growth carve out a razor-sharp angular micro-jawline and sculpted chin.",
            "Zero softness under the neck. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the mastermind gaze.",
            "We hood the eyelids, eliminate upper eyelid exposure, and lock in an intimidating positive canthal tilt.",
            "Those silly prey eyes are now piercing hooded hunter eyes with an intellectual mastermind stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Aerodynamic ear proportions, razor-sharp hollow cheekbones, and flawless golden ratio symmetry.",
            "He just achieved certified sigma micro-mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "CHEDDAR SODIUM BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "RODENT PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "SLEEK GLASS COAT", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ANGULAR MICRO JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT MANDIBLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "SIGMA SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "winnie-the-pooh",
        "slug": "winnie_the_pooh",
        "comp": "WinnieThePoohRankingVideo",
        "folder": "video 30 - winnie the pooh",
        "name": "WINNIE THE POOH",
        "subtitle": "HONEY APEX MOGGER",
        "character": "Winnie the Pooh",
        "actor": "Pooh Bear",
        "paragraphs": [
            "Could Winnie the Pooh put down the honey pot and actually become the apex predator of the Hundred Acre Wood?",
            "Right now, Pooh Bear is sitting at a disastrous 2.0 in D-tier.",
            "Extreme honey glucose water retention, completely absent jawline, and sleepy, downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the sugar bloat with an ice bath debloat routine.",
            "All water retention drains away, revealing clean, smooth, radiant golden glass fur.",
            "His underlying bear skull structure emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the apex bear mandible.",
            "Mewing posture and forward facial growth carve out an ultra-wide chiseled jawline and prominent square chin.",
            "Zero submental softness. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the woodland hunter gaze.",
            "We drop the brow ridge, eliminate drowsy eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those sleepy prey eyes are now piercing hooded hunter eyes with an unshakable focused stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Tailored crimson crewneck framing, razor-sharp hollow cheekbones, and supreme apex predator symmetry.",
            "He just achieved certified Hundred Acre Wood mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "HONEY GLUCOSE BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "DROWSY PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "GOLDEN GLASS FUR", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "WIDE CHISELED JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "ZERO NECK SOFTNESS", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "APEX PREDATOR SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "shrek",
        "slug": "shrek",
        "comp": "ShrekRankingVideo",
        "folder": "video 31 - shrek",
        "name": "SHREK",
        "subtitle": "OGRE GIGACHAD",
        "character": "Shrek",
        "actor": "Shrek",
        "paragraphs": [
            "Could Shrek leave the swamp behind and actually become the most chiseled golden-ratio ogre in fairy tale history?",
            "Right now, Shrek is sitting at a 2.0 in D-tier.",
            "Heavy swamp-water bloat, clogged green sebum pores, and wide droopy prey ogre eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the mud water retention with an ice debloat reset.",
            "Pore refinement unlocks clean, glowing, luminous emerald glass skin.",
            "His heavyweight skull symmetry begins to show through, jumping him straight to a 4.5 in C-tier.",
            "Step two: the swamp-king mandible.",
            "Tongue posture and forward facial growth sculpt a massive square jaw and ultra-prominent masculine chin cleft.",
            "The double chin is completely eliminated. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the ogre hunter gaze.",
            "We compact the brow ridge, eliminate eyelid exposure, and lock in an intimidating positive canthal tilt.",
            "Those goofy prey eyes are now piercing hooded hunter eyes with an unshakable alpha stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Tailored leather vest framing, deep hollow cheekbone contours, and textbook golden ratio ogre symmetry.",
            "Lord Farquaad could never. Shrek just achieved certified gigachad ogre mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "SWAMP WATER BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "WIDE PREY OGRE EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "EMERALD GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "MASSIVE SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "ZERO DOUBLE CHIN", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "OGRE GIGACHAD", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "spongebob",
        "slug": "spongebob",
        "comp": "SpongebobRankingVideo",
        "folder": "video 32 - spongebob",
        "name": "SPONGEBOB",
        "subtitle": "PINEAPPLE MOGGER",
        "character": "SpongeBob SquarePants",
        "actor": "SpongeBob",
        "paragraphs": [
            "Could SpongeBob SquarePants actually mog the entire Bikini Bottom with high-fashion facial symmetry?",
            "Right now, SpongeBob is sitting at a 2.0 in D-tier.",
            "Dehydrated porous texture, Krabby Patty grease retention, and goofy bulging cartoon prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: deep moisture replenishment and pore refinement.",
            "Eliminates all excess oil, unveiling ultra-clean, glowing yellow glass skin with tight, refined pores.",
            "His geometric facial structure sharpens, jumping him straight to a 4.5 in C-tier.",
            "Step two: the true square jaw.",
            "Mewing tongue posture and forward facial growth sculpt a textbook razor-sharp square jaw and clean dimple definition.",
            "Zero softness left on the lower third. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the fry cook hunter gaze.",
            "We drop the brow line, eliminate bulging eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those goofy prey eyes are now piercing baby-blue hooded hunter eyes with an unshakable focused stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Crisp tailored collar and tie framing, razor-sharp hollow cheekbones, and flawless golden ratio square symmetry.",
            "Squidward is crying. SpongeBob just achieved certified pineapple mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "GREASY POROUS BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "BULGING PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "REFINED GLASS PORES", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "TEXTBOOK SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT LOWER THIRD", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "BLUE HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PEAK SQUARE SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "squidward",
        "slug": "squidward",
        "comp": "SquidwardRankingVideo",
        "folder": "video 33 - squidward",
        "name": "SQUIDWARD",
        "subtitle": "HANDSOME SQUIDWARD",
        "character": "Squidward Tentacles",
        "actor": "Handsome Squidward",
        "paragraphs": [
            "Could Squidward actually achieve the legendary Handsome Squidward greek-god looksmaxxing status?",
            "Right now, he is sitting at a miserable 2.0 in D-tier.",
            "Droopy cephalopod nasal collapse, cashier stress bloat, and sleepy half-lidded prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the aquatic water retention and restore skin firmness.",
            "Puffiness drains away, revealing flawless turquoise glass skin with a pristine marble sheen.",
            "His bone structure begins to awaken, jumping him straight to a 4.5 in C-tier.",
            "Step two: the legendary marble jawline.",
            "Extreme forward tongue posture sculpts the iconic razor-sharp square jaw and deep chiseled chin cleft.",
            "Zero softness anywhere. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the neoclassical gaze.",
            "We sculpt the brow ridge, eliminate droopy eyelid fatigue, and lock in an intense positive canthal tilt.",
            "Those miserable prey eyes are now piercing hooded hunter eyes with an unforgettable aristocratic stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Full Greek god facial proportions, deep sculpted hollow cheekbone chasms, and certified marble statue symmetry.",
            "He just achieved certified Handsome Squidward god-tier mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "CASHIER STRESS BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "DROOPY PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "TURQUOISE GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "GREEK MARBLE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "DEEP CHIN CLEFT", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED ARISTOCRAT", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEK CHASMS", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "HANDSOME SQUIDWARD", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "buzz-lightyear",
        "slug": "buzz_lightyear",
        "comp": "BuzzLightyearRankingVideo",
        "folder": "video 34 - buzz lightyear",
        "name": "BUZZ LIGHTYEAR",
        "subtitle": "SPACE RANGER MOGGER",
        "character": "Buzz Lightyear",
        "actor": "Buzz Lightyear",
        "paragraphs": [
            "Could Buzz Lightyear take his jawline to infinity and beyond peak looksmaxxing ratings?",
            "Right now, the Space Ranger is sitting at a 2.0 in D-tier.",
            "Helmet sweat bloat, purple balaclava compression, and wide plastic prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the zero-gravity fluid retention and hydrate the dermal barrier.",
            "All puffiness disappears, revealing flawless aerospace glass skin with a pristine finish.",
            "His heroic facial symmetry begins to show, jumping him straight to a 4.5 in C-tier.",
            "Step two: the galactic chin cleft.",
            "Mewing posture and forward facial growth sculpt a textbook razor-sharp square jaw and the legendary deep masculine chin swirl.",
            "Zero submental softness. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the Star Command gaze.",
            "We drop the brow ridge, eliminate upper eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those cartoon prey eyes are now razor-sharp interstellar hunter eyes with an unshakable resolute stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Aerodynamic space ranger suit framing, deep sculpted hollow cheekbones, and textbook golden ratio symmetry.",
            "To infinity and beyond. He just achieved certified Space Ranger mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "HELMET SWEAT BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "PLASTIC PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "AEROSPACE GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "LEGENDARY CHIN CLEFT", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "SQUARE MANDIBLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "INTERSTELLAR HUNTER", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "PEAK RANGER SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "peter-griffin",
        "slug": "peter_griffin",
        "comp": "PeterGriffinRankingVideo",
        "folder": "video 35 - peter griffin",
        "name": "PETER GRIFFIN",
        "subtitle": "QUAHOG GIGACHAD",
        "character": "Peter Griffin",
        "actor": "Peter Griffin",
        "paragraphs": [
            "Could Peter Griffin actually lose the infinite chin folds and become the undisputed gigachad of Quahog?",
            "Right now, Peter is sitting at a rock-bottom 2.0 in D-tier.",
            "Extreme Pawtucket Patriot ale bloat, infinite chin rolls, and microscopic sleepy prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out thirty gallons of beer sodium retention with an ice debloat reset.",
            "Puffiness vanishes, revealing clean, smooth, hydrated glass skin.",
            "His underlying jaw structure begins to emerge, jumping him straight to a 4.5 in C-tier.",
            "Step two: the Quahog gigachad mandible.",
            "Intense mewing and forward facial growth sculpt a massive razor-sharp square jaw and the legendary masculine cleft chin.",
            "Zero double chin left anywhere. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the alpha gaze.",
            "We replace the circular spectacles, hood the heavy brows, and lock in an intense positive canthal tilt.",
            "Those sleepy prey eyes are now piercing hooded hunter eyes with an unshakable dominant stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Tailored white shirt and emerald trousers, deep sculpted hollow cheekbones, and textbook golden ratio symmetry.",
            "Lois is speechless. Peter just achieved certified Quahog gigachad status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "PAWTUCKET ALE BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "INFINITE CHIN ROLLS", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "SMOOTH GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "MASSIVE SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "ZERO DOUBLE CHIN", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "QUAHOG GIGACHAD", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "homer-simpson",
        "slug": "homer_simpson",
        "comp": "HomerSimpsonRankingVideo",
        "folder": "video 36 - homer simpson",
        "name": "HOMER SIMPSON",
        "subtitle": "SPRINGFIELD APEX",
        "character": "Homer Simpson",
        "actor": "Homer Simpson",
        "paragraphs": [
            "Could Homer Simpson drop the pink frosted donuts and ascend to the undisputed apex mogger of Springfield?",
            "Right now, Homer is sitting at a 2.0 in D-tier.",
            "Nuclear power plant radiation bloat, three-hair Norwood ten hairline, and droopy cartoon prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the Duff beer sodium retention and detox the yellow skin tone.",
            "Ice debloating eliminates all inflammation, unlocking radiant golden glass skin with a healthy glow.",
            "His underlying jawline emerges, jumping him straight to a 4.5 in C-tier.",
            "Step two: the Springfield mandible.",
            "Proper tongue posture and chewing resistance carve out a razor-sharp square jaw and clean masculine 5 o'clock shadow.",
            "Zero neck softness left. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the nuclear hunter gaze.",
            "We drop the heavy brow line, eliminate cartoon eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those goofy prey eyes are now piercing hooded hunter eyes with an unshakable focused stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Immaculate textured buzz cut restoring a Norwood zero hairline, deep sculpted hollow cheekbones, and golden ratio symmetry.",
            "Marge is in awe. Homer just achieved certified Springfield apex mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "DUFF BEER SODIUM BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "NORWOOD 10 HAIRLINE", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "GOLDEN GLASS GLOW", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SHARP SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "CLEAN SHADOW LINE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "HOODED HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "SPRINGFIELD APEX", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "mario",
        "slug": "mario",
        "comp": "MarioRankingVideo",
        "folder": "video 37 - mario",
        "name": "SUPER MARIO",
        "subtitle": "ITALIAN MOGGER",
        "character": "Super Mario",
        "actor": "Mario",
        "paragraphs": [
            "Could Super Mario actually rescue Princess Peach purely by out-mogging Bowser?",
            "Right now, Mario is sitting at a 2.0 in D-tier.",
            "Heavy pasta water retention, mushroom sodium bloat, and wide cartoon prey eyes under a flattened cap.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the plumbing water retention with an ice debloat reset.",
            "Puffiness vanishes, unlocking radiant Mediterranean glass skin with a healthy olive glow.",
            "His Italian skull structure comes through, jumping him straight to a 4.5 in C-tier.",
            "Step two: the renaissance mandible.",
            "Mewing posture and forward facial growth sculpt a razor-sharp square jaw and immaculate tailored handlebar mustache.",
            "Zero softness under the chin. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the kingdom hunter gaze.",
            "We compact the brow ridge, eliminate cartoon eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those goofy prey eyes are now piercing sapphire hooded hunter eyes with an unshakable hero stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Textured Italian volume under a tailored crimson cap, deep sculpted hollow cheekbones, and golden ratio symmetry.",
            "Princess Peach forgot about Luigi. Mario just achieved certified Italian renaissance mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "PASTA SODIUM BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "WIDE PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "MEDITERRANEAN GLASS", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "RENAISSANCE SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAILORED MUSTACHE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "SAPPHIRE HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "ITALIAN MOGGER", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "sonic",
        "slug": "sonic",
        "comp": "SonicRankingVideo",
        "folder": "video 38 - sonic",
        "name": "SONIC",
        "subtitle": "HYPERSONIC MOGGER",
        "character": "Sonic the Hedgehog",
        "actor": "Sonic",
        "paragraphs": [
            "Could Sonic the Hedgehog actually break the sound barrier with pure facial symmetry?",
            "Right now, Sonic is sitting at a 2.0 in D-tier.",
            "Chili-dog sodium bloat, quill volume collapse, and wide cartoon mono-eye prey fatigue.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the high-speed windburn and debloat the lower face.",
            "Puffiness vanishes, unlocking ultra-clean, electric-blue glass fur with an aerodynamic glow.",
            "His streamlined skull structure awakens, jumping him straight to a 4.5 in C-tier.",
            "Step two: the supersonic mandible.",
            "Tongue posture and forward facial growth sculpt a razor-sharp athletic jawline and tight masculine muzzle definition.",
            "Zero submental softness. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the emerald hunter gaze.",
            "We hood the brow ridge, eliminate cartoon eyelid exposure, and lock in an aggressive positive canthal tilt.",
            "Those goofy prey eyes are now piercing emerald hooded hunter eyes locked forward with hypersonic focus.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Aerodynamic sculpted quill taper, razor-sharp hollow cheekbone shadows, and textbook golden ratio symmetry.",
            "Eggman threw in the towel. Sonic just achieved certified hypersonic mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "CHILI-DOG SODIUM BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "WIDE PREY EYE FATIGUE", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "ELECTRIC GLASS FUR", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "ATHLETIC RAZOR JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT MUZZLE TAPER", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "EMERALD HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "HYPERSONIC SYMMETRY", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "megamind",
        "slug": "megamind",
        "comp": "MegamindRankingVideo",
        "folder": "video 39 - megamind",
        "name": "MEGAMIND",
        "subtitle": "COSMIC MOGGER",
        "character": "Megamind",
        "actor": "Megamind",
        "paragraphs": [
            "Could Megamind actually ascend from zero bitches to the supreme cosmic mogger of Metro City?",
            "Right now, Megamind is sitting at a 2.0 in D-tier.",
            "Massive cranial bulb bloat, dehydrated blue skin, and wide downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the extraterrestrial fluid retention with cryogenic debloating.",
            "Puffiness vanishes, unlocking immaculate, smooth sapphire glass skin with a brilliant glow.",
            "His alien cranial symmetry balances out, jumping him straight to a 4.5 in C-tier.",
            "Step two: the super-villain mandible.",
            "Tongue posture and forward facial growth carve out a razor-sharp square jaw and clean masculine goatee alignment.",
            "Zero softness left under the chin. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the presentation hunter gaze.",
            "We hood the heavy blue brow, eliminate eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those goofy prey eyes are now piercing hooded hunter eyes with an intellectual mastermind gaze.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Tailored high-collar spiky black leather cape, razor-sharp hollow cheekbones, and flawless cosmic golden ratio symmetry.",
            "Metro Man has officially been mogged. Megamind just achieved certified supreme cosmic mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "CRANIAL BULB BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "DOWNWARD PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "SAPPHIRE GLASS SKIN", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SHARP SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAILORED GOATEE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "MASTERMIND HUNTER", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "COSMIC MOGGER", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    },
    {
        "id": "the-grinch",
        "slug": "the_grinch",
        "comp": "TheGrinchRankingVideo",
        "folder": "video 40 - the grinch",
        "name": "THE GRINCH",
        "subtitle": "WHOVILLE MOGGER",
        "character": "The Grinch",
        "actor": "The Grinch",
        "paragraphs": [
            "Could The Grinch stop stealing Christmas and actually start stealing everyone's hearts with god-tier facial symmetry?",
            "Right now, The Grinch is sitting at a 2.0 in D-tier.",
            "Mount Crumpit garbage bloat, matted green facial fur, and bitter downward-sloping prey eyes.",
            "He is completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: deep steam detoxification and cold compression to flush out the cave soot.",
            "Puffiness vanishes, unlocking lustrous, clean, vibrant emerald glass fur.",
            "His aristocratic feline bone structure awakens, jumping him straight to a 4.5 in C-tier.",
            "Step two: the Whoville-conquering mandible.",
            "Tongue posture and forward facial growth sculpt a razor-sharp square jaw and clean masculine chin taper.",
            "Zero submental softness left. Now he is locked in at a 6.5 in B-tier.",
            "Step three: the holiday hunter gaze.",
            "We drop the brow ridge, eliminate upper eyelid exposure, and lock in an intense positive canthal tilt.",
            "Those bitter prey eyes are now piercing yellow hooded hunter eyes with an intoxicating charismatic stare.",
            "That is an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "Tailored velvet holiday coat framing, razor-sharp hollow cheekbones, and textbook Mount Crumpit golden ratio symmetry.",
            "Cindy Lou Who is stunned. The Grinch just achieved certified Whoville supreme mogger status at a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you are never cooked, you are just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
        ],
        "callouts": {
            "hook": [
                {"text": "CAVE SOOT BLOAT", "target": {"x": 580, "y": 670}, "label": {"x": 780, "y": 630}},
                {"text": "BITTER PREY EYES", "target": {"x": 480, "y": 550}, "label": {"x": 780, "y": 510}}
            ],
            "tier_c": [{"text": "EMERALD GLASS FUR", "target": {"x": 560, "y": 660}, "label": {"x": 780, "y": 620}}],
            "tier_b": [{"text": "SHARP SQUARE JAW", "target": {"x": 520, "y": 790}, "label": {"x": 780, "y": 750}}, {"text": "TAUT MANDIBLE", "target": {"x": 540, "y": 860}, "label": {"x": 780, "y": 820}}],
            "tier_a": [{"text": "YELLOW HUNTER EYES", "target": {"x": 490, "y": 540}, "label": {"x": 780, "y": 500}}, {"text": "POSITIVE CANTHAL", "target": {"x": 580, "y": 535}, "label": {"x": 780, "y": 570}}],
            "tier_s": [{"text": "HOLLOW CHEEKBONES", "target": {"x": 450, "y": 660}, "label": {"x": 780, "y": 620}}, {"text": "WHOVILLE SUPREME", "target": {"x": 500, "y": 610}, "label": {"x": 780, "y": 690}}]
        }
    }
]

print(f"\n==================================================================")
print(f"Loaded {len(NEW_ROSTER)} new character configurations (Videos 14 to 40)")
print(f"==================================================================")

# Template for TSX component
with open(os.path.join(REMOTION_SRC, "JohnModelRankingVideo.tsx"), "r", encoding="utf-8") as f:
    tsx_template = f.read()

root_tsx_path = os.path.join(REMOTION_SRC, "Root.tsx")
with open(root_tsx_path, "r", encoding="utf-8") as f:
    root_tsx_content = f.read()

for idx, item in enumerate(NEW_ROSTER, start=14):
    c_id = item["id"]
    c_slug = item["slug"]
    c_comp = item["comp"]
    c_folder = item["folder"]
    c_name = item["name"]
    c_sub = item["subtitle"]
    c_paragraphs = item["paragraphs"]
    c_callouts = item["callouts"]

    print(f"\n[{idx}/40] Processing: {c_folder} ({c_name} played by {item['actor']})...")

    # 1. Setup Public & Archive Directories
    pub_dir = os.path.join(REMOTION_DIR, "public", f"{c_id}-ranking")
    arch_dir = os.path.join(ARCHIVE_BASE, c_folder)
    arch_assets = os.path.join(arch_dir, "assets")
    arch_stills = os.path.join(arch_assets, "stills")
    os.makedirs(pub_dir, exist_ok=True)
    os.makedirs(arch_stills, exist_ok=True)

    # 2. Save script.txt
    full_script_text = "\n\n".join(c_paragraphs)
    with open(os.path.join(arch_dir, "script.txt"), "w", encoding="utf-8") as f:
        f.write(full_script_text)

    # 3. Synthesize Kokoro Audio
    audio_wav_path = os.path.join(pub_dir, "temp_audio.wav")
    audio_mp3_path = os.path.join(pub_dir, "audio.mp3")

    audio_segments = []
    for p in c_paragraphs:
        samples, sr = kokoro.create(p, voice=VOICE, speed=SPEED, lang="en-us")
        audio_segments.append(samples)
        audio_segments.append(PAUSE)

    combined_samples = np.concatenate(audio_segments)
    sf.write(audio_wav_path, combined_samples, SAMPLE_RATE)

    # Convert to MP3 and 16k WAV
    wav_16k_path = os.path.join(pub_dir, "audio_16k.wav")
    subprocess.run([FFMPEG_EXE, "-y", "-i", audio_wav_path, "-codec:a", "libmp3lame", "-qscale:a", "2", audio_mp3_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    subprocess.run([FFMPEG_EXE, "-y", "-i", audio_wav_path, "-ar", "16000", "-ac", "1", wav_16k_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, check=True)
    if os.path.exists(audio_wav_path):
        os.remove(audio_wav_path)

    # Copy audio to archive
    with open(audio_mp3_path, "rb") as sf_in, open(os.path.join(arch_assets, "audio.mp3"), "wb") as sf_out:
        sf_out.write(sf_in.read())

    # 4. Faster-Whisper Word-Level Alignment
    audio_16k, _ = sf.read(wav_16k_path, dtype='float32')
    segments, info = whisper_model.transcribe(
        audio_16k,
        word_timestamps=True,
        language="en"
    )
    if os.path.exists(wav_16k_path):
        os.remove(wav_16k_path)

    captions_data = []
    all_words = []
    for seg in segments:
        for w in seg.words:
            all_words.append({
                "word": w.word.strip().upper(),
                "start": round(w.start, 2),
                "end": round(w.end, 2),
                "startFrame": int(round(w.start * 30)),
                "endFrame": int(round(w.end * 30))
            })

    # Group into readable subtitle phrases (3-6 words per chunk)
    chunk_size = 4
    for i in range(0, len(all_words), chunk_size):
        chunk = all_words[i:i + chunk_size]
        captions_data.append({
            "text": " ".join(c["word"] for c in chunk),
            "start": chunk[0]["start"],
            "end": chunk[-1]["end"],
            "startFrame": chunk[0]["startFrame"],
            "endFrame": chunk[-1]["endFrame"],
            "words": chunk
        })

    captions_src_path = os.path.join(REMOTION_SRC, f"{c_slug}RankingCaptions.json")
    with open(captions_src_path, "w", encoding="utf-8") as f:
        json.dump(captions_data, f, indent=2)
    with open(os.path.join(arch_dir, "captions.json"), "w", encoding="utf-8") as f:
        json.dump(captions_data, f, indent=2)

    # 5. Build timing.json
    total_audio_duration = info.duration
    total_frames = int(round((total_audio_duration + 2.5) * 30))

    def find_phrase_frame(phrase):
        phrase_upper = phrase.upper()
        for idx_w, w in enumerate(all_words):
            window = " ".join(x["word"] for x in all_words[idx_w:idx_w + 3])
            if phrase_upper in window:
                return w["startFrame"]
        return None

    frame_step1 = find_phrase_frame("STEP ONE") or int(round(total_audio_duration * 0.22 * 30))
    frame_step2 = find_phrase_frame("STEP TWO") or int(round(total_audio_duration * 0.40 * 30))
    frame_step3 = find_phrase_frame("STEP THREE") or int(round(total_audio_duration * 0.58 * 30))
    frame_finally = find_phrase_frame("FINALLY") or int(round(total_audio_duration * 0.74 * 30))
    frame_summary = find_phrase_frame("FROM A") or int(round(total_audio_duration * 0.88 * 30))
    frame_cta = find_phrase_frame("COMMENT POTENTIAL") or int(round(total_audio_duration * 0.94 * 30))

    timing_data = {
        "audio": f"{c_id}-ranking/audio.mp3",
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "totalFrames": total_frames,
        "durationSec": round(total_frames / 30, 2),
        "scenes": [
            {
                "id": "hook",
                "image": "tier_d.png",
                "startFrame": 0,
                "endFrame": frame_step1,
                "activeTier": "D",
                "activeScore": "2.0",
                "callouts": [
                    {**c_callouts["hook"][0], "start": 30, "end": frame_step1 - 10},
                    {**c_callouts["hook"][1], "start": 60, "end": frame_step1 - 10}
                ]
            },
            {
                "id": "item_tier_c",
                "image": "tier_c.png",
                "prevImage": "tier_d.png",
                "startFrame": frame_step1,
                "endFrame": frame_step2,
                "activeTier": "C",
                "activeScore": "4.5",
                "wipe": {"start": frame_step1 - 4, "end": frame_step1 + 18},
                "cardDrop": {"tier": "C", "start": frame_step1 + 45, "end": frame_step1 + 65},
                "callouts": [
                    {**c_callouts["tier_c"][0], "start": frame_step1 + 25, "end": frame_step2 - 10}
                ]
            },
            {
                "id": "item_tier_b",
                "image": "tier_b.png",
                "prevImage": "tier_c.png",
                "startFrame": frame_step2,
                "endFrame": frame_step3,
                "activeTier": "B",
                "activeScore": "6.5",
                "wipe": {"start": frame_step2 - 4, "end": frame_step2 + 18},
                "cardDrop": {"tier": "B", "start": frame_step2 + 45, "end": frame_step2 + 65},
                "callouts": [
                    {**c_callouts["tier_b"][0], "start": frame_step2 + 25, "end": frame_step3 - 10},
                    {**c_callouts["tier_b"][1], "start": frame_step2 + 55, "end": frame_step3 - 10}
                ]
            },
            {
                "id": "item_tier_a",
                "image": "tier_a.png",
                "prevImage": "tier_b.png",
                "startFrame": frame_step3,
                "endFrame": frame_finally,
                "activeTier": "A",
                "activeScore": "8.0",
                "wipe": {"start": frame_step3 - 4, "end": frame_step3 + 18},
                "cardDrop": {"tier": "A", "start": frame_step3 + 45, "end": frame_step3 + 65},
                "callouts": [
                    {**c_callouts["tier_a"][0], "start": frame_step3 + 25, "end": frame_finally - 10},
                    {**c_callouts["tier_a"][1], "start": frame_step3 + 55, "end": frame_finally - 10}
                ]
            },
            {
                "id": "item_tier_s",
                "image": "tier_s.png",
                "prevImage": "tier_a.png",
                "startFrame": frame_finally,
                "endFrame": frame_summary,
                "activeTier": "S",
                "activeScore": "9.8",
                "wipe": {"start": frame_finally - 4, "end": frame_finally + 18},
                "cardDrop": {"tier": "S", "start": frame_finally + 45, "end": frame_finally + 65},
                "callouts": [
                    {**c_callouts["tier_s"][0], "start": frame_finally + 25, "end": frame_summary - 10},
                    {**c_callouts["tier_s"][1], "start": frame_finally + 55, "end": frame_summary - 10}
                ]
            },
            {
                "id": "summary",
                "startFrame": frame_summary,
                "endFrame": frame_cta,
                "summaryBoard": {"start": frame_summary, "glideStart": frame_summary + 2, "glideEnd": frame_summary + 30}
            },
            {
                "id": "cta",
                "startFrame": frame_cta,
                "endFrame": total_frames,
                "outroCTA": {"start": frame_cta, "badgeBounce": frame_cta + 5, "commentStagger": 15}
            }
        ]
    }

    timing_src_path = os.path.join(REMOTION_SRC, f"{c_slug}RankingTiming.json")
    with open(timing_src_path, "w", encoding="utf-8") as f:
        json.dump(timing_data, f, indent=2)
    with open(os.path.join(arch_dir, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(timing_data, f, indent=2)
    with open(os.path.join(arch_assets, "timing.json"), "w", encoding="utf-8") as f:
        json.dump(timing_data, f, indent=2)

    # 6. Generate Remotion TSX Component
    comp_code = tsx_template
    comp_code = comp_code.replace("import timingData from './johnRankingTiming.json';", f"import timingData from './{c_slug}RankingTiming.json';")
    comp_code = comp_code.replace("import captionsData from './johnRankingCaptions.json';", f"import captionsData from './{c_slug}RankingCaptions.json';")
    comp_code = comp_code.replace("john-model-ranking/", f"{c_id}-ranking/")
    comp_code = comp_code.replace("export const JohnModelRankingVideo: React.FC = () => {", f"export const {c_comp}: React.FC = () => {{")

    # Name and Subtitle below cards
    comp_code = re.sub(
        r'<div[^>]*>\s*MARLON\s*</div>\s*<div[^>]*>\s*MODEL TRANSFORMATION\s*</div>',
        f'<div style={{{{color: "#ffffff", fontSize: 18, fontWeight: 800, letterSpacing: "2px", textShadow: "0 2px 6px rgba(0,0,0,0.5)"}}}}>{c_name}</div>\n              <div style={{{{color: "rgba(255, 255, 255, 0.7)", fontSize: 13, fontWeight: 600, letterSpacing: "1.5px", marginTop: 2}}}}>{c_sub}</div>',
        comp_code
    )

    # Callout collision avoidance
    callout_search = """          const targetX = c.target.x;
          const targetY = c.target.y;
          const boxX = c.label.x;
          const boxY = c.label.y;

          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;"""

    callout_replace = """          const targetX = c.target.x;
          const targetY = c.target.y;
          const rawBoxX = c.label.x;
          const rawBoxY = c.label.y;

          // Guard: Never allow callouts to sit behind the left 5 ranking cards (x: 0-380, y: 220-750)
          const isBehindLeftCards = rawBoxX < 380 && rawBoxY < 750;
          const boxX = isBehindLeftCards ? 780 : rawBoxX;
          const boxY = isBehindLeftCards ? Math.max(rawBoxY, 320) : rawBoxY;

          const isBoxOnRight = boxX > targetX;
          const boxHeight = c.text.includes('\\n') ? 74 : 52;
          const boxWidth = 220;
          const lineStartX = isBoxOnRight ? boxX : boxX + boxWidth;
          const lineStartY = boxY + boxHeight / 2;"""

    if callout_search in comp_code:
        comp_code = comp_code.replace(callout_search, callout_replace)

    # Subtitles: word accessor & margin 12px
    comp_code = comp_code.replace("margin: '0 7px'", "margin: '0 12px'")
    comp_code = re.sub(
        r'<span\b([^>]*)>\s*\{w\.text\}\s*</span>',
        r'<span\1>{w.word || w.text}</span>',
        comp_code
    )

    comp_tsx_path = os.path.join(REMOTION_SRC, f"{c_comp}.tsx")
    with open(comp_tsx_path, "w", encoding="utf-8") as f:
        f.write(comp_code)
    with open(os.path.join(arch_dir, "Composition.tsx"), "w", encoding="utf-8") as f:
        f.write(comp_code)

    # 7. Register in Root.tsx if not already registered
    if c_comp not in root_tsx_content:
        # Import line
        import_stmt = f"import {{ {c_comp} }} from './{c_comp}';\n"
        root_tsx_content = import_stmt + root_tsx_content

        # Composition declaration
        comp_decl = f"""
      <Composition
        id="{c_comp}"
        component={{{c_comp}}}
        durationInFrames={{{total_frames}}}
        fps={{30}}
        width={{1080}}
        height={{1920}}
      />"""
        root_tsx_content = root_tsx_content.replace("    </>", f"{comp_decl}\n    </>")

    print(f"--> Audio: {round(total_audio_duration, 1)}s | Frames: {total_frames} | Comp: {c_comp} | Package: Ready!")

with open(root_tsx_path, "w", encoding="utf-8") as f:
    f.write(root_tsx_content)

print(f"\nAll 27 new character compositions generated and registered in Root.tsx successfully!")
