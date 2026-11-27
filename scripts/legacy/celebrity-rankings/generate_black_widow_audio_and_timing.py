import os
import json
import subprocess
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

base_dir = r'C:\Users\myoun\Desktop\codex-videogen'
onnx_path = os.path.join(base_dir, r'remotion\work\kokoro-model\kokoro-v1.0.onnx')
voices_path = os.path.join(base_dir, r'remotion\work\kokoro-model\voices-v1.0.bin')
ffmpeg_exe = os.path.join(base_dir, r'tools\ffmpeg\bin\ffmpeg.exe')
whisper_model_path = os.path.join(base_dir, r'engine\models\whisper-base.en')

output_dir = os.path.join(base_dir, r'remotion\public\black-widow-ranking')
os.makedirs(output_dir, exist_ok=True)

wav_path = os.path.join(output_dir, 'audio.wav')
mp3_path = os.path.join(output_dir, 'audio.mp3')
wav_16k_path = os.path.join(output_dir, 'audio_16k.wav')

captions_path = os.path.join(base_dir, r'remotion\src\black_widowRankingCaptions.json')
timing_path = os.path.join(base_dir, r'remotion\src\black_widowRankingTiming.json')

# Funny, Roast-Driven Script for Black Widow (Integer scores 2 -> 4 -> 6 -> 8 -> 10, no 'untuned')
paragraphs = [
    "Could Natasha Romanoff actually pull off supreme high-fashion runway status?",
    "Right now, look at her. She is sitting at a 2 in D-tier.",
    "Undercover mission exhaustion, heavy facial water retention, patchy brows, and tired downward-sloping prey eyes.",
    "People on TikTok are saying she's completely cooked. But is she cooked, or does she just need to looksmax?",
    "Let's fix one flaw at a time and watch her ascend.",
    "Step one: skin barrier detox and hydration.",
    "Flushing out fluid retention reveals smooth, radiant porcelain glass skin and natural lip hydration.",
    "She's still got the tired prey eyes and bloated jaw, but her clear skin jumps her straight to a 4 in C-tier.",
    "Step two: forward posture and jaw definition.",
    "Tightening the submental contour and defining an aggressive mandibular angle carves out a razor-sharp feminine jawline.",
    "Double chin completely eliminated. No more weak silhouette. Now she's locked in at a 6 in B-tier.",
    "Step three: the eye area.",
    "Lifting the outer eye corners for an intense positive canthal tilt, alert hooded feline hunter gaze, and refined arch symmetry.",
    "Those tired eyes now hit Scarlett Johansson's authentic real-life stunning face. That is an instant jump to an 8 in A-tier.",
    "Finally, the divine aesthetic synergy.",
    "Voluminous crimson-red high-fashion waves, sculpted hollow cheekbone shadows, and supreme facial symmetry.",
    "Certified Marvel mogger goddess. She is an undisputed 10 in S-tier.",
    "From a 2 in D-tier to a perfect 10 in S-tier. Proof that you're never cooked, you just need to looksmax.",
    "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
]

print("1. Initializing Kokoro...")
kokoro = Kokoro(onnx_path, voices_path)
voice = 'am_adam'
speed = 1.15
sample_rate = 24000
pause = np.zeros(int(sample_rate * 0.28), dtype=np.float32)

audio_pieces = []
for i, p in enumerate(paragraphs):
    print(f"   Synthesizing ({i+1}/{len(paragraphs)}): {p[:40]}...")
    samples, sr = kokoro.create(p, voice=voice, speed=speed, lang='en-us')
    audio_pieces.append(samples)
    if i < len(paragraphs) - 1:
        audio_pieces.append(pause)

full_audio = np.concatenate(audio_pieces)
sf.write(wav_path, full_audio, sample_rate)
duration = len(full_audio) / sample_rate
print(f"Synthesized Kokoro audio: {duration:.2f}s ({len(full_audio)} samples)")

# 2. Convert to MP3 and 16k WAV
print("2. Converting audio formats with FFmpeg...")
subprocess.run([ffmpeg_exe, '-y', '-i', wav_path, '-b:a', '192k', mp3_path], check=True, capture_output=True)
subprocess.run([ffmpeg_exe, '-y', '-i', wav_path, '-ar', '16000', '-ac', '1', wav_16k_path], check=True, capture_output=True)

