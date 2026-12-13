// Illustrative camera view, in a 600 × 510 design space.
const canvas = document.querySelector('.perception');
const ctx = canvas.getContext('2d');
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const cyan = '#78dcff';
const amber = '#ff814f';

function line(points, color, width = 1) {
  ctx.beginPath();
  points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.stroke();
}

function radial(x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(x - radius, y - radius, 2 * radius, 2 * radius);
}

function paint(path, fill, stroke, weight = 1) {
  const shape = new Path2D(path);
  ctx.fillStyle = fill;
  ctx.fill(shape);
  if (stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = weight;
    ctx.stroke(shape);
  }
}

// Rear silhouettes share one local coordinate system. The nearest car shows
// more of its roof, while the tracked vehicles appear closer to eye level.
function car([x, y], size, ego = false, focus = false) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(size / 80, size / 80 * (ego ? 1 : .68));
  const color = ego ? '#edf6ff' : focus ? amber : cyan;
  radial(0, -22, 75, ego ? '#6cbfff4d' : focus ? '#ff662d44' : '#2ea7fd33');
  const body = ctx.createLinearGradient(-40, 0, 40, 0);
  [0, .1, .5, .9, 1].forEach((at, i) => body.addColorStop(at,
    (ego ? ['#6b8aa3','#fff','#93adc6','#fff','#668298'] :
      ['#162735','#45627b','#182430','#43596c','#10202d'])[i]));
  paint('M-36 0h12v-9h-12z M24 0h12v-9H24z','#05080b');
  paint('M-38 -13L-40 -35 -32 -73Q-30 -81 -22 -82H22Q30 -81 32 -73L40 -35 38 -13Q37 -5 26 -5H-26Q-37 -5 -38 -13Z',body,color,1.3);
  paint('M-31 -66L-26 -76Q0 -81 26 -76L31 -66Q0 -71 -31 -66M-32 -40L-25 -56Q0 -60 25 -56L32 -40Q0 -43 -32 -40','#0d1722', '#7897b3');
  paint('M-37 -30Q0 -34 37 -30L34 -12H-34Z','#101a25',color,.8);
  paint('M-11 -24h22v7h-22z','#02060a');
  ctx.shadowBlur = 7;
  ctx.shadowColor = '#ff3019';
  for (const sign of [-1,1]) {
    const lamp = [[36*sign,-28],[31*sign,-24],[17*sign,-25]];
    line(lamp, '#ff3427', 4);
    line(lamp, '#ffe2cf', 1);
  }
  ctx.restore();
}

function target(position, size, distance, primary) {
  const [x,y] = position;
  const half = size / 2 + 7;
  const top = y - size * .72 - 7;
  const color = primary ? amber : cyan;
  for (const side of [-1,1]) {
    const edge = x + side * half;
    for (const [level, dy] of [[top,8], [y+6,-8]]) {
      line([[edge - side * 9, level], [edge, level], [edge, level + dy]], color, 1.7);
    }
  }
  ctx.textAlign = 'center';
  ctx.font = '500 16px ui-monospace, monospace';
  ctx.fillStyle = color;
  const label = Math.round(distance) + ' m';
  ctx.strokeStyle = '#0c1118';
  ctx.lineWidth = 4;
  ctx.strokeText(label, x, top - 10);
  ctx.fillText(label, x, top - 10);
  car(position, size, false, primary);
}

