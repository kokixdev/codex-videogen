import os
import json
import subprocess
import soundfile as sf
import numpy as np
from kokoro_onnx import Kokoro
from faster_whisper import WhisperModel

onnx_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\kokoro-v1.0.onnx'
voices_path = r'C:\Users\myoun\Desktop\codex-videogen\remotion\work\kokoro-model\voices-v1.0.bin'
ffmpeg_exe = r'C:\Users\myoun\Desktop\codex-videogen\tools\ffmpeg\bin\ffmpeg.exe'
whisper_model_path = r'C:\Users\myoun\Desktop\codex-videogen\engine\models\whisper-base.en'

kokoro = Kokoro(onnx_path, voices_path)
voice = 'am_adam'
speed = 1.15
sample_rate = 24000
pause = np.zeros(int(sample_rate * 0.28), dtype=np.float32)

whisper_model = WhisperModel(whisper_model_path, device='cpu', compute_type='int8')

videos_config = [
    {
        'id': 'video_1',
        'name': 'Marlon AI Model',
        'dir': r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\john-model-ranking',
        'captions_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\johnRankingCaptions.json',
        'timing_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\johnRankingTiming.json',
        'paragraphs': [
            "Could Marlon actually pull off peak male model status?",
            "Right now, he's sitting at a 2.0 in D-tier.",
            "Recessed jawline, heavy facial bloat, and tired, downward-sloping prey eyes.",
            "He's completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: ditch the patchy beard and clear out the active breakouts.",
            "A clean barrier reset brings out fresh glass skin.",
            "His facial structure is already coming through, jumping him straight to a 4.5 in C-tier.",
            "Step two: rebuild the jawline.",
            "Proper tongue posture and forward growth tighten up the neck and carve out a razor-sharp jawline.",
            "No more mouth-breather silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area.",
            "We drop the brow down, get rid of upper eyelid exposure, and lock in a positive canthal tilt.",
            "Those tired prey eyes are now hooded hunter eyes with an intense, piercing gaze.",
            "That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "We add high-volume textured hair to balance facial thirds, revealing deep hollow cheekbones and effortless high-fashion symmetry.",
            "He just achieved certified mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ],
        'callouts_spec': {
            'hook': [
                {'text': 'WRECKED SKIN\nBARRIER', 'target': {'x': 680, 'y': 880}, 'label': {'x': 680, 'y': 700}},
                {'text': 'MOUTH-BREATHER\nJAW', 'target': {'x': 480, 'y': 1120}, 'label': {'x': 80, 'y': 1050}}
            ],
            'tier_c': [
                {'text': 'GLASS SKIN\nRESET', 'target': {'x': 680, 'y': 880}, 'label': {'x': 680, 'y': 700}}
            ],
            'tier_b': [
                {'text': 'FORWARD JAW\nGROWTH', 'target': {'x': 520, 'y': 1140}, 'label': {'x': 680, 'y': 1050}},
                {'text': 'RAZOR-SHARP\nCONTOUR', 'target': {'x': 500, 'y': 1180}, 'label': {'x': 80, 'y': 1150}}
            ],
            'tier_a': [
                {'text': 'POSITIVE\nCANTHAL TILT', 'target': {'x': 630, 'y': 730}, 'label': {'x': 680, 'y': 620}},
                {'text': 'HOODED HUNTER\nEYES', 'target': {'x': 450, 'y': 730}, 'label': {'x': 80, 'y': 680}}
            ],
            'tier_s': [
                {'text': 'TEXTURED HAIR\nVOLUME', 'target': {'x': 460, 'y': 480}, 'label': {'x': 80, 'y': 400}},
                {'text': 'HOLLOW CHEEKBONE\nSHADOWS', 'target': {'x': 660, 'y': 880}, 'label': {'x': 680, 'y': 820}}
            ]
        }
    },
    {
        'id': 'video_2',
        'name': 'Leonardo 90s Aesthetic',
        'dir': r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\leonardo-model-ranking',
        'captions_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\leonardoRankingCaptions.json',
        'timing_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\leonardoRankingTiming.json',
        'paragraphs': [
            "Could Leonardo actually pull off peak 90s supermodel status?",
            "Right now, he's sitting at a 2.0 in D-tier.",
            "Recessed jawline, heavy facial bloat, and tired, downward-sloping prey eyes.",
            "He's completely cooked... or is he just untuned?",
            "Let's fix one flaw at a time and see how far he ascends.",
            "Step one: ditch the patchy beard and strip out the facial water retention.",
            "A clean barrier reset and ice debloating brings out fresh glass skin.",
            "His facial structure is already coming through, jumping him straight to a 4.5 in C-tier.",
            "Step two: rebuild the jawline.",
            "Proper tongue posture and forward growth tighten up the neck and carve out a razor-sharp jawline.",
            "No more mouth-breather silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: the eye area.",
            "We drop the brow down, get rid of upper eyelid exposure, and lock in a positive canthal tilt.",
            "Those tired prey eyes are now hooded hunter eyes with an intense, piercing gaze.",
            "That's an instant jump to an 8.0 in A-tier.",
            "Finally, the aesthetic synergy.",
            "We add that iconic 90s blonde curtain flow haircut to frame the face, revealing deep hollow cheekbones and effortless high-fashion symmetry.",
            "He just achieved certified 90s mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ],
        'callouts_spec': {
            'hook': [
                {'text': 'BLOATED\nMIDFACE', 'target': {'x': 620, 'y': 740}, 'label': {'x': 680, 'y': 640}},
                {'text': 'TIRED PREY\nEYES', 'target': {'x': 450, 'y': 560}, 'label': {'x': 80, 'y': 500}}
            ],
            'tier_c': [
                {'text': 'CLEAN SHAVED\nGLASS SKIN', 'target': {'x': 540, 'y': 820}, 'label': {'x': 680, 'y': 740}},
                {'text': 'DEBLOATED\nCHEEKS', 'target': {'x': 630, 'y': 730}, 'label': {'x': 80, 'y': 690}}
            ],
            'tier_b': [
                {'text': 'FORWARD GROWTH\nJAWLINE', 'target': {'x': 540, 'y': 910}, 'label': {'x': 680, 'y': 890}},
                {'text': 'CHISELED NECK\nCONTOUR', 'target': {'x': 510, 'y': 1040}, 'label': {'x': 80, 'y': 1020}}
            ],
            'tier_a': [
                {'text': 'POSITIVE\nCANTHAL TILT', 'target': {'x': 570, 'y': 530}, 'label': {'x': 680, 'y': 450}},
                {'text': 'HOODED HUNTER\nGAZE', 'target': {'x': 490, 'y': 530}, 'label': {'x': 80, 'y': 480}}
            ],
            'tier_s': [
                {'text': '90S CURTAIN\nFLOW', 'target': {'x': 430, 'y': 340}, 'label': {'x': 80, 'y': 290}},
                {'text': 'HOLLOW CHEEK\nSHADOWS', 'target': {'x': 630, 'y': 690}, 'label': {'x': 680, 'y': 650}}
            ]
        }
    },
    {
        'id': 'video_3',
        'name': 'Marlon Streamer Red Carpet',
        'dir': r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\marlon-streamer-ranking',
        'captions_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\marlonStreamerCaptions.json',
        'timing_file': r'C:\Users\myoun\Desktop\codex-videogen\remotion\src\marlonStreamerTiming.json',
        'paragraphs': [
            "Could Marlon actually become a high-fashion runway model?",
            "Right now, he's sitting at a 2.0 in D-tier.",
            "Heavy camera flash bloat, softer jaw definition, and an untuned casual frame.",
            "People say he's cooked... but is he really cooked, or is he just untuned?",
            "Let's fix one feature at a time and watch him ascend.",
            "Step one: eliminate the nighttime facial water retention.",
            "An intense debloating routine and cold plunge clears out the puffiness, revealing clear glass skin.",
            "His facial thirds are already snapping into place, jumping him straight to a 4.5 in C-tier.",
            "Step two: posture and forward growth.",
            "Dropping body fat and locking in proper tongue posture tightens the neck contour and exposes a chiseled jawline.",
            "No more round silhouette. Now he's locked in at a 6.5 in B-tier.",
            "Step three: eye area dominance.",
            "Low straight brows, zero upper eyelid exposure, and an aggressive positive canthal tilt.",
            "Those relaxed casual eyes are now piercing hooded hunter eyes.",
            "That's an instant jump to an 8.0 in A-tier.",
            "Finally, the black-tie aesthetic synergy.",
            "A razor-sharp buzzcut fade, diamond studs, tailored black tuxedo lapels, and deep hollow cheekbones.",
            "He just unlocked certified red-carpet mogger status. That is a 9.8 in S-tier.",
            "From a 2.0 D-tier to a 9.8 S-tier. Proof that you're never cooked—you're just untuned.",
            "Comment POTENTIAL AI below to scan your facial rating and see how high your features can score."
        ],
        'callouts_spec': {
            'hook': [
                {'text': 'CAMERA FLASH\nBLOAT', 'target': {'x': 600, 'y': 700}, 'label': {'x': 680, 'y': 620}},
                {'text': 'SOFT JAW\nDEFINITION', 'target': {'x': 480, 'y': 860}, 'label': {'x': 80, 'y': 820}}
            ],
            'tier_c': [
                {'text': 'DEBLOATED\nGLASS SKIN', 'target': {'x': 540, 'y': 720}, 'label': {'x': 680, 'y': 650}},
                {'text': 'FACIAL THIRDS\nRESET', 'target': {'x': 620, 'y': 600}, 'label': {'x': 80, 'y': 560}}
            ],
            'tier_b': [
                {'text': 'FORWARD GROWTH\nJAW', 'target': {'x': 540, 'y': 880}, 'label': {'x': 680, 'y': 850}},
                {'text': 'TAUT NECK\nCONTOUR', 'target': {'x': 510, 'y': 990}, 'label': {'x': 80, 'y': 960}}
            ],
            'tier_a': [
                {'text': 'POSITIVE\nCANTHAL TILT', 'target': {'x': 570, 'y': 520}, 'label': {'x': 680, 'y': 440}},
                {'text': 'HOODED HUNTER\nEYES', 'target': {'x': 480, 'y': 520}, 'label': {'x': 80, 'y': 460}}
            ],
            'tier_s': [
                {'text': 'BUZZCUT FADE\nPRECISION', 'target': {'x': 440, 'y': 320}, 'label': {'x': 80, 'y': 280}},
                {'text': 'RED-CARPET\nMOGGER STATUS', 'target': {'x': 630, 'y': 660}, 'label': {'x': 680, 'y': 620}}
            ]
        }
    }
]

for cfg in videos_config:
    print(f"\n==========================================")
    print(f"PROCESSING KOKORO AUDIO FOR: {cfg['name']}")
    print(f"==========================================")
    
    os.makedirs(cfg['dir'], exist_ok=True)
    wav_path = os.path.join(cfg['dir'], 'audio.wav')
    mp3_path = os.path.join(cfg['dir'], 'audio.mp3')
    wav_16k_path = os.path.join(cfg['dir'], 'audio_16k.wav')
    
    # 1. Synthesize Kokoro audio
    audio_pieces = []
    for i, p in enumerate(cfg['paragraphs']):
        samples, sr = kokoro.create(p, voice=voice, speed=speed, lang='en-us')
        audio_pieces.append(samples)
        if i < len(cfg['paragraphs']) - 1:
            audio_pieces.append(pause)
    
    full_audio = np.concatenate(audio_pieces)
    sf.write(wav_path, full_audio, sample_rate)
    duration = len(full_audio) / sample_rate
    print(f"Synthesized Kokoro audio: {duration:.2f}s ({len(full_audio)} samples)")
    
    # 2. Convert to MP3 and 16k WAV
    subprocess.run([ffmpeg_exe, '-y', '-i', wav_path, '-b:a', '192k', mp3_path], check=True, capture_output=True)
    subprocess.run([ffmpeg_exe, '-y', '-i', wav_path, '-ar', '16000', '-ac', '1', wav_16k_path], check=True, capture_output=True)
    
    # 3. Whisper Word Alignment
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
    
    # Clean tokens
    cleaned = []
    idx = 0
    while idx < len(all_words):
        curr = all_words[idx]
        if idx + 1 < len(all_words):
            nxt = all_words[idx+1]
            if curr['word'] in ['2', '4', '6', '8', '9'] and nxt['word'].startswith('.'):
                cleaned.append({
                    'word': curr['word'] + nxt['word'],
                    'start': curr['start'], 'end': nxt['end'],
                    'startFrame': curr['startFrame'], 'endFrame': nxt['endFrame'],
                    'probability': curr['probability']
                })
                idx += 2
                continue
            if curr['word'] in ['D', 'C', 'B', 'A', 'S'] and nxt['word'].startswith('-tier'):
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
    
    print(f"Total cleaned words: {len(cleaned)}")
    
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
        is_comma = len(cur_block_words) >= 7 and (token.endswith(',') or token.endswith(':'))
        is_long = len(cur_block_words) >= 11
        if is_end or is_comma or is_long:
            blocks.append({
                'startFrame': cur_block_words[0]['startFrame'],
                'endFrame': cur_block_words[-1]['endFrame'] + 8,
                'text': ' '.join([item['text'] for item in cur_block_words]),
                'words': cur_block_words
            })
            cur_block_words = []
    if cur_block_words:
        blocks.append({
            'startFrame': cur_block_words[0]['startFrame'],
            'endFrame': cur_block_words[-1]['endFrame'] + 8,
            'text': ' '.join([item['text'] for item in cur_block_words]),
            'words': cur_block_words
        })
    
    with open(cfg['captions_file'], 'w', encoding='utf-8') as f:
        json.dump(blocks, f, indent=2)
    print(f"Saved captions: {cfg['captions_file']} ({len(blocks)} blocks)")
    
    # 5. Find Scene Boundaries
    def find_phrase(target_phrase):
        target_lower = target_phrase.lower()
        t_words = target_lower.split()
        for i in range(len(cleaned) - len(t_words) + 1):
            sub = ' '.join([cleaned[i+j]['word'].lower().strip('.,!?:;') for j in range(len(t_words))])
            if sub == target_lower:
                return cleaned[i]['startFrame']
        return None
    
    frame_step1 = find_phrase('step one') or int(round(duration * 0.22 * 30))
    frame_step2 = find_phrase('step two') or int(round(duration * 0.38 * 30))
    frame_step3 = find_phrase('step three') or int(round(duration * 0.53 * 30))
    frame_finally = find_phrase('finally') or int(round(duration * 0.69 * 30))
    frame_summary = find_phrase('from a 2.0') or int(round(duration * 0.85 * 30))
    frame_cta = find_phrase('comment potential') or int(round(duration * 0.92 * 30))
    
    total_frames = int(round((duration + 2.5) * 30))
    
    print(f"Key boundary frames: Step1={frame_step1}, Step2={frame_step2}, Step3={frame_step3}, Finally={frame_finally}, Summary={frame_summary}, CTA={frame_cta}, Total={total_frames}")
    
    c_spec = cfg['callouts_spec']
    
    timing_data = {
        'fps': 30,
        'totalFrames': total_frames,
        'scenes': [
            {
                'id': 'hook',
                'image': 'tier_d.png',
                'startFrame': 0,
                'endFrame': frame_step1,
                'activeTier': 'D',
                'activeScore': '2.0',
                'callouts': [
                    {**c_spec['hook'][0], 'start': 45, 'end': frame_step1 - 15},
                    {**c_spec['hook'][1], 'start': 90, 'end': frame_step1 - 15}
                ]
            },
            {
                'id': 'item_tier_c',
                'image': 'tier_c.png',
                'prevImage': 'tier_d.png',
                'startFrame': frame_step1,
                'endFrame': frame_step2,
                'activeTier': 'C',
                'activeScore': '4.5',
                'wipe': {'start': frame_step1 - 4, 'end': frame_step1 + 18},
                'cardDrop': {'tier': 'C', 'start': int(frame_step1 + (frame_step2 - frame_step1) * 0.68), 'end': int(frame_step1 + (frame_step2 - frame_step1) * 0.68) + 20},
                'callouts': [
                    {**c_spec['tier_c'][0], 'start': frame_step1 + 25, 'end': frame_step2 - 15}
                ]
            },
            {
                'id': 'item_tier_b',
                'image': 'tier_b.png',
                'prevImage': 'tier_c.png',
                'startFrame': frame_step2,
                'endFrame': frame_step3,
                'activeTier': 'B',
                'activeScore': '6.5',
                'wipe': {'start': frame_step2 - 4, 'end': frame_step2 + 18},
                'cardDrop': {'tier': 'B', 'start': int(frame_step2 + (frame_step3 - frame_step2) * 0.72), 'end': int(frame_step2 + (frame_step3 - frame_step2) * 0.72) + 20},
                'callouts': [
                    {**c_spec['tier_b'][0], 'start': frame_step2 + 25, 'end': frame_step3 - 15},
                    {**c_spec['tier_b'][1], 'start': frame_step2 + 55, 'end': frame_step3 - 15}
                ]
            },
            {
                'id': 'item_tier_a',
                'image': 'tier_a.png',
                'prevImage': 'tier_b.png',
                'startFrame': frame_step3,
                'endFrame': frame_finally,
                'activeTier': 'A',
                'activeScore': '8.0',
                'wipe': {'start': frame_step3 - 4, 'end': frame_step3 + 18},
                'cardDrop': {'tier': 'A', 'start': int(frame_step3 + (frame_finally - frame_step3) * 0.75), 'end': int(frame_step3 + (frame_finally - frame_step3) * 0.75) + 20},
                'callouts': [
                    {**c_spec['tier_a'][0], 'start': frame_step3 + 25, 'end': frame_finally - 15},
                    {**c_spec['tier_a'][1], 'start': frame_step3 + 55, 'end': frame_finally - 15}
                ]
            },
            {
                'id': 'item_tier_s',
                'image': 'tier_s.png',
                'prevImage': 'tier_a.png',
                'startFrame': frame_finally,
                'endFrame': frame_summary,
                'activeTier': 'S',
                'activeScore': '9.8',
                'wipe': {'start': frame_finally - 4, 'end': frame_finally + 18},
                'cardDrop': {'tier': 'S', 'start': int(frame_finally + (frame_summary - frame_finally) * 0.75), 'end': int(frame_finally + (frame_summary - frame_finally) * 0.75) + 20},
                'callouts': [
                    {**c_spec['tier_s'][0], 'start': frame_finally + 25, 'end': frame_summary - 15},
                    {**c_spec['tier_s'][1], 'start': frame_finally + 55, 'end': frame_summary - 15}
                ]
            },
            {
                'id': 'summary',
                'startFrame': frame_summary,
                'endFrame': frame_cta,
                'summaryBoard': {
                    'start': frame_summary,
                    'glideStart': frame_summary + 2,
                    'glideEnd': frame_summary + 30,
                    'shimmerStart': frame_summary + 35,
                    'shimmerEnd': frame_summary + 95
                }
            },
            {
                'id': 'cta',
                'startFrame': frame_cta,
                'endFrame': total_frames,
                'outroCTA': {
                    'start': frame_cta,
                    'badgeBounce': frame_cta + 5,
                    'commentStagger': 15
                }
            }
        ]
    }
    
    with open(cfg['timing_file'], 'w', encoding='utf-8') as f:
        json.dump(timing_data, f, indent=2)
    print(f"Saved timing: {cfg['timing_file']}")

print("\nAll 3 Kokoro audio tracks synthesized, aligned, and timed successfully!")
