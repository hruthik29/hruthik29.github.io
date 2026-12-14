const $ = <T extends HTMLElement>(s: string) => document.querySelector<T>(s)!;

// Project filter
const buttons = [...document.querySelectorAll<HTMLButtonElement>('[data-f]')];
const rows = [...document.querySelectorAll<HTMLElement>('.list li')];
for (const b of buttons) b.onclick = () => {
  for (const o of buttons) o.setAttribute('aria-pressed', String(o === b));
  for (const r of rows) r.hidden = b.dataset.f !== 'all' && !r.dataset.k!.split(' ').includes(b.dataset.f!);
};

// Approval Coding Agent demo
$('#yes').onclick = () => { $('#verdict').textContent = 'Approved. The file still matches what you saw, so the edit is applied.'; };
$('#no').onclick = () => { $('#verdict').textContent = 'Refused. Your reason goes back to the agent, and the file stays as it was.'; };

// Storm drain map. pipes.json holds nodes (x, y in feet) and directed pipes, both as base64 Uint16.
const FLOW = '#ffa27a';
const map = $('#map');
const read = $('#read');
const base = $<HTMLCanvasElement>('#base');
const flow = $<HTMLCanvasElement>('#flow');
const bc = base.getContext('2d')!;
const fc = flow.getContext('2d')!;
const calm = matchMedia('(prefers-reduced-motion: reduce)');
const u16 = (s: string) => new Uint16Array(Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer);

type Drop = { p: number[]; at: number; v: number };

