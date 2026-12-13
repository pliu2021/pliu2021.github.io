// Coordinates are in the same camera frame as the photograph and the
// detection overlay. The photograph itself stays still through both modes.
const hero = document.querySelector('.hero');
const ctx = hero.querySelector('.drive').getContext('2d');
const width = 1672, height = 941;
const tau = 2 * Math.PI;
const fract = x => x - Math.floor(x);

function line(x, y, endX, endY, stroke, weight) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(endX, endY);
  ctx.strokeStyle = stroke;
  ctx.lineWidth = weight;
  ctx.stroke();
}

function bloom(x, y, rx, ry, color) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(rx, ry);
  const light = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
  light.addColorStop(0, color);
  light.addColorStop(1, 'transparent');
  ctx.fillStyle = light;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();
}

// Rays from the road's vanishing point. Inverse depth increases speed,
// length and brightness as roadside reflectors approach the camera.
const rays = [
  [834, 720, -50, 818], [799, 746, -50, 858], [827, 786, 40, 923],
  [1680, 667, 675, 950], [1690, 708, 921, 950], [1680, 637, 590, 935],
];
function flow(t, sensing) {
  for (let i = 0; i < rays.length; i++) {
    const [x, y, endX, endY] = rays[i];
    const left = i < 3;
    const dx = endX - x, dy = endY - y;
    const count = sensing ? 7 : 4;
    for (let j = 0; j < count; j++) {
      const phase = fract(t * (.43 + (i % 3) * .048) + j / count + i * .73);
      const depth = 1 / (3.4 - phase * 2.4);
      const p = (depth * 3.4 - 1) / 2.4;
      const length = depth * (sensing ? .085 : .24);
      const headX = x + dx * p, headY = y + dy * p;
      const tailX = headX - length * dx, tailY = headY - length * dy;
      const warm = i === 1 || i === 4;
      const color = sensing ? '#83f1ff' : warm ? '#ff8744' : '#ffe5cc';
      const trail = ctx.createLinearGradient(tailX, tailY, headX, headY);
      trail.addColorStop(0, 'transparent');
      trail.addColorStop(.85, color);
      trail.addColorStop(1, '#fff');
      ctx.globalAlpha = Math.sin(phase * Math.PI) * (sensing ? .96 : i % 3 === 0 ? .92 : .44);
      // The right lane curves into the foreground.
      const bend = left ? 0 : 37 * p * (1 - p);
      line(tailX, tailY + bend, headX, headY + bend, trail, 3.8 * depth);
      ctx.globalAlpha *= .23;
      line(tailX, tailY + bend, headX, headY + bend, trail, 14 * depth);
    }
  }
  ctx.globalAlpha = 1;
}

// Each particle has a stable world position and a different depth. Its
// projection moves radially away from the bend as the camera passes it.
const motes = Array.from({ length: 184 }, (_, i) => ({
  x: fract(i * .618034) * 1450 - 1210,
  y: fract(i * .414214) * 770 - 535,
  offset: fract(i * .754877),
}));
// Build soft banks of mist once, then let the two valley depths drift
// independently. Adjacent copies meet at the edges of the texture.
function makeMist() {
  const tile = document.createElement('canvas');
  tile.width = 768;
  tile.height = 140;
  const brush = tile.getContext('2d');
  for (let i = 1; i < 145; i++) {
    const radius = 16 + fract(i * .317) * 48;
    const x = fract(i * .618034) * tile.width;
    const y = 55 + Math.sin(x / tile.width * tau * 3) * 15 + fract(i * .73) * 30;
    for (const center of [x, x - tile.width, x + tile.width]) {
      if (center < -radius || center > tile.width + radius) continue;
      const puff = brush.createRadialGradient(center, y, 0, center, y, radius);
      puff.addColorStop(0, '#ffe4cc30');
      puff.addColorStop(1, '#ffe4cc00');
      brush.fillStyle = puff;
      brush.fillRect(center - radius, y - radius, radius * 2, radius * 2);
    }
  }
  return tile;
}
let mist;
function valley(t) {
  mist ??= makeMist();
  ctx.save();
  ctx.clip(new Path2D('M790 260L1672 245V459L1490 509 1215 421 1040 436 935 475 829 372Z'));
  for (let layer = 0; layer < 2; layer++) {
    const w = 940 + layer * 160;
    const left = 790 - (t * (24 + layer * 19)) % w;
    const top = 262 + layer * 58 + 7 * Math.sin(t * .44 + layer);
    ctx.globalAlpha = .21 - layer * .06;
    ctx.drawImage(mist, left, top, w, 128);
    ctx.drawImage(mist, left + w, top, w, 128);
  }
  ctx.restore();
}


