"""Align the full ElevenLabs take and rebuild scene cues and the original music mix."""
import json
import re
import subprocess
from difflib import SequenceMatcher
from pathlib import Path

from faster_whisper import WhisperModel
import numpy as np
from score import mix_score

root = Path(__file__).resolve().parents[1]
production = root / 'production'
scenes = json.loads((production / 'scenes.json').read_text(encoding='utf-8'))
source = production / 'charlie-narration.mp3'
fps, rate, speed = 30, 24000, 1.12
def decode(hz):
    return np.frombuffer(subprocess.check_output([
        'ffmpeg','-v','error','-i',str(source),'-af',f'atempo={speed}',
        '-ac','1','-ar',str(hz),'-f','f32le','-']),dtype=np.float32)
wave = decode(rate)
model = WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=5,local_files_only=True)
segments, _ = model.transcribe(decode(16000),language='en',word_timestamps=True,
    beam_size=5,initial_prompt='MuscleMaxx. Forearms. Reverse curl, wrist curl, farmer carry, hammer curl.')
words = [w for seg in segments for w in seg.words or []]
def tokens(s):
    return re.findall(r"[a-z0-9]+",s.lower())
expected, observed, owner = [], [], []
offsets = []
for scene in scenes:
    offsets.append(len(expected))
    expected.extend(tokens(scene['copy']))
for index,w in enumerate(words):
    keys=tokens(w.word)
    observed.extend(keys)
    owner.extend([index]*len(keys))
mapping = {}
for i,j,n in SequenceMatcher(None,expected,observed,autojunk=False).get_matching_blocks():
    mapping.update((i+k,owner[j+k]) for k in range(n))
if len(mapping) / len(expected) < .88:
    raise RuntimeError('Insufficient word alignment')
starts=[]
for index,offset in enumerate(offsets):
    limit = offsets[index+1] if index+1<len(offsets) else len(expected)
    match = next((i for i in range(offset,min(limit,offset+4)) if i in mapping),None)
    if match is None:
        raise RuntimeError(f"Could not locate scene {scenes[index]['id']}")
    starts.append(max(0,mapping[match]-(match-offset)))
parts=[]
cursor=0
for index,scene in enumerate(scenes):
    first=starts[index]
    stop=starts[index+1] if index+1<len(starts) else len(words)
    if stop<=first:
        raise RuntimeError(f"Empty scene {scene['id']}")
    start_at=max(0,words[first].start-.075)
    end_at=min(len(wave)/rate,words[stop-1].end+.08,
        words[stop].start-.008 if stop<len(words) else float('inf'))
    samples=wave[round(start_at*rate):round(end_at*rate)].copy()
    edge=min(len(samples)//2,160)
    samples[:edge]*=np.linspace(0,1,edge)
    samples[-edge:]*=np.linspace(1,0,edge)
    tail=12 if index==len(scenes)-1 else 4
    frames=int(np.ceil(len(samples)/(rate//fps)))+tail
    parts.append(np.pad(samples,(0,frames*(rate//fps)-len(samples))))
    scene.update(start=cursor,frames=frames,words=[
      {'text':w.word.strip(),'from':max(0,round((w.start-start_at)*fps)),
       'to':max(1,round((w.end-start_at)*fps))} for w in words[first:stop]])
    if scene['id']=='outro':
        for w in scene['words']:
            if w['text'].lower()=='muscle':
                w['text']='MuscleMaxx'
    cursor+=frames
    print(scene['id'],frames, ' '.join(w.word.strip() for w in words[first:stop]),flush=True)
narration=np.concatenate(parts)
mix=mix_score(narration, scenes, fps, rate)
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(rate),'-ac','2','-i','-',
    '-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','48000',str(root/'assets/mix-charlie.wav')],
    input=mix.astype(np.float32).tobytes(),check=True)
(production/'timeline-charlie.json').write_text(json.dumps(scenes,indent=2,ensure_ascii=False),encoding='utf-8')
print(f'{cursor/fps:.2f} seconds',flush=True)
