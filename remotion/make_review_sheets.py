from PIL import Image, ImageOps, ImageDraw
from pathlib import Path
root=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Output')
for post in [156,157,163,168,180,181,182,183,184]:
    folder=root/f'Potential AI Post {post}'
    slides=sorted(folder.glob('slide-*.png'))
    cell_w=270; image_h=480; label_h=34; cols=4; margin=22; gap=16
    rows=(len(slides)+cols-1)//cols
    sheet=Image.new('RGB',(margin*2+cols*cell_w+(cols-1)*gap,margin*2+rows*(image_h+label_h)+(rows-1)*gap),(231,228,221))
    draw=ImageDraw.Draw(sheet)
    for i,path in enumerate(slides):
        im=Image.open(path).convert('RGB')
        im=ImageOps.fit(im,(cell_w,image_h),method=Image.Resampling.LANCZOS)
        x=margin+(i%cols)*(cell_w+gap); y=margin+(i//cols)*(image_h+label_h+gap)
        sheet.paste(im,(x,y)); draw.text((x,y+image_h+8),f'Slide {i+1:02}',fill=(35,34,32))
    sheet.save(folder/'contact-sheet.png',optimize=True)
    print(f'Post {post}: {len(slides)} slides -> contact-sheet.png')