function draw(t) {
  ctx.clearRect(0, 0, 600, 510);
  radial(300, 240, 280, '#123454a1');
  const bend = 105 + Math.sin(t * .44) * 50;
  function point(meters, lane) {
    const scale = 23 / (23 + meters);
    return [270 + lane * 184 * scale + bend * (1 - scale) ** 2, 20 + 390 * scale];
  }
  const road = (lane, from = -5, to = 150) => {
    const path = [];
    for (let m = from; m <= to; m++) path.push(point(m, lane));
    return path;
  };

  // Perspective grid and returns from the edges of the road.
  const shift = (t * 13) % 8;
  for (let i = -10; i <= 10; i++) line(road(i * .25), '#729cba23');
  for (let m = shift - 8; m < 145; m += 8) {
    if (m >= -5) line([point(m,-3), point(m,3)], '#80bdda2b');
  }
  for (const side of [-1,1]) {
    for (let i = 0; i < 190; i++) {
      const [x,y] = point(i * .51, side * 1.63);
      const h = (y - 20) / 8;
      for (let j = 0; j < 5; j++) {
        const f = Math.sin(i * 43 + j * 38);
        ctx.fillStyle = j === 0 ? '#99dfff99' : '#7dbded55';
        ctx.fillRect(x + h * f * .16, y - h * (j + f) * .32, 1.7, 1.7);
      }
    }
    line(road(side * 1.5), '#b7e5ff66', 1.5);
    for (let m = shift - 8; m < 143; m += 8) {
      if (m >= -5) line(road(side * .5, m, m + 4), '#d2efffc4', 2);
    }
  }

  const gap = 38 + 6 * Math.sin(t * 1.12);
  const trail = [...road(-.39, 3, gap), ...road(.39, 3, gap).reverse()];
  const tint = ctx.createLinearGradient(0, 130, 0, 380);
  tint.addColorStop(0,'#2cbaff08');
  tint.addColorStop(1,'#29bdff66');
  line(trail, '#41c5ff44');
  ctx.fillStyle = tint;
  ctx.fill();
  for (const side of [-1,1]) line(road(side * .39, 3, gap), '#60dbffbb', 2);
  for (let i = 0; i < 4; i++) {
    const phase = (i / 4 + t * .38) % 1;
    ctx.beginPath();
    ctx.ellipse(270, 371, phase * 208, phase * 126, 0, Math.PI * 1.12, Math.PI * 1.88);
    ctx.strokeStyle = 'rgba(107,207,255,' + Math.sin(phase*Math.PI)*.68 + ')';
    ctx.lineWidth = 1.7;
    ctx.stroke();
  }
  // Fade the road into the surrounding background before drawing the targets.
  const fade = ctx.createLinearGradient(0, 68, 0, 510);
  fade.addColorStop(0, 'transparent');
  fade.addColorStop(.14, 'black');
  fade.addColorStop(.67, 'black');
  fade.addColorStop(.95, 'transparent');
  ctx.globalCompositeOperation = 'destination-in';
  ctx.fillStyle = fade;
  ctx.fillRect(0, 0, 600, 510);
  ctx.globalCompositeOperation = 'source-over';

  const far = 56 + 8 * Math.sin(t*.8);
  const near = 14 + 4 * Math.cos(t*.9);
  target(point(far, 1), 28, far, false);
  target(point(gap, 0), 39, gap, true);
  target(point(near, -1), 56, near, false);
  car(point(0, 0), 84, true);
}

// One brief acquisition sequence per entry. Scrolling continues to move
// the simulated road. No idle animation or controls are needed.
if (ctx) {
  let visible = false;
  let frame = 0;
  let start = 0;
  const duration = 4600;
  function refresh(now) {
    frame = 0;
    const elapsed = Math.max(0, Math.min(now - start, duration));
    const scroll = (innerHeight - canvas.getBoundingClientRect().top) / innerHeight;
    draw(reduce.matches ? 0 : elapsed / 1000 + scroll * 1.6);
    if (!reduce.matches && elapsed < duration && visible) schedule();
  }
  function schedule() {
    if (!frame && visible) frame = requestAnimationFrame(refresh);
  }
  new ResizeObserver(() => {
    const w = Math.round(canvas.clientWidth * Math.min(devicePixelRatio, 2));
    canvas.width = w;
    canvas.height = Math.round(w * .85);
    ctx.setTransform(w / 600, 0, 0, w / 600, 0, 0);
    schedule();
  }).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    start = performance.now();
    schedule();
  }).observe(canvas);
  reduce.addEventListener('change', schedule);
  window.addEventListener('scroll', () => { if (!reduce.matches) schedule(); }, { passive: true });
}
