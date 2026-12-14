// Thousands of dots that start as Charlotte's storm drains and regroup into a picture of each project.
import drains from './data/drains.json';
import { demos, pen, clamp, rnd, LOOP } from './demos.js';

const $ = (s) => document.querySelector(s);
const canvas = $('#dots');
const ctx = canvas.getContext('2d');
const story = $('#story');
const list = $('#all');
const rows = [...document.querySelectorAll('#all li')];
const steps = [...document.querySelectorAll('.step')];
const wide = () => innerWidth > 800;

const INK = { i: '#14141a', d: '#b9bfd6', h: '#ff3d8b', c: '#2345c9', b: '#fff' };
const SHADES = [INK.i, INK.d, INK.h, INK.c];
const RGB = [
  [20, 20, 26],
  [185, 191, 214],
  [255, 61, 139],
  [35, 69, 201],
];
const PINK = 2,
  BLUE = 3;

// Each animation is drawn small and out of sight, then its filled pixels become places for the dots.
const SX = 320,
  SY = 180;
const small = document.createElement('canvas');
small.width = SX;
small.height = SY;
const smallCtx = small.getContext('2d', { willReadFrequently: true });
const NEAR = [1, -1, SX, -SX, 2, -2, 2 * SX, -2 * SX, 3, -3, 3 * SX, -3 * SX];

let count = 0,
  x,
  y,
  vx,
  vy,
  toX,
  toY,
  shade,
  home,
  pull;
let W = 0,
  H = 0;
let current = 'deeppipe',
  hero = true;
let began = performance.now(),
  aimed = 0,
  last = 0,
  fresh = true,
  filled = 0;
let mouse = [-1e4, -1e4];

// Still by choice or by system setting. Dots then jump to a finished picture.
const prefers = matchMedia('(prefers-reduced-motion: reduce)');
let still = prefers.matches,
  queued = false;
const FINISHED = 5.9;

function makeDots(n) {
  if (n === count) return;
  count = n;
  [x, y, vx, vy, toX, toY] = Array.from({ length: 6 }, () => new Float32Array(n));
  shade = new Uint8Array(n);
  home = new Int32Array(n);
  pull = Float32Array.from({ length: n }, (_, i) => 0.045 + rnd(i) * 0.045);
  fresh = true;
  for (let i = 0; i < n; i++) {
    x[i] = rnd(i) * W;
    y[i] = rnd(i + 0.5) * H;
  }
}

// Where the 16:9 picture sits inside the canvas: left, top, width, height.
function frame() {
  const w = wide();
  if (hero) {
    const s = Math.max((W * (w ? 0.86 : 1)) / 16, H / 9);
    return [w ? W * 0.16 : (W - 16 * s) / 2, (H - 9 * s) / 2, 16 * s, 9 * s];
  }
  const s = Math.min((W * (w ? 0.52 : 0.92)) / 16, (H * 0.9) / 9);
  return [w ? W * 0.45 : (W - 16 * s) / 2, (H - 9 * s) / 2 + (w ? H * 0.02 : 0), 16 * s, 9 * s];
}

const along = [0];
for (let i = 0; i < drains.length; i += 4)
  along.push(along.at(-1) + Math.hypot(drains[i] - drains[i + 2], drains[i + 1] - drains[i + 3]));

// Space the dots evenly along every pipe. A pink ring runs outward from uptown.
function aimAtDrains(t) {
  const [X, Y, w, h] = frame(),
    ring = (t / LOOP) * 190;
  for (let i = 0, j = 0; i < count; i++) {
    const at = ((i + 0.5) / count) * along.at(-1);
    while (along[j + 1] < at) j++;
    const f = (at - along[j]) / (along[j + 1] - along[j] || 1),
      p = j * 4;
    const a = drains[p] + (drains[p + 2] - drains[p]) * f,
      b = drains[p + 1] + (drains[p + 3] - drains[p + 1]) * f;
    const d = Math.hypot(a - 80, b - 45);
    toX[i] = X + (a / 160) * w;
    toY[i] = Y + (b / 90) * h;
    shade[i] = d < ring && d > ring - 15 ? PINK : BLUE;
  }
  fresh = true;
}

// A dot keeps its place while its pixel is filled, moves next door if it can, and otherwise picks a new spot.
function aimAtDemo(t) {
  smallCtx.clearRect(0, 0, SX, SY);
  demos[current](pen(smallCtx, SX, SY, INK, '', { text: false }), t);
  const px = smallCtx.getImageData(0, 0, SX, SY).data,
    n = SX * SY;
  const lit = (q) => q >= 0 && q < n && (px[q * 4 + 3] > 90 || (px[q * 4 + 3] > 50 && q % 7 === 0));
  const spots = [];
  for (let q = 0; q < n; q++) if (lit(q)) spots.push(q);
  if (!spots.length) return;
  const any = () => spots[(Math.random() * spots.length) | 0];
  const moving = Math.max(0.012, 1.15 * (1 - filled / spots.length));
  filled = spots.length;
  const [X, Y, w, h] = frame();
  for (let i = 0; i < count; i++) {
    let q = home[i];
    if (fresh || Math.random() < moving) q = any();
    else if (!lit(q)) {
      const step = NEAR.find((k) => lit(q + k));
      q = step ? q + step : any();
    }
    home[i] = q;
    let best = Infinity;
    for (let k = 0; k < 4; k++) {
      const d = (px[q * 4] - RGB[k][0]) ** 2 + (px[q * 4 + 1] - RGB[k][1]) ** 2 + (px[q * 4 + 2] - RGB[k][2]) ** 2;
      if (d < best) {
        best = d;
        shade[i] = k;
      }
    }
    toX[i] = X + (((q % SX) + rnd(i + 0.3)) / SX) * w;
    toY[i] = Y + ((((q / SX) | 0) + rnd(i + 0.7)) / SY) * h;
  }
  fresh = false;
}

