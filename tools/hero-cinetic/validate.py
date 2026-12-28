"""Non-browser validation of built HTML/assets and delivered MP4."""
import hashlib,json,re,subprocess
from pathlib import Path
import numpy as np
from PIL import Image
BASE=Path(__file__).resolve().parents[2]
DOCS=BASE/'docs'
for path in [DOCS/'index.html', *sorted(DOCS.glob('*/index.html'))]:
    html=path.read_text()
    assert html.count('class="hero hero--film"') == 1, path
    assert html.count('class="film-video"') == 1, path
    assert 'class="film-motion"' not in html and 'role="switch"' not in html, path
    assert 'id="experience"' in html and 'id="education"' in html, path
    for url in re.findall(r'(?:data-src|src)="([^"]*hero-road[^"]*)"',html):
        asset=path.parent/url.split('?')[0];assert asset.exists(),asset
        assert url.split('?v=')[1]==hashlib.sha256(asset.read_bytes()).hexdigest()[:12],asset
    assert 'data-drive=' not in html and 'data-scan=' not in html,path
    assert 'hero-cinetic-' not in html,path
    print(path.relative_to(BASE),'ok')
p=DOCS/'assets'/'hero-road.mp4'
data=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
s=data['streams']
assert len(s)==1 and s[0]['codec_type']=='video'
v=s[0];assert v['codec_name']=='h264' and (v['width'],v['height'])==(1920,1080)
assert v['r_frame_rate']=='30/1' and int(v['nb_frames'])==300
assert v['pix_fmt']=='yuv420p' and v['color_space']=='bt709'
assert float(data['format']['duration'])==10.0
assert p.stat().st_size<25*1024*1024
def decode(frame):
    rgb=subprocess.check_output(['ffmpeg','-v','error','-ss',str(frame/30),'-i',str(p),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
    return np.frombuffer(rgb,dtype='u1').reshape(1080,1920,3).astype('f4')
a=decode(0);b=decode(60);c=decode(132);d=decode(195);z=decode(299)
for label,f,g in [('forward camera motion',a,b),('aerial traffic motion',c,d)]:
    error=np.abs(f-g).mean()
    assert error>6.0,(label,error)
    print(label,f'RGB frame MAE={error:.3f}')
# The first/last video frames correspond to adjacent frames of the same
# original physical motion; allow real road motion, do not demand identical pixels.
seam=np.abs(a-z).mean()
prior=np.abs(decode(298)-z).mean()
assert seam<=2.0*prior+3.0, (seam,prior)
poster=np.asarray(Image.open(DOCS/'assets'/'hero-road-poster.webp').convert('RGB')).astype('f4')
assert np.abs(a-poster).mean()<6.0
print(p.stat().st_size,'bytes',f'loop seam MAE={seam:.3f}, previous frame MAE={prior:.3f}')
print('PASS: all locales, real footage motion, silent MP4, first-frame poster and loop continuity.')
