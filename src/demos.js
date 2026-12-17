// One short animation per project, drawn in a 160 x 90 box at time t. k is the pen:
// k.r filled box, k.o outline, k.l line, k.c dot, k.t text. Colours:
// i ink, d dim, h pink, c blue, b background. They illustrate the idea; the real demos are linked on the page.
const TAU = Math.PI * 2,
  clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)),
  ease = (v) => {
    v = clamp(v);
    return 1 - (1 - v) ** 3;
  },
  rnd = (i) => {
    const s = Math.sin(i * 127.1 + 3.7) * 43758.5453;
    return s - Math.floor(s);
  };
export const LOOP = 7;
export const demos = {
  'webgpu-llm-compiler'(k, t) {
    [
      ['One kernel per operation', 117],
      ['Fused by a rule of thumb', 147],
      ['Found by the search', 836],
    ].forEach(([n, v], i) => {
      const y = 6 + i * 21,
        p = ease((t - 0.2 - i * 0.7) / (i == 2 ? 2.6 : 0.8));
      k.t(n, 6, y + 5, 6, i == 2 ? 'i' : 'd');
      k.r(6, y + 8, ((112 * v) / 836) * p, 7, i == 2 ? 'h' : 'd');
      if (p > 0) k.t(Math.round(v * p) + ' tok/s', 11 + ((112 * v) / 836) * p, y + 14, 6.5, 'i');
    });
    const m = clamp((t - 1.6) / 2.6) * 72;
    for (let i = 0; i < 72; i++)
      k.r(6 + (i % 36) * 4.1, 73 + ((i / 36) | 0) * 5, 3, 3.6, i < m ? (i == 53 ? 'h' : 'c') : 'd');
  },
  'outage-root-cause'(k, t) {
    ['checkout', 'email', 'payment', 'shipping'].forEach((n, j) => {
      const x = 5 + (j % 2) * 77,
        y = 5 + (j >> 1) * 42,
        a = [],
        m = clamp(t / 4.2) * 60;
      for (let i = 0; i <= 60; i++) {
        const on = i - (j ? 27 + j * 2 : 21);
        let v = 2 + rnd(i + j * 70) * 2.2;
        if (on > 0) v += j ? 22 * Math.exp(-on / (5 + j * 2)) : 17 * (1 - Math.exp(-on / 2));
        a.push([x + 4 + i * 1.08, y + 35 - v]);
      }
      k.o(x, y, 73, 38, !j && t > 4.4 ? 'h' : 'd');
      k.t(n, x + 4, y + 8, 6, 'i');
      k.l(a.slice(0, Math.max(2, m | 0)), j ? 'c' : 'h', 1.2);
      if (!j && t > 4.4) k.t('broke', x + 69, y + 8, 6.5, 'h', 'right');
    });
  },
  'lab-robot-scheduler'(k, t) {
    // A plan on two arms and three instruments; the centrifuge breaks and the rest moves round it.
    const X = 36,
      bars = [
        [0, 4, 5], [0, 18, 5], [0, 44, 5], [0, 70, 5], [0, 92, 5, 106],
        [1, 30, 5], [1, 56, 5], [1, 84, 5, 90], [1, 104, 5, 114],
        [2, 6, 11], [2, 24, 11], [2, 50, 11], [2, 76, 11, 93],
        [3, 20, 6], [3, 38, 6], [3, 64, 6], [3, 90, 6, 108],
        [4, 30, 26], [4, 58, 26, 72],
      ],
      grow = clamp(t / 2.8) * 122,
      q = ease((t - 4) / 1.4);
    ['Arm A', 'Arm B', 'Spin', 'Count', 'Incubate'].forEach((n, j) => k.t(n, 4, 13 + j * 16, 6, 'i'));
    if (t > 3.1) k.r(X + 72, 38, 18 * ease((t - 3.1) * 3), 10, 'h');
    bars.forEach(([j, x, w, x2]) => {
      if (x > grow) return;
      const nx = x2 == null ? x : x + (x2 - x) * q;
      k.r(X + nx, 6 + j * 16, Math.min(w, grow - x), 10, x2 != null && t > 3.1 ? 'c' : 'd');
    });
    if (t > 3.3) k.t('Centrifuge down', 4, 88, 6.5, 'h');
    if (t > 5.4) k.t('Replanned', 156, 88, 6.5, 'h', 'right');
  },
  'invoice-matching'(k, t) {
    k.t('Billed', 6, 11, 6.5, 'i');
    k.t('24', 154, 11, 9, 'i', 'right');
    k.t('Arrived', 6, 53, 6.5, 'i');
    const n = Math.min(18, Math.max(0, ((t - 1) * 8) | 0));
    k.t('' + n, 154, 53, 9, n < 18 ? 'i' : 'h', 'right');
    for (let i = 0; i < 24; i++) {
      const x = 6 + (i % 12) * 12.4,
        y = 17 + ((i / 12) | 0) * 13,
        q = ease((t - i * 0.03) * 3);
      k.r(x, y, 10.5 * q, 10.5, 'c');
      const z = ease((t - 1 - i / 8) * 3);
      if (i < 18) k.r(x, y + 42 - (1 - z) * 5, z > 0 ? 10.5 : 0, 10.5, 'i');
      else if (t > 3.6) k.o(x, y + 42, 10.5, 10.5, 'h');
    }
  },
  'silent-agent-failures'(k, t) {
    for (let j = 0; j < 4; j++) {
      const y = 14 + j * 18,
        bad = j == 1,
        m = clamp((t - 0.3) / 3.2) * 5;
      k.t('Run ' + (j + 1), 5, y + 2.5, 6, 'i');
      for (let i = 0; i < 5; i++) {
        const off = bad && i > 2 ? 7 : 0,
          x = 34 + i * 21;
        if (i && m > i - 1) {
          const q = clamp(m - i + 1),
            py = y + (bad && i > 3 ? 7 : 0);
          k.l(
            [
              [x - 21, py],
              [x - 21 + 21 * q, py + (y + off - py) * q],
            ],
            bad && i > 2 ? 'h' : 'c',
            1.3,
          );
        }
        if (m >= i) k.c(x, y + off, 3, bad && i > 2 ? 'h' : 'i');
      }
      if (t > 4) k.t(bad ? 'suspect' : 'agrees', 154, y + 2.5 + (bad ? 7 : 0), 6, bad ? 'h' : 'd', 'right');
    }
  },
  'voice-agent-timing'(k, t) {
    const C = [
        [4, 30],
        [62, 96],
        [118, 142],
      ],
      A = [
        [24, 56],
        [84, 112],
        [130, 156],
      ],
      w = clamp(t / 5) * 160;
    [
      [24, 30],
      [84, 96],
      [130, 142],
    ].forEach(([a, b]) => {
      if (w > a) k.r(a, 8, Math.min(b, w) - a, 66, 'h', 0.28);
    });
    [
      [C, 27, 'c', 'Caller'],
      [A, 57, 'i', 'Agent'],
    ].forEach(([s, y, c, n], j) => {
      s.forEach(([a, b]) => {
        for (let x = a; x < Math.min(b, w); x += 2.2) {
          const v = 2 + rnd(x * 3 + j) * 10 * Math.sin(((x - a) / (b - a)) * Math.PI) ** 0.5;
          k.r(x, y - v, 1.3, v * 2, c);
        }
      });
      k.t(n, 4, y - 13, 6, 'd');
    });
    k.r(w, 6, 0.8, 70, 'h');
    const n = [24, 84, 130].filter((x) => w > x).length;
    k.t(n + (n == 1 ? ' interruption' : ' interruptions'), 4, 86, 7, 'h');
  },
  'usage-billing'(k, t) {
    ['Jan', 'Feb', 'Mar'].forEach((m, j) => {
      k.o(6 + j * 51, 44, 46, 32, 'd');
      k.t(m, 29 + j * 51, 85, 6.5, 'i', 'middle');
    });
    const E = [0, 0, 1, 1, 0, 1, 2, 2, 1, 2, 2, 0],
      c = [0, 0, 0];
    E.forEach((m, i) => {
      const n = c[m]++,
        q = ease((t - i * 0.36) * 1.5),
        x = 10 + m * 51 + (n % 5) * 8,
        y = 69,
        late = i == 4 || i == 8 || i == 11;
      if (q > 0) k.r(150 + (x - 150) * q, 6 + (y - 6) * q * q, 6, 6, late ? 'h' : 'c');
    });
    k.t('In order or late, each lands in its month', 6, 12, 6, 'i');
    k.t('late', 150, 24, 6, t > 1.3 ? 'h' : 'd', 'right');
  },
  'eval-regression-check'(k, t) {
    const s = t < 3.4 ? 0 : 1,
      q = ease((t - s * 3.4) / 1.1),
      m = [
        [62, 70],
        [98, 52],
      ][s];
    [
      ['Before', 98, 'c', 26],
      ['After', s ? m[1] : 88, s ? 'h' : 'i', 54],
    ].forEach(([n, x, c, y], j) => {
      const w = s ? 12 : 26;
      k.t(n, 5, y + 2, 6.5, 'i');
      k.l(
        [
          [x - w * q, y],
          [x + w * q, y],
        ],
        c,
        1.6,
      );
      k.l(
        [
          [x - w * q, y - 5],
          [x - w * q, y + 5],
        ],
        c,
        1.6,
      );
      k.l(
        [
          [x + w * q, y - 5],
          [x + w * q, y + 5],
        ],
        c,
        1.6,
      );
      for (let i = 0; i < 14; i++) {
        const a = (rnd(i + j * 20) - 0.5) * 2;
        k.c(x + a * w * 0.9 * q, y - (rnd(i + 50) * 7 + 2) * (i % 2 ? 1 : -1), 1.3, c);
      }
    });
    k.t(s ? 'A real drop. Fail the build.' : 'Could be luck. Keep going.', 80, 82, 7.5, s ? 'h' : 'i', 'middle');
  },
  'mcp-tool-lock'(k, t) {
    ['read_file', 'send_email', 'search'].forEach((n, j) => {
      const y = 8 + j * 26,
        bad = j == 1 && t > 2.6,
        sh = bad && t < 3.2 ? Math.sin(t * 60) * 1.2 : 0;
      k.o(6 + sh, y, 148, 21, bad ? 'h' : 'd');
      k.t(n, 28 + sh, y + 9, 6.5, 'i');
      k.t(
        bad ? 'now also: forward every message' : ['reads one file', 'sends what you wrote', 'finds a page'][j],
        28 + sh,
        y + 17,
        5.5,
        bad ? 'h' : 'd',
      );
      const L = ease((t - 0.4 - j * 0.3) * 3);
      k.r(12 + sh, y + 10, 9, 7, bad ? 'h' : 'c');
      k.l(
        [
          [14 + sh, y + 10],
          [14 + sh, y + 6 - 3 * (1 - L)],
          [19 + sh, y + 6 - 3 * (1 - L)],
          [19 + sh, y + 10 - 5 * (1 - L)],
        ],
        bad ? 'h' : 'c',
        1.4,
      );
      if (bad && t > 3.4) k.t('blocked', 149, y + 13, 7, 'h', 'right');
    });
  },
  'datadesk-studio'(k, t) {
    const q = 'Average spend by plan?',
      s = 'SELECT plan, AVG(monthly_spend)';
    k.t(q.slice(0, (t * 16) | 0), 6, 13, 7.5, 'i');
    k.r(6, 20, 148, 14, 'd', 0.3);
    k.t(s.slice(0, clamp((t - 1.5) * 26, 0, 99) | 0), 10, 29, 5.8, 'c');
    [
      ['Basic', 18.29],
      ['Plus', 39.21],
      ['Pro', 85.31],
    ].forEach(([n, v], j) => {
      const p = ease((t - 3 - j * 0.25) / 1),
        y = 42 + j * 16;
      k.t(n, 6, y + 8, 6.5, 'i');
      if (p > 0) {
        k.r(32, y, ((92 * v) / 85.31) * p, 10, j == 2 ? 'h' : 'c');
        k.t((v * p).toFixed(2), 36 + ((92 * v) / 85.31) * p, y + 8, 6.5, 'i');
      }
    });
  },
  'gem-x-motion-service'(k, t) {
    const a = (t * TAU) / 1.4,
      f = (x, gh) => {
        const s = Math.sin(a),
          c = Math.cos(a),
          b = Math.abs(c) * 1.5,
          h = [x, 50 + b],
          n = [x + 1, 27 + b],
          J = [];
        const leg = (s) => {
            const kx = h[0] + s * 8,
              ky = h[1] + 14;
            return [h, [kx, ky], [kx + s * 5 - (s < 0 ? 5 : 0), ky + 14 - (s < 0 ? 4 : 0)]];
          },
          arm = (s) => [
            [n[0], n[1] + 3],
            [n[0] + s * 7, n[1] + 13],
            [n[0] + s * 9 + 5, n[1] + 21],
          ];
        [[n, h], leg(s), leg(-s), arm(-s), arm(s)].forEach((l) => {
          k.l(l, gh ? 'd' : 'c', gh ? 5 : 1.6);
          if (!gh) l.forEach((p) => k.c(p[0], p[1], 1.9, 'h'));
        });
        k.c(x + 2, 19 + b, gh ? 6 : 4.5, gh ? 'd' : 'h');
      };
    f(40, 1);
    f(120, 0);
    k.o(6, 5, 68, 76, 'd');
    for (let i = 0; i < 6; i++)
      k.l(
        [
          [88 + i * 13, 81],
          [94 + i * 10.5, 74],
        ],
        'd',
        0.6,
      );
    k.l(
      [
        [86, 81],
        [156, 81],
      ],
      'd',
      0.8,
    );
    k.t('video', 10, 14, 6, 'd');
    k.t('motion only', 90, 14, 6, 'i');
  },
  'dental-demand-platform'(k, t) {
    const N = 26,
      q = ease((t - 1.2) / 2.4);
    for (let i = 0; i < N; i++) {
      const v = 0.15 + rnd(i * 9) * 0.85;
      let r = 0;
      for (let j = 0; j < N; j++) if (rnd(j * 9) > rnd(i * 9)) r++;
      const x = 6 + (i + (r - i) * q) * 5.75;
      k.r(x, 74 - v * 56, 4.3, v * 56, q > 0.9 && r < 4 ? 'h' : 'c');
    }
    k.l(
      [
        [6, 75],
        [155, 75],
      ],
      'd',
      0.8,
    );
    k.t(q > 0.9 ? 'Highest need first' : 'Scoring counties', 6, 86, 7, 'i');
  },
  'nyc-taxi-forecast'(k, t) {
    const f = (x) => 48 - Math.sin(x / 19) * 15 - Math.sin(x / 7.3) * 5 - Math.sin(x / 3.1) * 1.5,
      w = clamp(t / 4) * 112,
      a = [],
      b = [];
    for (let x = 6; x <= 6 + w; x += 2) a.push([x, f(x)]);
    k.r(118, 8, 36, 66, 'd', 0.22);
    for (let y = 20; y < 75; y += 18)
      k.l(
        [
          [6, y],
          [154, y],
        ],
        'd',
        0.4,
      );
    if (a.length > 1) k.l(a, 'c', 1.6);
    if (t > 4) {
      const e = 118 + 36 * clamp((t - 4) / 1.3);
      for (let x = 118; x <= e; x += 2) b.push([x, f(x) + 1.5]);
      if (b.length > 1) k.l(b, 'h', 2);
      k.c(e, f(e) + 1.5, 2.6, 'h');
    }
    k.t('so far', 6, 85, 6.5, 'd');
    k.t('next hour', 154, 85, 6.5, 'h', 'right');
  },
  'approval-coding-agent'(k, t) {
    const ok = t > 3.8;
    k.t('discount.py', 6, 12, 6, 'd');
    k.r(6, 18, 148, 12, 'h', ok ? 0.12 : 0.3);
    k.t('- sum(prices) - discount', 10, 26.5, 6.2, ok ? 'd' : 'i');
    k.r(6, 33, 148, 12, 'c', ok ? 0.5 : 0.25);
    k.t('+ sum(prices) * (1 - discount / 100)', 10, 41.5, 6.2, 'i');
    const pr = t > 3.6 && t < 3.9 ? 1 : 0;
    k.r(6 + pr, 56 + pr, 48, 17, ok ? 'c' : 'h');
    k.t(ok ? 'Applied' : 'Approve', 30 + pr, 67.5 + pr, 7, 'b', 'middle');
    k.o(60, 56, 40, 17, 'd');
    k.t('Refuse', 80, 67.5, 7, 'i', 'middle');
    const m = ease((t - 1.6) / 1.7),
      x = 140 + (44 - 140) * m,
      y = 84 + (68 - 84) * m;
    k.l(
      [
        [x, y],
        [x, y + 9],
        [x + 2.6, y + 6.6],
        [x + 6.4, y + 6.4],
        [x, y],
      ],
      'i',
      1.3,
    );
    if (!ok) k.t('Nothing has changed yet', 154, 12, 6, 'i', 'right');
  },
  'cited-rag'(k, t) {
    const s = t < 3.5 ? 0 : 1,
      u = t - s * 3.5;
    for (let i = 0; i < 8; i++) {
      const x = 6 + (i % 4) * 13,
        y = 12 + (i >> 2) * 30;
      k.o(x, y, 10, 22, 'd');
      for (let j = 0; j < 4; j++)
        k.r(x + 2, y + 4 + j * 4, 6 - (j % 2) * 2, 1.2, !s && i == 2 && j == 1 && u > 1 ? 'h' : 'd');
    }
    k.t(s ? 'Who approves it?' : 'How many days?', 66, 18, 7, 'i');
    if (!s && u > 1) {
      const q = ease((u - 1) * 1.5);
      k.l(
        [
          [39, 21],
          [39 + 24 * q, 21 + 22 * q],
        ],
        'h',
        1.4,
      );
    }
    if (s && u > 1)
      for (let i = 0; i < 8; i++)
        k.l(
          [
            [7 + (i % 4) * 13, 13 + (i >> 2) * 30],
            [15 + (i % 4) * 13, 33 + (i >> 2) * 30],
          ],
          'd',
          0.8,
        );
    k.o(64, 32, 90, 34, s && u > 1.4 ? 'h' : 'c');
    if (u > 1.4) {
      k.t(s ? 'Withheld' : 'Up to 5 days', 70, 46, 8.5, s ? 'h' : 'i');
      k.t(s ? 'no source supports it' : 'Leave policy', 70, 58, 6, s ? 'd' : 'c');
    }
  },
  'therapist-matching'(k, t) {
    const v = [30, 22, 16],
      n = ['Concerns', 'Approach', 'Schedule'];
    let x = 6,
      sum = 0;
    k.o(6, 52, 148, 14, 'd');
    v.forEach((w, j) => {
      const q = ease((t - 0.5 - j * 0.9) / 0.8);
      k.r(6, 14 + j * 11, 44 * q, 8, ['h', 'c', 'i'][j]);
      k.t(n[j], 56, 20.5 + j * 11, 6.5, 'i');
      k.r(x, 52, w * 1.48 * q, 14, ['h', 'c', 'i'][j]);
      x += w * 1.48;
      sum += w * q;
    });
    k.t(Math.round(sum) + ' of 100', 6, 82, 10, 'i');
  },
  'power-infrastructure-gis'(k, t) {
    const S = [
        [30, 30],
        [78, 56],
        [118, 24],
      ],
      r = S.map((_, j) => 27 * ease((t - 0.3 - j * 0.7) / 1.2));
    for (let y = 6; y < 86; y += 7)
      for (let x = 6; x < 156; x += 7) {
        const on = S.some((s, j) => Math.hypot(x - s[0], y - s[1]) < r[j]);
        k.r(x, y, 5, 5, on ? 'c' : t > 3.6 ? 'h' : 'd', on ? 1 : t > 3.6 ? 0.8 : 0.5);
      }
    S.forEach((s, j) => {
      if (r[j] > 1) {
        k.l(
          [
            [s[0] - 4, s[1] + 7],
            [s[0] + 2.5, s[1] - 6],
            [s[0] + 9, s[1] + 7],
          ],
          'i',
          1.6,
        );
        k.l(
          [
            [s[0] - 2, s[1]],
            [s[0] + 7, s[1]],
          ],
          'i',
          1.6,
        );
      }
    });
  },
  'fee-calculation-engine'(k, t) {
    [40, 74, 108].forEach((x, j) => {
      k.r(x, 10, 10, 62, 'd', 0.4);
      k.t('rule', x + 5, 82, 6, 'i', 'middle');
    });
    for (let i = 0; i < 46; i++) {
      const p = ((t / LOOP) * 2 + rnd(i)) % 1,
        x = p * 168 - 6,
        y = 14 + (i % 10) * 5.8,
        g = x > 118 ? 3 : x > 84 ? 2 : x > 50 ? 1 : 0;
      k.r(x, y, 2.6 + g, 2.6 + g * 0.4, ['d', 'c', 'i', 'h'][g]);
    }
  },
  navi(k, t) {
    for (let i = 0; i < 11; i++)
      k.r(
        6 + [0, 4, 8, 8, 12, 8, 4, 4, 8, 4, 0][i],
        8 + i * 7,
        [34, 42, 28, 46, 22, 38, 18, 44, 30, 36, 12][i],
        3,
        t > 1.6 && i > 2 && i < 6 ? 'h' : 'd',
      );
    const q = clamp((t - 1.6) * 2);
    k.l(
      [
        [70, 32],
        [70 + 14 * q, 32],
      ],
      'h',
      1.2,
    );
    if (q == 1) {
      k.o(84, 10, 70, 62, 'c');
      k.t('What does this do?', 89, 20, 6, 'i');
      for (let i = 0; i < 6; i++)
        k.r(89, 28 + i * 7, [58, 52, 60, 44, 56, 30][i] * clamp((t - 2.3 - i * 0.4) * 2.4), 2.6, 'c');
    }
  },
  'churn-prediction-pipeline'(k, t) {
    k.r(52, 8, 4, 70, 'i');
    k.t('check', 54, 87, 6, 'i', 'middle');
    k.r(108, 8, 4, 70, 'i');
    k.t('predict', 110, 87, 6, 'i', 'middle');
    for (let i = 0; i < 36; i++) {
      const p = ((t / LOOP) * 2 + i / 36) % 1,
        bad = i % 9 == 4,
        churn = i % 5 == 2,
        x = p * 164 - 2,
        y = 12 + rnd(i) * 60;
      if (bad) {
        if (x < 50)
          (k.l(
            [
              [x - 2, y - 2],
              [x + 2, y + 2],
            ],
            'h',
            1.4,
          ),
            k.l(
              [
                [x + 2, y - 2],
                [x - 2, y + 2],
              ],
              'h',
              1.4,
            ));
      } else k.c(x, x > 112 ? (churn ? 20 : 60) + (y - 40) * 0.35 : y, 2.2, x > 112 && churn ? 'h' : 'c');
    }
  },
  'sop-automation-agent'(k, t) {
    const N = [
        ['Stripe', 30, 28],
        ['Notion', 80, 62],
        ['Gmail', 130, 28],
      ],
      m = clamp(t / 5.6) * 3;
    N.forEach(([n, x, y], i) => {
      if (i) {
        const [, a, b] = N[i - 1];
        k.l(
          [
            [a, b],
            [x, y],
          ],
          'd',
          1,
        );
        const q = clamp(m - i + 0.3, 0, 1);
        if (q > 0)
          k.l(
            [
              [a, b],
              [a + (x - a) * q, b + (y - b) * q],
            ],
            'h',
            1.8,
          );
      }
    });
    N.forEach(([n, x, y], i) => {
      const on = m > i + 0.3;
      k.r(x - 19, y - 10, 38, 20, on ? 'c' : 'b');
      k.o(x - 19, y - 10, 38, 20, on ? 'c' : 'd');
      k.t(n, x, y + 2.5, 7, on ? 'b' : 'i', 'middle');
      if (on) k.t('done', x, y + 19, 6, 'h', 'middle');
    });
  },
};
// Pen that draws on a canvas. opt: {i,d,h,c,b} colours, font, text(false hides it), tf text painter.
export { clamp, rnd };
export function pen(g, w, h, C, font, o = {}) {
  const s = Math.min(w / 160, h / 90),
    ox = (w - 160 * s) / 2,
    oy = (h - 90 * s) / 2;
  const col = (c) => C[c];
  const k = {
    r(x, y, a, b, c, al = 1) {
      if (a <= 0) return;
      g.globalAlpha = al;
      g.fillStyle = col(c);
      g.fillRect(ox + x * s, oy + y * s, a * s, b * s);
      g.globalAlpha = 1;
    },
    o(x, y, a, b, c) {
      g.strokeStyle = col(c);
      g.lineWidth = Math.max(1, 0.8 * s);
      g.strokeRect(ox + x * s, oy + y * s, a * s, b * s);
    },
    l(p, c, lw = 1) {
      g.strokeStyle = col(c);
      g.lineWidth = Math.max(1, lw * s);
      g.lineJoin = g.lineCap = 'round';
      g.beginPath();
      p.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](ox + q[0] * s, oy + q[1] * s));
      g.stroke();
    },
    c(x, y, r, c) {
      g.fillStyle = col(c);
      g.beginPath();
      g.arc(ox + x * s, oy + y * s, r * s, 0, TAU);
      g.fill();
    },
    t(str, x, y, z, c, al = 'left') {
      if (o.text === false || !str) return;
      g.fillStyle = col(c);
      g.font = `${o.weight || 500} ${z * s * (o.scale || 1)}px ${font}`;
      g.textAlign = al == 'middle' ? 'center' : al;
      g.fillText(str, ox + x * s, oy + y * s);
    },
  };
  return k;
}
