
import sys
import os
import soundfile as sf
import numpy as np
from faster_whisper import WhisperModel

model = WhisperModel('small', device='cpu', compute_type='int8')
for path in sys.argv[1:]:
    audio, sr = sf.read(path)
    if audio.ndim > 1:
        audio = audio.mean(axis=1)
    audio = audio.astype(np.float32)
    segments, info = model.transcribe(audio)
    text = ' '.join([s.text.strip() for s in segments])
    print('========================================')
    print('FILE:', os.path.basename(path))
    print('DURATION:', round(info.duration, 1), 'seconds')
    print('TRANSCRIPT:')
    print(text)
    print()
