# Engineering project model viewer
All three projects use one native dialog. The homepage only exposes text and
icons. Activating a project requests its WebP preview and the local Three.js
module, then loads that vehicle if WebGL 2 is available. The preview stays
visible through the first frame and on error. Use Retry to load again.
Asset URLs resolve against the document, including nested language routes.
The size shown during loading includes external glTF geometry and textures,
excluding the shared viewer and poster. Progress tracks bytes for GLB and
completed resources for multi-file glTF.

The orthographic camera matches the poster angle. The floor is generated at
runtime using the vehicle bounds and tire contact points. The key light casts
a cached shadow. Only camera and size changes require a redraw. Drag or use
the arrow keys on the focused canvas, zoom with pinch, wheel or +/-, and
reset with Home. Close cancels pending requests where the loader supports
it and releases the renderer, textures and WebGL context.

- Model supplied by the site owner: hydrogen_bus_18m_pro.glb, 2,402,356 bytes,
  SHA256 61ed7dd59dddd04e6c7f8350a7c8b67e2cea190c06ec3971056cfeb02eca3955.
  glTF 2.0, 68 unique meshes (70 mesh instances), 46,616 unique indexed triangles (46,688 rendered triangles), 52 materials. No external
  buffer/texture dependencies. Geometry is unchanged. The related USDZ and
  Sculta authoring files are unnecessary for the web and are not published.
  The attachment contains no third-party license notice; no new model license
  or author attribution is assumed. The owner's requested website use applies.
- Three.js 0.183.2, MIT; license included alongside the bundle.
- Build: from this directory, install three@0.183.2 and esbuild@0.25.12 in
  a local development environment, then run:
  `npx esbuild viewer.mjs --bundle --minify --format=esm --outfile=../../docs/assets/bus3d/viewer.js --legal-comments=eof`
  Normalize trailing whitespace and spaces before tabs on generated shader lines,
  then rerun the site build.
- The fallback poster is a Blender render from the same GLB, using
  `blender -b --python src/bus3d/render-poster.py` from repository root.
  Convert the PNG into WebP (quality 88) and remove the temporary PNG.

- E-fuel truck model supplied by the site owner: efuel_hybrid_truck_ultra.glb,
  3,597,148 bytes, SHA256 388f8887d2524ffb3a4caeea1e7c04a3a78da3bfe67f8414cf25b6f88b41ef5e.
  glTF 2.0, 123 unique meshes / 127 instances, 57,654 unique triangles / 57,702 rendered triangles, 104 materials, KHR_materials_transmission.
  No external buffers, textures, or embedded images. The original GLB is unchanged; related USDZ and Sculta inputs are not published. The site owner's requested website use applies.
- Truck fallback: `blender -b --python src/bus3d/render-poster.py -- truck`.

- Peugeot 208 model supplied by the site owner as 2021Peugeot208_obj.7z. This OBJ/MTL archive contains material textures and no standalone model license notice; the owner's requested website use applies. The original archive is retained privately, and only the web conversion is published. Original model: 469,977 OBJ faces, 286,757 positions. Converted by `blender -b --python src/bus3d/convert-peugeot.py -- /path/to/extracted/model.obj`; the 36% collapse reduction preserves the full vehicle, original material groups and UVs, retaining 193,632 glTF triangles. The model uses separate same-origin geometry and texture files to avoid blob URL dependencies under the existing CSP. Run `python src/bus3d/optimize-peugeot-textures.py` and `python src/bus3d/pack-peugeot-buffers.py` after export to pack unchanged geometry bufferViews into small independent binary files, then `blender -b --python src/bus3d/render-poster.py -- car` and convert poster PNG to WebP. The viewer stays shared and lazy-loaded.
