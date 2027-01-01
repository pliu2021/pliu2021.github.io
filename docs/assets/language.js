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
// Pick once, on first playback. Rotating a phone should not start a second download.
let filmSource;
let filmFallback;
function chooseFilm() {
  const small = matchMedia('(max-width: 760px)').matches;
  const av1 = small ? film.dataset.smallAv1 : film.dataset.av1;
  const h264 = small ? film.dataset.smallH264 : film.dataset.h264;
  const codec = small ? 'av01.0.05M.08' : 'av01.0.08M.08';
  if (film.canPlayType(`video/mp4; codecs="${codec}"`)) {
    filmSource = av1;
    filmFallback = h264;
  } else {
    filmSource = h264;
  }
}
function syncFilm() {
  const request = ++sequence;
  const mayPlay = visible && !document.hidden && !motion.matches &&
    !userPaused && !connection?.saveData;
  if (!mayPlay) {
    film.pause();
    if (motion.matches || connection?.saveData) film.parentElement.classList.remove('film-ready');
    return;
  }
  if (!filmSource) chooseFilm();
  if (film.getAttribute('src') !== filmSource) {
    film.muted = true;
    film.src = filmSource;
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
film.addEventListener('error', () => {
  film.parentElement.classList.remove('film-ready');
  // A browser may advertise AV1 but fail to fetch or decode this particular file.
  if (!filmFallback) return;
  filmSource = filmFallback;
  filmFallback = null;
  syncFilm();
});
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
