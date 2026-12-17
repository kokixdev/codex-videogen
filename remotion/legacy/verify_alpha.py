from PIL import Image
from pathlib import Path
p=Path(r'C:\Users\myoun\Desktop\codex-videogen\remotion\public\potential-ai-post183')
for n in ['guide2.png','guide5-exercise.png','guide6.png']:
 im=Image.open(p/n).convert('RGBA'); a=im.getchannel('A')
 print(n, im.size, a.getextrema(), a.getbbox())
