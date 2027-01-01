"""Check the localized film URLs, MP4 streams, poster and loop continuity."""
import hashlib
import json
import re
import subprocess
from pathlib import Path

import numpy as np
from PIL import Image

BASE = Path(__file__).resolve().parents[2]
DOCS = BASE / 'docs'
ASSETS = DOCS / 'assets'
POSTER = 'hero-road-poster.webp'
VIDEOS = {
    'data-av1': ('hero-road-av1.mp4', 'av1', 1920, 1080),
    'data-h264': ('hero-road-h264.mp4', 'h264', 1920, 1080),
    'data-small-av1': ('hero-road-720-av1.mp4', 'av1', 1280, 720),
    'data-small-h264': ('hero-road-720-h264.mp4', 'h264', 1280, 720),
}
expected = {'src': POSTER, **{key: spec[0] for key, spec in VIDEOS.items()}}
hashes = {name: hashlib.sha256((ASSETS / name).read_bytes()).hexdigest()[:12]
          for name in expected.values()}

for path in [DOCS / 'index.html', *sorted(DOCS.glob('*/index.html'))]:
    html = path.read_text()
    assert html.count('class="hero hero--film"') == 1, path
    assert html.count('class="film-video"') == 1, path
    assert 'class="film-motion"' not in html and 'role="switch"' not in html, path
    assert 'id="experience"' in html and 'id="education"' in html, path
    layer = html.split('<div class="film-layer">')[1].split('</div>')[0]
    assert 'preload="none"' in layer and ' src=' not in layer.split('<video')[1], path
    urls = dict(re.findall(r'([\w-]+)="([^"]*hero-road[^"]*)"', layer))
    assert urls.keys() == expected.keys(), path
    for key, name in expected.items():
        relative, version = urls[key].split('?v=')
        assert (path.parent / relative).resolve() == ASSETS / name, path
        assert version == hashes[name], path
    assert 'data-drive=' not in html and 'data-scan=' not in html, path
    assert 'hero-cinetic-' not in html, path
    print(path.relative_to(BASE), 'ok')


def validate_video(name, codec, width, height):
    path = ASSETS / name
    data = json.loads(subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_streams', '-show_format', '-of', 'json', str(path)
    ]))
    stream, = data['streams']
    assert stream['codec_type'] == 'video' and stream['codec_name'] == codec
    assert (stream['width'], stream['height']) == (width, height)
    assert stream['avg_frame_rate'] == '30/1' and int(stream['nb_frames']) == 300
    assert stream['pix_fmt'] == 'yuv420p' and stream['color_range'] == 'tv'
    assert all(stream[k] == 'bt709' for k in ('color_space', 'color_transfer', 'color_primaries'))
    assert float(data['format']['duration']) == 10.0
    assert path.stat().st_size < (ASSETS / 'hero-road.mp4').stat().st_size
    mp4 = path.read_bytes()
    assert mp4.index(b'moov') < mp4.index(b'mdat'), name

    # Decode the entire stream once, retaining only the frames needed for comparisons.
    select = '+'.join(f'eq(n\\,{n})' for n in (0, 60, 132, 195, 298, 299))
    rgb = subprocess.check_output([
        'ffmpeg', '-v', 'error', '-xerror', '-i', str(path), '-vf', 'select=' + select,
        '-fps_mode', 'passthrough', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'
    ])
    a, b, c, d, y, z = np.frombuffer(rgb, dtype='u1').reshape(6, height, width, 3).astype('f4')
    for label, f, g in [('forward camera motion', a, b), ('aerial traffic motion', c, d)]:
        error = np.abs(f - g).mean()
        assert error > 6.0, (name, label, error)
    # First/last frames are adjacent in the original drive, not duplicates.
    seam = np.abs(a - z).mean()
    prior = np.abs(y - z).mean()
    assert seam <= 2.0 * prior + 3.0, (name, seam, prior)
    poster = Image.open(ASSETS / POSTER).convert('RGB').resize((width, height))
    poster_error = np.abs(a - np.asarray(poster)).mean()
    assert poster_error < 6.0, (name, poster_error)
    print(name, len(mp4), 'bytes', f'loop MAE={seam:.3f}, poster MAE={poster_error:.3f}')


for spec in VIDEOS.values():
    validate_video(*spec)
print('PASS: all locales, both codecs and sizes, silent fast-start MP4, motion, poster and loop.')
