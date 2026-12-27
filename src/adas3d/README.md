# BMW M4 Competition — licensed asset ADAS 3D experiment

This branch intentionally replaces the procedural iX3 vehicle with a pre-existing, detailed BMW M4 G82 Competition M Package model. The iX3 work remains on `experiment/adas-3d-sculta`; main remains untouched. Neue Klasse-era iX3, i3, and i7 assets were found commercially, but standard stock-model licenses do not automatically permit distributing downloadable GLB files in a public static GitHub portfolio. No paid asset was purchased.

## Model attribution and provenance

- **Title:** BMW M4 Competition M Package
- **Creator:** 𝙎𝙍𝙏 𝙋𝙚𝙧𝙛𝙤𝙢𝙖𝙣𝙘𝙚™ ([Sketchfab author](https://sketchfab.com/TheRealSRT))
- **Original:** [Sketchfab model](https://sketchfab.com/3d-models/bmw-m4-competition-m-package-5c0a2dafb1ad408d9fc9eeef9aee531b)
- **License:** [Creative Commons Attribution 4.0 International](https://creativecommons.org/licenses/by/4.0/)
- **Redistributed optimized source:** [lukaizj/car-mod-saas attribution](https://github.com/lukaizj/car-mod-saas/blob/2a4cbf3b06769d7dff84bfdd3d1f445ef672be1a/public/models/ATTRIBUTION.md); [source GLB](https://github.com/lukaizj/car-mod-saas/blob/2a4cbf3b06769d7dff84bfdd3d1f445ef672be1a/public/models/bmw-m4.optimized.glb). The original Sketchfab GLB embeds author/source/license metadata, preserved in the derivatives. The original listing was inaccessible during verification; the published asset metadata and this repository's attribution agree with [another credited original redistribution](https://github.com/coopercodes/bmwGLB).
- Optimized source SHA-256: `9379539798ba1a3d79ebe52d52469778af6334e8261e834536d5cd4726c720a5` (verified against source attribution).
- This site's derivative changes: gltfpack compression, unchanged model shapes/UV maps/textures (no requested mesh simplification; binary packing removes redundant triangles), uniform scale/orientation, upgraded physically based paint/clearcoat lighting response while preserving original carbon and M livery, software demonstration coverage mapped to the exterior. No claim of BMW endorsement.
- Current GLB SHA-256: `dcc59d6bef863b3e566047ce10cdb9d4d70bd62166c99a48514cefbdf6e5a3d1`. Contains 205,001 triangles, 9 texture maps, ~2.4 MiB. Attribution is embedded in asset extras and linked from the site footer to a dedicated licenses page.
- Third-party asset is under CC BY 4.0; the site code retains its existing project license. Three.js and Meshopt notices remain in assets.

## Sensor visualization

The 12 emitters retain the owner's iX3-based demonstration *layout*, projected geometrically onto the M4 model rather than represented as factory M4 specification. In vehicle-relative coordinates (+X right, +Y up, -Z forward), the 4 corner radar and grille radar mounts are inset behind body panels; 2 forward and 1 rear camera mounts are ray-projected on glazing; mirror anchors derive from the actual outermost mirror vertices; the front/rear fisheye mounts use front grille and rear body geometry. Each 3D lobe, frustum, and fisheye volume has its apex at its projected mounting point. The individual directions, display range/opening angles and animated sections are not measured sensor specifications. No vehicle system or proprietary data is accessed. Independently toggle conventional cameras, radar and fisheye groups in the perception mode.

## Reproduce

```sh
cd src/adas3d
npm ci
npm run model # download/verify the pinned CC-BY source and repack; or pass a verified local source GLB
npm run validate
npm run bundle
cd ../..
node src/build.mjs
python -m http.server 8080 --directory docs
```

The entry button is below the original work-experience perception animation in all nine locale pages. The native modal dialog opens on click without expanding the main page. The viewer markup is inert in a template until the first opening; the tiny loader dynamically imports Three.js and fetches the local GLB and poster. The renderer remains cached on close/reopen and intersection observation pauses rendering while hidden. Inside the modal, OrbitControls handles wheel zoom on its canvas; the ordinary page remains scrollable when the modal is closed. Mouse dragging and pinch gestures remain available. The site uses local GLB/Three.js/Meshopt assets and supports front/rear/top/side, zoom and orbit. Actual iPhone/Safari hardware frame rate remains unverified. No paid services, no publication to main.
