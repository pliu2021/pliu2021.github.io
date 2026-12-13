const panel = document.querySelector('.perception');
const stage = panel.querySelector('.perception-stage');
const canvas = panel.querySelector('canvas');
const context = canvas.getContext('2d');
const toggle = panel.querySelector('.scene-toggle');
const toggleLabel = toggle.querySelector('.toggle-label');
const distanceLabel = panel.querySelector('.scene-distance strong');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const numberFormat = new Intl.NumberFormat(document.documentElement.lang);
const roadEnd = 175;

function stroke(points, color, weight = 1) {
  context.beginPath();
  points.forEach(([x, y], index) => {
    if (index === 0) context.moveTo(x, y);
    else context.lineTo(x, y);
  });
  context.lineWidth = weight;
  context.strokeStyle = color;
  context.stroke();
}

function drawBackdrop(width, height) {
  const sky = context.createLinearGradient(0, 0, 0, height);
  sky.addColorStop(0, '#0f1d34');
  sky.addColorStop(.63, '#0a1426');
  sky.addColorStop(1, '#080f1c');
  context.fillStyle = sky;
  context.fillRect(0, 0, width, height);

  const glow = context.createRadialGradient(width * .55, height * .32, 0, width * .55, height * .32, width * .59);
  glow.addColorStop(0, '#3f62994d');
  glow.addColorStop(1, '#0e172600');
  context.fillStyle = glow;
  context.fillRect(0, 0, width, height);

  context.beginPath();
  const spacing = 23;
  for (let x = width % spacing / 2; x < width; x += spacing) {
    context.moveTo(x, 0);
    context.lineTo(x, height);
  }
  for (let y = height % spacing / 2; y < height; y += spacing) {
    context.moveTo(0, y);
    context.lineTo(width, y);
  }
  context.strokeStyle = '#9db9e114';
  context.lineWidth = .65;
  context.stroke();
}

function drawRoad(height, point, seconds) {
  function surface(left, right, fill) {
    const near = -7;
    context.beginPath();
    context.moveTo(...point(near, left));
    for (let meters = near + 1; meters <= roadEnd; meters += 1) context.lineTo(...point(meters, left));
    for (let meters = roadEnd; meters >= near; meters -= 1) context.lineTo(...point(meters, right));
    context.closePath();
    context.fillStyle = fill;
    context.fill();
  }

  const asphalt = context.createLinearGradient(0, height * .20, 0, height * .43);
  asphalt.addColorStop(0, '#09132200');
  asphalt.addColorStop(1, '#091322eb');
  surface(-1.55, 1.55, asphalt);
  const route = context.createLinearGradient(0, height * .22, 0, height);
  route.addColorStop(0, '#24457500');
  route.addColorStop(.6, '#24457580');
  route.addColorStop(1, '#365d9b40');
  surface(-.49, .49, route);

  for (const edge of [-1.52, -.49, .49, 1.52]) {
    const points = [];
    for (let meters = -7; meters <= roadEnd; meters += 2) points.push(point(meters, edge));
    const outer = Math.abs(edge) > 1;
    const paint = context.createLinearGradient(0, height * .21, 0, height);
    paint.addColorStop(0, '#89b7ff08');
    paint.addColorStop(1, outer ? '#8499b678' : '#679efa9c');
    stroke(points, paint, outer ? 1 : 1.5);
  }

  const groundMotion = seconds * 14 % 9;
  for (let meters = -4 - groundMotion; meters < roadEnd; meters += 9) {
    if (meters < -7) continue;
    const opacity = 22 / (22 + meters) * .54;
    for (const lane of [-.51, .51]) {
      stroke([point(meters, lane), point(meters + 3.1, lane)], `rgba(194, 214, 240, ${opacity})`, 1 + opacity);
    }
    const gridColor = `rgba(116, 156, 210, ${opacity * .24})`;
    stroke([point(meters, -1.52), point(meters, 1.52)], gridColor);
  }

  context.font = '9px ui-monospace, monospace';
  context.textAlign = 'right';
  context.textBaseline = 'middle';
  for (const meters of [20, 40, 60]) {
    const [x, y] = point(meters, -1.55);
    stroke([[x - 6, y], [x, y]], '#809ec480');
    context.fillStyle = '#a4b8d3';
    context.fillText(`${meters} m`, Math.max(34, x - 10), y);
  }
}

function drawRadar(ego, width, height, seconds) {
  for (let ring = 0; ring < 3; ring += 1) {
    const phase = (seconds * .46 + .15 + ring / 3) % 1;
    context.beginPath();
    context.ellipse(ego[0], ego[1] + 7, width * (.065 + phase * .26), height * (.05 + phase * .26), 0, -Math.PI * .99, -.01);
    context.strokeStyle = `rgba(108, 172, 255, ${Math.sin(Math.PI * phase) * .55})`;
    context.lineWidth = 1.15;
    context.stroke();
  }
}

