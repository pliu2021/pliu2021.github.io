#!/usr/bin/env python3
"""Brand-free road-perception film; visual demonstration, not production ADAS."""
import sys, argparse, tempfile, subprocess, hashlib, shutil
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy.optimize import linear_sum_assignment
sys.path.insert(0,str(Path(__file__).parent/'vendor'))
import stage
ROOT=Path(__file__).resolve().parents[2]
W,H,FPS=1920,1080,30
SOURCES={
 'tunnel': ('19698650.mp4','b41ba83185f25b929b5f696dd449111dfa07e474b3321b8531c65a9a282d065b'),
 'traffic': ('33570023.mp4','da361dabd0cac1e671ba49a704d46ec1aa436c08040b6d6e2a6fb82f385e0544')
}
def decode(path,out,start,frames,vf):
 subprocess.run(['ffmpeg','-hide_banner','-v','error','-y','-ss',str(start),'-i',str(path),'-an','-sn','-vf',vf+',fps=30,scale=1920:1080:flags=lanczos','-frames:v',str(frames),'-threads','2','-f','rawvideo','-pix_fmt','rgb24',str(out)],check=True)
 assert out.stat().st_size==frames*W*H*3
 return np.memmap(out,dtype=np.uint8,mode='r',shape=(frames,H,W,3))
def line(img,a,b,color,width=2):
 cv2.line(img,tuple(map(int,a)),tuple(map(int,b)),color,width,cv2.LINE_AA)
def corners(img,box,col):
 x,y,w,h=map(int,box); n=min(20,max(7,int(min(w,h)*.35)))
 for p,sx,sy in [((x,y),1,1),((x+w,y),-1,1),((x,y+h),1,-1),((x+w,y+h),-1,-1)]:
  line(img,p,(p[0]+sx*n,p[1]),col,2)
  line(img,p,(p[0],p[1]+sy*n),col,2)
def lane_model(raw,previous=None):
 """Fit left/right actual visible road-marking edges in cropped camera view."""
 g=cv2.cvtColor(cv2.resize(raw,(960,540)),cv2.COLOR_RGB2GRAY)
 e=cv2.Canny(g,48,120)
 e[:355]=0
 # Both markings pass through the fixed perspective bands. Hough lines provide
 # observed frame-to-frame lane estimates with robust temporal stabilization.
 ls=cv2.HoughLinesP(e,1,np.pi/180,40,minLineLength=65,maxLineGap=25)
 candidates=[[],[]]
 if ls is not None:
  for x1,y1,x2,y2 in ls[:,0,:]:
   if abs(y2-y1)<42:continue
   m=(x2-x1)/(y2-y1);b=x1-m*y1
   top=m*365+b;bot=m*539+b
   if -2.7<m<-.65 and 340<top<475 and 40<bot<295:candidates[0].append((top,bot,abs(y2-y1)))
   if .36<m<1.6 and 365<top<515 and 465<bot<590:candidates[1].append((top,bot,abs(y2-y1)))
 default=np.array([[414,110],[431,561]],float)
 last=default if previous is None else previous
 est=last.copy()
 for j,c in enumerate(candidates):
  if c:
   a=np.array(c); est[j]=np.average(a[:,:2],axis=0,weights=a[:,2])
 return last*.65+est*.35
def lane_scene(frame,model):
 base=frame.copy(); graphic=base.copy()
 p1,p2=(model[0]*2).astype(int),(model[1]*2).astype(int)
 top=730;bot=1078
 a=(p1[0],top); b=(p1[1],bot); c=(p2[0],top); d=(p2[1],bot)
 # Transparent lane corridor aligned with image-derived lines. Receding ticks
 # show the lane plane without fictional range/speed values.
 cv2.fillConvexPoly(graphic,np.array([a,c,d,b],np.int32),(15,175,190),cv2.LINE_AA)
 base=cv2.addWeighted(base,.87,graphic,.13,0)
 col=(105,242,242)
 for x,y in [(a,b),(c,d)]:line(base,x,y,col,3)
 for t in (0.25,.40,.58,.77,.93):
  P=np.array(a)*(1-t)+np.array(b)*t;Q=np.array(c)*(1-t)+np.array(d)*t
  for l,r in [(P,P+(Q-P)*.08),(Q,Q-(Q-P)*.08)]:line(base,l,r,(82,199,210),2)
 # Centre trajectory shown with a single slender calculated line.
 for t in (.23,.43,.65,.87):
  p=np.array(a)*(1-t)+np.array(b)*t;q=np.array(c)*(1-t)+np.array(d)*t
  mid=(p+q)/2
  line(base,mid-(0,7),mid+(0,7),(193,246,243),2)
 return base
