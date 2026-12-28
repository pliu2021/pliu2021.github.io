const header = document.querySelector('.nav');
const menu = header.querySelector('.menu');
const links = [...header.querySelectorAll('.site-nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const scripts = document.querySelector('script[data-demo]').dataset;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current;

function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
}
matchMedia('(max-width: 760px)').addEventListener('change', () => setMenu(false));
menu.addEventListener('click', event => {
  const opening = !header.classList.contains('expanded');
  setMenu(opening);
  if (opening && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && header.classList.contains('expanded')) {
    setMenu(false);
    menu.focus();
  }
});
header.addEventListener('focusout', event => {
  if (event.relatedTarget && !header.contains(event.relatedTarget)) setMenu(false);
});

for (const trigger of document.querySelectorAll('[command="show-modal"]')) {
  const dialog = document.getElementById(trigger.getAttribute('commandfor'));
  if (!('commandForElement' in trigger)) {
    trigger.addEventListener('click', () => dialog.showModal());
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
}

const emailDialog = document.getElementById('email');
const address = document.getElementById('email-address');
const copyEmail = document.getElementById('copy-email');
const copyLabel = copyEmail.querySelector('span');
const initialLabel = copyLabel.textContent;
let resetTimer;

function resetCopyLabel() {
  clearTimeout(resetTimer);
  copyLabel.textContent = initialLabel;
}

copyEmail.hidden = false;
copyEmail.addEventListener('click', async () => {
  clearTimeout(resetTimer);
  try {
    await navigator.clipboard.writeText(address.textContent);
    copyLabel.textContent = copyEmail.dataset.copied;
  } catch {
    window.getSelection().selectAllChildren(address);
    copyLabel.textContent = copyEmail.dataset.manual;
  }
  resetTimer = setTimeout(resetCopyLabel, 2500);
});
emailDialog.addEventListener('close', resetCopyLabel);

function updateNav() {
  const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  const index = bottom ? links.length - 1 :
    sections.findLastIndex(section => section.getBoundingClientRect().top <= innerHeight * .25);
  header.classList.toggle('compact', window.scrollY > 50);
  if (index < 0 || index === current) return;
  current = index;
  for (const [i, link] of links.entries()) {
    if (i === index) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  for (const link of header.querySelectorAll('.language-switch a')) {
    link.hash = index > 0 ? links[index].hash : '';
  }
}
updateNav();
window.addEventListener('pageshow', updateNav);
window.addEventListener('scroll', updateNav, { passive: true });
window.addEventListener('resize', updateNav);

function nearViewport(selector, load) {
  const observer = new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    load(entry.target);
  }, { rootMargin: '400px' });
  observer.observe(document.querySelector(selector));
}

// The two scenes run independent clocks. Time advances only while a scene
// is visible. Resize and motion preference changes also repaint still frames.
function animate(canvas, draw) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const { width, height } = canvas;
  let visible = false;
  let frame = 0;
  let previous;
  let time = 0;

  function tick(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    if (previous === undefined || now - previous >= 1000 / 30 - 1) {
      if (previous !== undefined) time += Math.min(now - previous, 100) / 1000;
      previous = now;
      draw(time, motion.matches);
    }
    if (!motion.matches) frame = requestAnimationFrame(tick);
  }
  function refresh() {
    cancelAnimationFrame(frame);
    previous = undefined;
    if (visible && !document.hidden) frame = requestAnimationFrame(tick);
  }
  new ResizeObserver(([entry]) => {
    const pixelWidth = Math.round(entry.contentRect.width * devicePixelRatio);
    const scale = Math.min(2, 1700 / width, Math.max(1, pixelWidth / width));
    canvas.width = Math.round(width * scale);
    canvas.height = Math.round(height * scale);
    ctx.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    refresh();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    // Adjacent viewport edges count as intersecting even at zero area.
    visible = entry.intersectionRatio >= .001;
    refresh();
  }, { threshold: .001 }).observe(canvas);
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
}

const hero = document.querySelector('.hero');
const film = document.querySelector('.film-video');
const connection = navigator.connection;
let userPaused = false;
let visible = hero.getBoundingClientRect().bottom > 0;
let sequence = 0;
function syncFilm() {
  const request = ++sequence;
  const mayPlay = visible && !document.hidden && !motion.matches &&
    !userPaused && !connection?.saveData;
  if (!mayPlay) {
    film.pause();
    if (motion.matches || connection?.saveData) film.parentElement.classList.remove('film-ready');
    return;
  }
  if (!film.getAttribute('src')) {
    film.muted = true;
    film.src = film.dataset.src;
    film.load();
  }
  film.play().then(() => {
    if (request !== sequence && (userPaused || motion.matches || connection?.saveData || document.hidden || !visible)) film.pause();
  }).catch(() => {
    // When an energy-saving or autoplay policy rejects playback, the
    // properly framed static image remains visible.
  });
}
film.addEventListener('playing', () => film.parentElement.classList.add('film-ready'));
film.addEventListener('error', () => film.parentElement.classList.remove('film-ready'));
// No visible playback control: clicking/tapping the exposed video pauses
// or resumes it; native browser video context menus remain available.
film.addEventListener('click', () => {
  userPaused = !film.paused;
  syncFilm();
});
// Escape also stops decorative motion when no other open overlay uses it.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && visible && !header.classList.contains('expanded') &&
      !document.querySelector('dialog[open]') && !film.paused) {
    userPaused = true;
    syncFilm();
  }
},true);
new IntersectionObserver(([entry]) => {
  visible = entry.intersectionRatio >= .001;
  syncFilm();
},{threshold:.001}).observe(hero);
document.addEventListener('visibilitychange', syncFilm);
motion.addEventListener('change', syncFilm);
connection?.addEventListener?.('change', syncFilm);
syncFilm();

