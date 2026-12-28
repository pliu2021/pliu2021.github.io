# Tunnel / cinematic homepage experiment

An original, silent hero loop for the portfolio. It is an illustrative animated
image composite, not original camera footage or actual road-test/sensor data.

## Direction

One continuous chase shot, with the vehicle on the right, dark space reserved
for the existing live HTML title on the left. The camera, softened road-depth
flow, tunnel practical lights, moving reflections and analytic contours share
an eight-second periodic clock. The alternate perception illustration stays
registered to the same vehicle and camera pose. It is a visual demonstration,
not a real detector or a claim about a manufacturer.

## Cinetic Studio

Motion design and the actual frame-by-frame export use Cinetic Studio 3.1,
[Leonxlnx/cinetic](https://github.com/Leonxlnx/cinetic), revision
`07e41b240ad41e3831732b2257e491882b6c4ef3` (MIT).
The audited `stage.py` renderer is included unchanged under `vendor/` with
its original license. No third-party music or stock footage is used.
The original tunnel image was generated for this project; the editable
composition source is `render.py` and the input plate is `plate.webp`.

## Rebuild

Requires Python 3, numpy, Pillow and FFmpeg with libx264. No GPU or special
browser runtime is required. Run from repository root:

```sh
python tools/hero-cinetic/render.py --mode both --out /tmp/hero-cinetic-output
# Copy the new exports to docs/assets only after inspecting them.
node src/build.mjs
python tools/hero-cinetic/validate.py
```

The renderer refuses to silently overwrite an existing MP4. Clean output
directories are recommended for new revisions. Use `--still 2.5 --mode both`
for a representative image proof.

## Delivery

H.264 / Rec.709, 1280×720, 30 fps, 240 frames (8 seconds), no audio track.
The first-frame posters are WebP. The main video loads once when visible,
and the alternate video only on demand. Page content, page routes, locale
navigation and the existing perception switch remain available. Reduced
motion and data-saving preferences use still posters; a small accessible
play/pause control and offscreen suspension keep movement optional.