function drawVehicle([x, y], size, kind) {
  const ego = kind === 'ego';
  const lead = kind === 'lead';
  const height = size * (ego ? .87 : .50);
  const color = ego ? '#eaf2fe' : lead ? '#a5ccff' : '#82a5d7';
  const body = ego ? '#c1d4ef' : lead ? '#17365c' : '#17283e';

  context.save();
  context.translate(x, y);
  context.beginPath();
  context.moveTo(-size * .5, height * .31);
  context.lineTo(-size * .5, -height * .08);
  context.lineTo(-size * .31, -height * .41);
  context.quadraticCurveTo(0, -height * .56, size * .31, -height * .41);
  context.lineTo(size * .5, -height * .08);
  context.lineTo(size * .5, height * .31);
  context.quadraticCurveTo(size * .37, height * .53, 0, height * .50);
  context.quadraticCurveTo(-size * .37, height * .53, -size * .5, height * .31);
  context.closePath();
  context.fillStyle = body;
  context.fill();
  context.strokeStyle = color;
  context.lineWidth = ego ? 1.45 : .95;
  context.stroke();

  context.beginPath();
  context.moveTo(-size * .27, -height * .26);
  context.quadraticCurveTo(0, -height * .36, size * .27, -height * .26);
  context.lineTo(size * .34, -height * .06);
  context.lineTo(-size * .34, -height * .06);
  context.closePath();
  context.fillStyle = ego ? '#183054' : '#80a8d84f';
  context.fill();

  stroke([[-size * .42, height * .19], [-size * .28, height * .22]], lead ? '#d9e7ff' : color, 1.2);
  stroke([[size * .28, height * .22], [size * .42, height * .19]], lead ? '#d9e7ff' : color, 1.2);
  if (ego) stroke([[-size * .29, height * .29], [size * .29, height * .29]], '#5b7caf', 1);

  if (!ego) {
    const boundX = size * .5 + 6;
    const boundY = height * .5 + 5;
    const corner = lead ? 7 : 4;
    for (const horizontal of [-1, 1]) {
      for (const vertical of [-1, 1]) {
        const px = horizontal * boundX;
        const py = vertical * boundY;
        stroke([[px - horizontal * corner, py], [px, py], [px, py - vertical * corner]], color, lead ? 1.45 : .9);
      }
    }
  }
  context.restore();
}

function drawScene(width, height, seconds) {
  drawBackdrop(width, height);
  const curve = .29 + Math.sin(seconds * .31) * .11;
  // Perspective converges toward the horizon as longitudinal distance increases.
  function point(meters, lane) {
    const scale = 23 / (23 + meters);
    return [
      width * (.48 + lane * .244 * scale + curve * (1 - scale) ** 2),
      height * (.12 + .72 * scale)
    ];
  }
  const leadDistance = 42 + Math.sin(seconds * .70) * 7;
  drawRoad(height, point, seconds);

  const ego = point(0, 0);
  drawRadar(ego, width, height, seconds);
  drawVehicle(point(62 + Math.sin(seconds * .67 + 1.9) * 10, 1), width * .043, 'detected');
  drawVehicle(point(leadDistance, 0), width * .056, 'lead');
  drawVehicle(point(24 + Math.sin(seconds * .64 + 2.4) * 5, -1), width * .062, 'detected');
  drawVehicle(ego, width * .080, 'ego');

  const formatted = `${numberFormat.format(Math.round(leadDistance))} m`;
  if (formatted !== distanceLabel.textContent) distanceLabel.textContent = formatted;
}

if (context) {
  let width = 0;
  let height = 0;
  let frame = null;
  let previousTime = null;
  let elapsed = 0;
  let inView = false;
  let playing = !reducedMotion.matches;

  function resize() {
    const bounds = stage.getBoundingClientRect();
    width = bounds.width;
    height = bounds.height;
    if (!width || !height) return;
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);
    drawScene(width, height, elapsed);
    stage.classList.add('is-rendered');
  }

  function tick(time) {
    if (previousTime !== null) elapsed += Math.min(time - previousTime, 50) / 1000;
    previousTime = time;
    drawScene(width, height, elapsed);
    frame = window.requestAnimationFrame(tick);
  }

  function syncPlayback() {
    if (playing && inView && !document.hidden) {
      if (frame === null) frame = window.requestAnimationFrame(tick);
    } else if (frame !== null) {
      window.cancelAnimationFrame(frame);
      frame = null;
      previousTime = null;
    }
  }

  function updateToggle() {
    toggle.dataset.playing = String(playing);
    toggleLabel.textContent = playing ? toggle.dataset.pause : toggle.dataset.play;
    syncPlayback();
  }

  new ResizeObserver(resize).observe(stage);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncPlayback();
  }).observe(stage);
  reducedMotion.addEventListener('change', event => {
    playing = !event.matches;
    updateToggle();
  });
  document.addEventListener('visibilitychange', syncPlayback);
  toggle.addEventListener('click', () => {
    playing = !playing;
    updateToggle();
  });

  resize();
  updateToggle();
  toggle.hidden = false;
}