# 3. Whisper Word Alignment
print("3. Aligning words with Faster-Whisper...")
whisper_model = WhisperModel(whisper_model_path, device='cpu', compute_type='int8')
audio_16k, _ = sf.read(wav_16k_path, dtype='float32')
segments, info = whisper_model.transcribe(audio_16k, word_timestamps=True, language='en')

all_words = []
for seg in segments:
    for w in seg.words or []:
        all_words.append({
            'word': w.word.strip(),
            'start': round(w.start, 3),
            'end': round(w.end, 3),
            'startFrame': int(round(w.start * 30)),
            'endFrame': int(round(w.end * 30)),
            'probability': round(w.probability, 3)
        })

print(f"Total raw words transcribed: {len(all_words)}")

# Clean tokens (e.g. combine 'D' and '-tier')
cleaned = []
idx = 0
while idx < len(all_words):
    curr = all_words[idx]
    if idx + 1 < len(all_words):
        nxt = all_words[idx+1]
        if curr['word'] in ['D', 'C', 'B', 'A', 'S'] and nxt['word'].lower().startswith('-tier'):
            cleaned.append({
                'word': curr['word'] + nxt['word'],
                'start': curr['start'], 'end': nxt['end'],
                'startFrame': curr['startFrame'], 'endFrame': nxt['endFrame'],
                'probability': curr['probability']
            })
            idx += 2
            continue
    cleaned.append(curr)
    idx += 1

# 4. Generate Captions JSON
blocks = []
cur_block_words = []
for w in cleaned:
    token = w['word']
    cur_block_words.append({
        'text': token,
        'startFrame': w['startFrame'],
        'endFrame': w['endFrame'],
        'start': w['start'],
        'end': w['end']
    })
    is_end = token.endswith('.') or token.endswith('?') or token.endswith('!')
    is_comma = len(cur_block_words) >= 6 and (token.endswith(',') or token.endswith(':'))
    is_long = len(cur_block_words) >= 9
    if is_end or is_comma or is_long:
        blocks.append({
            'startFrame': cur_block_words[0]['startFrame'],
            'endFrame': cur_block_words[-1]['endFrame'] + 6,
            'text': ' '.join([item['text'] for item in cur_block_words]),
            'words': cur_block_words
        })
        cur_block_words = []
if cur_block_words:
    blocks.append({
        'startFrame': cur_block_words[0]['startFrame'],
        'endFrame': cur_block_words[-1]['endFrame'] + 6,
        'text': ' '.join([item['text'] for item in cur_block_words]),
        'words': cur_block_words
    })

with open(captions_path, 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)
print(f"Saved captions: {captions_path} ({len(blocks)} blocks)")

# 5. Find Scene Boundaries
def find_phrase(target_phrase):
    target_lower = target_phrase.lower()
    t_words = target_lower.split()
    for i in range(len(cleaned) - len(t_words) + 1):
        sub = ' '.join([cleaned[i+j]['word'].lower().strip('.,!?:;"\'') for j in range(len(t_words))])
        if sub == target_lower:
            return cleaned[i]['startFrame']
    return None

frame_step1 = find_phrase('step one') or int(round(duration * 0.22 * 30))
frame_step2 = find_phrase('step two') or int(round(duration * 0.40 * 30))
frame_step3 = find_phrase('step three') or int(round(duration * 0.56 * 30))
frame_finally = find_phrase('finally') or int(round(duration * 0.72 * 30))
frame_summary = find_phrase('from a 2') or int(round(duration * 0.86 * 30))
frame_cta = find_phrase('comment potential') or int(round(duration * 0.93 * 30))

total_frames = int(round((duration + 1.8) * 30))

print(f"Key boundary frames: Step1={frame_step1}, Step2={frame_step2}, Step3={frame_step3}, Finally={frame_finally}, Summary={frame_summary}, CTA={frame_cta}, Total={total_frames}")

