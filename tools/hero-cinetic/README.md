# Road / real-footage homepage experiment

The current homepage uses an original editorial recut of **real motion
footage**, not a generated image animated with a pan/zoom. It combines a
rolling-camera highway shot, a rear-quarter view of a moving car, and a
return to the highway. The first and last shots use temporally adjacent
frames of the same original driving video for a forward-moving loop seam.

The car/background motion, wheel rotation and light changes are present in
the original camera recordings. There is no generated vehicle or synthetic
perception visualization. The homepage contains no perception or pause
buttons, and the original text, links and navigation remain live HTML.

## Footage licensing

Two Pexels videos were downloaded from their official source pages, inspected
and cut into a distinct, edited montage for the owner’s portfolio:
- [A black BMW car driving down the road](https://www.pexels.com/video/a-black-bmw-car-driving-down-the-road-16532416/) by Jorge Zaldívar Marroquín
- [Sleek BMW M3 Showcasing Innovative Design](https://www.pexels.com/video/sleek-bmw-m3-showcasing-innovative-design-30678639/) by CALI_ MEDIA _

Both pages were marked Free when checked on 2026-12-28. The
[Pexels License](https://www.pexels.com/license/) authorizes website use
and modification; the [Terms of Service](https://www.pexels.com/terms-of-service/)
explain that combining multiple media and editing techniques into a new
creative work is not standalone use. The original source videos are **not**
included in the repository. The distributed file is the color-balanced,
reframed and edited new montage serving as an integrated homepage asset,
not a standalone stock library or wallpaper. See the terms for reuse;
this repository does not relicense the underlying source clips. No
endorsement, workplace or vehicle ownership is implied.

## Cinetic Studio and reproducible edit

The edit uses Cinetic Studio 3.1's actual frame-index render pipeline,
[Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic), revision
`07e41b240ad41e3831732b2257e491882b6c4ef3` (MIT). The audited renderer
is included unchanged under `vendor/` with the original license.

The edit source is `render_stock.py`; exact original input hashes are in the
script. Obtain the two videos individually from their official Pexels pages,
save as `16532416.mp4` and `30678639.mp4` in a separate local folder, then:

```sh
python tools/hero-cinetic/render_stock.py --source-dir /path/to/approved-inputs --out /tmp/hero-road-output
# Copy the reviewed hero-road.mp4 and hero-road-poster.webp to docs/assets.
node src/build.mjs
python tools/hero-cinetic/validate.py
```

H.264 / Rec.709, 1440×810, 30 fps, 300 frames (10 s), no audio track.
The first-frame poster is WebP. Reduced motion and data-saving preferences
use the still poster; videos pause when not visible. The exposed background
can be clicked to stop/resume or paused using the native video context menu;
Escape stops the decorative motion if no other overlay is active. There are
no visible playback controls in the hero.
