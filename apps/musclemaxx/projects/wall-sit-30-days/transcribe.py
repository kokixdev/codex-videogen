import json, subprocess, sys, numpy as np
from faster_whisper import WhisperModel
source=sys.argv[1] if len(sys.argv)>1 else 'charlie.mp3'
destination=sys.argv[2] if len(sys.argv)>2 else 'words.json'
raw=subprocess.check_output(['ffmpeg','-v','error','-i',source,'-f','f32le','-ac','1','-ar','16000','-'])
model=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=6,local_files_only=True)
segments,_=model.transcribe(np.frombuffer(raw,dtype=np.float32),language='en',word_timestamps=True,beam_size=5)
words=[]
for seg in segments:
 print(round(seg.start,2), round(seg.end,2), seg.text,flush=True)
 words.extend([{'start':round(w.start,3),'end':round(w.end,3),'word':w.word.strip()} for w in seg.words])
open(destination,'w',encoding='utf-8').write(json.dumps(words,indent=2))
