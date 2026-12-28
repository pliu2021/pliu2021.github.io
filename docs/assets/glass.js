// A rounded glass rim bends the live backdrop. Only its geometry needs caching.
const reduceGlass = matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce)');
const filter = document.querySelector('[data-glass-lens] filter');
const lens = `blur(1px) saturate(155%) url("#${filter.id}")`;
// WebKit accepts the SVG syntax but intermittently offsets the blur on fixed elements.
// Leave the pane entirely CSS-driven there, including after resize and page restore.
const useNativeGlass = CSS.supports('-webkit-backdrop-filter', 'blur(1px)') ||
  CSS.supports('-webkit-touch-callout', 'none') || navigator.vendor === 'Apple Computer, Inc.';
if (!useNativeGlass && CSS.supports('backdrop-filter', lens) && 'SVGFEDisplacementMapElement' in window) {
  attachLens(filter.closest('[data-glass-lens]'));
}

function attachLens(pane) {
  const map = filter.querySelector('feImage');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const observer = new ResizeObserver(() => {
    const width = pane.offsetWidth;
    const height = pane.offsetHeight;
    if (!width || !height || !ctx) return;
    canvas.width = width;
    canvas.height = height;
    // Encode unit normals. The SVG scale sets the optical strength per bar.
    const pixels = ctx.createImageData(width, height);
    const radius = height / 2;
    const rim = Math.min(14, radius / 2);
    for (let y = 0; y < height; y++) {
      const dy = y + .5 - radius;
      for (let x = 0; x < width; x++) {
        // Normal from the nearest point on the capsule's central line.
        const dx = x + .5 - Math.max(radius, Math.min(width - radius, x + .5));
        const distance = Math.sqrt(dx * dx + dy * dy);
        const slope = Math.max(0, Math.min(1, (distance - radius + rim) / rim));
        // Snell's law for a circular bevel, glass index 1.5.
        const angle = Math.asin(slope) - Math.asin(slope / 1.5);
        const offset = 14 * Math.tan(angle) / (distance || 1);
        const i = (y * width + x) * 4;
        pixels.data[i] = 127.5 - dx * offset * 255 / 36;
        pixels.data[i + 1] = 127.5 - dy * offset * 255 / 36;
        pixels.data[i + 3] = 255;
      }
    }
    ctx.putImageData(pixels, 0, 0);
    map.setAttribute('href', canvas.toDataURL());
    pane.style.backdropFilter = lens;
    pane.classList.add('refracting');
  });
  function updateLens() {
    if (reduceGlass.matches) {
      observer.disconnect();
      pane.style.removeProperty('backdrop-filter');
      pane.classList.remove('refracting');
    } else {
      observer.observe(pane);
    }
  }
  updateLens();
  reduceGlass.addEventListener('change', updateLens);
}
