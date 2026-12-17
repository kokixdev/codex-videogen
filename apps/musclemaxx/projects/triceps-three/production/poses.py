from pathlib import Path
import cv2,numpy as np
from PIL import Image
p=Path(__file__).resolve().parents[1]/'assets'
for name in ('push','overhead','lying'):
 images=[]
 for stage in ('low','high'):
  a=Image.open(p/f'{name}-{stage}.png').convert('RGBA')
  a.thumbnail((720,900),Image.Resampling.LANCZOS)
  images.append(a)
 canvas=(max(i.width for i in images),max(i.height for i in images))
 fixed=[]
 for a in images:
  layer=Image.new('RGBA',canvas)
  layer.alpha_composite(a,((canvas[0]-a.width)//2,canvas[1]-a.height))
  fixed.append(np.asarray(layer,dtype=np.float32)/255)
 a,b=fixed; h,w=a.shape[:2]
 low=(max(8,w//2),max(8,h//2))
 gray=[cv2.cvtColor(cv2.resize((x[:,:,:3]*x[:,:,3:]*255).astype('uint8'),low),cv2.COLOR_RGB2GRAY) for x in (a,b)]
 flow=cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
 f=cv2.resize(flow.calc(gray[0],gray[1],None),(w,h))*2
 g=cv2.resize(flow.calc(gray[1],gray[0],None),(w,h))*2
 X,Y=np.meshgrid(np.arange(w,dtype=np.float32),np.arange(h,dtype=np.float32))
 for i in range(31):
  t=i/30
  A=cv2.remap(a,X-f[:,:,0]*t,Y-f[:,:,1]*t,cv2.INTER_LINEAR)
  B=cv2.remap(b,X-g[:,:,0]*(1-t),Y-g[:,:,1]*(1-t),cv2.INTER_LINEAR)
  mix=np.clip(A*(1-t)+B*t,0,1)
  Image.fromarray((mix*255).astype('uint8')).save(p/f'{name}-{i:02}.png')