# Coordinates calibrated for 1.18x Zoom and +120px offset
timing_data = {
    'fps': 30,
    'totalFrames': total_frames,
    'durationSec': round(duration, 2),
    'audio': 'black-widow-ranking/audio.mp3',
    'width': 1080,
    'height': 1920,
    'scenes': [
        {
            'id': 'hook',
            'tier': 'D',
            'score': '2',
            'activeScore': '2',
            'activeTier': 'D',
            'label': '2 PRE-GLOWUP',
            'badge': '2',
            'image': 'tier_d.png',
            'start': 0,
            'end': frame_step1,
            'startFrame': 0,
            'endFrame': frame_step1,
            'callouts': [
                {
                    'text': 'TIRED PREY EYES',
                    'target': {'x': 605, 'y': 595},
                    'label': {'x': 780, 'y': 570},
                    'start': 35,
                    'end': frame_step1 - 15
                },
                {
                    'text': 'FACIAL BLOAT',
                    'target': {'x': 650, 'y': 760},
                    'label': {'x': 780, 'y': 740},
                    'start': 50,
                    'end': frame_step1 - 15
                }
            ]
        },
        {
            'id': 'item_tier_c',
            'tier': 'C',
            'score': '4',
            'activeScore': '4',
            'activeTier': 'C',
            'label': '4 GLASS SKIN',
            'badge': '4',
            'image': 'tier_c.png',
            'prevImage': 'tier_d.png',
            'start': frame_step1,
            'end': frame_step2,
            'startFrame': frame_step1,
            'endFrame': frame_step2,
            'wipe': {'start': frame_step1, 'end': frame_step1 + 24},
            'cardDrop': {'tier': 'C', 'start': frame_step1 + 21, 'end': frame_step1 + 45},
            'callouts': [
                {
                    'text': 'PORCELAIN GLASS SKIN',
                    'target': {'x': 640, 'y': 750},
                    'label': {'x': 780, 'y': 725},
                    'start': frame_step1 + 20,
                    'end': frame_step2 - 15
                }
            ]
        },
        {
            'id': 'item_tier_b',
            'tier': 'B',
            'score': '6',
            'activeScore': '6',
            'activeTier': 'B',
            'label': '6 SCULPTED JAW',
            'badge': '6',
            'image': 'tier_b.png',
            'prevImage': 'tier_c.png',
            'start': frame_step2,
            'end': frame_step3,
            'startFrame': frame_step2,
            'endFrame': frame_step3,
            'wipe': {'start': frame_step2, 'end': frame_step2 + 24},
            'cardDrop': {'tier': 'B', 'start': frame_step2 + 21, 'end': frame_step2 + 45},
            'callouts': [
                {
                    'text': 'MANDIBULAR ANGLE',
                    'target': {'x': 650, 'y': 830},
                    'label': {'x': 780, 'y': 800},
                    'start': frame_step2 + 20,
                    'end': frame_step3 - 15
                },
                {
                    'text': 'SHARP NECK CONTOUR',
                    'target': {'x': 580, 'y': 950},
                    'label': {'x': 780, 'y': 920},
                    'start': frame_step2 + 26,
                    'end': frame_step3 - 15
                }
            ]
        },
        {
            'id': 'item_tier_a',
            'tier': 'A',
            'score': '8',
            'activeScore': '8',
            'activeTier': 'A',
            'label': '8 FELINE HUNTER EYES',
            'badge': '8',
            'image': 'tier_a.png',
            'prevImage': 'tier_b.png',
            'start': frame_step3,
            'end': frame_finally,
            'startFrame': frame_step3,
            'endFrame': frame_finally,
            'wipe': {'start': frame_step3, 'end': frame_step3 + 24},
            'cardDrop': {'tier': 'A', 'start': frame_step3 + 21, 'end': frame_step3 + 45},
            'callouts': [
                {
                    'text': 'POSITIVE CANTHAL TILT',
                    'target': {'x': 615, 'y': 500},
                    'label': {'x': 780, 'y': 475},
                    'start': frame_step3 + 20,
                    'end': frame_finally - 15
                },
                {
                    'text': 'HOODED FELINE GAZE',
                    'target': {'x': 570, 'y': 490},
                    'label': {'x': 780, 'y': 550},
                    'start': frame_step3 + 26,
                    'end': frame_finally - 15
                }
            ]
        },
        {
            'id': 'item_tier_s',
            'tier': 'S',
            'score': '10',
            'activeScore': '10',
            'activeTier': 'S',
            'label': '10 MARVEL GODDESS',
            'badge': '10',
            'image': 'tier_s.png',
            'prevImage': 'tier_a.png',
            'start': frame_finally,
            'end': frame_summary,
            'startFrame': frame_finally,
            'endFrame': frame_summary,
            'wipe': {'start': frame_finally, 'end': frame_finally + 24},
            'cardDrop': {'tier': 'S', 'start': frame_finally + 21, 'end': frame_finally + 45},
            'callouts': [
                {
                    'text': 'CRIMSON FLOW WAVES',
                    'target': {'x': 500, 'y': 240},
                    'label': {'x': 780, 'y': 160},
                    'start': frame_finally + 20,
                    'end': frame_summary - 15
                },
                {
                    'text': 'HOLLOW CHEEK SHADOWS',
                    'target': {'x': 655, 'y': 680},
                    'label': {'x': 780, 'y': 660},
                    'start': frame_finally + 26,
                    'end': frame_summary - 15
                }
            ]
        },
        {
            'id': 'summary',
            'start': frame_summary,
            'end': frame_cta,
            'startFrame': frame_summary,
            'endFrame': frame_cta,
            'activeScore': '10',
            'activeTier': 'S'
        },
        {
            'id': 'cta',
            'start': frame_cta,
            'end': total_frames,
            'startFrame': frame_cta,
            'endFrame': total_frames,
            'activeScore': '10',
            'activeTier': 'S'
        }
    ]
}

