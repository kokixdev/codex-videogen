"""Align only the clean narration track, scene by scene."""
import json
import math
import sys
from pathlib import Path

from faster_whisper import WhisperModel
import soundfile as sf
from scipy.signal import resample_poly

root = Path(__file__).resolve().parents[1] / 'production'
timeline = json.loads((root / 'timeline.json').read_text(encoding='utf-8'))
voice, rate = sf.read(root / 'narration.wav', dtype='float32')
model = WhisperModel('small', device='cpu', compute_type='int8', cpu_threads=5, local_files_only=True)
for scene in timeline[-1:] if '--outro-only' in sys.argv else timeline:
    start = scene['voiceStart']
    end = start + scene['voiceFrames']
    # The voice track is 24 kHz. Resample to Whisper's 16 kHz.
    take = resample_poly(voice[round(start*rate/30):round(end*rate/30)], 2, 3)
    segments, _ = model.transcribe(take, language='en', word_timestamps=True,
                                   initial_prompt=scene['copy'], beam_size=5)
    words = []
    for segment in segments:
        for word in segment.words or []:
            label = word.word.strip()
            if not label:
                continue
            onset = min(scene['frames'] - 1, max(0, scene['voiceLead'] + round(word.start*30)))
            offset = min(scene['frames'], max(onset + 1, scene['voiceLead'] + math.ceil(word.end*30)))
            if label.startswith('-') and words:
                words[-1]['text'] += label
                words[-1]['to'] = offset
            else:
                words.append({'text':label, 'from':onset, 'to':offset})
    if not words:
        raise RuntimeError(f"No words aligned for {scene['id']}")
    print(scene['id'], ' '.join(w['text'] for w in words))
    scene['words'] = words
(root / 'timeline.json').write_text(json.dumps(timeline, indent=2, ensure_ascii=False), encoding='utf-8')