def detections(frames):
 # Actual camera image differences from median background; this detects
 # moving road objects. Static bridge is excluded, and no fabricated boxes.
 small=np.stack([cv2.cvtColor(cv2.resize(f,(960,540)),cv2.COLOR_RGB2GRAY) for f in frames])
 bg=np.median(small[::3],axis=0).astype(np.uint8)
 tracks={}; nextid=1; history=[]
 for i,gray in enumerate(small):
  err=cv2.absdiff(gray,bg)
  mask=(err>34).astype(np.uint8)*255
  mask[:228]=0;mask[298:322]=0;mask[401:]=0;mask[:,490:546]=0
  mask=cv2.morphologyEx(mask,cv2.MORPH_CLOSE,np.ones((4,9),np.uint8))
  mask=cv2.morphologyEx(mask,cv2.MORPH_OPEN,np.ones((3,4),np.uint8))
  boxes=[]
  n,labels,stats,centers=cv2.connectedComponentsWithStats(mask)
  for x,y,w,h,area in stats[1:]:
   if 10<=w<=115 and 6<=h<=47 and area>=60 and w>=.63*h:
    boxes.append(np.array([x-3,y-3,w+6,h+6],float))
  ids=list(tracks); assigned=set(); used=set()
  if ids and boxes:
   dist=np.zeros((len(ids),len(boxes)))
   for a,k in enumerate(ids):
    last,delta,trail,age=tracks[k];pred=last[:2]+last[2:]/2+delta
    for b,box in enumerate(boxes):dist[a,b]=np.linalg.norm(box[:2]+box[2:]/2-pred)
   for a,b in zip(*linear_sum_assignment(dist)):
    if dist[a,b]>30:continue
    k=ids[a];last,delta,trail,age=tracks[k];box=boxes[b];center=box[:2]+box[2:]/2
    delta=.5*delta+.5*(center-(last[:2]+last[2:]/2))
    tracks[k]=(box,delta,(trail+[center])[-14:],age+1)
    assigned.add(k);used.add(b)
  for k in ids:
   if k not in assigned:tracks.pop(k)
  for b,box in enumerate(boxes):
   if b not in used:tracks[nextid]=(box,np.zeros(2),[box[:2]+box[2:]/2],1);nextid+=1
  history.append([(k,b.copy(),np.array(t),a) for k,(b,d,t,a) in tracks.items() if a>=3])
 return history
def traffic_scene(frame,tracks):
 base=frame.copy()
 # Keep source documentary movement, tint monochrome in a restrained cool palette.
 overlay=base.copy()
 for yy in (455,493,531,566,642,680,716,755,793):
  line(overlay,(0,yy),(979,yy),(72,147,157),1);line(overlay,(1093,yy),(1919,yy),(72,147,157),1)
 base=cv2.addWeighted(base,.82,overlay,.18,0)
 for k,b,trail,age in tracks:
  col=(114,237,235)
  for a,z in zip(trail[:-1],trail[1:]):
   line(base,a*2,z*2,(76,169,177),2)
  corners(base,b*2,col)
  x,y,w,h=(b*2).astype(int)
  if w>40 and h>20:
   cv2.putText(base,f'{k:02}',(x,max(18,y-6)),cv2.FONT_HERSHEY_SIMPLEX,.42,col,1,cv2.LINE_AA)
 return base
def run(source,out):
 for file,sha in SOURCES.values():
  assert hashlib.sha256((source/file).read_bytes()).hexdigest()==sha,file
 out.mkdir(parents=True,exist_ok=True)
 with tempfile.TemporaryDirectory(prefix='adas-hero-') as tmp:
  tmp=Path(tmp)
  # Downsampling original 4K footage; no enlargement of low-resolution sources.
  tunnel=decode(source/SOURCES['tunnel'][0],tmp/'lane.rgb',.3,210,'eq=brightness=-0.018:contrast=1.09:saturation=.62,colorbalance=bs=.04:bm=.03')
  traffic=decode(source/SOURCES['traffic'][0],tmp/'traffic.rgb',1.0,150,'eq=brightness=-0.075:contrast=1.18,colorbalance=bs=.055:bm=.04')
  models=[];last=None
  for raw in tunnel:
   last=lane_model(raw,last);models.append(last.copy())
  tracks=detections(traffic)
  print('Observed moving regions:',sum(map(len,tracks)),flush=True)
  def scene(t,i):
   # Two camera scenes, with first/last video frames adjacent in actual source.
   if i<105:return lane_scene(tunnel[105+i],models[105+i])
   if i<255:return traffic_scene(traffic[i-105],tracks[i-105])
   return lane_scene(tunnel[60+i-255],models[60+i-255])
  # Source frames 60..104 immediately precede frame 105, giving natural loop.
  Image.fromarray(scene(0,0)).save(out/'hero-road-poster.webp',quality=92,method=6)
  stage.render(scene,tmp/'hero-road.mp4',10,width=W,height=H,fps=FPS,samples=1,crf=21,threads=3,cuts=(105,255),check=lambda n:print(f'Actual frame {n}/300',flush=True))
  shutil.move(str(tmp/'hero-road.mp4'),out/'hero-road.mp4')
if __name__=='__main__':
 p=argparse.ArgumentParser();p.add_argument('--source-dir',type=Path,required=True);p.add_argument('--out',type=Path,default=ROOT/'docs/assets');a=p.parse_args();run(a.source_dir,a.out)
