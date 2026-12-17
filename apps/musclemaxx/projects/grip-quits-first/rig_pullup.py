from pathlib import Path
import cv2
import numpy as np
from PIL import Image,ImageDraw

HERE=Path(__file__).resolve().parent
DIR=HERE/'public'/'mascots'
W,H=700,1040
BAR_Y=201
POSES={
'hang':dict(grip=(79,181,9),face=[(110,61),(149,61),(107,85),(151,85),(124,105),(136,105)],
           elbows=[(69,81),(93,82),(168,82),(193,81)],
           torso=[(85,117),(175,117),(100,196),(159,196),(90,250),(171,250)],
           leg=[(94,287),(116,287),(141,287),(161,287),(97,346),(115,346),(143,346),(163,346),(96,388),(116,390),(145,390),(163,388)]),
'pullMid':dict(grip=(60,197,68),face=[(107,7),(150,7),(105,40),(151,40),(120,63),(137,63)],
           elbows=[(32,108),(80,126),(177,126),(226,108)],
           torso=[(73,83),(185,83),(97,171),(159,171),(87,236),(170,236)],
           leg=[(89,277),(116,277),(139,277),(166,277),(108,344),(125,344),(133,344),(150,344),(103,387),(126,390),(132,390),(154,387)]),
'pullTop':dict(grip=(67,191,57),face=[(108,7),(149,7),(104,38),(153,38),(118,55),(140,55)],
           elbows=[(47,106),(94,121),(167,121),(214,106)],
           torso=[(77,80),(180,80),(99,163),(156,163),(85,233),(174,233)],
           leg=[(94,282),(118,282),(137,282),(164,282),(110,344),(126,344),(133,344),(150,344),(103,387),(126,390),(133,390),(154,387)]),
}
edge=[(1,1),(W//2,1),(W-2,1),(W-2,H//2),(W-2,H-2),(W//2,H-2),(1,H-2),(1,H//2)]
def source(name):
    pose=POSES[name]
    left,right,bar=pose['grip']
    sx=276/(right-left)
    sy=1.94
    tx=W/2-sx*(left+right)/2
    ty=BAR_Y-sy*bar
    im=np.array(Image.open(DIR/(name+'.png')).convert('RGBA').resize((260,398))).astype(np.float32)/255
    y,x=np.indices(im.shape[:2])
    metal=(np.abs(y-bar)<10)&(im[:,:,2]-im[:,:,0]<.12)&(im[:,:,2]-im[:,:,1]<.09)
    im[metal,3]=0
    im[:,:,:3]*=im[:,:,3:4]
    transform=np.float32([[sx,0,tx],[0,sy,ty]])
    im=cv2.warpAffine(im,transform,(W,H),flags=cv2.INTER_LINEAR)
    wrist=[(left-12,bar-12),(left+12,bar-12),(right-12,bar-12),(right+12,bar-12),
           (left-12,bar+17),(left+12,bar+17),(right-12,bar+17),(right+12,bar+17)]
    joints=[*wrist,*pose['face'],*pose['elbows'],*pose['torso'],*pose['leg']]
    coords=np.float32([(x*sx+tx,y*sy+ty) for x,y in joints]+edge)
    return im,coords
def warp(image,src,dst,triangles):
    out=np.zeros_like(image)
    for inds in triangles:
        a,b=src[inds],dst[inds]
        xr,yr,wr,hr=cv2.boundingRect(a)
        x,y,w,h=cv2.boundingRect(b)
        if min(w,h,wr,hr)<=0: continue
        a=a-np.float32([xr,yr]);b=b-np.float32([x,y])
        matrix=cv2.getAffineTransform(a,b)
        patch=cv2.warpAffine(image[yr:yr+hr,xr:xr+wr],matrix,(w,h),flags=cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        mask=np.zeros((h,w),np.uint8)
        cv2.fillConvexPoly(mask,np.rint(b).astype(np.int32),1)
        out[y:y+h,x:x+w][mask>0]=patch[mask>0]
    return out
def triangles(p):
    subdiv=cv2.Subdiv2D((0,0,W,H))
    for x,y in p:
        subdiv.insert((float(x),float(y)))
    result=[]
    for entry in subdiv.getTriangleList():
        points=np.array(entry).reshape(3,2)
        indices=[int(np.sum((p-a)**2,axis=1).argmin()) for a in points]
        if len(set(indices))==3:
            result.append(indices)
    return result

def compose(im,idx):
    bar=Image.new('RGBA',(W,H))
    draw=ImageDraw.Draw(bar)
    for dy,col in enumerate(('#152038','#374864','#7386a0','#c4d4e1','#818da2','#47566d','#2a3851','#15213b','#0d162b','#0c1529')):
        draw.line((34,BAR_Y-4+dy,W-34,BAR_Y-4+dy),fill=col,width=1)
    for x in [29,W-39]:
        draw.rounded_rectangle((x,BAR_Y-9,x+12,BAR_Y+9),radius=3,fill='#4c6181')
    visible=im[:,:,3:4]
    colors=np.divide(im[:,:,:3],np.maximum(1e-4,visible))
    fg=Image.fromarray((np.clip(np.concatenate([colors,visible],axis=2),0,1)*255).astype(np.uint8))
    if idx==0:
        bar.save(DIR/'rig-bar.png')
    if idx==19:
        fg.save(DIR/'rig-drop.png')
    metal=bar.copy()
    bar.alpha_composite(fg)
    if idx>=10:
        bar.alpha_composite(metal.crop((246,BAR_Y-5,454,BAR_Y+7)),(246,BAR_Y-5))
    bar.save(DIR/f'rig-{idx:02}.png',compress_level=4)

a,ap=source('hang')
c,cp=source('pullTop')
b,bp=source('pullMid')
# The midpoint is visibly below the top phase. Move its head and torso down while keeping its hands on the bar.
offset=bp.copy()
offset[8:-8,1]+=31
mid_tris=triangles((bp+offset)/2)
b=warp(b,bp,offset,mid_tris)
bp=offset
N=24
for i in range(N+1):
    p=i/N
    frac=p*2 if p<=.5 else (p-.5)*2
    im1,points1,im2,points2=(a,ap,b,bp) if p<=.5 else (b,bp,c,cp)
    if frac==0:
        out=im1
    elif frac==1:
        out=im2
    else:
        to=(1-frac)*points1+frac*points2
        tr=triangles(to)
        first=warp(im1,points1,to,tr)
        second=warp(im2,points2,to,tr)
        primary=first if frac<.5 else second
        # Keep one silhouette. Blend surface color only where both mapped poses overlap.
        shared=(first[:,:,3]>.92)&(second[:,:,3]>.92)
        out=primary.copy()
        out[shared,:3]=first[shared,:3]*(1-frac)+second[shared,:3]*frac
    compose(out,i)
print('Rendered',N+1,'fixed-bar pull-up poses')
