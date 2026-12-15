const header = document.querySelector('.nav');
const menu = header.querySelector('.menu');
const links = [...header.querySelectorAll('.site-nav a')];
const sections = links.map(link => document.querySelector(link.hash));
const scripts = document.querySelector('script[data-scan]').dataset;
const motion = matchMedia('(prefers-reduced-motion: reduce)');
let current;

function setMenu(open) {
  header.classList.toggle('expanded', open);
  menu.setAttribute('aria-expanded', String(open));
}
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

const mode = document.querySelector('.mode');
const hero = document.querySelector('.hero');
let scan;
mode.hidden = false;
mode.addEventListener('click', async () => {
  const enabled = mode.getAttribute('aria-checked') === 'false';
  mode.setAttribute('aria-checked', String(enabled));
  if (enabled) {
    // The animated overlay and tracking marks also work without WebGL.
    scan ??= import(new URL(scripts.scan, document.baseURI)).then(module => module.render()).catch(() => {});
    await scan;
  }
  hero.classList.toggle('scanning', mode.getAttribute('aria-checked') === 'true');
});

import(new URL(scripts.drive, document.baseURI)).then(({ draw }) => {
  animate(document.querySelector('.drive'), draw);
});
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
