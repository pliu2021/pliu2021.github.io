# ADAS road perception homepage

An original brand-neutral film with two genuine 4K camera recordings: a
forward-looking road through a lakeside tunnel and an aerial highway traffic
view. The new 1080p montage overlays image-derived lane geometry and moving
object observations with understated cyan lines, tracking corners and trails.
Frame-to-frame lane estimation uses Canny/Hough line fits with temporal
stabilization. The overhead view uses temporal median background differencing,
connected foreground regions and nearest predicted position association. This is
a visual demonstration of perception concepts, not a validated driving system,
accurate vehicle counts, calibrated range, or actual production ADAS output.
There is no vehicle brand or logo featured, and no fabricated range or speed.
Original clips are not distributed.

## Source and rights

Both clips were marked free by their official pages on 2026-12-28:
- [Lakeside tunnel drive](https://www.pexels.com/video/a-car-driving-through-a-tunnel-with-a-view-of-the-water-19698650/) — Kmeel.com Videos
- [Aerial highway traffic](https://www.pexels.com/video/aerial-view-of-highway-traffic-in-black-and-white-33570023/) — Altaf Shah

The [Pexels License](https://www.pexels.com/license/) allows website use and
modification. Under the [Pexels Terms of Service](https://www.pexels.com/terms-of-service/)
the meaningful combination of multiple assets and original editing techniques
in a new creative work is not standalone use. This video is an edited montage
with original computer-vision-derived overlays integrated into a portfolio;
it is not a stock library, original clip or wallpaper distribution. Underlying
footage is not relicensed and no endorsement is implied.

## Reproduction

The render uses Cinetic Studio 3.1's actual frame-index render pipeline,
[Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic), revision
`07e41b240ad41e3831732b2257e491882b6c4ef3` (MIT). Its unchanged renderer and
license are in `vendor/`. Requirements: ffmpeg, Python, NumPy, Pillow,
SciPy, OpenCV (tested with opencv-python-headless 4.13.0.92).
Obtain the two original 4K downloads from Pexels as `19698650.mp4` and
`33570023.mp4`; their SHA256 checks are in the rendering script.

```sh
python tools/hero-cinetic/render_adas.py --source-dir /path/to/inputs --out /tmp/hero-output
# To encode the current master, run the following from the repository root.
out=$(mktemp -d)
echo "$out"
for size in full small; do
  if [ "$size" = full ]; then
    stem="$out/hero-road"
    filter=null
    level=4.0
    refs=4
  else
    stem="$out/hero-road-720"
    filter=scale=1280:720:flags=lanczos
    level=3.1
    refs=5
  fi
  ffmpeg -n -i docs/assets/hero-road.mp4 -an -vf "$filter" -pix_fmt yuv420p \
    -c:v libsvtav1 -preset 1 -crf 35 -svtav1-params tune=1 -g 300 \
    -movflags +faststart "$stem-av1.mp4"
  ffmpeg -n -i docs/assets/hero-road.mp4 -an -vf "$filter" -pix_fmt yuv420p \
    -c:v libx264 -preset placebo -crf 26 -profile:v high -level:v "$level" \
    -refs "$refs" -threads 2 -g 300 -movflags +faststart "$stem-h264.mp4"
done
# Review the four files in "$out" and copy them to docs/assets before building.
node src/build.mjs
python tools/hero-cinetic/validate.py
```

The commands use `-n` to protect existing outputs. When changing the montage,
review the new render and update the master and poster in `docs/assets` before
encoding the four derivatives. The homepage only requests the derivatives.

The homepage selects 720p at viewport widths up to 760 CSS pixels and 1080p
otherwise. It tries AV1 when supported, with H.264 at the same size as a
fallback for unsupported playback, load errors or decoding errors.
Both formats use Rec.709, 30 fps, 300 frames (10 s), silent.
Both 4K originals are downsampled using Lanczos. The first and last
camera frames are temporally adjacent in the same original drive.
The nine locale pages retain existing copy and navigation.
Reduced motion and save-data preferences use a still WebP poster;
offscreen and hidden playback pauses. No visible perception or playback button.
