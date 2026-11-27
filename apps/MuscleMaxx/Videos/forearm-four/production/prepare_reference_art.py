"""Prepare transparent ImageGen cutouts and interpolate matching exercise poses."""
from pathlib import Path

import cv2
import numpy as np
from PIL import Image, ImageDraw

project = Path(__file__).resolve().parents[1]
source = project / 'production/generated'
assets = project / 'assets'
moves = ('reverse','wrist','carry','hammer')
stills = ('long','shirt','thin','biceps','redhook','phone')
stages = 10

def read_cutout(name):
    image = Image.open(source / f'reference-{name}.png').convert('RGBA')
    if image.getchannel('A').getextrema()[0] != 0:
        raise ValueError(f'ImageGen asset must have alpha: {name}')
    return image

def matte_box(image):
    return image.getchannel('A').point(lambda a: 255 if a >= 140 else 0).getbbox()

def pose_pair(name):
    image = read_cutout(name)
    half = image.width//2
    raw = [image.crop((x,0,x+half,image.height)) for x in (0,half)]
    boxes = [matte_box(pose) for pose in raw]
    pad = 5
    box = (max(0,min(b[0] for b in boxes)-pad),max(0,min(b[1] for b in boxes)-pad),
           min(half,max(b[2] for b in boxes)+pad),min(image.height,max(b[3] for b in boxes)+pad))
    poses = [pose.crop(box) for pose in raw]
    padded=[]
    for p in poses:
        p.thumbnail((700,1000),Image.Resampling.LANCZOS)
        margin=round(p.width*.175)
        layer=Image.new('RGBA',(p.width+2*margin,p.height+20))
        layer.alpha_composite(p,(margin,10))
        padded.append(layer)
    return padded

def positioned_mid(name, first):
    model = read_cutout(name+'-mid')
    model = model.crop(matte_box(model))
    box = matte_box(first)
    target_height = box[3]-box[1]
    target_width = min(first.width-2, round(model.width*target_height/model.height))
    model = model.resize((target_width,target_height),Image.Resampling.LANCZOS)
    layer = Image.new('RGBA',first.size)
    def head_x(image, first_y):
        a=np.array(image.getchannel('A'))
        row=a[first_y:min(first_y+round(target_height*.12),a.shape[0]),:]
        return np.nonzero(row > 140)[1].mean()
    offset = round(head_x(first,box[1])-head_x(model,0))
    layer.alpha_composite(model,(offset,box[1]))
    return layer

def head_center(image):
    alpha = np.asarray(image.getchannel('A'))
    bbox = matte_box(image)
    y0 = bbox[1]
    y1 = y0 + max(8, round((bbox[3]-y0)*.12))
    _, x = np.nonzero(alpha[y0:y1] > 140)
    return x.mean(), y0

def anchor_pose(pose, anchor):
    before = head_center(pose)
    target = head_center(anchor)
    shift = tuple(round(to-origin) for origin,to in zip(before,target))
    layer=Image.new('RGBA',anchor.size)
    layer.alpha_composite(pose,shift)
    return layer, shift

def lock_body(image, anchor, end_top, transition):
    src=np.asarray(image,dtype=np.float32)
    base=np.asarray(anchor,dtype=np.float32)
    y=np.arange(src.shape[0])/src.shape[0]
    upper=np.clip((end_top[1]-y)/(end_top[1]-end_top[0]),0,1)
    lower=np.clip((y-transition[0])/(transition[1]-transition[0]),0,1)
    ramp=np.maximum(upper,lower)[:,None,None]
    ramp = ramp*ramp*(3-2*ramp)
    return Image.fromarray(np.rint(src*(1-ramp)+base*ramp).astype(np.uint8))

def warp(a, x, y, flow, t):
    return cv2.remap(a, x-flow[:,:,0]*t, y-flow[:,:,1]*t,
        cv2.INTER_LINEAR, borderMode=cv2.BORDER_CONSTANT)

def flow_frames(first, last, mild, steps):
    sources = [np.array(p).astype(np.float32)/255 for p in (first,last)]
    start,end = sources
    height,width = start.shape[:2]
    factor = min(1,480/height)
    low = (max(8,round(width*factor)),max(8,round(height*factor)))
    alpha = [a[:,:,3:] for a in sources]
    for a in sources:
        a[:,:,:3] *= a[:,:,3:]
    gray = [cv2.cvtColor(cv2.resize(
        ((a[:,:,:3]+.13*(1-mask))*255).astype(np.uint8),low),cv2.COLOR_RGB2GRAY)
        for a,mask in zip(sources,alpha)]
    estimator = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    estimator.setUseSpatialPropagation(True)
    forward = cv2.resize(estimator.calc(gray[0],gray[1],None),(width,height)) / factor
    backward = cv2.resize(estimator.calc(gray[1],gray[0],None),(width,height)) / factor
    limit = height*(.15 if mild else .32)
    forward = np.clip(forward,-limit,limit)
    backward = np.clip(backward,-limit,limit)
    x,y=np.meshgrid(np.arange(width,dtype=np.float32),np.arange(height,dtype=np.float32))
    yield first
    for step in range(1,steps):
        t=step/steps
        a=warp(start,x,y,forward,t)
        b=warp(end,x,y,backward,1-t)
        weight = np.where(a[:,:,3:]+b[:,:,3:] < .82,
            t*t*(3-2*t), t)
        blended = a*(1-weight) + b*weight
        blended[:,:,:3] /= np.maximum(.005,blended[:,:,3:])
        blended[:,:,3] = np.clip((blended[:,:,3]-.18)/.68,0,1)
        yield Image.fromarray(np.rint(np.clip(blended,0,1)*255).astype(np.uint8))
    yield last

thumbs = []
for name in stills:
    image=read_cutout(name)
    box=matte_box(image)
    image=image.crop(box)
    image.thumbnail((1300,1500),Image.Resampling.LANCZOS)
    image.save(assets/f'{name}.png')
    thumbs.append((name,image))
for name in moves:
    poses=pose_pair(name)
    poses[1], shift = anchor_pose(poses[1],poses[0])
    print(name,'end pose head registration (x, y):',shift)
    poses[0].save(assets/f'{name}-0.png')
    if name in {'reverse','hammer'}:
        mid = positioned_mid(name,poses[0])
        mid, shift = anchor_pose(mid,poses[0])
        print(name,'mid pose head registration (x, y):',shift)
        low = list(flow_frames(poses[0],mid,mild=False,steps=stages//2))
        high = list(flow_frames(mid,poses[1],mild=False,steps=stages//2))
        motion = low[:-1] + high
    else:
        motion = flow_frames(*poses,mild=True,steps=stages)
    for step,image in enumerate(motion):
        if name == 'wrist':
            image = lock_body(image,poses[0],(.365,.485),(.705,.805))
        elif name in {'reverse','hammer'}:
            image = lock_body(image,poses[0],(.178,.238),(.60,.73))
        image.save(assets/f'{name}-m{step}.png')
        if step in (0,5,10):
            thumbs.append((f'{name} m{step}',image))
sheet=Image.new('RGB',(1200,940),'#112c68')
draw=ImageDraw.Draw(sheet)
for i,(title,img) in enumerate(thumbs):
    img=img.copy()
    img.thumbnail((185,270))
    x,y=(i%6)*200,(i//6)*310
    sheet.paste(img,(x+(200-img.width)//2,y+31),img)
    draw.text((x+6,y+7),title,fill='white')
sheet.save(project/'production/reference-cutouts.jpg',quality=92)
