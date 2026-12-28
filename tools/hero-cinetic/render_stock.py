#!/usr/bin/env python3
"""Cinematic recut from genuine motion footage, no generated still animation.
Upstream source assets are intentionally not redistributed. The output is an
edited, color-matched montage used as the integral background of the portfolio.
"""
from pathlib import Path
import argparse, hashlib, subprocess, tempfile, sys
import numpy as np
from PIL import Image
sys.path.insert(0,str(Path(__file__).parent/'vendor'))
import stage
ROOT=Path(__file__).resolve().parents[2]
W,H,FPS=1440,810,30
SOURCES={
    'road': ('16532416.mp4','5e18ca96e32e6413c5d6439cb9c886f193b0ff36363c28fd1b07529873f7bece'),
    'harbor': ('30678639.mp4','384ca3c69989fa9b95b9a02dbaf0273ba443c67c61a430dd724d34126d8e1dba')
}
# The first and last shots are consecutive portions of the same original
# footage. The cut between the final and first frames is therefore physical
# motion continuity, not reverse playback or a fake camera move over a still.
# Each output pixel originates in an actual source video frame.
def frames(path,out,name,filters,limit,start=None,width=W,height=H):
    cmd=['ffmpeg','-hide_banner','-v','error','-y']
    if start is not None: cmd+=['-ss',str(start)]
    cmd+=['-i',str(path),'-an','-sn','-vf',filters,'-frames:v',str(limit),
          '-threads','2','-f','rawvideo','-pix_fmt','rgb24',str(out)]
    subprocess.run(cmd,check=True)
    size=out.stat().st_size
    assert size==limit*width*height*3,(name,size,limit*width*height*3)
    return np.memmap(out,dtype=np.uint8,mode='r',shape=(limit,height,width,3))

def run(source,out):
    inputs={}
    for name,(file,sha) in SOURCES.items():
        p=source/file
        assert hashlib.sha256(p.read_bytes()).hexdigest()==sha,f'Unexpected source bytes: {file}'
        inputs[name]=p
    out.mkdir(parents=True,exist_ok=True)
    with tempfile.TemporaryDirectory(prefix='cinematic-stock-') as tmp:
        tmp=Path(tmp)
        road=frames(inputs['road'],tmp/'road.rgb','road',
            'fps=30,scale=1440:810:flags=lanczos,eq=brightness=-0.055:contrast=1.10:saturation=0.79,colorbalance=rs=-0.018:bs=0.02:rm=-0.012:bm=0.03',
            270)
        harbor=frames(inputs['harbor'],tmp/'harbor.rgb','harbor',
            'fps=30,eq=brightness=0.035:contrast=1.05:saturation=0.86',
            96,19.2,width=1920,height=1080)
        def scene(t,i):
            if i<120: return road[150+i]      # road 5.0 to 9.0s
            if i<216:
                # The actual moving car recedes during this shot. A gentle
                # reframe composed on decoded footage keeps it in the hero.
                u=(i-120)/95
                u=u*u*(3-2*u)
                w=1920*(1-.23*u);h=w*9/16
                y=(1080-h)*.44
                box=(0,y,w,y+h)
                return np.asarray(Image.fromarray(harbor[i-120]).resize((W,H),Image.Resampling.LANCZOS,box=box),dtype=np.uint8)
            return road[66+i-216]             # road 2.2 to 5.0s
        poster=Image.fromarray(scene(0,0))
        poster.save(out/'hero-road-poster.webp',quality=89,method=6)
        stage.render(scene,out/'hero-road.mp4',10,width=W,height=H,fps=FPS,
                     samples=1,crf=27,threads=3,cuts=(120,216),
                     check=lambda n:print(f'Actual footage frame {n}/300',flush=True))
if __name__=='__main__':
    p=argparse.ArgumentParser()
    p.add_argument('--source-dir',type=Path,required=True,help='directory containing the two licensed source downloads')
    p.add_argument('--out',type=Path,default=ROOT/'docs/assets')
    a=p.parse_args();run(a.source_dir,a.out)