async function start() {
  const d = await (await fetch('pipes.json')).json();
  const n = u16(d.n), e = u16(d.e), N = n.length / 2;
  const next = new Int32Array(N).fill(-1);
  for (let i = 0; i < e.length; i += 2) if (next[e[i]] < 0) next[e[i]] = e[i + 1];

  let W = 0, H = 0, k = 1, ox = 0, oy = 0;
  let springs: number[] = []; // starts of long runs that are fully on screen
  let drops: Drop[] = [];
  let held: number[] | null = null;
  let visible = true, last = 0, raf = 0;

  const X = (i: number) => (n[2 * i] - d.cx) * k + ox;
  const Y = (i: number) => (d.cy - n[2 * i + 1]) * k + oy;

  function path(i: number) {
    const p = [i], seen = new Set(p);
    while (next[i] >= 0 && !seen.has(next[i])) { i = next[i]; p.push(i); seen.add(i); }
    return p;
  }
  const feet = (p: number[]) =>
    p.slice(1).reduce((s, b, j) => s + Math.hypot(n[2 * b] - n[2 * p[j]], n[2 * b + 1] - n[2 * p[j] + 1]), 0);

  function size() {
    W = map.clientWidth; H = map.clientHeight;
    const r = Math.min(devicePixelRatio || 1, 2), wide = W > 900;
    for (const c of [base, flow]) {
      c.width = W * r; c.height = H * r;
      c.getContext('2d')!.setTransform(r, 0, 0, r, 0, 0);
    }
    k = Math.max(W / 24000, 0.05, H / 17500);
    ox = W * (wide ? 0.68 : 0.5); oy = H * (wide ? 0.5 : 0.78);
    bc.strokeStyle = '#c9d3ff'; bc.lineWidth = W > 1800 ? 1.3 : 1;
    bc.beginPath();
    for (let i = 0; i < e.length; i += 2) { bc.moveTo(X(e[i]), Y(e[i])); bc.lineTo(X(e[i + 1]), Y(e[i + 1])); }
    bc.stroke();

    // Quiet the map behind the words
    const g = wide ? bc.createLinearGradient(0, 0, W * 0.62, 0) : bc.createLinearGradient(0, 0, 0, H * 0.72);
    g.addColorStop(0, 'rgba(31,59,214,.94)'); g.addColorStop(0.62, 'rgba(31,59,214,.86)'); g.addColorStop(1, 'rgba(31,59,214,0)');
    bc.fillStyle = g; bc.fillRect(0, 0, W, H);
    const f = bc.createLinearGradient(0, H - 130, 0, H);
    f.addColorStop(0, 'rgba(31,59,214,0)'); f.addColorStop(0.6, 'rgba(31,59,214,.9)');
    bc.fillStyle = f; bc.fillRect(0, H - 130, W, 130);

    const t = bc.createLinearGradient(0, 0, 0, 120);
    t.addColorStop(0, 'rgba(31,59,214,.92)'); t.addColorStop(0.55, 'rgba(31,59,214,.85)'); t.addColorStop(1, 'rgba(31,59,214,0)');
    bc.fillStyle = t; bc.fillRect(0, 0, W, 120);

    const left = wide ? W * 0.45 : 0, top = wide ? 70 : H * 0.55;
    springs = [];
    for (let i = 0; i < N; i++) {
      if (next[i] < 0) continue;
      const p = path(i);
      if (p.length > 12 && p.every((j) => X(j) > left && X(j) < W && Y(j) > top && Y(j) < H - 60)) springs.push(i);
    }
    drops = []; held = null;
    draw(0);
  }

  function trace(p: number[], a: number, b: number) {
    fc.beginPath();
    for (let j = Math.max(0, Math.floor(a)); j < Math.min(b, p.length - 1); j++) {
      const t0 = Math.max(0, a - j), t1 = Math.min(1, b - j);
      const x = X(p[j]), y = Y(p[j]), dx = X(p[j + 1]) - x, dy = Y(p[j + 1]) - y;
      fc.moveTo(x + dx * t0, y + dy * t0); fc.lineTo(x + dx * t1, y + dy * t1);
    }
    fc.stroke();
  }
  function dot(i: number, r: number) { fc.beginPath(); fc.arc(X(i), Y(i), r, 0, 7); fc.fill(); }

  function draw(dt: number) {
    fc.clearRect(0, 0, W, H);
    fc.lineCap = 'round'; fc.strokeStyle = fc.fillStyle = FLOW;
    if (held) {
      fc.lineWidth = 4; trace(held, 0, held.length);
      dot(held[0], 5); dot(held[held.length - 1], 8);
      return;
    }
    fc.lineWidth = 3;
    if (!springs.length) return;
    if (calm.matches) {
      for (let j = 0; j < 8; j++) { const p = path(springs[Math.floor((j * springs.length) / 8)]); trace(p, 0, p.length); }
      return;
    }
    while (drops.length < (W > 900 ? 16 : 7)) {
      const p = path(springs[Math.floor(Math.random() * springs.length)]);
      drops.push({ p, at: last ? 0 : Math.random() * p.length, v: 4 + Math.random() * 3 });
    }
    for (const o of drops) { o.at += o.v * dt; trace(o.p, Math.max(0, o.at - 7), o.at); }
    drops = drops.filter((o) => o.at - 7 < o.p.length);
  }
  function tick(t: number) {
    draw(Math.min(0.05, (t - last) / 1000));
    last = t;
    raf = visible && !calm.matches ? requestAnimationFrame(tick) : 0;
  }

  const idle = read.textContent!;
  const hero = map.parentElement!;
  function release() { held = null; read.textContent = idle; draw(0); }
  function point(ev: PointerEvent) {
    const b = map.getBoundingClientRect(), x = ev.clientX - b.left, y = ev.clientY - b.top;
    let best = 26 * 26, hit = -1;
    if (!(ev.target as HTMLElement).closest('a')) {
      for (let i = 0; i < N; i++) {
        if (next[i] < 0) continue;
        const q = (X(i) - x) ** 2 + (Y(i) - y) ** 2;
        if (q < best) { best = q; hit = i; }
      }
    }
    if (hit < 0) return release();
    held = path(hit);
    const pipes = held.length - 1;
    read.textContent = `Rain here runs through ${pipes} ${pipes === 1 ? 'pipe' : 'pipes'} and ${Math.round(feet(held)).toLocaleString('en-US')} feet before it reaches the end of the line.`;
    draw(0);
  }
  hero.addEventListener('pointermove', point);
  hero.addEventListener('pointerdown', point);
  hero.addEventListener('pointerleave', (ev) => { if (ev.pointerType === 'mouse') release(); });

  const seen = new IntersectionObserver(([x]) => {
    visible = x.isIntersecting;
    if (visible && !raf && !calm.matches) raf = requestAnimationFrame(tick);
  });
  seen.observe(map);
  const sized = new ResizeObserver(size);
  sized.observe(map);
}
start().catch(() => { read.textContent = ''; });
