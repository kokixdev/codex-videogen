"""Shared synthesized bed and transition accents for the forearm video."""

import numpy as np


def mix_score(narration, scenes, fps, rate):
    rng = np.random.default_rng(178)
    mix=np.repeat(narration[:,None]*.96,2,axis=1)
    def add(at, amp, freq, length, decay):
        start = round(at*rate)
        t=np.arange(min(round(length*rate),len(mix)-start))/rate
        signal=amp*np.sin(2*np.pi*(freq*t+1.2*(1-np.exp(-28*t))))*np.exp(-decay*t)*np.minimum(t/.005,1)
        mix[start:start+len(t),0] += signal
        mix[start:start+len(t),1] += signal*.92

    # Low-volume music. Effects are reserved for three narrative landmarks.
    beat=60/114.8
    for i,at in enumerate(np.arange(0,len(mix)/rate,beat)):
        add(at,.0225 if i%4==0 else .014,51,.19,22)
        add(at+.08,.011,(41.2,41.2,49,55)[i//4%4],.26,11)
        if i%2==1:
            start=round(at*rate)
            t=np.arange(min(1550,len(mix)-start))/rate
            n=np.diff(rng.standard_normal(len(t)+1))*.0037*np.exp(-43*t)
            mix[start:start+len(t),0] += n
            mix[start:start+len(t),1] += n*.76

    for scene in scenes:
        at=scene['start']/fps
        if scene['id'] in ('direct','reverse','outro'):
            add(at+.11,.031,114 if scene['id']!='outro' else 480,.23,16)
        if scene['id']=='outro':
            add(at+.19,.022,630,.19,17)
    return mix
