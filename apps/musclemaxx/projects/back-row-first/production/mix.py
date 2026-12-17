import subprocess, sys
from pathlib import Path
import numpy as np
root=Path(__file__).resolve().parents[1]
sys.path.insert(0,str(root.parent/'forearm-four/production'))
from score import mix_score
rate=24000
voice=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(root/'assets/voice.mp3'),'-ac','1','-ar',str(rate),'-f','f32le','-']),dtype=np.float32)
mix=mix_score(voice,[{'id':'direct','start':180}],30,rate)
subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(rate),'-ac','2','-i','-','-af','loudnorm=I=-16:TP=-1.5:LRA=7','-ar','48000',str(root/'assets/mix.wav')],input=mix.astype(np.float32).tobytes(),check=True)
