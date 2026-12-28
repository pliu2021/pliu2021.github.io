"""Non-browser validation of built HTML/assets and delivered MP4s."""
import json,re,subprocess
from pathlib import Path
import numpy as np
from PIL import Image
BASE=Path(__file__).resolve().parents[2]
DOCS=BASE/'docs'
for path in [DOCS/'index.html', *sorted(DOCS.glob('*/index.html'))]:
    html=path.read_text()
    assert html.count('class="hero hero--film"') == 1, path
    assert html.count('class="film-video"') == 2, path
    assert 'class="film-motion"' in html and 'role="switch"' in html, path
    assert 'id="experience"' in html and 'id="education"' in html, path
    for url in re.findall(r'(?:data-src|src)="([^"]*hero-cinetic[^"]*)"',html):
        asset=path.parent/url.split('?')[0];assert asset.exists(),asset
        import hashlib
        assert url.split('?v=')[1]==hashlib.sha256(asset.read_bytes()).hexdigest()[:12],asset
    assert 'data-drive=' not in html and 'data-scan=' not in html,path
    print(path.relative_to(BASE),'ok')
frames={}
for stem in ['hero-cinetic','hero-cinetic-scan']:
    p=DOCS/'assets'/f'{stem}.mp4'
    data=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-show_format','-of','json',str(p)]))
    s=data['streams']
    assert len(s)==1 and s[0]['codec_type']=='video'
    v=s[0];assert v['codec_name']=='h264' and (v['width'],v['height'])==(1280,720)
    assert v['r_frame_rate']=='30/1' and int(v['nb_frames'])==240
    assert v['pix_fmt']=='yuv420p' and v['color_space']=='bt709'
    assert float(data['format']['duration'])==8.0
    assert p.stat().st_size<1_500_000
    # Compare decoded representative frames and the loop seam.
    def decode(time):
        rgb=subprocess.check_output(['ffmpeg','-v','error','-ss',str(time),'-i',str(p),'-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'])
        return np.frombuffer(rgb,dtype='u1').reshape(720,1280,3).astype('f4')
    a=decode(0);b=decode(4);z=decode(239/30)
    d=np.abs(a-z).mean();m=np.abs(a-b).mean()
    assert d<3.0 and m>2.0,(stem,d,m)
    poster=np.asarray(Image.open(DOCS/'assets'/f'{stem}-poster.webp').convert('RGB')).astype('f4')
    assert np.abs(a-poster).mean()<4.5
    print(stem,p.stat().st_size,'bytes',f'representative motion MAE={m:.3f}',f'loop seam MAE={d:.3f} (RGB 0–255)')
    frames[stem]=b
assert np.mean(np.abs(frames['hero-cinetic']-frames['hero-cinetic-scan']))>3
print('PASS: all locales, decoded moving frames, silent codecs, loop seam, alternate perception.')
