"""Build a 30fps Kokoro voice track and sparse cue-synced effects."""
import json
from pathlib import Path
import subprocess
import sys

import numpy as np
import soundfile as sf
from kokoro import KPipeline
from score import mix_score

root = Path(__file__).resolve().parents[1]
scenes = json.loads((root / 'production/scenes.json').read_text(encoding='utf-8'))
p = KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M')
fps, rate = 30, 24000
parts, cursor = [], 0
reuse_intro = '--outro-only' in sys.argv
if reuse_intro:
    old_scenes = json.loads((root / 'production/timeline.json').read_text(encoding='utf-8'))
    prior_voice, prior_rate = sf.read(root / 'production/narration.wav', dtype='float32')
    if prior_rate != rate or len(old_scenes) != len(scenes):
        raise ValueError('The existing narration does not match the current timeline.')
    for current, previous in zip(scenes[:-1], old_scenes[:-1]):
        if current['copy'] != previous['copy']:
            raise ValueError('Existing non-outro narration has changed.')
    scenes[:-1] = old_scenes[:-1]
    cursor = scenes[-2]['start'] + scenes[-2]['frames']
    parts.append(prior_voice[:cursor*(rate//fps)])
for scene in scenes[-1:] if reuse_intro else scenes:
    voice = np.concatenate([np.asarray(a, dtype=np.float32) for _, _, a in
                            p(scene['copy'], voice='am_michael', speed=1.27)])
    active = np.flatnonzero(np.abs(voice) > .009)
    if len(active):
        voice = voice[max(0,active[0]-500):active[-1]+1100]
    frames = round(scene['targetSeconds']*fps)
    lead = 2 if scene['id']!='hook' else 4
    room = (frames-lead-(9 if scene['id']=='outro' else 4))*(rate//fps)
    ratio = float(np.clip(len(voice)/room,.92,1.86))
    if abs(ratio-1) > .025:
        audio = subprocess.check_output(['ffmpeg','-v','error','-f','f32le','-ar',str(rate),
            '-ac','1','-i','pipe:0','-af',f'atempo={ratio:.5f}','-f','f32le','pipe:1'],
            input=voice.tobytes())
        voice = np.frombuffer(audio,dtype=np.float32).copy()
    frames = max(frames, lead + int(np.ceil(len(voice)/(rate//fps))) + (8 if scene['id']=='outro' else 3))
    scene.update(start=cursor,frames=frames,voiceStart=cursor+lead,
                 voiceFrames=int(np.ceil(len(voice)/(rate//fps))), voiceLead=lead)
    cursor += frames
    padded = np.pad(voice,(lead*(rate//fps),frames*(rate//fps)-lead*(rate//fps)-len(voice)))
    parts.append(padded)
    print(scene['id'], round(frames/fps,2), flush=True)

narration=np.concatenate(parts)
mix=mix_score(narration, scenes, fps, rate)
sf.write(root/'production/narration.wav',narration,rate)
raw=root/'production/mix-raw.wav'
sf.write(raw,mix,rate)
subprocess.run(['ffmpeg','-y','-v','error','-i',str(raw),'-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','48000',
                str(root/'assets/mix.wav')],check=True)
raw.unlink()
(root/'production/timeline.json').write_text(json.dumps(scenes,indent=2),encoding='utf-8')
print('Total:',round(cursor/fps,2),flush=True)
