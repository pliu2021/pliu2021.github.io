#!/usr/bin/env python3
"""Silent loop for the portfolio. Cinetic Studio's stage renderer (MIT).
The hero is an original generated still animated with a depth-aware chase
camera, periodic projected light/reflections, and an independent sensor pass.
No actual road test, sensor calibration or OEM data is asserted.
"""
from pathlib import Path
import math
import argparse
import sys
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
sys.path.insert(0,str(Path(__file__).parent/'vendor'))
import stage

ROOT = Path(__file__).resolve().parents[2]
BASE = Path(__file__).resolve().parent
W,H,FPS,DURATION = 1280,720,30,8
plate = Image.open(BASE/'plate.webp').convert('RGB').resize((W,H),Image.Resampling.LANCZOS)
p = np.asarray(plate,dtype=np.float32)
yy,xx = np.mgrid[:H,:W].astype('f4')
# Coordinates refer to the 1672×941 art plate, normalized to the output.
sx,sy=W/1672,H/941
vx,vy=525*sx,480*sy
carbox=(960*sx,315*sy,1598*sx,650*sy)
# Consistent masking protects the vehicle's silhouette while road microtexture
# changes and distant architectural lighting runs past it.
mask=Image.new('L',(W,H))
md=ImageDraw.Draw(mask)
points=[(967,576),(965,510),(978,449),(998,429),(997,411),(1023,403),(1046,415),(1090,353),(1140,322),(1240,316),(1335,318),(1440,345),(1530,381),(1575,411),(1590,465),(1591,552),(1570,585),(1563,627),(1513,644),(1475,642),(1434,609),(1200,624),(1174,645),(1132,646),(1105,623),(1015,610),(986,592)]
md.polygon([(x*sx,y*sy) for x,y in points],fill=255)
car=np.asarray(mask.filter(ImageFilter.GaussianBlur(12)),dtype='f4')/255
road=np.clip((yy-466*sy)/(135*sy),0,1)
road*=np.clip((xx-420*sx)/(220*sx),0,1)
road*=1-car
lampmask=np.clip((xx-610*sx)/(170*sx),0,1)*np.clip((495*sy-yy)/(135*sy),0,1)*(1-car)
# Prebuilt image-derived edge field used for the analytic layer. The glow
# follows source contours; no invented real detections.
gray=np.asarray(plate.convert('L'),dtype='f4')
edges=np.sqrt(sum(g*g for g in np.gradient(gray)))
edges=np.clip((edges-3.5)/22,0,1)
sensor_detail=np.stack([edges*.36,edges*.71,edges],axis=-1)*255
# Stable foreground dots. The point intensity comes from the same plate.
rng=np.random.default_rng(413)
u=rng.integers(0,W,6200);v=rng.integers(0,H,6200)
weight=(edges[v,u]>.12)&(u>450*sx)&(v>230*sy)
u,v=u[weight],v[weight]
pointweight=np.minimum(1, edges[v,u]*1.45)
# Motion on a single circular 8-second clock. Both the endpoint pose and
# derivative match. All visual details derive from time, not prior frames.
def scene(t,index,scan=False):
    a=2*math.pi*(t%DURATION)/DURATION
    # Slow chase/dolly. Small cosine oscillation and coupled horizontal motion
    # keep the moving vehicle inside mobile crops.
    zoom=1.035+.035*(1-math.cos(a))
    ox=-(W*(zoom-1))*.89+12*math.sin(a)
    oy=-(H*(zoom-1))*.57+5*math.sin(a+.5)
    inv=(1/zoom,0,-ox/zoom,0,1/zoom,-oy/zoom)
    # Road depth layers: low-amplitude periodic radial zoom alters the
    # road without dragging the car itself. Layer feathering prevents seams.
    radial=1.014+0.009*math.sin(3*a+.6)
    imflow=plate.transform((W,H),Image.Transform.AFFINE,(1/radial,0,vx-vx/radial,0,1/radial,vy-vy/radial),resample=Image.Resampling.BICUBIC)
    mix=road[...,None]*.44
    rgb=p*(1-mix)+np.asarray(imflow,dtype='f4')*mix
    # The tunnel's spaced practical lights pass across the body and road.
    # Lift shadows gently rather than paint bright screen-space gradients.
    phase=3*a
    distance=(xx-vx)/max(1,W-vx)
    bands=.5+.5*np.cos(phase-7.9*distance+.8*(yy-vy)/H)
    bands=bands**3
    warm=bands*(road*.15+car*.17+lampmask*.17)
    blue=(.5+.5*np.cos(phase+2.2-5.0*distance))**3*(car*.08+lampmask*.12)
    rgb=rgb*(1+warm[...,None]*np.array([1.37,.91,.58],dtype='f4')+blue[...,None]*np.array([.6,.95,1.52],dtype='f4'))
    # Moving luminous asphalt reflections along perspective rays. Each ray
    # stays below the car, with a damped brightness envelope at endpoints.
    refl=np.zeros((H,W),dtype='f4')
    for j in range(10):
        z=(t/DURATION*3+j/10)%1
        e=math.sin(math.pi*z)**2
        k=z**1.5
        cx=vx+(W*(.52+.042*(j%4))-vx)*k
        cy=vy+(H*.99-vy)*k
        long=14+60*k
        wide=1.1+3.3*k
        yl=max(0,int(cy-2.7*long)); yh=min(H,int(cy+2.7*long)+1)
        slope=.82+.21*(j%4)
        xl=max(0,int(cx-2.7*(wide+long*slope))); xh=min(W,int(cx+2.7*(wide+long*slope))+1)
        X=xx[yl:yh,xl:xh];Y=yy[yl:yh,xl:xh]
        refl[yl:yh,xl:xh] += e*np.exp(-((X-cx-(Y-cy)*slope)/wide)**2 -((Y-cy)/long)**2)
    refl*=road*(1-car)
    rgb+=np.minimum(refl,.8)[...,None]*np.array([11.0,20,27],dtype='f4')
    # A subtle moving stripe slips along rear light reflections and surfaces.
    # Use the source's red channel as an emitter (not a synthetic flat logo).
    red=np.maximum(0,(p[:,:,0]-p[:,:,1]*1.6-26)/200)
    pulse=.25+.12*math.sin(2*a+.5)
    rgb+=red[...,None]*np.array([60,13,6],dtype='f4')*pulse
    rgb=np.uint8(np.clip(rgb,0,255))
    if scan:
        # Continuity: identical road/car perspective with an illustrative
        # edge rebuild and moving range sweep, not a cut to unrelated art.
        scanner=(.5+.5*np.sin(a))**2
        base=rgb.astype('f4')
        cool=base*np.array([.33,.68,.85],dtype='f4')+sensor_detail*.36
        colorWeight=(np.clip((xx-500*sx)/(260*sx),0,1)*.84)[...,None]
        rgb=np.uint8(np.clip(base*(1-colorWeight)+cool*colorWeight,0,255))
        overlay=Image.new('RGBA',(W,H))
        d=ImageDraw.Draw(overlay)
        for X,Y,z in zip(u,v,pointweight):
            q=.36+.64*max(0,math.cos(a*2-(X-vx)*.021))
            alpha=int(55*z*q)
            if alpha>10:
                d.point((int(X),int(Y)),fill=(128,208,255,alpha))
        # Visible source-aligned frame, restrained in one tone.
        L,T,R,B=carbox
        pad=15
        L,T,R,B=L-pad,T-pad,R+pad,B+pad
        arm=31
        col=(255,151,90,225)
        for x,y,dx,dy in [(L,T,1,1),(R,T,-1,1),(L,B,1,-1),(R,B,-1,-1)]:
            d.line([(x,y+dy*arm),(x,y),(x+dx*arm,y)],fill=col,width=2)
        d.line([(L+arm,T),(R-arm,T)],fill=(255,151,90,65),width=1)
        d.line([(L+arm,B),(R-arm,B)],fill=(255,151,90,55),width=1)
        # Repeated scan through the same captured surface, soft edge.
        sweep=L+(R-L)*scanner
        gx=np.exp(-((xx-sweep)/7.0)**2)*np.clip((yy-T)/18,0,1)*np.clip((B-yy)/18,0,1)
        gx*=car
        rgb=np.uint8(np.clip(rgb.astype('f4')+gx[...,None]*np.array([38,63,76],dtype='f4'),0,255))
        for i in range(3):
            # Arcs in camera-space on road below the target, editorial only.
            z=(t/DURATION*2+i/3)%1
            r=15+123*z; alp=int(100*math.sin(math.pi*z)**2)
            center=(1190*sx,650*sy)
            d.arc((center[0]-r*1.65,center[1]-r*.36,center[0]+r*1.65,center[1]+r*.36),9,164,fill=(255,149,87,alp),width=2)
        out=Image.alpha_composite(Image.fromarray(rgb).convert('RGBA'),overlay).convert('RGB')
    else:
        out=Image.fromarray(rgb)
    out=out.transform((W,H),Image.Transform.AFFINE,inv,resample=Image.Resampling.BICUBIC)
    return np.asarray(out,dtype=np.uint8)

def main():
    parser=argparse.ArgumentParser()
    parser.add_argument('--mode',choices=['drive','scan','both'],default='both')
    parser.add_argument('--still',type=float,help='write representative frame only')
    parser.add_argument('--out',type=Path,default=ROOT/'docs/assets')
    parser.add_argument('--fps',type=int,default=FPS)
    opts=parser.parse_args();opts.out.mkdir(parents=True,exist_ok=True)
    for mode in ('drive','scan') if opts.mode=='both' else (opts.mode,):
        make=lambda t,i:scene(t,i,mode=='scan')
        stem='hero-cinetic'+('-scan' if mode=='scan' else '')
        if opts.still is not None:
            Image.fromarray(make(opts.still,round(opts.still*opts.fps))).save(opts.out/(stem+'-proof.webp'),quality=92)
        else:
            Image.fromarray(make(0,0)).save(opts.out/(stem+'-poster.webp'),quality=88,method=6)
            stage.render(make,opts.out/(stem+'.mp4'),DURATION,width=W,height=H,fps=opts.fps,samples=1,crf=23,threads=3,check=lambda n:print(mode,n,flush=True))
if __name__=='__main__': main()
