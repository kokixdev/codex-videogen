from pathlib import Path
import cv2
import numpy as np

assets = Path(__file__).resolve().parents[1] / 'assets'
for name in ('row', 'cable', 'fly'):
    start, end = [cv2.resize(cv2.imread(str(assets/f'{name}{suffix}.png')), (720,1280))
                  for suffix in ('-reach','')]
    estimator = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_MEDIUM)
    gray = [cv2.resize(cv2.cvtColor(im,cv2.COLOR_BGR2GRAY),(360,640)) for im in (start,end)]
    forward, backward = [cv2.resize(estimator.calc(a,b,None),(720,1280))*2
                         for a,b in (gray,gray[::-1])]
    x,y = np.meshgrid(np.arange(720,dtype=np.float32),np.arange(1280,dtype=np.float32))
    for step in range(21):
        t=step/20
        a=cv2.remap(start,x-forward[:,:,0]*t,y-forward[:,:,1]*t,cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        b=cv2.remap(end,x-backward[:,:,0]*(1-t),y-backward[:,:,1]*(1-t),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
        result=cv2.addWeighted(a,1-t,b,t,0)
        cv2.imwrite(str(assets/f'{name}-rep-{step:02d}.jpg'),result,[cv2.IMWRITE_JPEG_QUALITY,95])
