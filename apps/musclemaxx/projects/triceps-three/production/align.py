import json,subprocess
from pathlib import Path
from faster_whisper import WhisperModel
import numpy as np
p=Path('apps/musclemaxx/projects/triceps-three')
a=subprocess.check_output(['ffmpeg','-v','error','-i',str(p/'assets/voice.mp3'),'-ar','16000','-ac','1','-f','f32le','-'])
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=6,local_files_only=True)
s,_=m.transcribe(np.frombuffer(a,dtype=np.float32),language='en',word_timestamps=True)
w=[{'text':x.word.strip(),'start':x.start,'end':x.end} for seg in s for x in seg.words]
(p/'production/words.json').write_text(json.dumps(w,indent=2))
for x in w:
 if x['text'].lower().strip('.,') in ('one','two','three','save','comment'):print(x)