function move(i, times) {
  if (still) {
    x[i] = toX[i];
    y[i] = toY[i];
    return;
  }
  const reach = W * 0.05;
  for (let s = 0; s < times; s++) {
    vx[i] = (vx[i] + (toX[i] - x[i]) * pull[i]) * 0.78;
    vy[i] = (vy[i] + (toY[i] - y[i]) * pull[i]) * 0.78;
    const dx = x[i] - mouse[0],
      dy = y[i] - mouse[1],
      d = Math.hypot(dx, dy);
    if (d < reach && d > 1) {
      const push = ((1 - d / reach) * 2.6) / d;
      vx[i] += dx * push;
      vy[i] += dy * push;
    }
    x[i] += vx[i];
    y[i] += vy[i];
  }
}

const onlyText = (k) => {
  const skip = () => {};
  return {
    r: skip,
    o: skip,
    l: skip,
    c: skip,
    t: (s, a, b, size, colour, align) => k.t(s, a, b, size * 1.05, colour === 'd' ? 'i' : colour, align),
  };
};

function draw(now) {
  queued = false;
  if (!still) next();
  if (story.getBoundingClientRect().bottom < 0) return;
  const ratio = Math.min(devicePixelRatio || 1, 1.5);
  const w = Math.round(canvas.clientWidth * ratio),
    h = Math.round(canvas.clientHeight * ratio);
  if (!w || !h) return;
  if (w !== W || h !== H) {
    canvas.width = W = w;
    canvas.height = H = h;
  }
  makeDots(wide() ? 12000 : 5200);
  const t = still ? FINISHED : ((now - began) / 1000) % LOOP,
    map = current === 'deeppipe';
  if (still || now - aimed > 60) {
    (map ? aimAtDrains : aimAtDemo)(Math.max(0, t));
    aimed = now;
  }
  // Catch up by elapsed time, so slow screens show the same movement.
  const times = clamp(Math.round((now - last) / 16.7), 1, 8);
  last = now;
  for (let i = 0; i < count; i++) move(i, times);

  ctx.clearRect(0, 0, W, H);
  const [X, Y, fw, fh] = frame(),
    size = Math.max(1.6, (fw / SX) * (map ? (hero ? 0.55 : 0.7) : 0.95));
  SHADES.forEach((colour, k) => {
    ctx.fillStyle = colour;
    ctx.beginPath();
    for (let i = 0; i < count; i++) if (shade[i] === k) ctx.rect(x[i] - size / 2, y[i] - size / 2, size, size);
    ctx.fill();
  });
  const words = still ? 1 : clamp((now - began - 650) / 400);
  if (words > 0 && !map) {
    ctx.save();
    ctx.globalAlpha = words;
    ctx.translate(X, Y);
    demos[current](onlyText(pen(ctx, fw, fh, INK, 'Familjen, Arial, sans-serif', { weight: 700 })), Math.max(0, t));
    ctx.restore();
  }
  if (hero && wide()) {
    const fade = ctx.createLinearGradient(W * 0.2, 0, W * 0.66, 0);
    fade.addColorStop(0, '#fff');
    fade.addColorStop(1, '#fff0');
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, W * 0.66, H);
  }
}
function next() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(draw);
  }
}

function show(id, asHero = false) {
  if (id === current && asHero === hero) return;
  current = id;
  hero = asHero;
  began = performance.now();
  aimed = filled = 0;
  fresh = true;
  next();
}

function openRow(row) {
  for (const r of rows) {
    r.classList.toggle('on', r === row);
    r.querySelector('button').setAttribute('aria-expanded', String(r === row));
  }
  show(row.dataset.demo);
}

// The section in the middle of the space beside, or on phones below, the dots decides the picture.
function follow() {
  if (story.getBoundingClientRect().bottom < 0) return;
  const line = innerHeight * (wide() ? 0.5 : 0.66);
  const at = steps.find((s) => {
    const r = s.getBoundingClientRect();
    return r.top < line && r.bottom >= line;
  });
  if (at) show(at.dataset.demo, at === steps[0]);
  else if (list.getBoundingClientRect().top < line) {
    const open = rows.find((r) => r.classList.contains('on'));
    if (open) show(open.dataset.demo);
    else openRow(rows[0]);
  }
}

const button = $('#motion');
function setStill(value) {
  still = value;
  button.textContent = still ? 'Play motion' : 'Pause motion';
  began = performance.now();
  next();
}
button.hidden = false;
button.addEventListener('click', () => setStill(!still));
prefers.addEventListener('change', () => setStill(prefers.matches));

list.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (b) openRow(b.closest('li'));
});
addEventListener('scroll', follow, { passive: true });
addEventListener('resize', () => {
  follow();
  next();
});
addEventListener('pointermove', (e) => {
  const r = canvas.getBoundingClientRect();
  mouse =
    e.pointerType === 'mouse'
      ? [((e.clientX - r.left) * W) / r.width, ((e.clientY - r.top) * H) / r.height]
      : [-1e4, -1e4];
});
// A link to a project in the list, such as #cited-rag, opens it.
const fromHash = () => {
  const row = rows.find((r) => '#' + r.id === location.hash);
  if (row) openRow(row);
};
addEventListener('hashchange', fromHash);

setStill(still);
fromHash();
follow();
document.fonts?.ready.then(next);
