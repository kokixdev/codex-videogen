import json
from pathlib import Path
source=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Inspiration\the.modern.man')
output=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Output')
updated=[]
for n in range(151,185):
    source_post=source/f'Post {n}'
    meta=json.loads((source_post/'metadata.json').read_text(encoding='utf-8'))
    if not meta.get('caption') and not (source_post/'caption.txt').read_text(encoding='utf-8'):
        cap=output/f'Potential AI Post {n}'/'caption.txt'
        cap.write_text('\n',encoding='utf-8')
        updated.append(n)
print(f'Preserved blank source captions as newline-only files for {len(updated)} posts: {updated}')
