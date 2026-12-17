import math
import random
import struct
import wave
from pathlib import Path

sample_rate = 48000
track = [0.0] * int(35.6 * sample_rate)
random.seed(1000)
for time, gain, pitch in [
    (10.51,.09,420), (10.57,.07,530), (10.66,.065,375), (10.78,.046,480),
    (15.63,.048,760), (27.23,.035,960), (30.82,.07,310),
]:
    first = round(time * sample_rate)
    for index in range(round(.20 * sample_rate)):
        t = index / sample_rate
        fade = min(1,t/.003) * math.exp(-32*t)
        metal = .58*math.sin(2*math.pi*pitch*t)+.22*math.sin(2*math.pi*pitch*2.71*t)
        track[first+index] += gain*fade*(metal+.20*random.uniform(-1,1))
with wave.open(str(Path(__file__).with_name('foley.wav')), 'wb') as out:
    out.setparams((1,2,sample_rate,0,'NONE','not compressed'))
    out.writeframes(struct.pack('<%dh'%len(track), *(round(value*32767) for value in track)))
