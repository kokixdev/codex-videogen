import os
import sys
import json
import numpy as np
import soundfile as sf
import subprocess
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

base_dir = r"C:\Users\myoun\Desktop\codex-videogen"
remotion_public = os.path.join(base_dir, "remotion", "public")
remotion_src = os.path.join(base_dir, "remotion", "src")
ffmpeg_path = os.path.join(base_dir, "tools", "ffmpeg", "bin", "ffmpeg.exe")

model_path = os.path.join(base_dir, "remotion", "work", "kokoro-model", "kokoro-v1.0.onnx")
voices_path = os.path.join(base_dir, "remotion", "work", "kokoro-model", "voices-v1.0.bin")
whisper_model_path = os.path.join(base_dir, "engine", "models", "whisper-base.en")

print("Loading Kokoro ONNX...")
kokoro = Kokoro(model_path, voices_path)

print("Loading Whisper model...")
whisper = WhisperModel(whisper_model_path, device="cpu", compute_type="int8")

celebrities = [
    {
        "id": "tom-cruise",
        "name": "Tom Cruise",
        "slug": "tom_cruise",
        "comp_name": "TomCruiseRankingVideo",
        "paragraphs": [
            "Could Tom Cruise actually pull off peak runway supermodel status? Right now, he's sitting at a 2.0 in D-tier. Recessed jaw posture, heavy flight-suit bloat, and tired downward-sloping prey eyes. People say he's cooked... but is he cooked, or is he just untuned? Let's fix one flaw at a time and see how far he ascends.",
            "Step one: eliminate the cockpit dehydration and facial puffiness. An aggressive ice debloating routine brings out fresh, glowing glass skin. His facial thirds are already snapping into place, jumping him straight to a 4.5 in C-tier.",
            "Step two: rebuild the jawline. Proper tongue posture and forward growth tighten up the neck contour and expose a chiseled mandibular angle. No more soft silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area. We drop the brow down, eliminate upper eyelid exposure, and lock in a sharp positive canthal tilt. Those tired prey eyes are now piercing hooded hunter eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. A razor-sharp feathered haircut with high volume, deep hollow cheekbones, tailored black leather aviator styling, and effortless high-fashion symmetry. He just achieved certified Hollywood mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "angelina-jolie",
        "name": "Angelina Jolie",
        "slug": "angelina_jolie",
        "comp_name": "AngelinaJolieRankingVideo",
        "paragraphs": [
            "Could Angelina Jolie actually achieve undisputed supermodel royalty? Right now, she's sitting at a 2.0 in D-tier. Red carpet camera flash bloat, softer cheek contour, and tired, downward-sloping prey eyes. People claim she's cooked... but is she cooked, or is she just untuned? Let's fix one feature at a time and watch her ascend.",
            "Step one: reset the skin barrier. A deep lymphatic drainage massage and ice debloating eliminates all water retention, unlocking flawless porcelain glass skin. Her facial harmony is already showing, jumping her straight to a 4.5 in C-tier.",
            "Step two: chisel the jawline. Taut neck posture and forward growth carve out a razor-sharp mandibular border with zero soft tissue. That iconic angular jawline is locked in at a 6.5 in B-tier.",
            "Step three: the gaze. We lift the lateral cantus, eliminate hooding irregularities, and establish an aggressive positive canthal tilt. Those tired eyes are now piercing feline hunter eyes with an intoxicating gaze. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the high-fashion synergy. Ultra-sculpted hollow cheekbones, sculpted lip symmetry, voluminous brunette blowout, and a sleek black velvet gown. She just unlocked certified runway goddess status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "patrick-bateman",
        "name": "Patrick Bateman",
        "slug": "patrick_bateman",
        "comp_name": "PatrickBatemanRankingVideo",
        "paragraphs": [
            "Could Patrick Bateman actually pull off peak Wall Street mogger status? Right now, he's sitting at a 2.0 in D-tier. Morning puffy face, broken skin barrier, and tired downward-sloping prey eyes. He's completely cooked... or is he just untuned? Let's fix one flaw at a time and see how far he ascends.",
            "Step one: the ice pack mask and deep pore cleanser. Peeling off the impurities and debloating water retention reveals pristine, ultra-clean glass skin. His facial structure is already coming through, jumping him straight to a 4.5 in C-tier.",
            "Step two: proper tongue posture and jaw tension release. Forward growth carves out a razor-sharp mandibular angle and tight neck contour. No more soft silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area. Low straight horizontal brows, zero upper eyelid exposure, and an intense positive canthal tilt. Those tired eyes are now piercing predatory hunter eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. Slicked-back 80s executive flow, deep hollow cheekbone shadows, tailored pinstripe suit with an Oliver Peoples frame. He just unlocked certified Wall Street mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "tony-stark",
        "name": "Tony Stark",
        "slug": "tony_stark",
        "comp_name": "TonyStarkRankingVideo",
        "paragraphs": [
            "Could Tony Stark actually pull off peak high-fashion billionaire status? Right now, he's sitting at a 2.0 in D-tier. Late-night workshop bloat, unkept stubble, and tired downward-sloping prey eyes. People say he's cooked... but is he cooked, or is he just untuned? Let's fix one feature at a time and watch him ascend.",
            "Step one: ditch the workshop fatigue. A clean barrier reset and ice debloating flushes the puffiness and reveals glowing glass skin. His facial thirds are already snapping into place, jumping him straight to a 4.5 in C-tier.",
            "Step two: the mandibular contour. Proper tongue posture and razor-sharp goatee detailing define a sculpted jawline with zero neck softness. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the gaze. Low straight brows, positive canthal tilt, and piercing alert hunter eyes with red-tinted Stark frames. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the billionaire aesthetic synergy. Textured high-volume hair, deep hollow cheekbones, tailored charcoal tuxedo with a subtle glowing Arc Reactor glow. Certified Marvel mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "captain-america",
        "name": "Captain America",
        "slug": "captain_america",
        "comp_name": "CaptainAmericaRankingVideo",
        "paragraphs": [
            "Could Steve Rogers actually become the ultimate golden-ratio super-soldier? Right now, he's sitting at a 2.0 in D-tier. Soft pre-serum jaw posture, tired eyes, and unstyled hair. People think he's cooked... but is he cooked, or is he just untuned? Let's fix one feature at a time and see how far he ascends.",
            "Step one: skin barrier restoration. Clearing out dullness and debloating facial water retention reveals radiant glass skin. His facial thirds are already aligning, jumping him straight to a 4.5 in C-tier.",
            "Step two: forward growth and posture. Taut neck contour and an aggressive gonial angle carve out a textbook square superhero jawline. No more weak chin. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area. Eliminating upper eyelid exposure and locking in low horizontal brows with a positive canthal tilt. Those tired eyes are now piercing hooded hunter eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the super-soldier synergy. Classic 1940s side part with textured volume, deep hollow cheekbones, tailored tactical leather jacket, and supreme facial symmetry. Certified Avenger mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "thor",
        "name": "Thor",
        "slug": "thor",
        "comp_name": "ThorRankingVideo",
        "paragraphs": [
            "Could Thor actually pull off peak Asgardian god aesthetic? Right now, he's sitting at a 2.0 in D-tier. Post-battle bloat, unruly patchy beard, and heavy tired prey eyes. He's completely cooked... or is he just untuned? Let's fix one flaw at a time and see how high he ascends.",
            "Step one: ice water therapy and beard cleanup. Clearing water retention and hydrating the skin reveals smooth, sun-kissed glass skin. His facial thirds are snapping into place, jumping him straight to a 4.5 in C-tier.",
            "Step two: forward posture and neck tightening. Carving out a wide masculine jawline with a sharp gonial angle. Zero double chin. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area. Low straight brows, zero upper lid exposure, and an intense positive canthal tilt with striking lightning-blue irises. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the divine aesthetic synergy. Voluminous golden Viking locks, deep hollow cheekbone shadows, battle-ready dark armored chestplate, and flawless facial symmetry. Certified Asgardian mogger. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "black-widow",
        "name": "Black Widow",
        "slug": "black_widow",
        "comp_name": "BlackWidowRankingVideo",
        "paragraphs": [
            "Could Natasha Romanoff actually pull off supreme high-fashion runway status? Right now, she's sitting at a 2.0 in D-tier. Undercover mission exhaustion, facial water retention, and tired downward-sloping prey eyes. Is she cooked, or is she just untuned? Let's fix one flaw at a time and watch her ascend.",
            "Step one: detox and ice debloating. Removing all puffiness reveals radiant porcelain glass skin and natural lip hydration. Her facial harmony is already showing, jumping her straight to a 4.5 in C-tier.",
            "Step two: neck posture and jawline definition. Tightening the submental contour defines a razor-sharp feminine jawline. Now she's locked in at a 6.5 in B-tier.",
            "Step three: the eyes. Lifting the outer eye corners for a dramatic positive canthal tilt, alert hooded feline eyes, and refined arch symmetry. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. Voluminous crimson-red waves framing the face, hollow cheekbone contour, tailored black tactical jumpsuit, and flawless symmetry. Certified Marvel mogger goddess. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "spider-man",
        "name": "Spider-Man",
        "slug": "spider_man",
        "comp_name": "SpiderManRankingVideo",
        "paragraphs": [
            "Could Peter Parker actually transition from boyish teenager to high-fashion British supermodel? Right now, he's sitting at a 2.0 in D-tier. Soft round face, mouth-breather jaw posture, and sleepy prey eyes. People say he's cooked... but is he really cooked, or is he just untuned? Let's fix one feature at a time and watch him ascend.",
            "Step one: eliminate the late-night patrol bloat. Ice debloating and hydration reveal clean, glowing glass skin. His facial thirds are already emerging, jumping him straight to a 4.5 in C-tier.",
            "Step two: proper tongue posture and jaw training. Forward growth tightens the neck and defines a sharp angular jawline. No more round silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area. Low straight brows, zero upper lid exposure, and an alert positive canthal tilt. Those soft eyes are now piercing hooded hunter eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. A textured high-volume crop fade, deep hollow cheekbones, tailored double-breasted black coat, and supreme symmetry. Certified high-fashion mogger. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "thomas-shelby",
        "name": "Thomas Shelby",
        "slug": "thomas_shelby",
        "comp_name": "ThomasShelbyRankingVideo",
        "paragraphs": [
            "Could Thomas Shelby actually pull off peak runway mogger status? Right now, he's sitting at a 2.0 in D-tier. Birmingham factory smoke bloat, rough skin barrier, and tired droopy eyes. He's completely cooked... or is he just untuned? Let's fix one flaw at a time and see how far he ascends.",
            "Step one: flush out the smoke toxins and facial bloat. A cold water reset clears the redness and brings out smooth, calm glass skin. His facial bone structure is already showing, jumping him straight to a 4.5 in C-tier.",
            "Step two: mandibular definition. Forward growth and strict tongue posture tighten the neck and carve out a razor-sharp jawline. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the gaze. Low straight brows, deep-set eye sockets, and an aggressive positive canthal tilt with icy blue irises. Those tired eyes are now lethal hooded hunter eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. The iconic razor-disconnected undercut fade, legendary hollow cheekbone shadows, tailored wool overcoat, and supreme symmetry. By order of the Peaky Blinders, he just achieved certified mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    },
    {
        "id": "superman",
        "name": "Superman",
        "slug": "superman",
        "comp_name": "SupermanRankingVideo",
        "paragraphs": [
            "Could Clark Kent actually achieve undisputed Greek-god supermodel status? Right now, he's sitting at a 2.0 in D-tier. Office desk posture, reporter glasses bloat, and soft undefined jawline. People think he's cooked... but is he cooked, or is he just untuned? Let's fix one feature at a time and watch him ascend.",
            "Step one: eliminate facial water retention. An intense debloating routine flushes the puffiness and reveals clear, glowing glass skin. His facial thirds are instantly aligning, jumping him straight to a 4.5 in C-tier.",
            "Step two: forward jaw projection. Proper posture tightens the neck contour and exposes that legendary square cleft-chin jawline. No more desk-slouch silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: ditch the spectacles. Low straight horizontal brows, zero upper lid exposure, and an intense positive canthal tilt with piercing blue eyes. That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy. Iconic Superman curl with high textured volume, deep hollow cheekbones, tailored charcoal suit, and textbook Greek-god symmetry. Certified Kryptonian mogger. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ]
    }
]

def synthesize_and_align(celeb):
    print(f"\n=======================================================")
    print(f"Processing: {celeb['name']} ({celeb['id']})")
    print(f"=======================================================")
    
    pub_dir = os.path.join(remotion_public, f"{celeb['id']}-ranking")
    os.makedirs(pub_dir, exist_ok=True)
    
    # 1. Synthesize audio with Kokoro
    combined_audio = []
    sr = 24000
    silence = np.zeros(int(sr * 0.28), dtype=np.float32)
    
    for i, para in enumerate(celeb["paragraphs"]):
        samples, _ = kokoro.create(para, voice="am_adam", speed=1.15, lang="en-us")
        combined_audio.append(samples)
        if i < len(celeb["paragraphs"]) - 1:
            combined_audio.append(silence)
            
    full_audio = np.concatenate(combined_audio)
    wav_path = os.path.join(pub_dir, "audio.wav")
    mp3_path = os.path.join(pub_dir, "audio.mp3")
    wav16_path = os.path.join(pub_dir, "audio_16k.wav")
    
    sf.write(wav_path, full_audio, sr)
    print(f"  Saved master wav: {wav_path} ({len(full_audio)/sr:.2f}s)")
    
    # Convert to MP3 and 16kHz WAV for Whisper
    subprocess.run([ffmpeg_path, "-y", "-i", wav_path, "-b:a", "192k", mp3_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    subprocess.run([ffmpeg_path, "-y", "-i", wav_path, "-ar", "16000", "-ac", "1", wav16_path], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    
    # 2. Whisper alignment
    print("  Running Whisper word-level alignment...")
    audio_data, _ = sf.read(wav16_path, dtype='float32')
    segments, info = whisper.transcribe(audio_data, word_timestamps=True, language='en')
    
    words = []
    for s in segments:
        for w in s.words:
            clean_word = w.word.strip().upper()
            if clean_word:
                words.append({
                    "word": clean_word,
                    "start": round(w.start, 3),
                    "end": round(w.end, 3),
                    "startFrame": int(round(w.start * 30)),
                    "endFrame": int(round(w.end * 30))
                })
                
    # Group words into karaoke caption blocks
    captions = []
    cur_block = []
    for w in words:
        cur_block.append(w)
        if len(cur_block) >= 5 or w["word"].endswith(('.', '?', '!', '...', 'STATUS', 'SYNERGY')):
            captions.append({
                "start": cur_block[0]["start"],
                "end": cur_block[-1]["end"],
                "startFrame": cur_block[0]["startFrame"],
                "endFrame": cur_block[-1]["endFrame"],
                "words": cur_block
            })
            cur_block = []
    if cur_block:
        captions.append({
            "start": cur_block[0]["start"],
            "end": cur_block[-1]["end"],
            "startFrame": cur_block[0]["startFrame"],
            "endFrame": cur_block[-1]["endFrame"],
            "words": cur_block
        })
        
    captions_file = os.path.join(remotion_src, f"{celeb['slug']}RankingCaptions.json")
    with open(captions_file, "w", encoding="utf-8") as f:
        json.dump(captions, f, indent=2)
    print(f"  Saved captions: {captions_file} ({len(captions)} blocks, {len(words)} words)")
    
    # 3. Build Scene Timing
    # Total duration and frame count
    total_duration = len(full_audio) / sr
    total_frames = int(round(total_duration * 30))
    
    # Determine scene cut boundaries from paragraphs
    # Paragraph 0: hook
    # Paragraph 1: tier_c
    # Paragraph 2: tier_b
    # Paragraph 3: tier_a
    # Paragraph 4: tier_s
    # Paragraph 5: summary
    # Paragraph 6: cta
    p_lengths = [len(kokoro.create(p, voice="am_adam", speed=1.15)[0]) / sr for p in celeb["paragraphs"]]
    cum_times = [0.0]
    for l in p_lengths:
        cum_times.append(cum_times[-1] + l + 0.28)
        
    f_cuts = [int(round(t * 30)) for t in cum_times]
    
    timing = {
        "audio": f"{celeb['id']}-ranking/audio.mp3",
        "fps": 30,
        "width": 1080,
        "height": 1920,
        "totalFrames": total_frames,
        "durationSec": round(total_duration, 2),
        "scenes": [
            {
                "id": "hook",
                "tier": "D",
                "score": "2.0",
                "badge": "2.0",
                "label": "2.0 UNTUNED",
                "start": 0,
                "end": f_cuts[1],
                "activeScore": "2.0",
                "activeTier": "D",
                "callouts": [
                    {"text": "FACIAL BLOAT", "target": {"x": 600, "y": 700}, "label": {"x": 800, "y": 660}, "start": 30, "end": f_cuts[1] - 15},
                    {"text": "TIRED PREY EYES", "target": {"x": 470, "y": 560}, "label": {"x": 50, "y": 520}, "start": 45, "end": f_cuts[1] - 15}
                ]
            },
            {
                "id": "item_tier_c",
                "tier": "C",
                "score": "4.5",
                "badge": "4.5",
                "label": "4.5 GLASS SKIN",
                "start": f_cuts[1],
                "end": f_cuts[2],
                "activeScore": "4.5",
                "activeTier": "C",
                "wipe": {"start": f_cuts[1], "end": f_cuts[1] + 24},
                "callouts": [
                    {"text": "DEBLOATED GLASS SKIN", "target": {"x": 540, "y": 760}, "label": {"x": 800, "y": 720}, "start": f_cuts[1] + 18, "end": f_cuts[2] - 15}
                ]
            },
            {
                "id": "item_tier_b",
                "tier": "B",
                "score": "6.5",
                "badge": "6.5",
                "label": "6.5 CHISELED JAW",
                "start": f_cuts[2],
                "end": f_cuts[3],
                "activeScore": "6.5",
                "activeTier": "B",
                "wipe": {"start": f_cuts[2], "end": f_cuts[2] + 24},
                "callouts": [
                    {"text": "FORWARD JAW GROWTH", "target": {"x": 540, "y": 910}, "label": {"x": 800, "y": 870}, "start": f_cuts[2] + 18, "end": f_cuts[3] - 15},
                    {"text": "TAUT NECK CONTOUR", "target": {"x": 500, "y": 1020}, "label": {"x": 50, "y": 980}, "start": f_cuts[2] + 24, "end": f_cuts[3] - 15}
                ]
            },
            {
                "id": "item_tier_a",
                "tier": "A",
                "score": "8.0",
                "badge": "8.0",
                "label": "8.0 HUNTER EYES",
                "start": f_cuts[3],
                "end": f_cuts[4],
                "activeScore": "8.0",
                "activeTier": "A",
                "wipe": {"start": f_cuts[3], "end": f_cuts[3] + 24},
                "callouts": [
                    {"text": "POSITIVE CANTHAL TILT", "target": {"x": 570, "y": 530}, "label": {"x": 800, "y": 490}, "start": f_cuts[3] + 18, "end": f_cuts[4] - 15},
                    {"text": "HOODED HUNTER GAZE", "target": {"x": 490, "y": 530}, "label": {"x": 50, "y": 490}, "start": f_cuts[3] + 24, "end": f_cuts[4] - 15}
                ]
            },
            {
                "id": "item_tier_s",
                "tier": "S",
                "score": "9.8",
                "badge": "9.8",
                "label": "9.8 PEAK MOGGER",
                "start": f_cuts[4],
                "end": f_cuts[5],
                "activeScore": "9.8",
                "activeTier": "S",
                "wipe": {"start": f_cuts[4], "end": f_cuts[4] + 24},
                "callouts": [
                    {"text": "HAIR AESTHETIC FLOW", "target": {"x": 440, "y": 340}, "label": {"x": 50, "y": 340}, "start": f_cuts[4] + 18, "end": f_cuts[5] - 15},
                    {"text": "HOLLOW CHEEK SHADOWS", "target": {"x": 630, "y": 680}, "label": {"x": 800, "y": 640}, "start": f_cuts[4] + 24, "end": f_cuts[5] - 15}
                ]
            },
            {
                "id": "summary",
                "start": f_cuts[5],
                "end": f_cuts[6],
                "activeScore": "9.8",
                "activeTier": "S"
            },
            {
                "id": "cta",
                "start": f_cuts[6],
                "end": total_frames,
                "activeScore": "9.8",
                "activeTier": "S"
            }
        ]
    }
    
    timing_file = os.path.join(remotion_src, f"{celeb['slug']}RankingTiming.json")
    with open(timing_file, "w", encoding="utf-8") as f:
        json.dump(timing, f, indent=2)
    print(f"  Saved timing: {timing_file} (Total frames: {total_frames}, {total_duration:.2f}s)")
    
    return total_frames

def main():
    print("=== Synthesizing & Aligning All 10 Celebrities with Kokoro ===")
    results = {}
    for c in celebrities:
        tf = synthesize_and_align(c)
        results[c["comp_name"]] = tf
    print("\n=== SUMMARY OF COMPLETED SYNTHESIS ===")
    for k, v in results.items():
        print(f"  {k:32}: {v} frames ({v/30:.2f}s)")

if __name__ == "__main__":
    main()
