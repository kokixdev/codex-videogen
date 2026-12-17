import math
import subprocess
import wave
import numpy as np
from pathlib import Path

RATE = 48000
DURATION = 36
rng = np.random.default_rng(764)
fx = np.zeros(RATE * DURATION, dtype=np.float32)

def cue(start, duration, kind, amplitude):
    t = np.arange(int(RATE * duration)) / RATE
    if kind == 'hit':
        signal = np.sin(2*np.pi*(75*t+5*(1-np.exp(-18*t)))) * np.exp(-12*t)
        signal += rng.uniform(-1,1,len(t))*.16*np.exp(-35*t)
    elif kind == 'air':
        noise = rng.uniform(-1,1,len(t))
        filtered = np.convolve(noise, np.ones(19)/19, mode='same')
        signal = filtered*np.sin(np.pi*t/duration)**2
    elif kind == 'riser':
        signal = np.sin(2*np.pi*(82*t+94*t*t))*np.sin(np.pi*t/duration)**1.5
    elif kind == 'tick':
        signal = (.75*np.sin(2*np.pi*920*t)+.25*np.sin(2*np.pi*1670*t))*np.exp(-72*t)
    else:
        signal = (np.sin(2*np.pi*523.25*t)+.45*np.sin(2*np.pi*783.99*t))*np.exp(-7*t)
    signal *= np.minimum(t/.004,1) * np.minimum((duration-t)/.012,1)
    a=int(start*RATE)
    fx[a:a+len(t)] += amplitude * signal

cue(.06,.32,'hit',.105)
cue(3.06,.52,'air',.27)
cue(3.55,.65,'hit',.19)
cue(5.77,.22,'tick',.075)
cue(6.51,.24,'hit',.11)
for t in [7.24,8.03,9.02,9.84,11.04,11.68,12.0,12.28,12.51,12.71]:
    cue(t,.105,'tick',.068)
cue(11.88,1.1,'riser',.065)
cue(13,.61,'hit',.2)
cue(16.15,.23,'hit',.09)
cue(18.39,.42,'air',.21)
cue(22.08,.35,'chime',.085)
cue(22.74,.29,'chime',.065)
cue(25.77,.57,'air',.21)
for t in [28.73,29.42,30.08]:
    cue(t,.17,'tick',.057)
cue(33,.65,'chime',.092)

with wave.open('effects.wav','wb') as out:
    out.setparams((1,2,RATE,0,'NONE','not compressed'))
    out.writeframes(np.int16(np.clip(fx,-1,1)*32767).tobytes())

subprocess.run(['ffmpeg','-v','error','-y','-i','charlie.mp3','-i','effects.wav',
                '-filter_complex','[0:a]loudnorm=I=-16:TP=-2:LRA=9,aresample=48000,apad=whole_dur=36[voice];[voice][1:a]amix=inputs=2:normalize=0,alimiter=limit=0.88:level=0:latency=1[out]',
                '-map','[out]','-t','36','-c:a','pcm_s16le','mix.wav'],check=True)