function atmosphere(t) {
  valley(t);
  const warmth = .55 + .3 * Math.sin(t * .81) + .15 * Math.cos(t * 1.53);
  ctx.globalAlpha = warmth;
  bloom(1530 + Math.sin(t * .35) * 118, 249, 420, 99, '#ffb26980');
  bloom(1190 + Math.sin(t * .53) * 190, 342, 340, 70, '#ffc99932');
  ctx.globalAlpha = 1;
  for (const mote of motes) {
    const z = 1.7 - 1.43 * fract(mote.offset + t * .16);
    const x = 1370 + mote.x / z, y = 566 + mote.y / z;
    if (x < 490 || y < 0 || x > width || y > height) continue;
    const length = .004 / z;
    ctx.globalAlpha = Math.min(.6, .17 / z) * Math.min(1, (1.7 - z) * 5);
    line(x, y, x + (x - 1370) * length, y + (y - 566) * length, '#fff3da', 1 / z);
  }
  // Twin light wakes and the reflection on the asphalt share a brake cycle.
  const brake = (.5 + .5 * Math.cos(t * 1.3 + .8 * Math.sin(t))) ** 3;
  ctx.globalAlpha = .32 + .68 * brake;
  for (const [x,y] of [[840,556],[1106,548]]) {
    bloom(x, y, 135, 32, '#ff251aab');
    bloom(x, y, 253, 4, '#fa2a1696');
  }
  bloom(862, 777, 298, 26, '#ff371442');
  ctx.globalAlpha = 1;
}

function track(t) {
  // A range pulse travels over the road. Only the visible half of each
  // ellipse is drawn so that the arcs stay behind the vehicle.
  for (let i = 0; i < 4; i++) {
    const p = fract(t * .38 + i * .25);
    ctx.globalAlpha = .82 * Math.sin(Math.PI * p);
    ctx.strokeStyle = '#67e6ff';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(1080, 715, p * 980, p * 214, -.094, .39, 2.84);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  // Sweep a column of returns across the target and light up the
  // reference marks as it passes. No changes to the hit area or text.
  const sweep = .5 - .5 * Math.cos(t * 1.47);
  const x = 780 + 709 * sweep;
  const band = ctx.createLinearGradient(x - 126, 0, x + 126, 0);
  band.addColorStop(0, 'transparent');
  band.addColorStop(.49, '#4bdcff45');
  band.addColorStop(.5, '#abf9ff83');
  band.addColorStop(.51, '#4bdcff45');
  band.addColorStop(1, 'transparent');
  ctx.fillStyle = band;
  ctx.fillRect(780, 415, 709, 350);
  for (let i = 0; i <= 50; i++) {
    const mark = 780 + 709 * i / 50;
    ctx.globalAlpha = .32 + .68 * Math.max(0, 1 - Math.abs(mark - x) / 104);
    line(mark, 765, mark, i % 5 ? 771 : 778, '#ff9c5e', 1.5);
  }
  ctx.globalAlpha = 1;
  for (let y = 421; y < 765; y += 6) {
    const offset = Math.sin(t * 5 + y * .025) * 8;
    const px = x + offset;
    ctx.fillStyle = '#d6faff';
    ctx.fillRect(px - 1, y, 2.6, 2.6);
  }
  for (const [cx, cy] of [[856, 553],[1140, 544],[1261, 658],[1453, 638],[1216, 442]]) {
    const intensity = Math.max(0, 1 - Math.abs(cx - x) / 165);
    if (!intensity) continue;
    ctx.globalAlpha = intensity;
    bloom(cx, cy, 44, 44, '#55e6ff7f');
    ctx.beginPath();
    ctx.arc(cx, cy, 19 - intensity * 12, 0, tau);
    ctx.strokeStyle = '#faffff';
    ctx.lineWidth = 1.7;
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(cx - 2, cy - 2, 4, 4);
  }
  ctx.globalAlpha = 1;
}

export function draw(t, reduced) {
  ctx.clearRect(0, 0, width, height);
  if (reduced) return;
  const sensing = hero.classList.contains('scanning');
  flow(t, sensing);
  if (sensing) track(t);
  else atmosphere(t);
}
