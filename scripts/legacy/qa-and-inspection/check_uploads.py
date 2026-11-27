import os
from PIL import Image

brain = r'C:\Users\myoun\.gemini\antigravity\brain\95fb0521-5d09-43f4-976a-3907db059ace\.user_uploaded'
for f in os.listdir(brain):
    p = os.path.join(brain, f)
    if os.path.isfile(p):
        im = Image.open(p)
        print(f"{f:35} : size={im.size}, mode={im.mode}")
