// THE FILM — Globetown, episode 1, as a city-builder map (isometric, Sims-style build cursor).
// Every visual is a pure function of t, timed from score.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H;
  const SAFE = G.SAFE, TX = SAFE.x + SAFE.w / 2;
  const FONT = 'Caveat';

  // ---------- iso grid ----------
  const N = S.N, TW = 50, TH = 25, DEPTH = 36; // half tile width / height, island thickness
  const TW0 = 70, TH0 = 35, K = TW / TW0; // houses, trees and props are drawn at the 70px design size, scaled by K
  const OX = 540, OY = 1010;
  const iso = (i, j) => [OX + (i - j) * TW, OY + (i + j - (N - 1)) * TH];
  const scaled = (ctx, x, y, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(K, K); ctx.translate(-x, -y); fn(); ctx.restore(); };
  const onIsland = (i, j) => i >= 0 && j >= 0 && i < N && j < N;
  const key = (i, j) => i + ',' + j;
  const LOTS = new Set(S.lots.map(([i, j]) => key(i, j)));
  const isRoad = S.isRoad;
  const TILES = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (onIsland(i, j)) TILES.push([i, j]);
  TILES.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[0] - b[0]);
  const TREES = TILES.filter(([i, j]) => !isRoad(i, j) && !LOTS.has(key(i, j)) && !(i === S.decor.sign[0] && j === S.decor.sign[1]) && !(i === S.decor.bigTree[0] && j === S.decor.bigTree[1]) && !(i === S.decor.snowman[0] && j === S.decor.snowman[1]) && (i === 0 || j === 0 || i === N - 1 || j === N - 1 ? U.hash(i, j, 7) > 0.35 : U.hash(i, j, 7) > 0.8));

  const diamond = (x, y, s = 1) => [[x, y - TH * s], [x + TW * s, y], [x, y + TH * s], [x - TW * s, y]];

  // ---------- background ----------
  function sky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#121534'); g.addColorStop(0.6, '#2A3570'); g.addColorStop(1, '#1A1D44');
    ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
    for (let i = 0; i < 60; i++) { // stars
      const x = U.hash(i, 31) * W, y = U.hash(i, 32) * H * 0.55, tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
      ctx.fillStyle = `rgba(255,244,214,${0.25 + 0.5 * tw * U.hash(i, 33)})`;
      ctx.fillRect(x, y, 3, 3);
    }
  }
  function snowfall(ctx, t, n, seed, alpha) {
    for (let i = 0; i < n; i++) {
      const sp = 50 + U.hash(i, seed) * 80, span = H + 40;
      const y = -20 + ((U.hash(i, seed + 1) * span + t * sp) % span);
      const x = U.hash(i, seed + 2) * W + 16 * Math.sin(t * 1.2 + i);
      ctx.fillStyle = `rgba(255,255,255,${alpha * (0.4 + 0.6 * U.hash(i, seed + 3))})`;
      ctx.beginPath(); ctx.arc(x, y, 2 + U.hash(i, seed + 4) * 4, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ---------- island ----------
  function island(ctx) {
    G.ellipse(ctx, OX, OY + (N - 1) * TH + 110, 470, 44, { fill: 'rgba(0,0,0,0.25)', lw: 0, seed: 1 }); // it floats
    for (const [i, j] of TILES) {
      const [x, y] = iso(i, j);
      if (!onIsland(i, j + 1)) G.poly(ctx, [[x - TW, y], [x, y + TH], [x, y + TH + DEPTH], [x - TW, y + DEPTH]], { fill: '#6B4A6E', lw: 4, seed: 10 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.15)', gap: 9 } });
      if (!onIsland(i + 1, j)) G.poly(ctx, [[x, y + TH], [x + TW, y], [x + TW, y + DEPTH], [x, y + TH + DEPTH]], { fill: '#4E3552', lw: 4, seed: 60 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.2)', gap: 9 } });
      const road = isRoad(i, j);
      G.poly(ctx, diamond(x, y), { fill: road ? '#5C6380' : (i + j) % 2 ? '#F3F7FD' : '#E6EEF8', lw: 2, seed: 120 + i * 11 + j, stroke: road ? 'rgba(30,30,50,0.6)' : 'rgba(60,70,110,0.3)' });
      if (road) roadMarks(ctx, i, j);
    }
  }

  const isoF = (fi, fj) => [OX + (fi - fj) * TW, OY + (fi + fj - (N - 1)) * TH];
  function roadMarks(ctx, i, j) {
    const alongI = j === 3 || j === 7, alongJ = i === 5;
    if (alongI && alongJ) return; // crossroads: plain asphalt
    // snowy curbs on both sides, a dashed centre line
    if (alongI) {
      for (const e of [-0.5, 0.5]) G.line(ctx, [isoF(i - 0.5, j + e), isoF(i + 0.5, j + e)], { color: '#C9D3E6', lw: 4, seed: 180 + i * 3 + j });
      G.line(ctx, [isoF(i - 0.2, j), isoF(i + 0.2, j)], { color: '#F2E39A', lw: 3, seed: 190 + i });
    } else {
      for (const e of [-0.5, 0.5]) G.line(ctx, [isoF(i + e, j - 0.5), isoF(i + e, j + 0.5)], { color: '#C9D3E6', lw: 4, seed: 200 + j * 3 + i });
      G.line(ctx, [isoF(i, j - 0.2), isoF(i, j + 0.2)], { color: '#F2E39A', lw: 3, seed: 210 + j });
    }
  }

  // ---------- traffic: cars with headlights, people on the sidewalks, street lamps ----------
  const CARS = [
    { road: 3, axis: 'i', dir: 1, speed: 1.1, phase: 0, color: '#C8463D' },
    { road: 3, axis: 'i', dir: -1, speed: 0.9, phase: 5, color: '#6FB6FF' },
    { road: 7, axis: 'i', dir: 1, speed: 1.0, phase: 7, color: '#FFD36E' },
    { road: 7, axis: 'i', dir: -1, speed: 1.25, phase: 2, color: '#7CE38B' },
    { road: 5, axis: 'j', dir: 1, speed: 0.85, phase: 3, color: '#F4F4F4' },
    { road: 5, axis: 'j', dir: -1, speed: 1.05, phase: 9, color: '#FF8AD8' },
  ];
  const PEOPLE = Array.from({ length: 10 }, (_, n) => ({
    road: [3, 7, 5][n % 3], axis: n % 3 === 2 ? 'j' : 'i', side: U.hash(n, 51) > 0.5 ? 0.44 : -0.44,
    dir: U.hash(n, 52) > 0.5 ? 1 : -1, speed: 0.28 + U.hash(n, 53) * 0.2, phase: U.hash(n, 54) * 12,
    coat: ['#C8463D', '#3F6EAE', '#7CE38B', '#FFD36E', '#8E4A78', '#E0703E'][n % 6], hat: ['#FFFFFF', '#C8463D', '#2F7A5A'][n % 3],
  }));
  const along = (o, t) => { // position along a road, looping on and off the map
    const L = N + 2, s0 = ((t * o.speed + o.phase) % L + L) % L - 1;
    return o.dir > 0 ? s0 : N - 1 - s0;
  };
  const posOf = (o, s, lane) => (o.axis === 'i' ? [s, o.road + lane] : [o.road + lane, s]);
  const edgeFade = (s) => clamp((s + 0.6) / 0.5) * clamp((N - 0.4 - s) / 0.5);
  function isoBox(ctx, cx, cy, u0, u1, v0, v1, z0, z1, col, seed) {
    const Q = (u, v, z) => [cx + (u - v) * TW, cy + (u + v) * TH - z];
    G.poly(ctx, [Q(u0, v1, z0), Q(u1, v1, z0), Q(u1, v1, z1), Q(u0, v1, z1)], { fill: G.tint(col, -0.2), lw: 2, seed });
    G.poly(ctx, [Q(u1, v1, z0), Q(u1, v0, z0), Q(u1, v0, z1), Q(u1, v1, z1)], { fill: col, lw: 2, seed: seed + 1 });
    G.poly(ctx, [Q(u0, v0, z1), Q(u1, v0, z1), Q(u1, v1, z1), Q(u0, v1, z1)], { fill: G.tint(col, 0.25), lw: 2, seed: seed + 2 });
    return Q;
  }
  function car(ctx, t, o, n) {
    const s = along(o, t), f = edgeFade(s);
    if (f <= 0) return;
    const [fi, fj] = posOf(o, s, o.dir > 0 ? 0.2 : -0.2), [cx, cy] = isoF(fi, fj);
    ctx.save(); ctx.globalAlpha = f;
    // headlight beams on the road ahead
    const fwd = o.axis === 'i' ? [TW * o.dir, TH * o.dir] : [-TW * o.dir, TH * o.dir];
    const hx = cx + fwd[0] * 0.75, hy = cy + fwd[1] * 0.75;
    const g = ctx.createRadialGradient(hx, hy, 2, hx, hy, 34); g.addColorStop(0, 'rgba(255,240,180,0.55)'); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g; ctx.fillRect(hx - 34, hy - 34, 68, 68);
    const L = 0.3, Wd = 0.15;
    const box = (a0, a1, b0, b1, z0, z1, col, sd) => (o.axis === 'i' ? isoBox(ctx, cx, cy, a0, a1, b0, b1, z0, z1, col, sd) : isoBox(ctx, cx, cy, b0, b1, a0, a1, z0, z1, col, sd));
    box(-L, L, -Wd, Wd, 2, 11, o.color, 3000 + n * 10);
    box(-L * 0.45 * o.dir - 0.1, -L * 0.45 * o.dir + 0.1 + 0.02, -Wd * 0.85, Wd * 0.85, 11, 19, '#BFE3FF', 3005 + n * 10);
    // headlights / tail lights
    for (const side of [-1, 1]) {
      const fp = o.axis === 'i' ? isoF(fi + L * o.dir, fj + side * 0.09) : isoF(fi + side * 0.09, fj + L * o.dir);
      const bp = o.axis === 'i' ? isoF(fi - L * o.dir, fj + side * 0.09) : isoF(fi + side * 0.09, fj - L * o.dir);
      ctx.fillStyle = '#FFF4C2'; ctx.beginPath(); ctx.arc(fp[0], fp[1] - 7, 2.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FF4B4B'; ctx.beginPath(); ctx.arc(bp[0], bp[1] - 7, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function person(ctx, t, o, n) {
    const s = along(o, t), f = edgeFade(s);
    if (f <= 0) return;
    const [fi, fj] = posOf(o, s, o.side), [x, y] = isoF(fi, fj);
    const ph = t * 9 + n, bob = Math.abs(Math.sin(ph)) * 1.6, sw = Math.sin(ph) * 3;
    ctx.save(); ctx.globalAlpha = f;
    G.ellipse(ctx, x, y + 1, 6, 2.5, { fill: 'rgba(20,25,60,0.3)', lw: 0, seed: 3100 + n });
    G.line(ctx, [[x - 2, y - 8], [x - 2 + sw, y]], { color: '#2A2320', lw: 2.5, seed: 3110 + n });
    G.line(ctx, [[x + 2, y - 8], [x + 2 - sw, y]], { color: '#2A2320', lw: 2.5, seed: 3120 + n });
    G.rrect(ctx, x - 5, y - 20 - bob, 10, 13, 4, { fill: o.coat, lw: 2, seed: 3130 + n });
    G.ellipse(ctx, x, y - 25 - bob, 4.2, 4.2, { fill: '#F2C9A0', lw: 2, seed: 3140 + n });
    G.ellipse(ctx, x, y - 28 - bob, 4.4, 2.6, { fill: o.hat, lw: 1.5, seed: 3150 + n });
    ctx.restore();
  }
  const LAMPS = [];
  for (const i of [1, 3, 7, 9]) { LAMPS.push([i, 3 - 0.5]); LAMPS.push([i, 7 + 0.5]); }
  for (const j of [1, 5, 9]) LAMPS.push([5 + 0.5, j]);
  function lamp(ctx, fi, fj, n) {
    const [x, y] = isoF(fi, fj);
    const g = ctx.createRadialGradient(x, y - 34, 2, x, y - 34, 30); g.addColorStop(0, 'rgba(255,214,130,0.6)'); g.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = g; ctx.fillRect(x - 30, y - 64, 60, 60);
    const pool = ctx.createRadialGradient(x, y, 2, x, y, 26); pool.addColorStop(0, 'rgba(255,214,130,0.35)'); pool.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = pool; ctx.beginPath(); ctx.ellipse(x, y, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
    G.line(ctx, [[x, y], [x, y - 32]], { color: '#2A2D40', lw: 3, seed: 3200 + n });
    G.ellipse(ctx, x, y - 34, 4.5, 4.5, { fill: '#FFE7A8', lw: 2, seed: 3210 + n });
  }

  function lotMarker(ctx, t, i, j, k) {
    const [x, y] = iso(i, j);
    const p = 0.5 + 0.5 * Math.sin(t * 4 + k);
    ctx.save(); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(80,140,220,${0.5 + 0.3 * p})`;
    G.path(ctx, diamond(x, y, 0.78), true); ctx.stroke(); ctx.restore();
    G.decor(() => G.text(ctx, '+', x, y + 9, { size: 28, fam: 'Inter', weight: 800, color: `rgba(80,140,220,${0.55 + 0.3 * p})`, align: 'center', boil: 0 }));
  }

  function tree(ctx, x, y, s, seed) {
    G.rrect(ctx, x - 5 * s, y - 12 * s, 10 * s, 14 * s, 3, { fill: '#6B4A33', lw: 3, seed });
    for (let k = 0; k < 3; k++) {
      const yy = y - 10 * s - k * 22 * s, w = (30 - k * 7) * s;
      G.poly(ctx, [[x - w, yy], [x + w, yy], [x, yy - 36 * s]], { fill: '#2F7A5A', lw: 3, seed: seed + k });
      G.poly(ctx, [[x - w * 0.45, yy - 20 * s], [x + w * 0.45, yy - 20 * s], [x, yy - 36 * s]], { fill: '#F7FBFF', lw: 0, seed: seed + 9 + k });
    }
    if (U.hash(seed, 77) > 0.45) for (let k = 0; k < 5; k++) { // a few fairy lights
      const lx = x + (U.hash(seed, k, 1) - 0.5) * 34 * s, ly = y - 18 * s - U.hash(seed, k, 2) * 60 * s;
      bulb(ctx, lx, ly, 4 * s, k + seed);
    }
  }
  // ---------- New Year: fairy lights blinking on the beat ----------
  const BULBS = ['#FF5A5A', '#FFD36E', '#7CE38B', '#6FB6FF', '#FF8AD8'];
  const beatNo = () => Math.floor((G.t - S.T(0)) / S.BEAT);
  function bulb(ctx, x, y, r, i) {
    const on = (i + beatNo()) % 2 === 0;
    const c = BULBS[((i % BULBS.length) + BULBS.length) % BULBS.length];
    if (on) { ctx.save(); ctx.globalAlpha = 0.35; ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r * 2.6, 0, Math.PI * 2); ctx.fill(); ctx.restore(); }
    ctx.fillStyle = on ? c : G.tint(c, -0.45);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  function garland(ctx, pts, seed, sag = 6, gap = 16) {
    const path = [];
    for (let s2 = 0; s2 < pts.length - 1; s2++) {
      const [ax, ay] = pts[s2], [bx, by] = pts[s2 + 1];
      const n = Math.max(2, Math.round(Math.hypot(bx - ax, by - ay) / gap));
      for (let q = 0; q <= n; q++) { const u = q / n; path.push([lerp(ax, bx, u), lerp(ay, by, u) + Math.sin(Math.PI * u) * sag]); }
    }
    G.line(ctx, path, { color: '#2A3A2A', lw: 2, seed });
    path.forEach(([px, py], i) => { if (i % 2 === 0) bulb(ctx, px, py + 3, 5.5, i + seed); });
  }
  function bigTree(ctx, x, y) {
    G.ellipse(ctx, x, y + 4, 52, 24, { fill: 'rgba(30,40,80,0.25)', lw: 0, seed: 1300 });
    G.rrect(ctx, x - 8, y - 22, 16, 26, 3, { fill: '#6B4A33', lw: 3, seed: 1301 });
    const tiers = [[60, 0], [48, 38], [36, 72], [24, 102]];
    tiers.forEach(([w, dy], k) => G.poly(ctx, [[x - w, y - 18 - dy], [x + w, y - 18 - dy], [x, y - 70 - dy]], { fill: k % 2 ? '#2F7A5A' : '#2A6E52', lw: 4, seed: 1302 + k }));
    // garland spiral + baubles
    garland(ctx, [[x - 52, y - 30], [x + 44, y - 62]], 1310, 8, 14);
    garland(ctx, [[x - 38, y - 72], [x + 32, y - 100]], 1311, 7, 14);
    garland(ctx, [[x - 24, y - 110], [x + 18, y - 128]], 1312, 5, 14);
    [[-30, -44, '#C8463D'], [26, -40, '#6FB6FF'], [-14, -88, '#FFD36E'], [20, -116, '#C8463D'], [0, -60, '#FF8AD8']].forEach(([dx, dy, c], k) => G.ellipse(ctx, x + dx, y + dy, 7, 7, { fill: c, lw: 2, seed: 1320 + k }));
    // the star
    const tw = 1 + 0.15 * Math.sin(G.t * 6);
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#FFE7A8'; ctx.beginPath(); ctx.arc(x, y - 176, 26 * tw, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    G.star(ctx, x, y - 176, 17 * tw, { fill: '#FFD36E' });
    // presents
    [[-40, 6, '#C8463D', '#FFD36E'], [30, 8, '#6FB6FF', '#FFFFFF'], [-6, 14, '#7CE38B', '#C8463D']].forEach(([dx, dy, c, rib], k) => {
      G.rrect(ctx, x + dx - 13, y + dy - 22, 26, 22, 3, { fill: c, lw: 3, seed: 1330 + k });
      G.line(ctx, [[x + dx, y + dy - 22], [x + dx, y + dy]], { color: rib, lw: 4, seed: 1340 + k });
    });
  }
  function snowman(ctx, x, y) {
    G.ellipse(ctx, x, y + 2, 30, 13, { fill: 'rgba(30,40,80,0.2)', lw: 0, seed: 1400 });
    G.ellipse(ctx, x, y - 22, 27, 25, { fill: '#FFFFFF', lw: 4, seed: 1401 });
    G.ellipse(ctx, x, y - 60, 20, 18, { fill: '#FFFFFF', lw: 4, seed: 1402 });
    G.ellipse(ctx, x, y - 90, 14, 13, { fill: '#FFFFFF', lw: 4, seed: 1403 });
    G.poly(ctx, [[x + 2, y - 92], [x + 22, y - 88], [x + 2, y - 86]], { fill: '#E0703E', lw: 2, seed: 1404 });
    for (const dx of [-5, 5]) G.ellipse(ctx, x + dx, y - 95, 2.5, 2.5, { fill: '#2A2320', lw: 0, seed: 1405 + dx });
    G.rrect(ctx, x - 14, y - 112, 28, 12, 3, { fill: '#C8463D', lw: 3, seed: 1410 }); // hat
    G.rrect(ctx, x - 18, y - 77, 36, 8, 4, { fill: '#C8463D', lw: 3, seed: 1411 }); // scarf
    G.line(ctx, [[x - 18, y - 62], [x - 42, y - 78]], { color: '#6B4A33', lw: 4, seed: 1412 });
    G.line(ctx, [[x + 18, y - 62], [x + 40, y - 80]], { color: '#6B4A33', lw: 4, seed: 1413 });
  }

  function sign(ctx) {
    const [x, y] = iso(...S.decor.sign);
    G.rrect(ctx, x - 58, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 501 });
    G.rrect(ctx, x + 50, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 502 });
    G.rrect(ctx, x - 80, y - 98, 160, 46, 8, { fill: '#B8432F', lw: 4, seed: 503 });
    G.decor(() => G.text(ctx, 'GLOBETOWN', x, y - 64, { size: 24, fam: 'Bungee', weight: 400, color: '#FFE7A8', align: 'center', boil: 0 }));
    G.rrect(ctx, x - 84, y - 104, 168, 14, 7, { fill: '#FFFFFF', lw: 3, seed: 504 }); // snow on the sign
  }

  // ---------- iso house ----------
  const FALL = 0.34;
  const PALETTES = {
    cottage: { wallL: '#C9643F', wallR: '#E08359', roofL: '#4E3256', roofR: '#6B4775' },
    blue: { wallL: '#3F6EAE', wallR: '#5E90D2', roofL: '#2C6A4A', roofR: '#3C8A62' },
    pink: { wallL: '#D9789E', wallR: '#F2A2C2', roofL: '#B8432F', roofR: '#D0573F' },
    pink2: { wallL: '#E08CB4', wallR: '#F7B8D3', roofL: '#7A3E78', roofR: '#94508F' },
    yellow: { wallL: '#D6A23A', wallR: '#F0C55C', roofL: '#6B4430', roofR: '#88583E' },
    mint: { wallL: '#4E9E7C', wallR: '#73C29C', roofL: '#A83E3E', roofR: '#C65252' },
  };
  function igloo(ctx, t, hs, k, lit, A, B) {
    const rx = A * 1.15, ry = B * 1.15, h = 78;
    const gpts = lit ? Array.from({ length: 9 }, (_, q) => { const an = Math.PI + (q / 8) * Math.PI; return [Math.cos(an) * rx * 0.92, Math.sin(an) * h * 0.55 + 2]; }) : null;
    ctx.save();
    ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI); ctx.ellipse(0, 0, rx, h, 0, Math.PI, Math.PI * 2); ctx.closePath();
    ctx.fillStyle = '#F4FAFF'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2A2320'; ctx.stroke();
    ctx.clip();
    ctx.strokeStyle = '#A9C1DE'; ctx.lineWidth = 3;
    for (const f of [0.35, 0.65]) { ctx.beginPath(); ctx.ellipse(0, -h * f + 6, rx * Math.sqrt(1 - f * f), ry * 0.8, 0, 0, Math.PI); ctx.stroke(); }
    for (let i = 0; i < 6; i++) { const xx = -rx + (i + 0.5) * (2 * rx / 6); ctx.beginPath(); ctx.moveTo(xx, -h * 0.35 + 6 + ry * 0.4); ctx.lineTo(xx + 4, -h * 0.65 + 6 + ry * 0.3); ctx.stroke(); }
    ctx.restore();
    // entrance tunnel facing the viewer
    ctx.save();
    ctx.beginPath(); ctx.ellipse(-A * 0.25, B * 0.75, 30, 34, 0, Math.PI, Math.PI * 2); ctx.lineTo(-A * 0.25 + 30, B * 0.75 + 6); ctx.lineTo(-A * 0.25 - 30, B * 0.75 + 6); ctx.closePath();
    ctx.fillStyle = '#E8F1FB'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2A2320'; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-A * 0.25, B * 0.75 + 4, 17, 24, 0, Math.PI, Math.PI * 2); ctx.closePath();
    ctx.fillStyle = lit ? '#FFD36E' : '#3A3550'; ctx.fill(); ctx.lineWidth = 3; ctx.stroke();
    ctx.restore();
    if (gpts) garland(ctx, gpts, 760 + k * 20, 3, 12);
  }
  // ---------- houses: every resident gets their own architecture ----------
  // P(u, v, z): a point in the lot's own iso space (u along i, v along j, tile = -0.5..0.5), z = height in px
  const FS = 1.28; // houses fill more of their lot
  const P = (u, v, z = 0) => [(u - v) * TW0 * FS, (u + v) * TH0 * FS - z];
  const quad = (a, b, c, d) => [a, b, c, d];
  const LIT = '#FFD36E', DARK = '#3A3550', INK = '#2A2320';
  function win(ctx, pts, lit, seed, cross = true) {
    if (lit) { const [cx, cy] = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]); const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, 34); g.addColorStop(0, 'rgba(255,210,120,0.5)'); g.addColorStop(1, 'rgba(255,210,120,0)'); ctx.fillStyle = g; ctx.fillRect(cx - 34, cy - 34, 68, 68); }
    G.poly(ctx, pts, { fill: lit ? LIT : DARK, lw: 3, seed });
    if (cross && pts.length === 4) {
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      G.line(ctx, [mid(pts[0], pts[1]), mid(pts[2], pts[3])], { color: '#5B3A2E', lw: 2.5, seed: seed + 1 });
      G.line(ctx, [mid(pts[1], pts[2]), mid(pts[3], pts[0])], { color: '#5B3A2E', lw: 2.5, seed: seed + 2 });
    }
  }
  const lerpP = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  function cyl(ctx, cx, cy, r, h, fill, seed) {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(cx - r, cy - h); ctx.lineTo(cx - r, cy); ctx.ellipse(cx, cy, r, r * 0.5, 0, Math.PI, 0, true); ctx.lineTo(cx + r, cy - h); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy - h, r, r * 0.5, 0, 0, Math.PI * 2); ctx.fillStyle = G.tint(fill, 0.25); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function icing(ctx, pts, seed) { // white gingerbread trim with little scallops
    G.line(ctx, pts, { color: '#FFFFFF', lw: 7, seed });
    for (let s2 = 0; s2 < pts.length - 1; s2++) for (let q = 1; q < 5; q++) { const [px, py] = lerpP(pts[s2], pts[s2 + 1], q / 5); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(px, py + 5, 4, 0, Math.PI); ctx.fill(); }
  }

  const DESIGNS = {
    // cosy cottage: gable roof, shutters, attic window, chimney
    cottage(ctx, t, k, lit) {
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 50, rh = 48, e = 0.07;
      G.poly(ctx, quad(P(U0, V1, 0), P(U1, V1, 0), P(U1, V1, h), P(U0, V1, h)), { fill: '#C9643F', lw: 4, seed: 2000 + k, hatch: { color: 'rgba(0,0,0,0.12)', gap: 8 } });
      G.poly(ctx, quad(P(U1, V1, 0), P(U1, V0, 0), P(U1, V0, h), P(U1, V1, h)), { fill: '#E08359', lw: 4, seed: 2001 + k });
      G.poly(ctx, quad(P(-0.1, V1, 0), P(0.06, V1, 0), P(0.06, V1, 32), P(-0.1, V1, 32)), { fill: '#6B4A33', lw: 3, seed: 2002 + k });
      win(ctx, quad(P(0.14, V1, 14), P(0.27, V1, 14), P(0.27, V1, 34), P(0.14, V1, 34)), lit, 2003 + k);
      for (const [a, b] of [[0.18, 0.04], [-0.04, -0.18]]) {
        win(ctx, quad(P(U1, a, 14), P(U1, b, 14), P(U1, b, 34), P(U1, a, 34)), lit, 2010 + k);
        G.poly(ctx, quad(P(U1, a + 0.05, 12), P(U1, a, 12), P(U1, a, 36), P(U1, a + 0.05, 36)), { fill: '#2F7A5A', lw: 2, seed: 2015 + k });
        G.poly(ctx, quad(P(U1, b, 12), P(U1, b - 0.05, 12), P(U1, b - 0.05, 36), P(U1, b, 36)), { fill: '#2F7A5A', lw: 2, seed: 2016 + k });
      }
      G.poly(ctx, quad(P(U0 - e, V0 - e, h), P(U1 + e, V0 - e, h), P(U1 + e, 0, h + rh), P(U0 - e, 0, h + rh)), { fill: '#3E2846', lw: 4, seed: 2020 + k });
      G.rrect(ctx, P(-0.16, -0.12, 0)[0] - 7, P(-0.16, -0.12, h + rh + 14)[1], 15, 34, 2, { fill: '#9C4A3A', lw: 3, seed: 2021 + k });
      G.poly(ctx, [P(U1, V1, h), P(U1, V0, h), P(U1, 0, h + rh)], { fill: '#E08359', lw: 4, seed: 2022 + k });
      const [gx, gy] = P(U1, 0, h + rh * 0.38); win(ctx, [[gx - 7, gy - 7], [gx + 7, gy - 7], [gx + 7, gy + 7], [gx - 7, gy + 7]], lit, 2023 + k, false);
      G.poly(ctx, quad(P(U0 - e, V1 + e, h - 4), P(U1 + e, V1 + e, h - 4), P(U1 + e, 0, h + rh), P(U0 - e, 0, h + rh)), { fill: '#5B3A5E', lw: 4, seed: 2024 + k, hatch: { color: 'rgba(0,0,0,0.15)', gap: 9, angle: 0.3 } });
      G.poly(ctx, quad(lerpP(P(U0 - e, V1 + e, h - 4), P(U0 - e, 0, h + rh), 0.5), lerpP(P(U1 + e, V1 + e, h - 4), P(U1 + e, 0, h + rh), 0.5), P(U1 + e, 0, h + rh), P(U0 - e, 0, h + rh)), { fill: '#FFFFFF', lw: 3, seed: 2025 + k });
      return { garland: [P(U0 - e, V1 + e, h - 2), P(U1 + e, V1 + e, h - 2), P(U1 + e, 0, h + rh)], smoke: P(-0.16, -0.12, h + rh + 14), sag: 7 };
    },
    // pink two-storey gingerbread house with white icing and a pointed turret
    gingerbread(ctx, t, k, lit) {
      const U0 = -0.3, U1 = 0.3, V0 = -0.3, V1 = 0.3, h = 88, rh = 52, e = 0.06;
      G.poly(ctx, quad(P(U0, V1, 0), P(U1, V1, 0), P(U1, V1, h), P(U0, V1, h)), { fill: '#D9789E', lw: 4, seed: 2100 + k });
      G.poly(ctx, quad(P(U1, V1, 0), P(U1, V0, 0), P(U1, V0, h), P(U1, V1, h)), { fill: '#F2A2C2', lw: 4, seed: 2101 + k });
      icing(ctx, [P(U0, V1, 44), P(U1, V1, 44), P(U1, V0, 44)], 2102 + k);
      G.poly(ctx, quad(P(-0.2, V1, 0), P(-0.06, V1, 0), P(-0.06, V1, 34), P(-0.2, V1, 34)), { fill: '#FFFFFF', lw: 3, seed: 2103 + k });
      win(ctx, quad(P(0.02, V1, 12), P(0.16, V1, 12), P(0.16, V1, 32), P(0.02, V1, 32)), lit, 2104 + k);
      for (const [a, b] of [[-0.22, -0.08], [0.04, 0.18]]) win(ctx, quad(P(a, V1, 54), P(b, V1, 54), P(b, V1, 76), P(a, V1, 76)), lit, 2105 + k);
      for (const z of [12, 54]) for (const [a, b] of [[0.2, 0.06], [-0.04, -0.18]]) win(ctx, quad(P(U1, a, z), P(U1, b, z), P(U1, b, z + 22), P(U1, a, z + 22)), lit, 2110 + k + z);
      // roof: ridge along v, the gable faces front-left
      G.poly(ctx, quad(P(U0 - e, V0 - e, h), P(U0 - e, V1 + e, h), P(0, V1 + e, h + rh), P(0, V0 - e, h + rh)), { fill: '#6E3A5E', lw: 4, seed: 2120 + k });
      G.poly(ctx, [P(U0, V1, h), P(U1, V1, h), P(0, V1, h + rh)], { fill: '#D9789E', lw: 4, seed: 2121 + k });
      const [gx, gy] = P(0, V1, h + rh * 0.38); ctx.save(); ctx.beginPath(); ctx.arc(gx, gy, 9, 0, Math.PI * 2); ctx.fillStyle = lit ? LIT : DARK; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
      G.poly(ctx, quad(P(U1 + e, V0 - e, h), P(U1 + e, V1 + e, h), P(0, V1 + e, h + rh), P(0, V0 - e, h + rh)), { fill: '#8E4A78', lw: 4, seed: 2122 + k, hatch: { color: 'rgba(255,255,255,0.18)', gap: 10, angle: 0.5 } });
      icing(ctx, [P(U0 - e, V1 + e, h), P(0, V1 + e, h + rh), P(U1 + e, V1 + e, h)], 2123 + k);
      // turret on the front corner
      const [tx, ty] = P(U1, V0 + 0.06, 0);
      cyl(ctx, tx, ty, 17, 104, '#F7B8D3', 2124 + k);
      win(ctx, [[tx - 5, ty - 84], [tx + 5, ty - 84], [tx + 5, ty - 64], [tx - 5, ty - 64]], lit, 2125 + k, false);
      win(ctx, [[tx - 5, ty - 46], [tx + 5, ty - 46], [tx + 5, ty - 26], [tx - 5, ty - 26]], lit, 2126 + k, false);
      G.poly(ctx, [[tx - 23, ty - 102], [tx + 23, ty - 102], [tx, ty - 158]], { fill: '#7A3E78', lw: 4, seed: 2127 + k });
      G.poly(ctx, [[tx - 12, ty - 130], [tx + 12, ty - 130], [tx, ty - 158]], { fill: '#FFFFFF', lw: 3, seed: 2128 + k });
      return { garland: [P(U0 - e, V1 + e, h + 2), P(0, V1 + e, h + rh + 2), P(U1 + e, V1 + e, h + 2)], extra: [[tx - 23, ty - 102], [tx + 23, ty - 102]], sag: 5, top: 158 };
    },
    // fairy-tale mushroom house: round pink walls, a big polka-dot cap
    mushroom(ctx, t, k, lit) {
      const [cx, cy] = P(0, 0, 0), r = 34, h = 50;
      cyl(ctx, cx, cy, r, h, '#FBD3E4', 2200 + k);
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx - 8, cy + 8, 11, 17, 0, Math.PI, 0); ctx.lineTo(cx + 3, cy + 12); ctx.lineTo(cx - 19, cy + 12); ctx.closePath(); ctx.fillStyle = '#8E5A3A'; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
      for (const [dx, dy] of [[20, -26], [-26, -30]]) { ctx.save(); ctx.beginPath(); ctx.arc(cx + dx, cy + dy, 8, 0, Math.PI * 2); ctx.fillStyle = lit ? LIT : DARK; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore(); }
      // the cap
      const capY = cy - h + 4;
      ctx.save(); ctx.beginPath(); ctx.ellipse(cx, capY, 58, 54, 0, Math.PI, 0); ctx.ellipse(cx, capY, 58, 16, 0, 0, Math.PI); ctx.closePath();
      ctx.fillStyle = '#D94F8C'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
      for (const [dx, dy, rr] of [[-30, -18, 9], [6, -36, 11], [30, -12, 8], [-8, -8, 7], [22, -40, 6], [-36, -38, 6]]) { ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.arc(cx + dx, capY + dy, rr, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(cx, capY - 46, 30, 10, 0, 0, Math.PI * 2); ctx.fill(); // snow on top
      ctx.restore();
      // flowers at the foot
      [[-40, 10, '#FF5A5A'], [-30, 18, '#FFD36E'], [34, 12, '#6FB6FF'], [24, 20, '#FF8AD8']].forEach(([dx, dy, c], i) => G.ellipse(ctx, cx + dx, cy + dy, 5, 5, { fill: c, lw: 2, seed: 2210 + i }));
      const rim = Array.from({ length: 9 }, (_, q) => { const an = (q / 8) * Math.PI; return [cx + Math.cos(an) * 56, capY + Math.sin(an) * 15]; });
      return { garland: rim, sag: 2, top: 110 };
    },
    // wooden A-frame chalet with a huge triangular window and a deck
    aframe(ctx, t, k, lit) {
      const U0 = -0.32, U1 = 0.3, V0 = -0.32, V1 = 0.32, H2 = 96;
      G.poly(ctx, quad(P(U1, V1, 0), P(U1 + 0.16, V1, 0), P(U1 + 0.16, V0, 0), P(U1, V0, 0)), { fill: '#C9935F', lw: 3, seed: 2300 + k, hatch: { color: 'rgba(80,40,10,0.3)', gap: 7, angle: 0.45 } });
      G.poly(ctx, quad(P(U0, V0, 0), P(U1, V0, 0), P(U1, 0, H2), P(U0, 0, H2)), { fill: '#4A2E22', lw: 4, seed: 2301 + k });
      G.rrect(ctx, P(-0.12, -0.12, 0)[0] - 6, P(-0.12, -0.12, H2 - 6)[1], 12, 30, 2, { fill: '#555', lw: 3, seed: 2302 + k });
      const g0 = P(U1, V1, 0), g1 = P(U1, V0, 0), g2 = P(U1, 0, H2);
      G.poly(ctx, [g0, g1, g2], { fill: '#B97A4A', lw: 4, seed: 2303 + k, hatch: { color: 'rgba(80,40,10,0.3)', gap: 8, angle: 1.57 } });
      const c = [(g0[0] + g1[0] + g2[0]) / 3, (g0[1] + g1[1] + g2[1]) / 3];
      const wtri = [g0, g1, g2].map((p) => lerpP(c, p, 0.62));
      win(ctx, wtri, lit, 2304 + k, false);
      G.line(ctx, [lerpP(wtri[0], wtri[1], 0.5), wtri[2]], { color: '#5B3A2E', lw: 3, seed: 2305 + k });
      G.line(ctx, [lerpP(wtri[0], wtri[2], 0.5), lerpP(wtri[1], wtri[2], 0.5)], { color: '#5B3A2E', lw: 3, seed: 2306 + k });
      G.poly(ctx, quad(P(U0, V1 + 0.02, 0), P(U1 + 0.02, V1 + 0.02, 0), P(U1 + 0.02, 0, H2 + 4), P(U0, 0, H2 + 4)), { fill: '#6B4430', lw: 4, seed: 2307 + k, hatch: { color: 'rgba(0,0,0,0.2)', gap: 8, angle: 0.2 } });
      G.poly(ctx, quad(lerpP(P(U0, V1 + 0.02, 0), P(U0, 0, H2 + 4), 0.45), lerpP(P(U1 + 0.02, V1 + 0.02, 0), P(U1 + 0.02, 0, H2 + 4), 0.45), P(U1 + 0.02, 0, H2 + 4), P(U0, 0, H2 + 4)), { fill: '#FFFFFF', lw: 3, seed: 2308 + k });
      return { garland: [P(U1 + 0.02, V1 + 0.02, 6), P(U1 + 0.02, 0, H2 + 4), P(U1 + 0.02, V0 - 0.02, 6)], smoke: P(-0.12, -0.12, H2 - 6), sag: 4, top: 125 };
    },
    // modern two-storey house: flat snowy roofs, panoramic windows, roof terrace
    modern(ctx, t, k, lit) {
      const U0 = -0.32, U1 = 0.32, V0 = -0.3, V1 = 0.3, h1 = 46, h2 = 92, US = 0.08;
      G.poly(ctx, quad(P(U0, V1, 0), P(U1, V1, 0), P(U1, V1, h1), P(U0, V1, h1)), { fill: '#4E9E7C', lw: 4, seed: 2400 + k });
      G.poly(ctx, quad(P(U1, V1, 0), P(U1, V0, 0), P(U1, V0, h1), P(U1, V1, h1)), { fill: '#73C29C', lw: 4, seed: 2401 + k });
      G.poly(ctx, quad(P(-0.28, V1, 0), P(-0.16, V1, 0), P(-0.16, V1, 34), P(-0.28, V1, 34)), { fill: '#2A2320', lw: 3, seed: 2402 + k });
      win(ctx, quad(P(-0.1, V1, 10), P(0.26, V1, 10), P(0.26, V1, 36), P(-0.1, V1, 36)), lit, 2403 + k);
      win(ctx, quad(P(U1, 0.24, 10), P(U1, -0.24, 10), P(U1, -0.24, 36), P(U1, 0.24, 36)), lit, 2404 + k);
      G.poly(ctx, quad(P(U0, V0, h1), P(U1, V0, h1), P(U1, V1, h1), P(U0, V1, h1)), { fill: '#F4FAFF', lw: 4, seed: 2405 + k });
      // upper storey, set back, white
      G.poly(ctx, quad(P(U0, V1, h1), P(US, V1, h1), P(US, V1, h2), P(U0, V1, h2)), { fill: '#E9EEF3', lw: 4, seed: 2406 + k });
      G.poly(ctx, quad(P(US, V1, h1), P(US, V0, h1), P(US, V0, h2), P(US, V1, h2)), { fill: '#FFFFFF', lw: 4, seed: 2407 + k });
      win(ctx, quad(P(-0.28, V1, 54), P(0.04, V1, 54), P(0.04, V1, 84), P(-0.28, V1, 84)), lit, 2408 + k);
      win(ctx, quad(P(US, 0.22, 54), P(US, -0.22, 54), P(US, -0.22, 84), P(US, 0.22, 84)), lit, 2409 + k);
      G.poly(ctx, quad(P(U0, V0, h2), P(US, V0, h2), P(US, V1, h2), P(U0, V1, h2)), { fill: '#F4FAFF', lw: 4, seed: 2410 + k });
      // glass railing on the terrace
      ctx.save(); ctx.globalAlpha = 0.45;
      G.poly(ctx, quad(P(U1, V1, h1), P(U1, V0, h1), P(U1, V0, h1 + 16), P(U1, V1, h1 + 16)), { fill: '#BFE3FF', lw: 2, seed: 2411 + k });
      ctx.restore();
      return { garland: [P(U0, V1, h2), P(US, V1, h2), P(US, V0, h2)], extra: [P(US, V1, h1 + 16), P(U1, V1, h1 + 16), P(U1, V0, h1 + 16)], sag: 5, top: 110 };
    },
  };
  const TAGH = { igloo: 100, cottage: 150, gingerbread: 165, mushroom: 152, aframe: 132, modern: 138 };

  function house(ctx, t, hs, k) {
    const [x, y0] = iso(hs.lot[0], hs.lot[1]);
    if (t < hs.t - FALL) return;
    const u = clamp((t - (hs.t - FALL)) / FALL);
    const dy = t < hs.t ? -520 * (1 - ease.inQuad(u)) : 0; // drops from the sky...
    const a = t - hs.t;
    const sq = a >= 0 ? Math.exp(-a * 9) * Math.cos(a * 30) : 0; // ...and squashes on the downbeat
    const sx = 1 + 0.18 * sq, sy = 1 - 0.22 * sq;
    G.ellipse(ctx, x, y0 + 3, TW * 0.8 * (0.4 + 0.6 * u), TH * 0.8 * (0.4 + 0.6 * u), { fill: 'rgba(30,40,80,0.25)', lw: 0, seed: 600 + k });
    const lit = t >= hs.light;
    if (lit) {
      const f = 1 + 0.7 * Math.exp(-(t - hs.light) * 4);
      const gl = ctx.createRadialGradient(x, y0 - 14, 5, x, y0 - 14, 110 * f);
      gl.addColorStop(0, 'rgba(255,196,110,0.5)'); gl.addColorStop(1, 'rgba(255,196,110,0)');
      ctx.fillStyle = gl; ctx.fillRect(x - 220, y0 - 240, 440, 440);
    }
    ctx.save(); ctx.translate(x, y0 + dy); ctx.scale(sx * K, sy * K);
    if (hs.style === 'igloo') igloo(ctx, t, hs, k, lit, TW0 * 0.7, TH0 * 0.7);
    else {
      const d = DESIGNS[hs.style](ctx, t, k, lit);
      if (lit) {
        garland(ctx, d.garland, 750 + k * 20, d.sag);
        if (d.extra) garland(ctx, d.extra, 770 + k * 20, d.sag);
        if (d.smoke) for (let s2 = 0; s2 < 3; s2++) {
          const ph = ((t - hs.light) * 0.6 + s2 / 3) % 1;
          G.ellipse(ctx, d.smoke[0] + ph * 26, d.smoke[1] - 10 - ph * 80, 9 + ph * 10, 7 + ph * 8, { fill: `rgba(240,240,250,${0.9 * (1 - ph)})`, lw: 2, seed: 690 + s2 });
        }
      }
    }
    ctx.restore();
    puff(ctx, a, x, y0);
  }
  function puff(ctx, a, x, y0) {
    if (a >= 0 && a < 0.55) { // landing puff
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2, d = (30 + a * 170) * K;
        ctx.fillStyle = `rgba(255,255,255,${1 - a / 0.55})`;
        ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y0 + Math.sin(ang) * d * 0.5, 9 * K, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // game-style floating labels
  function tags(ctx, t) {
    ev.houses.forEach((hs, k) => {
      const [x, y0] = iso(hs.lot[0], hs.lot[1]);
      const a = t - hs.t;
      if (a >= 0 && a < 1.3) {
        const al = a < 0.9 ? 1 : 1 - (a - 0.9) / 0.4;
        G.text(ctx, '+1 житель', x, y0 - ((TAGH[hs.style] || 160) + 70) * K - a * 50, { size: 40, fam: FONT, color: '#7CE38B', align: 'center', alpha: al, stroke: '#123018', strokeW: 9 });
      }
      const p = clamp((t - hs.light) / 0.25);
      if (p > 0) {
        const size = 24, tw = G.measure(ctx, hs.name, size, FONT);
        const yy = y0 - (TAGH[hs.style] || 160) * K + 10 * (1 - ease.outBack(p, 2));
        ctx.save(); ctx.globalAlpha = p;
        G.rrect(ctx, x - tw / 2 - 11, yy - 26, tw + 22, 37, 18, { fill: '#FFFFFF', lw: 4, seed: 700 + k });
        G.poly(ctx, [[x - 7, yy + 10], [x + 7, yy + 10], [x, yy + 20]], { fill: '#FFFFFF', lw: 0, seed: 710 + k });
        G.text(ctx, hs.name, x, yy + 3, { size, fam: FONT, color: '#2A2320', align: 'center' });
        ctx.restore();
      }
    });
  }

  // ---------- build cursor ----------
  function cursor(ctx, t) {
    const C = ev.cursor;
    if (t < C[0].t || t > ev.cursorOut + 0.3) return;
    let idx = -1;
    for (let i = 0; i < C.length; i++) if (t >= C[i].t) idx = i;
    const cur = idx < 0 ? C[0] : C[idx];
    const prev = idx <= 0 ? cur : C[idx - 1];
    const u = idx < 0 ? 1 : ease.outCubic(clamp((t - cur.t) / 0.15));
    const [x0, y0] = iso(...prev.tile), [x1, y1] = iso(...cur.tile);
    const x = lerp(x0, x1, u), y = lerp(y0, y1, u);
    const fade = 1 - clamp((t - ev.cursorOut) / 0.3);
    const pop = idx >= 0 ? 1 + 0.15 * Math.exp(-(t - cur.t) * 12) : 1;
    ctx.save(); ctx.globalAlpha = fade;
    ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
    G.poly(ctx, diamond(0, 0, 0.95), { fill: 'rgba(124,227,139,0.35)', stroke: '#7CE38B', lw: 5, seed: 800 });
    ctx.restore();
    const by = y - 56 - 6 * Math.sin(t * 6);
    G.poly(ctx, [[x - 13, by - 21], [x + 13, by - 21], [x, by]], { fill: '#7CE38B', lw: 4, seed: 801 });
    ctx.restore();
  }

  // ---------- glass dome over the map: Globetown is still a snow globe ----------
  function dome(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200,225,255,0.35)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(OX, OY - 20, 530, 560, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(OX, OY - 20, 485, 515, 0, Math.PI * 1.1, Math.PI * 1.35); ctx.stroke();
    ctx.restore();
  }

  // ---------- HUD: population counter ----------
  function hud(ctx, t) {
    const pop = ev.houses.filter((h) => t >= h.t).length;
    const last = [...ev.houses].reverse().find((h) => t >= h.t);
    const bump = last ? 1 + 0.25 * Math.exp(-(t - last.t) * 8) : 1;
    const a = clamp((t - 0.4) / 0.4) * (1 - clamp((t - ev.cap2 + 0.2) / 0.2));
    if (a <= 0) return;
    ctx.save(); ctx.globalAlpha = a; ctx.translate(TX, SAFE.y + 290); ctx.scale(bump, bump);
    G.rrect(ctx, -170, -40, 340, 80, 40, { fill: 'rgba(20,24,60,0.85)', stroke: '#7CE38B', lw: 4, seed: 900 });
    G.ellipse(ctx, -120, -12, 11, 11, { fill: '#7CE38B', lw: 0, seed: 901 });
    G.poly(ctx, [[-138, 22], [-102, 22], [-108, 2], [-132, 2]], { fill: '#7CE38B', lw: 0, seed: 902 });
    G.text(ctx, `Жители: ${pop}`, 20, 16, { size: 50, fam: FONT, color: '#FFFFFF', align: 'center', boil: 0 });
    ctx.restore();
  }

  // ---------- words ----------
  function words(ctx, t) {
    const a = clamp((t - 0.4) / 0.5) * (1 - clamp((t - (ev.cap1 - 0.6)) / 0.4));
    if (a > 0) {
      G.text(ctx, 'Город подписчиков', TX, SAFE.y + 100, { size: 96, fam: FONT, color: '#FFFFFF', align: 'center', alpha: a, stroke: '#1A1230', strokeW: 12 });
      G.text(ctx, 'серия 2', TX, SAFE.y + 180, { size: 70, fam: FONT, color: '#FFD36E', align: 'center', alpha: a, stroke: '#1A1230', strokeW: 10 });
    }
    // voiceover subtitles, one phrase at a time
    const stampK = (t0) => 1 + 0.3 * (1 - ease.outBack(clamp((t - t0) / 0.25), 2));
    { // the greeting at the start: one phrase at a time, below the title
      const L = [['Ура!', 110, '#FFD36E'], ['Нас уже шестеро!', 92, '#FFFFFF'], ['Встречайте новых жителей!', 74, '#7CE38B']];
      const out = 1 - clamp((t - 5.7) / 0.35);
      for (let i = L.length - 1; i >= 0; i--) {
        const t0 = ev.intro[i];
        if (t < t0 || out <= 0) continue;
        const k = stampK(t0);
        ctx.save(); ctx.globalAlpha = out; ctx.translate(TX, SAFE.y + 420); ctx.scale(k, k); ctx.rotate(i % 2 ? 0.02 : -0.03);
        G.text(ctx, L[i][0], 0, 0, { size: L[i][1], fam: FONT, color: L[i][2], align: 'center', stroke: '#1A1230', strokeW: 12 });
        ctx.restore();
        break;
      }
    }
    if (t >= ev.cap1 && t < ev.cap2) {
      const k = stampK(ev.cap1);
      ctx.save(); ctx.translate(TX, SAFE.y + 130); ctx.scale(k, k); ctx.rotate(-0.03);
      G.text(ctx, 'Хочешь свой дом?', 0, 0, { size: 110, fam: FONT, color: '#FFD36E', align: 'center', stroke: '#1A1230', strokeW: 12 });
      ctx.restore();
    }
    const lines = [
      { t: ev.cap2, text: 'Подписывайся', size: 92, color: '#FFFFFF' },
      { t: ev.cap2b, text: 'и напиши в комментах,', size: 76, color: '#FFFFFF' },
      { t: ev.cap2c, text: 'какой дом построить!', size: 80, color: '#FFD36E' },
    ];
    lines.forEach((l, i) => {
      if (t < l.t) return;
      const k = stampK(l.t);
      ctx.save(); ctx.translate(TX, SAFE.y + 90 + i * 92); ctx.scale(k, k);
      G.text(ctx, l.text, 0, 0, { size: l.size, fam: FONT, color: l.color, align: 'center', stroke: '#1A1230', strokeW: 12 });
      ctx.restore();
    });
  }

  // ---------- build menu: the kinds of house you can ask for ----------
  function icon(ctx, kind, x, y) {
    if (kind === 'izba') {
      G.rrect(ctx, x - 40, y - 30, 80, 52, 4, { fill: '#C98A4B', lw: 4, seed: 1101, hatch: { color: 'rgba(80,40,10,0.35)', gap: 9, angle: 0 } });
      G.poly(ctx, [[x - 52, y - 28], [x + 52, y - 28], [x, y - 72]], { fill: '#8E3B46', lw: 4, seed: 1102 });
      G.rrect(ctx, x - 12, y - 18, 24, 24, 3, { fill: '#FFD36E', lw: 3, seed: 1103 });
    } else if (kind === 'iglu') {
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 22, 58, 62, 0, Math.PI, 0); ctx.closePath();
      ctx.fillStyle = '#F4FAFF'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#2A2320'; ctx.stroke(); ctx.restore();
      for (const yy of [-2, -22]) G.line(ctx, [[x - 50, y + yy], [x + 50, y + yy]], { color: '#9DB6D6', lw: 3, seed: 1104 + yy });
      ctx.save(); ctx.beginPath(); ctx.ellipse(x, y + 22, 16, 22, 0, Math.PI, 0); ctx.fillStyle = '#3A3550'; ctx.fill(); ctx.restore();
    } else if (kind === 'zamok') {
      G.rrect(ctx, x - 30, y - 44, 60, 66, 3, { fill: '#9AA3B5', lw: 4, seed: 1110, hatch: { color: 'rgba(0,0,0,0.15)', gap: 10 } });
      for (let i = 0; i < 3; i++) G.rrect(ctx, x - 30 + i * 22, y - 56, 16, 14, 2, { fill: '#9AA3B5', lw: 3, seed: 1111 + i });
      G.line(ctx, [[x, y - 56], [x, y - 86]], { color: '#2A2320', lw: 4, seed: 1115 });
      G.poly(ctx, [[x, y - 86], [x + 30, y - 78], [x, y - 70]], { fill: '#C8463D', lw: 3, seed: 1116 });
      G.rrect(ctx, x - 10, y - 4, 20, 26, 8, { fill: '#5A3A28', lw: 3, seed: 1117 });
    } else {
      G.text(ctx, '?', x, y + 18, { size: 110, fam: FONT, color: '#7CE38B', align: 'center', stroke: '#123018', strokeW: 8 });
    }
  }
  function menu(ctx, t) {
    if (t < ev.menu[0]) return;
    const cards = [['izba', 'Изба'], ['iglu', 'Иглу'], ['zamok', 'Замок'], ['own', 'Свой?']];
    const cw = 190, gap = 16, x0 = TX - (cards.length * cw + (cards.length - 1) * gap) / 2, y = 1405;
    cards.forEach(([kind, label], i) => {
      const t0 = ev.menu[i];
      if (t < t0) return;
      const p = ease.outBack(clamp((t - t0) / 0.3), 2.4);
      const x = x0 + i * (cw + gap) + cw / 2;
      ctx.save(); ctx.translate(x, y + (1 - p) * 60); ctx.scale(p, p);
      G.rrect(ctx, -cw / 2, -85, cw, 170, 22, { fill: 'rgba(20,24,60,0.9)', stroke: i === 3 ? '#7CE38B' : '#9DB6D6', lw: 4, seed: 1200 + i });
      icon(ctx, kind, 0, -12);
      G.text(ctx, label, 0, 66, { size: 40, fam: FONT, color: '#FFFFFF', align: 'center' });
      ctx.restore();
    });
  }

  Studio.film({
    draw(ctx, t) {
      const z = 1 + 0.07 * ease.inOutQuad(clamp(t / S.DURATION)); // slow push-in
      ctx.save();
      ctx.translate(OX, OY); ctx.scale(z, z); ctx.translate(-OX, -OY);
      sky(ctx, t);
      snowfall(ctx, t, 50, 40, 0.5);
      island(ctx);
      // lots, trees and the sign, back to front
      const items = [];
      S.lots.forEach(([i, j], k) => { if (!ev.houses.some((h) => h.lot[0] === i && h.lot[1] === j && t >= h.t - FALL)) items.push([i + j, () => lotMarker(ctx, t, i, j, k)]); });
      for (const [i, j] of TREES) items.push([i + j + 0.1, () => { const [x, y] = iso(i, j); tree(ctx, x + (U.hash(i, j, 3) - 0.5) * 22, y + 6, K * (0.9 + U.hash(i, j, 4) * 0.3), 1000 + i * 11 + j); }]);
      { const [i, j] = S.decor.sign, [x, y] = iso(i, j); items.push([i + j + 0.2, () => scaled(ctx, x, y, () => sign(ctx))]); }
      { const [i, j] = S.decor.bigTree, [x, y] = iso(i, j); items.push([i + j + 0.05, () => scaled(ctx, x, y + 4, () => bigTree(ctx, x, y + 4))]); }
      { const [i, j] = S.decor.snowman, [x, y] = iso(i, j); items.push([i + j + 0.05, () => scaled(ctx, x, y + 4, () => snowman(ctx, x, y + 4))]); }
      CARS.forEach((o, n) => { const s2 = along(o, t), [fi, fj] = posOf(o, s2, 0); items.push([fi + fj + 0.02, () => car(ctx, t, o, n)]); });
      PEOPLE.forEach((o, n) => { const s2 = along(o, t), [fi, fj] = posOf(o, s2, o.side); items.push([fi + fj + 0.03, () => person(ctx, t, o, n)]); });
      LAMPS.forEach(([fi, fj], n) => items.push([fi + fj + 0.04, () => lamp(ctx, fi, fj, n)]));
      ev.houses.forEach((hs, k) => items.push([hs.lot[0] + hs.lot[1] + 0.05, () => house(ctx, t, hs, k)]));
      cursor(ctx, t);
      items.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
      tags(ctx, t);
      dome(ctx);
      snowfall(ctx, t, 40, 80, 0.8);
      ctx.restore();
      let flash = 0;
      for (const hs of ev.houses) if (t >= hs.light) flash = Math.max(flash, 0.28 * Math.exp(-(t - hs.light) * 10));
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,220,150,${flash})`; ctx.fillRect(0, 0, W, H); }
      hud(ctx, t);
      words(ctx, t);
      menu(ctx, t);
    },
    post: { paper: 0.2, vignette: 0.35, grain: 0.04 },
    fadeOut: 0.9,
  });
})();