nearViewport('#experience', async () => {
  const { draw } = await import(new URL(scripts.demo, document.baseURI));
  animate(document.querySelector('.perception'), draw);
});
nearViewport('.mo-mq', async root => {
  const { default: mount } = await import(new URL(scripts.marquee, document.baseURI));
  let banner;
  function updateBanner() {
    if (motion.matches) {
      banner?.destroy();
      banner = undefined;
    } else {
      banner = mount(root, { speed: 38 });
    }
  }
  updateBanner();
  motion.addEventListener('change', updateBanner);
});

// A rounded glass rim bends the live backdrop. Only its geometry needs caching.
const reduceGlass = matchMedia('(prefers-reduced-motion: reduce), (prefers-reduced-transparency: reduce)');
const lens = id => `blur(1px) saturate(155%) url("#${id}")`;
// WebKit accepts the SVG syntax but intermittently offsets the blur on fixed elements.
// Leave the pane entirely CSS-driven there, including after resize and page restore.
const useNativeGlass = CSS.supports('-webkit-backdrop-filter', 'blur(1px)') ||
  CSS.supports('-webkit-touch-callout', 'none') || navigator.vendor === 'Apple Computer, Inc.';
if (!useNativeGlass && CSS.supports('backdrop-filter', lens('nav-lens')) && 'SVGFEDisplacementMapElement' in window) {
  const navFilter = document.getElementById('nav-lens');
  attachLens(header.querySelector('.nav-glass'), navFilter);
}

function attachLens(pane, filter) {
  const map = filter.querySelector('feImage');
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');
  const observer = new ResizeObserver(() => {
    const width = pane.offsetWidth;
    const height = pane.offsetHeight;
    if (!width || !height || !ctx) return;
    canvas.width = width;
    canvas.height = height;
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
    pane.style.backdropFilter = lens(filter.id);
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

// One studio for all projects. The list stays text-only.
// No 3D code or geometry is requested until a visitor opens a project.
const studio = document.getElementById('project-model');
const poster = studio.querySelector('.model-poster');
const status = studio.querySelector('[role="alert"]');
let project;
let session;
let moduleRetry = 0;

function stopViewer() {
  session?.abort();
  session = null;
  // An old context may still dispatch contextlost after disposal.
  const canvas = studio.querySelector('canvas');
  canvas.replaceWith(canvas.cloneNode(false));
}

async function startViewer() {
  const controller = new AbortController();
  session = controller;
  const { signal } = controller;
  studio.dataset.state = 'loading';
  studio.querySelector('progress').removeAttribute('value');
  const fail = kind => {
    if (signal.aborted) return;
    stopViewer();
    status.textContent = status.dataset[`${kind}Error`];
    studio.dataset.state = 'error';
  };
  studio.querySelector('canvas').addEventListener('webglcontextlost', () => fail('webgl'), { signal });
  let phase = 'module';
  try {
    const url = new URL(studio.dataset.viewer, document.baseURI);
    // Browsers cache failed module imports. Give an explicit retry a fresh URL.
    if (moduleRetry) url.searchParams.set('retry', moduleRetry);
    const { mountViewer } = await import(url);
    if (signal.aborted || !studio.open) return;
    phase = 'render';
    await mountViewer(studio, new URL(project.dataset.model, document.baseURI).href, signal);
    if (!signal.aborted && studio.open) studio.dataset.state = 'ready';
  } catch (error) {
    if (signal.aborted) return;
    if (phase === 'module') moduleRetry++;
    fail(/WebGL|graphics context/i.test(String(error)) ? 'webgl' : phase);
    console.warn('Project viewer:', error);
  }
}

for (const trigger of document.querySelectorAll('[data-project-model-open]')) {
  trigger.addEventListener('click', () => {
    if (session) stopViewer();
    project = trigger;
    studio.querySelector('h3').textContent = trigger.querySelector('.project-name').textContent;
    studio.querySelector('.model-size').textContent = trigger.dataset.size;
    poster.src = trigger.dataset.poster;
    studio.showModal();
    startViewer();
  });
}
studio.querySelector('.model-retry').addEventListener('click', () => {
  studio.querySelector('.dialog-close').focus({ preventScroll: true });
  startViewer();
});
studio.addEventListener('click', event => { if (event.target === studio) studio.close(); });
studio.addEventListener('close', () => {
  if (studio.open) return;
  stopViewer();
  studio.dataset.state = 'idle';
  project.focus({ preventScroll: true });
});
