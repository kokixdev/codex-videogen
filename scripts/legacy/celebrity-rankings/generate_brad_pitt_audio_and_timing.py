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

output_dir = os.path.join(base_dir, r'remotion\public\brad-pitt-ranking')
os.makedirs(output_dir, exist_ok=True)

wav_path = os.path.join(output_dir, 'audio.wav')
mp3_path = os.path.join(output_dir, 'audio.mp3')
wav_16k_path = os.path.join(output_dir, 'audio_16k.wav')

captions_path = os.path.join(base_dir, r'remotion\src\brad_pittRankingCaptions.json')
timing_path = os.path.join(base_dir, r'remotion\src\brad_pittRankingTiming.json')

archive_dir = os.path.join(base_dir, r'apps\Potential AI\Ready to Post Videos\glowup-rank\video 18 - brad pitt')

paragraphs = [
    "Could Brad Pitt reach the undisputed pinnacle of 90s shredded looksmaxxing aesthetics?",
    "Right now, he is sitting at an unoptimized 2 in D-tier.",
    "Morning beer bloat, rough dehydrated skin, and tired downward-sloping prey eyes.",
    "He is completely cooked... or does he just need to looksmax?",
    "Let's fix one flaw at a time and see how far he ascends.",
    "Step one: flush out the facial water retention and rebuild the skin barrier.",
    "Pure cold therapy and hydration bring out effortless golden-hour glass skin.",
    "His iconic facial bone structure begins to awaken, jumping him straight to a 4 in C-tier.",
    "Step two: the Tyler Durden mandible.",
    "Chewing resistance and textbook tongue posture carve out a legendary razor-sharp square jaw with deep gonial angles.",
    "The neck is completely tight and sculpted. Now he is locked in at a 6 in B-tier.",
    "Step three: the eye area.",
    "We drop the brow, eliminate upper eyelid exposure, and lock in an aggressive positive canthal tilt.",
    "Those fatigued prey eyes are now razor-sharp hooded hunter eyes with an intoxicating charismatic gaze.",
    "That is an instant jump to an 8 in A-tier.",
    "Finally, the aesthetic synergy.",
    "Signature bleached textured volume, hollow sculpted cheekbone shadows, and textbook Hollywood golden ratio symmetry.",
    "He just achieved certified ultimate mogger status. That is a 10 in S-tier.",
    "From a 2 D-tier to a 10 S-tier. Proof that you are never cooked, you just need to looksmax.",
    "Comment POTENTIAL AI below to scan your facial rating and see your true genetic ceiling."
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

# 3. Whisper Alignment
print("3. Aligning words with Faster-Whisper...")
whisper_model = WhisperModel(whisper_model_path, device="cpu", compute_type="int8")
segments, info = whisper_model.transcribe(wav_16k_path, word_timestamps=True, language="en")

raw_words = []
for segment in segments:
    for word in segment.words:
        token = word.word.strip()
        if token:
            raw_words.append({
                'word': token,
                'start': round(word.start, 2),
                'end': round(word.end, 2),
                'startFrame': int(round(word.start * 30)),
                'endFrame': int(round(word.end * 30)),
                'probability': round(word.probability, 2)
            })

cleaned = []
idx = 0
while idx < len(raw_words):
    curr = raw_words[idx]
    if idx + 1 < len(raw_words):
        nxt = raw_words[idx + 1]
        if curr['word'].endswith('-') or nxt['word'].startswith('-'):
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
    is_comma = len(cur_block_words) >= 5 and (token.endswith(',') or token.endswith(':'))
    is_long = len(cur_block_words) >= 8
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

timing_data = {
    'fps': 30,
    'totalFrames': total_frames,
    'durationSec': round(duration, 2),
    'audio': 'brad-pitt-ranking/audio.mp3',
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
                    'target': {'x': 580, 'y': 550},
                    'label': {'x': 780, 'y': 520},
                    'start': 35,
                    'end': frame_step1 - 15
                },
                {
                    'text': 'MORNING BLOAT',
                    'target': {'x': 640, 'y': 740},
                    'label': {'x': 780, 'y': 710},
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
                    'text': 'GOLDEN GLASS SKIN',
                    'target': {'x': 630, 'y': 720},
                    'label': {'x': 780, 'y': 690},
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
            'label': '6 TYLER DURDEN JAW',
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
                    'text': 'TYLER DURDEN JAW',
                    'target': {'x': 640, 'y': 830},
                    'label': {'x': 780, 'y': 800},
                    'start': frame_step2 + 20,
                    'end': frame_step3 - 15
                },
                {
                    'text': 'SHARP GONIAL ANGLE',
                    'target': {'x': 670, 'y': 880},
                    'label': {'x': 780, 'y': 910},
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
            'label': '8 HOODED HUNTER EYES',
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
                    'target': {'x': 610, 'y': 530},
                    'label': {'x': 780, 'y': 500},
                    'start': frame_step3 + 20,
                    'end': frame_finally - 15
                },
                {
                    'text': 'HOODED HUNTER GAZE',
                    'target': {'x': 470, 'y': 530},
                    'label': {'x': 230, 'y': 500},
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
            'label': '10 ULTIMATE MOGGER',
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
                    'text': 'SCULPTED HOLLOW CHEEKS',
                    'target': {'x': 650, 'y': 650},
                    'label': {'x': 780, 'y': 620},
                    'start': frame_finally + 20,
                    'end': frame_summary - 15
                },
                {
                    'text': 'HOLLYWOOD MOGGER',
                    'target': {'x': 540, 'y': 460},
                    'label': {'x': 230, 'y': 430},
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
print(f"Saved timing: {timing_path} ({len(timing_data['scenes'])} scenes)")

# Also archive copies
os.makedirs(archive_dir, exist_ok=True)
with open(os.path.join(archive_dir, 'script.txt'), 'w', encoding='utf-8') as f:
    f.write('\n\n'.join(paragraphs))
with open(os.path.join(archive_dir, 'captions.json'), 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)
with open(os.path.join(archive_dir, 'brad_pittRankingCaptions.json'), 'w', encoding='utf-8') as f:
    json.dump(blocks, f, indent=2)
with open(os.path.join(archive_dir, 'timing.json'), 'w', encoding='utf-8') as f:
    json.dump(timing_data, f, indent=2)
with open(os.path.join(archive_dir, 'brad_pittRankingTiming.json'), 'w', encoding='utf-8') as f:
    json.dump(timing_data, f, indent=2)

print("Done generating audio and timing for Brad Pitt!")
