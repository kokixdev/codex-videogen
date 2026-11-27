import subprocess
import os
import tempfile

root = r"C:\Users\myoun\Desktop\codex-videogen"
python = os.path.join(root, r"voice\.venv\Scripts\python.exe")
insp_dir = os.path.join(root, r"apps\Potential AI\Inspiration\world.wide.story")

files = [
    "01 - Did you know that about mount everest？ #storytime #animation    [7533604609361743126].mp4",
    "04 - How long humans could stay without sleep？ #truestory #DidYou    [7522840621074091286].mp4",
    "07 - The most dangerous interview ever 😳  #truestory #mystery #an   [7530638092689100054].mp4",
    "03 - The death of Tupac Shakur #2pac #tupac #tupacshakur #DidYouK    [7527664444655127830].mp4"
]

code = """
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
"""

script_path = os.path.join(root, "scripts/run_whisper_batch.py")
with open(script_path, "w", encoding="utf-8") as f:
    f.write(code)

wav_files = []
temp_dir = tempfile.gettempdir()
for f in files:
    in_mp4 = os.path.join(insp_dir, f)
    out_wav = os.path.join(temp_dir, f[:15].replace(" ", "_").replace("？", "") + ".wav")
    subprocess.run(["ffmpeg", "-y", "-i", in_mp4, "-ar", "16000", "-ac", "1", out_wav], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    wav_files.append(out_wav)

cmd = [python, script_path] + wav_files
res = subprocess.run(cmd, stdout=subprocess.PIPE, stderr=subprocess.PIPE, text=True, encoding="utf-8", errors="replace")
print(res.stdout)
if res.stderr:
    print("ERR:", res.stderr[:500])
