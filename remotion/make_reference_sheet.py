from PIL import Image, ImageOps, ImageDraw
from pathlib import Path
source=Path(r'C:\Users\myoun\Desktop\codex-videogen\apps\Potential AI\Inspiration\the.modern.man\Post 183')
slides=sorted(source.glob('slide-*.jpg'))
cell_w=270; image_h=480; label_h=34; cols=4; margin=22; gap=16
rows=(len(slides)+cols-1)//cols
sheet=Image.new('RGB',(margin*2+cols*cell_w+(cols-1)*gap,margin*2+rows*(image_h+label_h)+(rows-1)*gap),(231,228,221))
draw=ImageDraw.Draw(sheet)
for i,path in enumerate(slides):
    im=ImageOps.fit(Image.open(path).convert('RGB'),(cell_w,image_h),method=Image.Resampling.LANCZOS)
    x=margin+(i%cols)*(cell_w+gap); y=margin+(i//cols)*(image_h+label_h+gap)
    sheet.paste(im,(x,y)); draw.text((x,y+image_h+8),f'Source {i+1:02}',fill=(35,34,32))
sheet.save(r'C:\Users\myoun\Desktop\codex-videogen\remotion\reference-post183.jpg',quality=90)
