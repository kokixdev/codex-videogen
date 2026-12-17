import json, subprocess
from pathlib import Path
from faster_whisper import WhisperModel
import numpy as np
p=Path('apps/musclemaxx/projects/back-row-first')
raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(p/'production/charlie.mp3'),'-ar','16000','-ac','1','-f','f32le','-'])
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=6,local_files_only=True)
segs,_=m.transcribe(np.frombuffer(raw,dtype=np.float32),language='en',word_timestamps=True,beam_size=5)
words=[{'text':w.word.strip(),'start':w.start,'end':w.end} for s in segs for w in s.words]
(p/'production/words.json').write_text(json.dumps(words,indent=2))
print(' '.join(w['text'] for w in words))
