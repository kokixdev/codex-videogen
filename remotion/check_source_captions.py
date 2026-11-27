import json, re, sys
from pathlib import Path
sys.stdout.reconfigure(encoding='utf-8')
src=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Inspiration\the.modern.man')
out=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Output')
for n in range(151,185):
 p=src/f'Post {n}'
 m=json.loads((p/'metadata.json').read_text(encoding='utf-8'))
 original=(p/'caption.txt').read_text(encoding='utf-8')
 local=(out/f'Potential AI Post {n}'/'caption.txt').read_text(encoding='utf-8')
 if original:
  normalized=re.sub(r'modern man','Potential AI',original,flags=re.I)
  print(f'{n}: bytes={len(original.encode())}, output_match={local==normalized}')