with open(timing_path, 'w', encoding='utf-8') as f:
    json.dump(timing_data, f, indent=2)
print(f"Saved timing: {timing_path}")

# Sync script.txt, captions, and timing to archive folder
archive_dir = os.path.join(base_dir, r'apps\Potential AI\Ready to Post Videos\glowup-rank\video 10 - black widow')
with open(os.path.join(archive_dir, 'script.txt'), 'w', encoding='utf-8') as f:
    f.write('=== Natasha Romanoff / Scarlett Johansson (High-Fashion Black Widow) ===\n\n')
    f.write('Natasha Romanoff / Scarlett Johansson (High-Fashion Black Widow)\n')
    f.write('- **Folder**: `video 10 - black widow`\n')
    f.write(f'- **Hook (D-Tier: 2)**:\n  "{paragraphs[0]} {paragraphs[1]} {paragraphs[2]} {paragraphs[3]} {paragraphs[4]}"\n')
    f.write(f'- **Fix 1 (C-Tier: 4 - Porcelain Glass Skin)**:\n  "{paragraphs[5]} {paragraphs[6]} {paragraphs[7]}"\n')
    f.write(f'- **Fix 2 (B-Tier: 6 - Sculpted Jaw & Neck)**:\n  "{paragraphs[8]} {paragraphs[9]} {paragraphs[10]}"\n')
    f.write(f'- **Fix 3 (A-Tier: 8 - Feline Hunter Gaze)**:\n  "{paragraphs[11]} {paragraphs[12]} {paragraphs[13]}"\n')
    f.write(f'- **Fix 4 (S-Tier: 10 - Marvel Mogger Synergy)**:\n  "{paragraphs[14]} {paragraphs[15]} {paragraphs[16]}"\n')
    f.write(f'- **Summary**: "{paragraphs[17]}"\n')
    f.write(f'- **Outro CTA**: "{paragraphs[18]}"\n')

import shutil
shutil.copy2(captions_path, os.path.join(archive_dir, 'captions.json'))
shutil.copy2(captions_path, os.path.join(archive_dir, 'black_widowRankingCaptions.json'))
shutil.copy2(timing_path, os.path.join(archive_dir, 'timing.json'))
shutil.copy2(timing_path, os.path.join(archive_dir, 'black_widowRankingTiming.json'))
shutil.copy2(mp3_path, os.path.join(archive_dir, 'assets', 'audio.mp3'))
print("Synchronized all audio, captions, and timing data!")
