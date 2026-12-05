// THE FILM — Globetown, episode 6. The episode-5 town grows to 66x66 (a new outer ring with a second ring road and a
// fir-tree square); the butter squish lands first, then every ordered house, two beats each, the camera on the cursor.
// Every visual is a pure function of t, timed from score.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { ev } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H;
  const SAFE = G.SAFE, TX = SAFE.x + SAFE.w / 2;
  const FONT = 'Caveat';
  const T = S.T, BEAT = S.BEAT;

  // ---------- iso grid (world coordinates; the camera moves over them) ----------
  const N = S.N, TW = 21, TH = 10.5, DEPTH = 20;
  const TW0 = 70, TH0 = 35, K = TW / TW0; // houses and props are drawn at the 70px design size, scaled by K
  const SK = TW / 50; // traffic was designed on 50px tiles
  const OX = 540, OY = 1000;
  const iso = (i, j) => [OX + (i - j) * TW, OY + (i + j - (N - 1)) * TH];
  const isoF = iso;
  const onIsland = (i, j) => i >= 0 && j >= 0 && i < N && j < N;
  const isRoad = S.isRoad;
  const TILES = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) TILES.push([i, j]);
  TILES.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[0] - b[0]);
  const diamond = (x, y, s = 1) => [[x, y - TH * s], [x + TW * s, y], [x, y + TH * s], [x - TW * s, y]];

  // ---------- the map grows: new tiles rise ring by ring ----------
  const ring = S.ring;
  const tAppear = (i, j) => (S.inOld(i, j) ? -99 : ev.expand + 0.1 + (S.ringNew(i, j) - 1) * 0.28 + U.hash(i, j, 41) * 0.2);
  const rise = (i, j, t) => clamp((t - tAppear(i, j)) / 0.35);
  const visible = (fi, fj, t) => { const i = Math.round(fi), j = Math.round(fj); return onIsland(i, j) && rise(i, j, t) >= 1; };

  const inEp2 = (i, j) => i >= S.O + 17 && j >= S.O + 17 && i < S.O + 27 && j < S.O + 27;
  const PROP_AT = new Set(); S.props.forEach((p) => { for (let a = 0; a < p.w; a++) for (let b = 0; b < p.w; b++) PROP_AT.add((p.at[0] + a) + ',' + (p.at[1] + b)); });
  const HOUSE_AT = new Set(ev.houses.map((h) => h.lot.join(',')));
  const TREE_AT = new Set(S.trees.map((p) => p.join(',')));
  const GAPTREES = [];
  for (const [i, j] of TILES) {
    if (isRoad(i, j) || S.isWater(i, j) || PROP_AT.has(i + ',' + j) || ring(i, j) > 0 || TREE_AT.has(i + ',' + j) || inEp2(i, j) || Object.values(S.decor).some(([a, b]) => a === i && b === j)) continue;
    let ok = true;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) if (HOUSE_AT.has((i + a) + ',' + (j + b)) || (a === 0 && b === 0 ? false : false)) ok = false;
    if (ok && U.hash(i, j, 91) > 0.45) GAPTREES.push([i, j]);
  }

  // ---------- camera ----------
  const AX = 540, AY = 1000;
  const CHICK = ev.houses.find((h) => h.kind === 'chick');
  const CUSTOM = ev.houses.filter((h) => h.kind === 'custom');
  const PLAIN = ev.houses.filter((h) => h.kind === 'plain');
  const TOWER = ev.houses.find((h) => h.kind === 'tower');
  const sm = (a) => ease.inOutCubic(clamp(a));
  const mix3 = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)];
  // how tall each house is (design units), measured once by drawing it off-screen
  let topOf = () => 140;
  function measureTops() {
    const cv = document.createElement('canvas'); cv.width = cv.height = 8; const c2 = cv.getContext('2d');
    const cache = new Map();
    topOf = (h) => { if (!cache.has(h.style)) { const d = h.style === 'plain' ? { top: 120 } : D[h.style](c2, 0, 0, true); cache.set(h.style, (d && d.top) || 140); } return cache.get(h.style); };
  }
  const ZC = 4.0;
  const shot = (h, zMax = 6.2) => { const [x, y] = iso(...h.lot), top = topOf(h) * K; const z = clamp(820 / (top + 40), 2.4, zMax); return [x, y - top * 0.45 - 4, z]; };
  function follow(t, L) { // arrive just before each house lands, stay on it, then hop to the next
    const n = L.length;
    for (let k = 0; k < n - 1; k++) {
      const arrive = L[k + 1].t - 0.1, leave = Math.min(L[k].t + 0.72, arrive - 0.3);
      if (t < leave) return shot(L[k]);
      if (t < arrive) {
        const v = clamp((t - leave) / (arrive - leave)), u = sm(v), p = mix3(shot(L[k]), shot(L[k + 1]), u);
        const [x0, y0] = iso(...L[k].lot), [x1, y1] = iso(...L[k + 1].lot);
        const dip = clamp(Math.hypot(x1 - x0, y1 - y0) / 400, 0, 0.7); p[2] *= 1 - dip * Math.sin(Math.PI * v);
        return p;
      }
    }
    return shot(L[n - 1]);
  }
  const ZP = 2.3;
  function sweep(t) { // everyone else: a smooth ride along the street, averaging the lots around this moment
    let sx = 0, sy = 0, sw = 0;
    for (const h of PLAIN) { const d = (h.t - t) / 0.45; if (d * d > 9) continue; const w = Math.exp(-d * d / 2); const [x, y] = iso(...h.lot); sx += x * w; sy += y * w; sw += w; }
    if (!sw) { const h = t < PLAIN[0].t ? PLAIN[0] : PLAIN[PLAIN.length - 1]; const [x, y] = iso(...h.lot); return [x, y - 20, ZP]; }
    return [sx / sw, sy / sw - 20, ZP];
  }
  const DOME = { cx: OX, cy: OY - 10, rx: 2040, ry: 2230 };
  const WIDE = [OX, OY - 40, 0.5];
  let KEYS = null; // built on first use, once the houses are measured
  const keysNow = () => KEYS || (KEYS = (() => {
    const at = (i, j, z, dy = 0) => { const [x, y] = iso(i, j); return [x, y + dy, z]; };
    const F = N - 1, sq = [F - 1.5, F - 1.5], c3 = S.COLS[3], hi2 = S.O + S.IN - 1 + 14;
    return [
      [0, [OX, OY - 40, 0.54]], [ev.expand, [OX, OY - 40, 0.54]], [ev.expand + 2.1, [OX, OY - 50, 0.355]],
      [ev.expand + 3.3, at(sq[0], sq[1], 3.2, -50)], [ev.expand + 4.3, at(sq[0], sq[1], 3.5, -50)],
      [ev.expand + 5.4, at(c3, hi2, 3.6, -30)], [ev.expand + 6.4, at(c3, hi2, 3.8, -30)],
      [ev.chick - 0.4, at(CHICK.lot[0], CHICK.lot[1], 4.6, -40)],
      [ev.chick, shot(CHICK, 6)], [ev.custom0 - 0.9, [shot(CHICK, 6)[0], shot(CHICK, 6)[1], 6.6]],
    ];
  })());
  const CTA = [OX, OY + 40, 0.44];
  const at0 = (h, z, f) => { const [x, y] = iso(...h.lot); return [x, y - topOf(h) * K * f, z]; };
  function cam(t) {
    if (t >= ev.lastCustom + 1.0) return mix3(shot(CUSTOM[CUSTOM.length - 1]), CTA, sm((t - ev.lastCustom - 1.0) / 1.6));
    if (t >= ev.custom0 - 0.9) { if (t < CUSTOM[0].t - 0.1) { const a = [shot(CHICK, 6)[0], shot(CHICK, 6)[1], 6.6], b = shot(CUSTOM[0]); return mix3(a, b, sm((t - ev.custom0 + 0.9) / (CUSTOM[0].t - 0.1 - ev.custom0 + 0.9))); } return follow(t, CUSTOM); }
    keysNow();
    for (let k = 0; k < KEYS.length - 1; k++) if (t < KEYS[k + 1][0]) return mix3(KEYS[k][1], KEYS[k + 1][1], sm((t - KEYS[k][0]) / (KEYS[k + 1][0] - KEYS[k][0])));
    return KEYS[KEYS.length - 1][1];
  }
  let CAM = [OX, OY, 1];
  const toScreen = (x, y) => [(x - CAM[0]) * CAM[2] + AX, (y - CAM[1]) * CAM[2] + AY];

  // ---------- background ----------
  function sky(ctx, t) {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#121534'); g.addColorStop(0.6, '#2A3570'); g.addColorStop(1, '#1A1D44');
    ctx.fillStyle = g; ctx.fillRect(-100, -100, W + 200, H + 200);
    for (let i = 0; i < 70; i++) {
      const x = U.hash(i, 31) * W, y = U.hash(i, 32) * H * 0.6, tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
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
  function island(ctx, t) {
    const grown = clamp((t - ev.expand) / 1.6);
    G.ellipse(ctx, OX, OY + lerp(S.N6 / 2, N / 2, grown) * TH * 2 - (N - 1) * TH + 90, lerp(1650, 1900, grown), lerp(130, 150, grown), { fill: 'rgba(0,0,0,0.25)', lw: 0, seed: 1 });
    for (const [i, j] of TILES) {
      const p = rise(i, j, t);
      if (p <= 0) continue;
      const [x, y0] = iso(i, j), y = y0 + (1 - ease.outBack(p, 1.6)) * 40;
      { const [sx, sy] = toScreen(x, y0); const m = 40 + 60 * CAM[2]; if (sx < -m || sx > W + m || sy < -m || sy > H + m) continue; }
      ctx.save(); if (p < 1) ctx.globalAlpha = clamp(p * 2);
      const water = S.isWater(i, j) && !S.isBridge(i, j);
      const dropJ = !onIsland(i, j + 1) || rise(i, j + 1, t) < 1 || (!water && S.isWater(i, j + 1) && !S.isBridge(i, j + 1));
      const dropI = !onIsland(i + 1, j) || rise(i + 1, j, t) < 1 || (!water && S.isWater(i + 1, j) && !S.isBridge(i + 1, j));
      if (water) { waterTile(ctx, t, i, j, x, y, !onIsland(i, j + 1), !onIsland(i + 1, j)); ctx.restore(); continue; }
      if (dropJ) G.poly(ctx, [[x - TW, y], [x, y + TH], [x, y + TH + DEPTH], [x - TW, y + DEPTH]], { fill: '#6B4A6E', lw: 3, seed: 10 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.15)', gap: 8 } });
      if (dropI) G.poly(ctx, [[x, y + TH], [x + TW, y], [x + TW, y + DEPTH], [x, y + TH + DEPTH]], { fill: '#4E3552', lw: 3, seed: 60 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.2)', gap: 8 } });
      const road = isRoad(i, j);
      ctx.beginPath(); diamond(x, y).forEach(([px, py], q) => (q ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
      const bridge = S.isBridge(i, j);
      ctx.fillStyle = bridge ? '#8A6A52' : road ? '#5C6380' : (i + j) % 2 ? '#F2F6FC' : '#EAF0F8'; ctx.fill();
      ctx.lineWidth = 0.8; ctx.strokeStyle = road ? 'rgba(30,30,50,0.5)' : 'rgba(60,70,110,0.12)'; ctx.stroke();
      if (road && !bridge && p >= 1) roadMarks(ctx, i, j);
      if (bridge && p >= 1) planks(ctx, i, j);
      ctx.restore();
    }
  }
  function roadMarks(ctx, i, j) {
    const ax = S.roadAxis(i, j);
    if (ax === 'x') return; // crossroads
    if (ax === 'i') {
      for (const e of [-0.5, 0.5]) G.line(ctx, [isoF(i - 0.5, j + e), isoF(i + 0.5, j + e)], { color: '#C9D3E6', lw: 3, seed: 180 + i * 3 + j });
      G.line(ctx, [isoF(i - 0.2, j), isoF(i + 0.2, j)], { color: '#F2E39A', lw: 2.2, seed: 190 + i });
    } else {
      for (const e of [-0.5, 0.5]) G.line(ctx, [isoF(i + e, j - 0.5), isoF(i + e, j + 0.5)], { color: '#C9D3E6', lw: 3, seed: 200 + j * 3 + i });
      G.line(ctx, [isoF(i, j - 0.2), isoF(i, j + 0.2)], { color: '#F2E39A', lw: 2.2, seed: 210 + j });
    }
  }
  // the frozen river: blue ice, cracks, drifting floes and a shimmer
  function waterTile(ctx, t, i, j, x, y, edgeJ, edgeI) {
    const yy = y + 7;
    if (edgeJ) G.poly(ctx, [[x - TW, yy], [x, yy + TH], [x, yy + TH + DEPTH - 7], [x - TW, yy + DEPTH - 7]], { fill: '#2C4E7A', lw: 2, seed: 10 + i * 7 + j });
    if (edgeI) G.poly(ctx, [[x, yy + TH], [x + TW, yy], [x + TW, yy + DEPTH - 7], [x, yy + TH + DEPTH - 7]], { fill: '#24426A', lw: 2, seed: 60 + i * 7 + j });
    ctx.beginPath(); diamond(x, yy).forEach(([px, py], q) => (q ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.closePath();
    ctx.fillStyle = (i + j) % 2 ? '#8FC4EA' : '#86BCE4'; ctx.fill();
    ctx.lineWidth = 0.6; ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.stroke();
    if (U.hash(i, j, 81) > 0.6) { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(x - TW * 0.5, yy - 1); ctx.lineTo(x - TW * 0.1, yy + 2); ctx.lineTo(x + TW * 0.3, yy - 2); ctx.stroke(); }
    if (U.hash(i, j, 82) > 0.7) { ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(x + (U.hash(i, j, 83) - 0.5) * TW, yy + Math.sin(t * 0.8 + i) * 1.5, TW * 0.28, TH * 0.22, 0, 0, Math.PI * 2); ctx.fill(); }
    const sh2 = (t * 0.5 + U.hash(i, j, 84)) % 1;
    if (sh2 < 0.15) { ctx.fillStyle = `rgba(255,255,255,${0.8 * (1 - sh2 / 0.15)})`; ctx.fillRect(x - 1.5, yy - 1.5, 3, 3); }
  }
  function planks(ctx, i, j) {
    const ax = S.roadAxis(i, j);
    for (let q = -2; q <= 2; q++) { const e = q * 0.2; const pts = ax === 'i' ? [isoF(i + e, j - 0.5), isoF(i + e, j + 0.5)] : [isoF(i - 0.5, j + e), isoF(i + 0.5, j + e)]; G.line(ctx, pts, { color: 'rgba(60,35,20,0.45)', lw: 1.2, seed: 220 + q }); }
  }

  // ---------- traffic ----------
  const ROADS = [...S.ROWS.map((r) => [r, 'i']), ...S.COLS.map((c) => [c, 'j'])];
  const CAR_COL = ['#C8463D', '#6FB6FF', '#FFD36E', '#7CE38B', '#F4F4F4', '#FF8AD8', '#E0703E'];
  const CARS = [];
  ROADS.forEach(([road, axis], r) => [1, -1].forEach((dir, d) => CARS.push({ road, axis, dir, speed: 0.9 + U.hash(r, d, 61) * 0.5, phase: U.hash(r, d, 62) * 17, color: CAR_COL[(r * 2 + d) % CAR_COL.length] })));
  const PEOPLE = Array.from({ length: 30 }, (_, n) => {
    const [road, axis] = ROADS[n % ROADS.length];
    return { road, axis, side: U.hash(n, 51) > 0.5 ? 0.44 : -0.44, dir: U.hash(n, 52) > 0.5 ? 1 : -1, speed: 0.3 + U.hash(n, 53) * 0.25, phase: U.hash(n, 54) * 17,
      coat: ['#C8463D', '#3F6EAE', '#7CE38B', '#FFD36E', '#8E4A78', '#E0703E'][n % 6], hat: ['#FFFFFF', '#C8463D', '#2F7A5A'][n % 3] };
  });
  const along = (o, t) => { const L = N + 2, s0 = ((t * o.speed + o.phase) % L + L) % L - 1; return o.dir > 0 ? s0 : N - 1 - s0; };
  const posOf = (o, s, lane) => (o.axis === 'i' ? [s, o.road + lane] : [o.road + lane, s]);
  const edgeFade = (s) => clamp((s + 0.6) / 0.5) * clamp((N - 0.4 - s) / 0.5);
  function isoBox(ctx, cx, cy, u0, u1, v0, v1, z0, z1, col, seed) {
    const Q = (u, v, z) => [cx + (u - v) * TW, cy + (u + v) * TH - z * SK];
    G.poly(ctx, [Q(u0, v1, z0), Q(u1, v1, z0), Q(u1, v1, z1), Q(u0, v1, z1)], { fill: G.tint(col, -0.2), lw: 1.5, seed });
    G.poly(ctx, [Q(u1, v1, z0), Q(u1, v0, z0), Q(u1, v0, z1), Q(u1, v1, z1)], { fill: col, lw: 1.5, seed: seed + 1 });
    G.poly(ctx, [Q(u0, v0, z1), Q(u1, v0, z1), Q(u1, v1, z1), Q(u0, v1, z1)], { fill: G.tint(col, 0.25), lw: 1.5, seed: seed + 2 });
  }
  function car(ctx, t, o, n) {
    const s = along(o, t), [fi, fj] = posOf(o, s, o.dir > 0 ? 0.2 : -0.2);
    const f = edgeFade(s) * (visible(fi, fj, t) ? 1 : 0);
    if (f <= 0) return;
    const [cx, cy] = isoF(fi, fj);
    ctx.save(); ctx.globalAlpha = f;
    const fwd = o.axis === 'i' ? [TW * o.dir, TH * o.dir] : [-TW * o.dir, TH * o.dir];
    const hx = cx + fwd[0] * 0.75, hy = cy + fwd[1] * 0.75;
    const g = ctx.createRadialGradient(hx, hy, 1, hx, hy, 22); g.addColorStop(0, 'rgba(255,240,180,0.55)'); g.addColorStop(1, 'rgba(255,240,180,0)');
    ctx.fillStyle = g; ctx.fillRect(hx - 22, hy - 22, 44, 44);
    const L = 0.3, Wd = 0.15;
    const box = (a0, a1, b0, b1, z0, z1, col, sd) => (o.axis === 'i' ? isoBox(ctx, cx, cy, a0, a1, b0, b1, z0, z1, col, sd) : isoBox(ctx, cx, cy, b0, b1, a0, a1, z0, z1, col, sd));
    box(-L, L, -Wd, Wd, 2, 11, o.color, 3000 + n * 10);
    box(-L * 0.45 * o.dir - 0.1, -L * 0.45 * o.dir + 0.12, -Wd * 0.85, Wd * 0.85, 11, 19, '#BFE3FF', 3005 + n * 10);
    for (const side of [-1, 1]) {
      const fp = o.axis === 'i' ? isoF(fi + L * o.dir, fj + side * 0.09) : isoF(fi + side * 0.09, fj + L * o.dir);
      const bp = o.axis === 'i' ? isoF(fi - L * o.dir, fj + side * 0.09) : isoF(fi + side * 0.09, fj - L * o.dir);
      ctx.fillStyle = '#FFF4C2'; ctx.beginPath(); ctx.arc(fp[0], fp[1] - 7 * SK, 1.8, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FF4B4B'; ctx.beginPath(); ctx.arc(bp[0], bp[1] - 7 * SK, 1.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }
  function person(ctx, t, o, n) {
    const s = along(o, t), [fi, fj] = posOf(o, s, o.side);
    const f = edgeFade(s) * (visible(fi, fj, t) ? 1 : 0);
    if (f <= 0) return;
    const [x, y] = isoF(fi, fj);
    const ph = t * 9 + n, bob = Math.abs(Math.sin(ph)) * 1.6, sw = Math.sin(ph) * 3;
    ctx.save(); ctx.globalAlpha = f; ctx.translate(x, y); ctx.scale(SK, SK);
    G.ellipse(ctx, 0, 1, 6, 2.5, { fill: 'rgba(20,25,60,0.3)', lw: 0, seed: 3100 + n });
    G.line(ctx, [[-2, -8], [-2 + sw, 0]], { color: '#2A2320', lw: 2.5, seed: 3110 + n });
    G.line(ctx, [[2, -8], [2 - sw, 0]], { color: '#2A2320', lw: 2.5, seed: 3120 + n });
    G.rrect(ctx, -5, -20 - bob, 10, 13, 4, { fill: o.coat, lw: 2, seed: 3130 + n });
    G.ellipse(ctx, 0, -25 - bob, 4.2, 4.2, { fill: '#F2C9A0', lw: 2, seed: 3140 + n });
    G.ellipse(ctx, 0, -28 - bob, 4.4, 2.6, { fill: o.hat, lw: 1.5, seed: 3150 + n });
    ctx.restore();
  }
  const LAMPS = [];
  for (const j of S.ROWS) for (let i = 1; i < N; i += 5) if (!S.COLS.includes(i) && !S.isWater(i, j)) LAMPS.push([i, j + (j < N / 2 ? -0.5 : 0.5)]);
  for (const i of S.COLS) for (let j = 4; j < N; j += 5) if (!S.ROWS.includes(j) && !S.isWater(i, j)) LAMPS.push([i + 0.5, j]);
  for (const R of S.RINGS) for (let q = 2; q < N - 2; q += 4) { const a = S.O - R, b = S.O + S.IN - 1 + R; for (const [i, j] of [[q, a - 0.5], [q, b + 0.5], [a - 0.5, q], [b + 0.5, q]]) if (S.ring(Math.round(i), Math.round(j)) === R) LAMPS.push([i, j]); }
  function lamp(ctx, t, fi, fj, n) {
    if (!visible(fi, fj, t)) return;
    const [x, y] = isoF(fi, fj);
    ctx.save(); ctx.translate(x, y); ctx.scale(SK, SK);
    const g = ctx.createRadialGradient(0, -34, 2, 0, -34, 30); g.addColorStop(0, 'rgba(255,214,130,0.6)'); g.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = g; ctx.fillRect(-30, -64, 60, 60);
    const pool = ctx.createRadialGradient(0, 0, 2, 0, 0, 26); pool.addColorStop(0, 'rgba(255,214,130,0.35)'); pool.addColorStop(1, 'rgba(255,214,130,0)');
    ctx.fillStyle = pool; ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill();
    G.line(ctx, [[0, 0], [0, -32]], { color: '#2A2D40', lw: 3, seed: 3200 + n });
    G.ellipse(ctx, 0, -34, 4.5, 4.5, { fill: '#FFE7A8', lw: 2, seed: 3210 + n });
    ctx.restore();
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
  function tree(ctx, x, y, s, seed) {
    G.rrect(ctx, x - 5 * s, y - 12 * s, 10 * s, 14 * s, 3, { fill: '#6B4A33', lw: 2.5, seed });
    for (let k = 0; k < 3; k++) {
      const yy = y - 10 * s - k * 22 * s, w = (30 - k * 7) * s;
      G.poly(ctx, [[x - w, yy], [x + w, yy], [x, yy - 36 * s]], { fill: '#2F7A5A', lw: 2.5, seed: seed + k });
      G.poly(ctx, [[x - w * 0.45, yy - 20 * s], [x + w * 0.45, yy - 20 * s], [x, yy - 36 * s]], { fill: '#F7FBFF', lw: 0, seed: seed + 9 + k });
    }
    if (U.hash(seed, 77) > 0.45) for (let k = 0; k < 5; k++) {
      const lx = x + (U.hash(seed, k, 1) - 0.5) * 34 * s, ly = y - 18 * s - U.hash(seed, k, 2) * 60 * s;
      bulb(ctx, lx, ly, 4 * s, k + seed);
    }
  }
  function bigTree(ctx, x, y) {
    G.ellipse(ctx, x, y + 4, 52, 24, { fill: 'rgba(30,40,80,0.25)', lw: 0, seed: 1300 });
    G.rrect(ctx, x - 8, y - 22, 16, 26, 3, { fill: '#6B4A33', lw: 3, seed: 1301 });
    [[60, 0], [48, 38], [36, 72], [24, 102]].forEach(([w, dy], k) => G.poly(ctx, [[x - w, y - 18 - dy], [x + w, y - 18 - dy], [x, y - 70 - dy]], { fill: k % 2 ? '#2F7A5A' : '#2A6E52', lw: 4, seed: 1302 + k }));
    garland(ctx, [[x - 52, y - 30], [x + 44, y - 62]], 1310, 8, 14);
    garland(ctx, [[x - 38, y - 72], [x + 32, y - 100]], 1311, 7, 14);
    garland(ctx, [[x - 24, y - 110], [x + 18, y - 128]], 1312, 5, 14);
    [[-30, -44, '#C8463D'], [26, -40, '#6FB6FF'], [-14, -88, '#FFD36E'], [20, -116, '#C8463D'], [0, -60, '#FF8AD8']].forEach(([dx, dy, c], k) => G.ellipse(ctx, x + dx, y + dy, 7, 7, { fill: c, lw: 2, seed: 1320 + k }));
    const tw = 1 + 0.15 * Math.sin(G.t * 6);
    ctx.save(); ctx.globalAlpha = 0.4; ctx.fillStyle = '#FFE7A8'; ctx.beginPath(); ctx.arc(x, y - 176, 26 * tw, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    G.star(ctx, x, y - 176, 17 * tw, { fill: '#FFD36E' });
    [[-40, 6, '#C8463D', '#FFD36E'], [30, 8, '#6FB6FF', '#FFFFFF'], [-6, 14, '#7CE38B', '#C8463D']].forEach(([dx, dy, c, rib], k) => {
      G.rrect(ctx, x + dx - 13, y + dy - 22, 26, 22, 3, { fill: c, lw: 3, seed: 1330 + k });
      G.line(ctx, [[x + dx, y + dy - 22], [x + dx, y + dy]], { color: rib, lw: 4, seed: 1340 + k });
    });
  }
  function snowmanProp(ctx, x, y) {
    G.ellipse(ctx, x, y + 2, 30, 13, { fill: 'rgba(30,40,80,0.2)', lw: 0, seed: 1400 });
    G.ellipse(ctx, x, y - 22, 27, 25, { fill: '#FFFFFF', lw: 4, seed: 1401 });
    G.ellipse(ctx, x, y - 60, 20, 18, { fill: '#FFFFFF', lw: 4, seed: 1402 });
    G.ellipse(ctx, x, y - 90, 14, 13, { fill: '#FFFFFF', lw: 4, seed: 1403 });
    G.poly(ctx, [[x + 2, y - 92], [x + 22, y - 88], [x + 2, y - 86]], { fill: '#E0703E', lw: 2, seed: 1404 });
    G.rrect(ctx, x - 14, y - 112, 28, 12, 3, { fill: '#C8463D', lw: 3, seed: 1410 });
    G.rrect(ctx, x - 18, y - 77, 36, 8, 4, { fill: '#C8463D', lw: 3, seed: 1411 });
    G.line(ctx, [[x - 18, y - 62], [x - 42, y - 78]], { color: '#6B4A33', lw: 4, seed: 1412 });
    G.line(ctx, [[x + 18, y - 62], [x + 40, y - 80]], { color: '#6B4A33', lw: 4, seed: 1413 });
  }
  function sign(ctx, x, y) {
    G.rrect(ctx, x - 58, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 501 });
    G.rrect(ctx, x + 50, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 502 });
    G.rrect(ctx, x - 80, y - 98, 160, 46, 8, { fill: '#B8432F', lw: 4, seed: 503 });
    G.decor(() => G.text(ctx, 'GLOBETOWN', x, y - 64, { size: 24, fam: 'Bungee', weight: 400, color: '#FFE7A8', align: 'center', boil: 0 }));
    G.rrect(ctx, x - 84, y - 104, 168, 14, 7, { fill: '#FFFFFF', lw: 3, seed: 504 });
  }
  // ---------- the new district: ice rink, market stalls, big firs in garlands, a carousel, light arches, bridge rails ----------
  function rink(ctx, t, x, y) { // a 2x2 ice rink with a little fence, skaters going round and a fir in the middle
    const c = [x, y + TH]; // centre of the 2x2 block
    const D2 = (s) => [[c[0], c[1] - TH * 2 * s], [c[0] + TW * 2 * s, c[1]], [c[0], c[1] + TH * 2 * s], [c[0] - TW * 2 * s, c[1]]];
    G.poly(ctx, D2(0.95), { fill: '#CDEBFF', lw: 2.5, seed: 1500 });
    ctx.save(); ctx.globalAlpha = 0.5; G.poly(ctx, D2(0.7), { fill: '#E9F7FF', lw: 0, seed: 1501 }); ctx.restore();
    const pts = D2(0.95); for (let q = 0; q < 4; q++) { const a = pts[q], b = pts[(q + 1) % 4]; G.line(ctx, [[a[0], a[1] - 5], [b[0], b[1] - 5]], { color: '#C8463D', lw: 2.5, seed: 1502 + q }); }
    garland(ctx, [[pts[3][0], pts[3][1] - 9], [pts[0][0], pts[0][1] - 9], [pts[1][0], pts[1][1] - 9]], 1510, 2, 7);
    tree(ctx, c[0], c[1] + 2, K * 0.9, 1520);
    const SK2 = ['#C8463D', '#3F6EAE', '#FFD36E', '#7CE38B'];
    for (let q = 0; q < 4; q++) { const a = t * 0.9 + q * Math.PI / 2, px = c[0] + Math.cos(a) * TW * 1.25, py = c[1] + Math.sin(a) * TH * 1.25; ctx.save(); ctx.translate(px, py); ctx.scale(K * 0.9, K * 0.9); G.rrect(ctx, -5, -20, 10, 14, 4, { fill: SK2[q], lw: 2, seed: 1530 + q }); G.ellipse(ctx, 0, -25, 4.5, 4.5, { fill: '#F2C9A0', lw: 2, seed: 1531 + q }); G.ellipse(ctx, 0, -29, 5, 3, { fill: '#FFFFFF', lw: 1.5, seed: 1532 + q }); G.line(ctx, [[-3, -6], [-5, 0]], { color: INK, lw: 2, seed: 1533 }); G.line(ctx, [[3, -6], [5, 0]], { color: INK, lw: 2, seed: 1534 }); ctx.restore(); }
  }
  function stall(ctx, t, k) { // a wooden Christmas-market stall with a striped roof and goods
    const cols = ['#C8463D', '#2F7A5A', '#3F6EAE', '#B8752E'][k % 4];
    box(ctx, -0.3, 0.3, -0.24, 0.24, 0, 34, '#8A5A33', '#A8703F', null, 1600 + k);
    win(ctx, quad(P(-0.24, 0.24, 12), P(0.24, 0.24, 12), P(0.24, 0.24, 30), P(-0.24, 0.24, 30)), true, 1601 + k, false);
    for (let q = 0; q < 6; q++) G.ellipse(ctx, ...P(-0.2 + q * 0.08, 0.3, 14), 4, 4, { fill: ['#E0394F', '#FFD36E', '#7CE38B', '#FF8AD8'][q % 4], lw: 1.5, seed: 1602 + q });
    for (let q = 0; q < 6; q++) G.poly(ctx, quad(P(-0.36 + q * 0.12, 0.34, 34), P(-0.24 + q * 0.12, 0.34, 34), P(-0.24 + q * 0.12, 0, 58), P(-0.36 + q * 0.12, 0, 58)), { fill: q % 2 ? '#FFFFFF' : cols, lw: 2, seed: 1610 + q });
    G.poly(ctx, [P(0.36, 0.34, 34), P(0.36, -0.3, 34), P(0.36, 0, 58)], { fill: '#A8703F', lw: 2.5, seed: 1620 });
    garland(ctx, [P(-0.36, 0.34, 34), P(0.36, 0.34, 34)], 1630 + k, 4, 12);
    return 80;
  }
  function bigFir(ctx, t, s, seed) { // a tall fir dressed for New Year: spiral garland, baubles, a glowing star
    G.rrect(ctx, -8, -20, 16, 22, 3, { fill: '#6B4A33', lw: 3, seed });
    const tiers = [[70, -14, 70], [56, -60, 64], [42, -102, 56], [28, -138, 50]];
    tiers.forEach(([w, y, hh], q) => G.poly(ctx, [[-w, y], [w, y], [0, y - hh]], { fill: q % 2 ? '#2F7A5A' : '#2A6E52', lw: 4, seed: seed + q }));
    for (const [a, b] of [[[-60, -24], [50, -64]], [[-46, -70], [38, -108]], [[-32, -112], [22, -146]]]) garland(ctx, [a, b], seed + 10, 6, 13);
    [[-30, -40, '#C8463D'], [30, -36, '#6FB6FF'], [-14, -84, '#FFD36E'], [18, -120, '#C8463D'], [0, -60, '#FF8AD8'], [-20, -128, '#7CE38B']].forEach(([dx, dy, c], q) => G.ellipse(ctx, dx, dy, 7, 7, { fill: c, lw: 2, seed: seed + 20 + q }));
    const tw = 1 + 0.15 * Math.sin(t * 6 + seed);
    glow(ctx, 0, -196, 40, '255,220,110', 0.6);
    G.star(ctx, 0, -196, 17 * tw, { fill: '#FFD36E', lw: 3 });
    presents(ctx, [[-36, 8, '#C8463D', '#FFD36E'], [30, 10, '#6FB6FF', '#FFFFFF'], [-4, 16, '#7CE38B', '#C8463D']], seed + 30);
  }
  function presents(ctx, list, seed) { list.forEach(([x, y, c, rib], q) => { G.rrect(ctx, x - 12, y - 20, 24, 20, 3, { fill: c, lw: 2.5, seed: seed + q }); G.line(ctx, [[x, y - 20], [x, y]], { color: rib, lw: 3.5, seed: seed + 10 + q }); }); }
  function carousel(ctx, t, x, y) { // a merry-go-round: a striped tent roof, poles and horses going round
    const c = [x, y + TH];
    G.ellipse(ctx, c[0], c[1], TW * 1.5, TH * 1.5, { fill: '#E9E2D6', lw: 2.5, seed: 1700 });
    ctx.save(); ctx.translate(c[0], c[1]); ctx.scale(K, K);
    for (let q = 0; q < 6; q++) { const a = t * 1.2 + q * Math.PI / 3, px = Math.cos(a) * 80, py = Math.sin(a) * 40, bob = Math.sin(t * 6 + q) * 6; if (py < 0) continue; G.line(ctx, [[px, py], [px, py - 130]], { color: '#FFD36E', lw: 3, seed: 1701 }); G.ellipse(ctx, px, py - 50 + bob, 20, 11, { fill: ['#FFFFFF', '#FFB3D1', '#BFE3FF'][q % 3], lw: 3, seed: 1702 + q }); G.ellipse(ctx, px + 16, py - 62 + bob, 8, 9, { fill: ['#FFFFFF', '#FFB3D1', '#BFE3FF'][q % 3], lw: 3, seed: 1703 + q }); }
    G.rrect(ctx, -10, -150, 20, 150, 4, { fill: '#C8463D', lw: 3, seed: 1710 });
    ctx.save(); ctx.beginPath(); ctx.moveTo(-104, -128); ctx.lineTo(0, -196); ctx.lineTo(104, -128); ctx.quadraticCurveTo(0, -100, -104, -128); ctx.closePath(); ctx.fillStyle = '#E0394F'; ctx.fill(); ctx.clip();
    ctx.fillStyle = '#FFFFFF'; for (let q = -5; q <= 5; q += 2) { ctx.beginPath(); ctx.moveTo(0, -196); ctx.lineTo(q * 21, -110); ctx.lineTo((q + 1) * 21, -110); ctx.closePath(); ctx.fill(); }
    ctx.restore();
    ctx.save(); ctx.beginPath(); ctx.moveTo(-104, -128); ctx.lineTo(0, -196); ctx.lineTo(104, -128); ctx.quadraticCurveTo(0, -100, -104, -128); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    garland(ctx, [[-104, -126], [0, -108], [104, -126]], 1720, 4, 14);
    G.star(ctx, 0, -204, 10, { fill: '#FFD36E', lw: 2 });
    for (let q = 0; q < 6; q++) { const a = t * 1.2 + q * Math.PI / 3, px = Math.cos(a) * 80, py = Math.sin(a) * 40, bob = Math.sin(t * 6 + q) * 6; if (py >= 0) continue; G.line(ctx, [[px, py], [px, py - 130]], { color: '#FFD36E', lw: 3, seed: 1701 }); G.ellipse(ctx, px, py - 50 + bob, 20, 11, { fill: '#FFFFFF', lw: 3, seed: 1730 + q }); }
    ctx.restore();
  }
  function arch(ctx, t, i, j) { // a glowing arch of lights over the road
    const ax = S.roadAxis(i, j) === 'i' ? 'i' : 'j';
    const a = ax === 'i' ? isoF(i, j - 0.55) : isoF(i - 0.55, j), b = ax === 'i' ? isoF(i, j + 0.55) : isoF(i + 0.55, j);
    const hgt = 34;
    G.line(ctx, [a, [a[0], a[1] - hgt]], { color: '#2A2D40', lw: 2, seed: 1800 });
    G.line(ctx, [b, [b[0], b[1] - hgt]], { color: '#2A2D40', lw: 2, seed: 1801 });
    const pts = []; for (let q = 0; q <= 10; q++) { const u = q / 10; pts.push([lerp(a[0], b[0], u), lerp(a[1], b[1], u) - hgt - Math.sin(Math.PI * u) * 12]); }
    G.line(ctx, pts, { color: '#2A3A2A', lw: 1.5, seed: 1802 });
    pts.forEach(([px, py], q) => bulb(ctx, px, py, 2.6, q + i + j));
    G.star(ctx, pts[5][0], pts[5][1] - 5, 4, { fill: '#FFD36E', lw: 1 });
  }
  function rail(ctx, i, j, side) { // a bridge railing with little lanterns
    const ax = S.roadAxis(i, j);
    const a = ax === 'i' ? isoF(i - 0.5, j + side * 0.5) : isoF(i + side * 0.5, j - 0.5), b = ax === 'i' ? isoF(i + 0.5, j + side * 0.5) : isoF(i + side * 0.5, j + 0.5);
    G.line(ctx, [[a[0], a[1] - 7], [b[0], b[1] - 7]], { color: '#5A3A28', lw: 2.5, seed: 1900 });
    for (const p of [a, b]) G.line(ctx, [p, [p[0], p[1] - 9]], { color: '#5A3A28', lw: 2.5, seed: 1901 });
    if ((i + j) % 2 === 0) { const m2 = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 12]; glow(ctx, m2[0], m2[1], 12, '255,210,120', 0.6); G.ellipse(ctx, m2[0], m2[1], 2.5, 2.5, { fill: '#FFE7A8', lw: 1, seed: 1902 }); }
  }

  const scaledAt = (ctx, x, y, s, fn) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); fn(); ctx.restore(); };

  // ---------- houses: helpers in the lot's own space (u along i, v along j, z up), design size ----------
  const FS = 1.28;
  const P = (u, v, z = 0) => [(u - v) * TW0 * FS, (u + v) * TH0 * FS - z];
  const quad = (a, b, c, d) => [a, b, c, d];
  const LIT = '#FFD36E', DARK = '#3A3550', INK = '#2A2320';
  const lerpP = (a, b, u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  function glow(ctx, cx, cy, r, col = '255,210,120', a = 0.5) { const g = ctx.createRadialGradient(cx, cy, 2, cx, cy, r); g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(cx - r, cy - r, r * 2, r * 2); }
  function win(ctx, pts, lit, seed, cross = true, litCol = LIT) {
    if (lit) { const [cx, cy] = pts.reduce((s, p) => [s[0] + p[0] / pts.length, s[1] + p[1] / pts.length], [0, 0]); glow(ctx, cx, cy, 34, litCol === LIT ? '255,210,120' : '150,255,120'); }
    G.poly(ctx, pts, { fill: lit ? litCol : DARK, lw: 3, seed });
    if (cross && pts.length === 4) {
      const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      G.line(ctx, [mid(pts[0], pts[1]), mid(pts[2], pts[3])], { color: '#5B3A2E', lw: 2.5, seed: seed + 1 });
      G.line(ctx, [mid(pts[1], pts[2]), mid(pts[3], pts[0])], { color: '#5B3A2E', lw: 2.5, seed: seed + 2 });
    }
  }
  const winL = (ctx, u0, u1, z0, z1, v, lit, seed, cross, col) => win(ctx, quad(P(u0, v, z0), P(u1, v, z0), P(u1, v, z1), P(u0, v, z1)), lit, seed, cross, col);
  const winR = (ctx, v0, v1, z0, z1, u, lit, seed, cross, col) => win(ctx, quad(P(u, v0, z0), P(u, v1, z0), P(u, v1, z1), P(u, v0, z1)), lit, seed, cross, col);
  function rwin(ctx, x, y, r, lit, seed, col = LIT) {
    if (lit) glow(ctx, x, y, r * 3, col === LIT ? '255,210,120' : '150,255,120');
    G.ellipse(ctx, x, y, r, r, { fill: lit ? col : DARK, lw: 3, seed });
  }
  function door(ctx, x, y, w, h, col, seed) {
    ctx.save(); ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x - w / 2, y - h + w / 2); ctx.arc(x, y - h + w / 2, w / 2, Math.PI, 0); ctx.lineTo(x + w / 2, y); ctx.closePath();
    ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
    G.ellipse(ctx, x + w * 0.25, y - h * 0.45, 2.2, 2.2, { fill: '#FFD36E', lw: 0, seed: seed + 1 });
  }
  function box(ctx, u0, u1, v0, v1, z0, z1, cL, cR, cT, seed, hatch) {
    G.poly(ctx, quad(P(u0, v1, z0), P(u1, v1, z0), P(u1, v1, z1), P(u0, v1, z1)), { fill: cL, lw: 4, seed, hatch });
    G.poly(ctx, quad(P(u1, v1, z0), P(u1, v0, z0), P(u1, v0, z1), P(u1, v1, z1)), { fill: cR, lw: 4, seed: seed + 1, hatch });
    if (cT) G.poly(ctx, quad(P(u0, v0, z1), P(u1, v0, z1), P(u1, v1, z1), P(u0, v1, z1)), { fill: cT, lw: 4, seed: seed + 2 });
  }
  // gable roof, ridge along u; returns the eave line for a garland
  function gable(ctx, u0, u1, v0, v1, h, rh, roof, gableCol, seed, e = 0.07, snow = true) {
    G.poly(ctx, quad(P(u0 - e, v0 - e, h), P(u1 + e, v0 - e, h), P(u1 + e, 0, h + rh), P(u0 - e, 0, h + rh)), { fill: G.tint(roof, -0.25), lw: 4, seed });
    G.poly(ctx, [P(u1, v1, h), P(u1, v0, h), P(u1, 0, h + rh)], { fill: gableCol, lw: 4, seed: seed + 1 });
    G.poly(ctx, quad(P(u0 - e, v1 + e, h - 4), P(u1 + e, v1 + e, h - 4), P(u1 + e, 0, h + rh), P(u0 - e, 0, h + rh)), { fill: roof, lw: 4, seed: seed + 2, hatch: { color: 'rgba(0,0,0,0.15)', gap: 9, angle: 0.3 } });
    if (snow) G.poly(ctx, quad(lerpP(P(u0 - e, v1 + e, h - 4), P(u0 - e, 0, h + rh), 0.5), lerpP(P(u1 + e, v1 + e, h - 4), P(u1 + e, 0, h + rh), 0.5), P(u1 + e, 0, h + rh), P(u0 - e, 0, h + rh)), { fill: '#FFFFFF', lw: 3, seed: seed + 3 });
    return [P(u0 - e, v1 + e, h - 2), P(u1 + e, v1 + e, h - 2), P(u1 + e, 0, h + rh)];
  }
  function cyl(ctx, cx, cy, r, h, fill, seed, ry = 0.5) {
    ctx.save();
    ctx.beginPath(); ctx.moveTo(cx - r, cy - h); ctx.lineTo(cx - r, cy); ctx.ellipse(cx, cy, r, r * ry, 0, Math.PI, 0, true); ctx.lineTo(cx + r, cy - h); ctx.closePath();
    ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(cx, cy - h, r, r * ry, 0, 0, Math.PI * 2); ctx.fillStyle = G.tint(fill, 0.25); ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  function icing(ctx, pts, seed, col = '#FFFFFF') {
    G.line(ctx, pts, { color: col, lw: 7, seed });
    for (let s2 = 0; s2 < pts.length - 1; s2++) for (let q = 1; q < 5; q++) { const [px, py] = lerpP(pts[s2], pts[s2 + 1], q / 5); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(px, py + 5, 4, 0, Math.PI); ctx.fill(); }
  }
  function drips(ctx, cx, cy, r, ry, col, seed) { // icing drips around a cake tier rim
    for (let q = 0; q < 9; q++) { const an = (q + 0.5) / 9 * Math.PI, x = cx + Math.cos(an) * r * 0.97, y = cy + Math.sin(an) * r * ry; const L = 6 + U.hash(seed, q) * 10; G.rrect(ctx, x - 4, y - 3, 8, L, 4, { fill: col, lw: 0, seed: seed + q }); }
  }
  const sparkle = (ctx, x, y, r, ph) => { const s = r * (0.5 + 0.5 * Math.abs(Math.sin(ph))); ctx.save(); ctx.fillStyle = '#FFFFFF'; ctx.beginPath(); ctx.moveTo(x, y - s); ctx.lineTo(x + s * 0.25, y - s * 0.25); ctx.lineTo(x + s, y); ctx.lineTo(x + s * 0.25, y + s * 0.25); ctx.lineTo(x, y + s); ctx.lineTo(x - s * 0.25, y + s * 0.25); ctx.lineTo(x - s, y); ctx.lineTo(x - s * 0.25, y - s * 0.25); ctx.closePath(); ctx.fill(); ctx.restore(); };
  function heartPath(ctx, x, y, s) { ctx.beginPath(); ctx.moveTo(x, y + s * 0.9); ctx.bezierCurveTo(x - s * 1.4, y - s * 0.1, x - s * 0.9, y - s * 1.25, x, y - s * 0.55); ctx.bezierCurveTo(x + s * 0.9, y - s * 1.25, x + s * 1.4, y - s * 0.1, x, y + s * 0.9); ctx.closePath(); }
  const fillStroke = (ctx, fill, lw = 4) => { ctx.fillStyle = fill; ctx.fill(); ctx.lineWidth = lw; ctx.strokeStyle = INK; ctx.stroke(); };
  const shadowE = (ctx, rx, seed) => G.ellipse(ctx, 0, 6, rx, rx * 0.45, { fill: 'rgba(30,40,80,0.25)', lw: 0, seed });

  // ---------- every resident's own house ----------
  const D = {
    // ===== from episodes 1-2 =====
    cottage(ctx, t, k, lit) {
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 50;
      box(ctx, U0, U1, V0, V1, 0, h, '#C9643F', '#E08359', null, 2000 + k, { color: 'rgba(0,0,0,0.12)', gap: 8 });
      G.poly(ctx, quad(P(-0.1, V1, 0), P(0.06, V1, 0), P(0.06, V1, 32), P(-0.1, V1, 32)), { fill: '#6B4A33', lw: 3, seed: 2002 + k });
      winL(ctx, 0.14, 0.27, 14, 34, V1, lit, 2003 + k);
      for (const [a, b] of [[0.18, 0.04], [-0.04, -0.18]]) winR(ctx, a, b, 14, 34, U1, lit, 2010 + k);
      const g = gable(ctx, U0, U1, V0, V1, h, 48, '#5B3A5E', '#E08359', 2020 + k);
      return { garland: g, top: 120, smoke: P(-0.16, -0.12, 112) };
    },
    igloo(ctx, t, k, lit) {
      const A = TW0 * 0.7, B = TH0 * 0.7, rx = A * 1.15, ry = B * 1.15, h = 78;
      ctx.save();
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI); ctx.ellipse(0, 0, rx, h, 0, Math.PI, Math.PI * 2); ctx.closePath();
      ctx.fillStyle = '#F4FAFF'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
      ctx.strokeStyle = '#A9C1DE'; ctx.lineWidth = 3;
      for (const f of [0.35, 0.65]) { ctx.beginPath(); ctx.ellipse(0, -h * f + 6, rx * Math.sqrt(1 - f * f), ry * 0.8, 0, 0, Math.PI); ctx.stroke(); }
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(-A * 0.25, B * 0.75, 30, 34, 0, Math.PI, Math.PI * 2); ctx.lineTo(-A * 0.25 + 30, B * 0.75 + 6); ctx.lineTo(-A * 0.25 - 30, B * 0.75 + 6); ctx.closePath(); fillStroke(ctx, '#E8F1FB'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(-A * 0.25, B * 0.75 + 4, 17, 24, 0, Math.PI, Math.PI * 2); ctx.closePath(); fillStroke(ctx, lit ? LIT : DARK, 3); ctx.restore();
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = Math.PI + (q / 8) * Math.PI; return [Math.cos(an) * rx * 0.92, Math.sin(an) * h * 0.55 + 2]; }), sag: 3, top: 95 };
    },
    gingerbread(ctx, t, k, lit) {
      const U0 = -0.3, U1 = 0.3, V0 = -0.3, V1 = 0.3, h = 88, rh = 52, e = 0.06;
      box(ctx, U0, U1, V0, V1, 0, h, '#D9789E', '#F2A2C2', null, 2100 + k);
      icing(ctx, [P(U0, V1, 44), P(U1, V1, 44), P(U1, V0, 44)], 2102 + k);
      G.poly(ctx, quad(P(-0.2, V1, 0), P(-0.06, V1, 0), P(-0.06, V1, 34), P(-0.2, V1, 34)), { fill: '#FFFFFF', lw: 3, seed: 2103 + k });
      winL(ctx, 0.02, 0.16, 12, 32, V1, lit, 2104 + k);
      for (const [a, b] of [[-0.22, -0.08], [0.04, 0.18]]) winL(ctx, a, b, 54, 76, V1, lit, 2105 + k);
      for (const z of [12, 54]) for (const [a, b] of [[0.2, 0.06], [-0.04, -0.18]]) winR(ctx, a, b, z, z + 22, U1, lit, 2110 + k + z);
      G.poly(ctx, quad(P(U0 - e, V0 - e, h), P(U0 - e, V1 + e, h), P(0, V1 + e, h + rh), P(0, V0 - e, h + rh)), { fill: '#6E3A5E', lw: 4, seed: 2120 + k });
      G.poly(ctx, [P(U0, V1, h), P(U1, V1, h), P(0, V1, h + rh)], { fill: '#D9789E', lw: 4, seed: 2121 + k });
      G.poly(ctx, quad(P(U1 + e, V0 - e, h), P(U1 + e, V1 + e, h), P(0, V1 + e, h + rh), P(0, V0 - e, h + rh)), { fill: '#8E4A78', lw: 4, seed: 2122 + k });
      icing(ctx, [P(U0 - e, V1 + e, h), P(0, V1 + e, h + rh), P(U1 + e, V1 + e, h)], 2123 + k);
      const [tx, ty] = P(U1, V0 + 0.06, 0);
      cyl(ctx, tx, ty, 17, 104, '#F7B8D3', 2124 + k);
      rwin(ctx, tx, ty - 74, 6, lit, 2125 + k); rwin(ctx, tx, ty - 38, 6, lit, 2126 + k);
      G.poly(ctx, [[tx - 23, ty - 102], [tx + 23, ty - 102], [tx, ty - 158]], { fill: '#7A3E78', lw: 4, seed: 2127 + k });
      return { garland: [P(U0 - e, V1 + e, h + 2), P(0, V1 + e, h + rh + 2), P(U1 + e, V1 + e, h + 2)], sag: 5, top: 165 };
    },
    mushroom(ctx, t, k, lit, cap = '#D94F8C', stem = '#FBD3E4', dots = '#FFFFFF') {
      const r = 34, h = 50;
      cyl(ctx, 0, 0, r, h, stem, 2200 + k);
      door(ctx, -8, 12, 22, 30, '#8E5A3A', 2201 + k);
      rwin(ctx, 20, -26, 8, lit, 2202 + k); rwin(ctx, -26, -30, 8, lit, 2203 + k);
      const capY = -h + 4;
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, capY, 58, 54, 0, Math.PI, 0); ctx.ellipse(0, capY, 58, 16, 0, 0, Math.PI); ctx.closePath();
      fillStroke(ctx, cap); ctx.clip();
      for (const [dx, dy, rr] of [[-30, -18, 9], [6, -36, 11], [30, -12, 8], [-8, -8, 7], [22, -40, 6], [-36, -38, 6]]) { ctx.fillStyle = dots; ctx.beginPath(); ctx.arc(dx, capY + dy, rr, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.ellipse(0, capY - 46, 30, 10, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      [[-40, 10, '#FF5A5A'], [-30, 18, '#FFD36E'], [34, 12, '#6FB6FF'], [24, 20, '#FF8AD8']].forEach(([dx, dy, c], i) => G.ellipse(ctx, dx, dy, 5, 5, { fill: c, lw: 2, seed: 2210 + i }));
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = (q / 8) * Math.PI; return [Math.cos(an) * 56, capY + Math.sin(an) * 15]; }), sag: 2, top: 112 };
    },
    aframe(ctx, t, k, lit) {
      const U0 = -0.32, U1 = 0.3, V0 = -0.32, V1 = 0.32, H2 = 96;
      G.poly(ctx, quad(P(U0, V0, 0), P(U1, V0, 0), P(U1, 0, H2), P(U0, 0, H2)), { fill: '#4A2E22', lw: 4, seed: 2301 + k });
      const g0 = P(U1, V1, 0), g1 = P(U1, V0, 0), g2 = P(U1, 0, H2);
      G.poly(ctx, [g0, g1, g2], { fill: '#B97A4A', lw: 4, seed: 2303 + k, hatch: { color: 'rgba(80,40,10,0.3)', gap: 8, angle: 1.57 } });
      const c = [(g0[0] + g1[0] + g2[0]) / 3, (g0[1] + g1[1] + g2[1]) / 3];
      win(ctx, [g0, g1, g2].map((p) => lerpP(c, p, 0.62)), lit, 2304 + k, false);
      G.poly(ctx, quad(P(U0, V1 + 0.02, 0), P(U1 + 0.02, V1 + 0.02, 0), P(U1 + 0.02, 0, H2 + 4), P(U0, 0, H2 + 4)), { fill: '#6B4430', lw: 4, seed: 2307 + k, hatch: { color: 'rgba(0,0,0,0.2)', gap: 8, angle: 0.2 } });
      G.poly(ctx, quad(lerpP(P(U0, V1 + 0.02, 0), P(U0, 0, H2 + 4), 0.45), lerpP(P(U1 + 0.02, V1 + 0.02, 0), P(U1 + 0.02, 0, H2 + 4), 0.45), P(U1 + 0.02, 0, H2 + 4), P(U0, 0, H2 + 4)), { fill: '#FFFFFF', lw: 3, seed: 2308 + k });
      return { garland: [P(U1 + 0.02, V1 + 0.02, 6), P(U1 + 0.02, 0, H2 + 4), P(U1 + 0.02, V0 - 0.02, 6)], sag: 4, top: 125 };
    },
    modern(ctx, t, k, lit) {
      const U0 = -0.32, U1 = 0.32, V0 = -0.3, V1 = 0.3, h1 = 46, h2 = 92, US = 0.08;
      box(ctx, U0, U1, V0, V1, 0, h1, '#4E9E7C', '#73C29C', '#F4FAFF', 2400 + k);
      winL(ctx, -0.1, 0.26, 10, 36, V1, lit, 2403 + k); winR(ctx, 0.24, -0.24, 10, 36, U1, lit, 2404 + k);
      box(ctx, U0, US, V0, V1, h1, h2, '#E9EEF3', '#FFFFFF', '#F4FAFF', 2406 + k);
      winL(ctx, -0.28, 0.04, 54, 84, V1, lit, 2408 + k); winR(ctx, 0.22, -0.22, 54, 84, US, lit, 2409 + k);
      return { garland: [P(U0, V1, h2), P(US, V1, h2), P(US, V0, h2)], sag: 5, top: 112 };
    },

    // ===== episode 3: ordered houses =====
    zombie(ctx, t, k, lit) { // a boarded-up house in a zombie apocalypse: green glow, planks, a hand from the snow
      const U0 = -0.32, U1 = 0.32, V0 = -0.28, V1 = 0.28, h = 54, GR = '#9CFF7A';
      if (lit) { ctx.save(); ctx.globalAlpha = 0.35 + 0.1 * Math.sin(t * 3); glow(ctx, 0, -20, 110, '120,255,120', 0.45); ctx.restore(); }
      box(ctx, U0, U1, V0, V1, 0, h, '#6F7D69', '#8D9C84', null, 4000 + k, { color: 'rgba(0,0,0,0.18)', gap: 7 });
      winL(ctx, -0.22, -0.06, 14, 36, V1, lit, 4002 + k, false, GR); winL(ctx, 0.08, 0.24, 14, 36, V1, lit, 4003 + k, false, GR);
      winR(ctx, 0.18, -0.02, 14, 36, U1, lit, 4004 + k, false, GR);
      for (const [a, b] of [[-0.24, -0.04], [0.06, 0.26]]) { G.line(ctx, [P(a, V1, 16), P(b, V1, 34)], { color: '#8A5A33', lw: 6, seed: 4005 + k }); G.line(ctx, [P(a, V1, 34), P(b, V1, 18)], { color: '#7A4A28', lw: 6, seed: 4006 + k }); }
      G.line(ctx, [P(U1, 0.2, 20), P(U1, -0.04, 30)], { color: '#8A5A33', lw: 6, seed: 4007 + k });
      const g = gable(ctx, U0, U1, V0, V1, h, 44, '#3E3E48', '#8D9C84', 4010 + k, 0.07, false);
      G.ellipse(ctx, ...P(-0.05, 0.12, h + 26), 8, 5, { fill: '#15151C', lw: 2, seed: 4015 + k }); // hole in the roof
      // broken fence and a hand reaching out of the snow
      for (let q = 0; q < 5; q++) { const [x, y] = P(-0.42 + q * 0.2, 0.46, 0); G.line(ctx, [[x, y], [x + (q % 2 ? 4 : -3), y - 22 + (q % 3) * 4]], { color: '#5A4632', lw: 4, seed: 4020 + q }); }
      const [hx, hy] = P(0.42, 0.2, 0), up = 4 * Math.sin(t * 5);
      G.poly(ctx, [[hx - 5, hy], [hx + 5, hy], [hx + 6, hy - 16 - up], [hx - 6, hy - 16 - up]], { fill: '#7FBF6A', lw: 3, seed: 4030 + k });
      for (let f = 0; f < 4; f++) G.line(ctx, [[hx - 5 + f * 3.4, hy - 16 - up], [hx - 6 + f * 3.8, hy - 26 - up - (f === 1 || f === 2 ? 3 : 0)]], { color: '#7FBF6A', lw: 3, seed: 4031 + f });
      ctx.save(); ctx.globalAlpha = 0.25; for (let q = 0; q < 4; q++) G.ellipse(ctx, -60 + q * 40 + 8 * Math.sin(t + q), 8 + (q % 2) * 6, 30, 9, { fill: '#9CFF7A', lw: 0, seed: 4040 + q }); ctx.restore();
      return { garland: null, top: 112 };
    },
    izba(ctx, t, k, lit) { // Russian log cabin: logs, carved white window frames, a red roof
      const U0 = -0.34, U1 = 0.34, V0 = -0.3, V1 = 0.3, h = 54;
      box(ctx, U0, U1, V0, V1, 0, h, '#A8692F', '#C9853F', null, 4100 + k, { color: 'rgba(70,35,10,0.45)', gap: 6, angle: 0.47 });
      for (let z = 4; z < h; z += 9) for (const [u, v] of [[U1, V1], [U0, V1], [U1, V0]]) G.ellipse(ctx, ...P(u, v, z), 4, 4, { fill: '#E0B07A', lw: 2, seed: 4101 + z });
      const frame = (pts) => { G.poly(ctx, pts.map((p, i) => [p[0] + (i === 0 || i === 3 ? -4 : 4), p[1] + (i < 2 ? 4 : -4)]), { fill: '#FFFFFF', lw: 3, seed: 4102 + k }); };
      frame(quad(P(-0.22, V1, 14), P(-0.06, V1, 14), P(-0.06, V1, 38), P(-0.22, V1, 38))); winL(ctx, -0.22, -0.06, 14, 38, V1, lit, 4103 + k);
      frame(quad(P(0.08, V1, 14), P(0.24, V1, 14), P(0.24, V1, 38), P(0.08, V1, 38))); winL(ctx, 0.08, 0.24, 14, 38, V1, lit, 4104 + k);
      G.poly(ctx, [P(-0.25, V1, 40), P(-0.03, V1, 40), P(-0.14, V1, 50)], { fill: '#FFFFFF', lw: 3, seed: 4105 + k });
      G.poly(ctx, [P(0.05, V1, 40), P(0.27, V1, 40), P(0.16, V1, 50)], { fill: '#FFFFFF', lw: 3, seed: 4106 + k });
      winR(ctx, 0.12, -0.12, 14, 38, U1, lit, 4107 + k);
      const g = gable(ctx, U0, U1, V0, V1, h, 50, '#A8382E', '#C9853F', 4110 + k);
      G.rrect(ctx, P(-0.16, -0.12, 0)[0] - 7, P(-0.16, -0.12, h + 66)[1], 15, 30, 2, { fill: '#9C4A3A', lw: 3, seed: 4115 + k });
      return { garland: g, top: 125, smoke: P(-0.16, -0.12, h + 66) };
    },
    cakeTiers(ctx, t, k, lit) { // a three-tier birthday cake with candles and a cherry
      cyl(ctx, 0, 0, 62, 36, '#F7A8C8', 4200 + k); drips(ctx, 0, -36, 62, 0.5, '#FFFFFF', 4201 + k);
      door(ctx, -10, 26, 22, 30, '#B8432F', 4202 + k); rwin(ctx, 30, 2, 8, lit, 4203 + k); rwin(ctx, -42, 0, 7, lit, 4204 + k);
      cyl(ctx, 0, -36, 44, 30, '#FFF4F8', 4205 + k); drips(ctx, 0, -66, 44, 0.5, '#F7A8C8', 4206 + k);
      rwin(ctx, -16, -48, 7, lit, 4207 + k); rwin(ctx, 18, -46, 7, lit, 4208 + k);
      cyl(ctx, 0, -66, 28, 24, '#F7A8C8', 4209 + k); drips(ctx, 0, -90, 28, 0.5, '#FFFFFF', 4210 + k);
      for (const dx of [-14, 0, 14]) {
        G.rrect(ctx, dx - 3, -112 - (dx === 0 ? 6 : 0), 6, 20, 2, { fill: ['#6FB6FF', '#FFD36E', '#7CE38B'][(dx / 14 + 1) | 0], lw: 2, seed: 4211 + dx });
        const fy = -118 - (dx === 0 ? 6 : 0);
        if (lit) glow(ctx, dx, fy, 14, '255,200,90', 0.6);
        G.ellipse(ctx, dx, fy, 3.5, 6 + Math.sin(t * 9 + dx), { fill: '#FFB347', lw: 0, seed: 4215 + dx });
      }
      G.ellipse(ctx, 22, -96, 7, 7, { fill: '#D9263A', lw: 2.5, seed: 4220 + k });
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = (q / 8) * Math.PI; return [Math.cos(an) * 60, -18 + Math.sin(an) * 30]; }), sag: 2, top: 140 };
    },
    gingerBrown(ctx, t, k, lit) { // classic gingerbread house: brown biscuit walls, icing, gumdrops, candy canes
      const U0 = -0.32, U1 = 0.32, V0 = -0.28, V1 = 0.28, h = 52;
      box(ctx, U0, U1, V0, V1, 0, h, '#A0612E', '#BC7A3E', null, 4300 + k);
      icing(ctx, [P(U0, V1, h - 2), P(U1, V1, h - 2), P(U1, V0, h - 2)], 4301 + k);
      icing(ctx, [P(U0, V1, 4), P(U1, V1, 4), P(U1, V0, 4)], 4302 + k);
      G.poly(ctx, quad(P(-0.08, V1, 0), P(0.08, V1, 0), P(0.08, V1, 32), P(-0.08, V1, 32)), { fill: '#7A3E1E', lw: 3, seed: 4303 + k });
      winL(ctx, -0.27, -0.14, 16, 34, V1, lit, 4304 + k); winL(ctx, 0.14, 0.27, 16, 34, V1, lit, 4305 + k); winR(ctx, 0.14, -0.14, 16, 36, U1, lit, 4306 + k);
      const g = gable(ctx, U0, U1, V0, V1, h, 46, '#8A4F24', '#BC7A3E', 4310 + k, 0.08, true);
      icing(ctx, [P(U0 - 0.08, V1 + 0.08, h - 4), P(U1 + 0.08, V1 + 0.08, h - 4)], 4315 + k);
      [0, 1, 2, 3, 4].forEach((q) => G.ellipse(ctx, ...P(-0.32 + q * 0.16, 0.2, h + 14), 6, 6, { fill: ['#FF5A5A', '#7CE38B', '#FFD36E', '#6FB6FF', '#FF8AD8'][q], lw: 2, seed: 4320 + q }));
      for (const u of [-0.16, 0.16]) { const [x, y] = P(u, V1 + 0.16, 0); G.line(ctx, [[x, y], [x, y - 30], [x + 8, y - 36], [x + 14, y - 30]], { color: '#FFFFFF', lw: 6, seed: 4330 + u * 10 }); G.line(ctx, [[x, y - 6], [x, y - 12]], { color: '#E0394F', lw: 6, seed: 4331 }); G.line(ctx, [[x, y - 20], [x, y - 26]], { color: '#E0394F', lw: 6, seed: 4332 }); }
      return { garland: null, top: 120 };
    },
    dollhouse(ctx, t, k, lit) { // pink dream mansion: white columns, balcony, heart window
      const U0 = -0.36, U1 = 0.36, V0 = -0.3, V1 = 0.3, h = 84;
      box(ctx, U0, U1, V0, V1, 0, h, '#FF6FAE', '#FF9CCB', '#FFD1E6', 4400 + k);
      for (const z of [8, 48]) for (const [a, b] of [[-0.3, -0.18], [0.18, 0.3]]) winL(ctx, a, b, z, z + 26, V1, lit, 4401 + k + z);
      for (const z of [8, 48]) winR(ctx, 0.16, -0.16, z, z + 26, U1, lit, 4402 + k + z);
      for (const u of [-0.12, -0.04, 0.04, 0.12]) { const [x, y] = P(u, V1 + 0.06, 0); G.rrect(ctx, x - 3.5, y - 76, 7, 76, 2, { fill: '#FFFFFF', lw: 2.5, seed: 4410 + u * 100 }); }
      G.poly(ctx, quad(P(-0.16, V1 + 0.1, 76), P(0.16, V1 + 0.1, 76), P(0.16, V1 + 0.1, 86), P(-0.16, V1 + 0.1, 86)), { fill: '#FFFFFF', lw: 3, seed: 4415 + k });
      door(ctx, ...P(0, V1, 0), 16, 30, '#FF3D8B', 4416 + k);
      const [hx, hy] = P(0, V1, 112); heartPath(ctx, hx, hy, 18); fillStroke(ctx, '#FF6FAE');
      if (lit) glow(ctx, hx, hy, 40, '255,120,180', 0.5);
      heartPath(ctx, hx, hy, 10); fillStroke(ctx, lit ? '#FFE0EF' : DARK, 3);
      for (let q = 0; q < 6; q++) { const [x, y] = P(U0 + q * 0.144, V1, h); G.rrect(ctx, x - 4, y - 10, 8, 10, 2, { fill: '#FFFFFF', lw: 2, seed: 4420 + q }); }
      return { garland: [P(U0, V1, h + 6), P(U1, V1, h + 6), P(U1, V0, h + 6)], sag: 4, top: 145 };
    },
    bakery(ctx, t, k, lit) { // pastry shop: striped awning, shop window, a giant cupcake on the roof
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 58;
      box(ctx, U0, U1, V0, V1, 0, h, '#F1DCC0', '#FFEFD8', '#FFFFFF', 4500 + k);
      winL(ctx, -0.3, 0.06, 6, 34, V1, lit, 4501 + k, false); door(ctx, ...P(0.18, V1, 0), 16, 30, '#7A3E78', 4502 + k);
      winR(ctx, 0.18, -0.18, 8, 34, U1, lit, 4503 + k, false);
      for (let q = 0; q < 8; q++) G.poly(ctx, quad(P(U0 + q * 0.085, V1, 40), P(U0 + (q + 1) * 0.085, V1, 40), P(U0 + (q + 1) * 0.085, V1 + 0.16, 30), P(U0 + q * 0.085, V1 + 0.16, 30)), { fill: q % 2 ? '#FFFFFF' : '#E0394F', lw: 2, seed: 4510 + q });
      G.poly(ctx, quad(P(-0.26, V1, 44), P(0.26, V1, 44), P(0.26, V1, 56), P(-0.26, V1, 56)), { fill: '#7A3E78', lw: 2.5, seed: 4520 + k });
      G.decor(() => { const [x, y] = P(0, V1, 50); ctx.save(); ctx.translate(x, y); ctx.transform(1, -0.5, 0, 1, 0, 0); G.text(ctx, 'Кондитерская', 0, 4, { size: 13, fam: FONT, color: '#FFE7A8', align: 'center', boil: 0 }); ctx.restore(); });
      const [cx, cy] = P(0, 0, h);
      G.poly(ctx, [[cx - 26, cy - 4], [cx + 26, cy - 4], [cx + 20, cy - 34], [cx - 20, cy - 34]], { fill: '#6FB6FF', lw: 3, seed: 4530 + k, hatch: { color: 'rgba(0,0,0,0.15)', gap: 6, angle: 1.57 } });
      for (const [dy, rx] of [[-40, 30], [-56, 24], [-70, 16]]) G.ellipse(ctx, cx, cy + dy, rx, 11, { fill: '#FFC2DD', lw: 3, seed: 4531 + dy });
      G.ellipse(ctx, cx + 3, cy - 84, 7, 7, { fill: '#D9263A', lw: 2.5, seed: 4535 + k });
      return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 4, top: 155 };
    },
    fairy(ctx, t, k, lit) { // a fairy tower: lilac walls, glittering wings, sparkles
      const flap = Math.sin(t * 6) * 0.12;
      ctx.save(); ctx.globalAlpha = 0.65;
      for (const sd of [-1, 1]) for (const [dy, sz, col] of [[-82, 46, '#8FE3FF'], [-48, 32, '#FFB0E8']]) {
        ctx.save(); ctx.translate(sd * 12, dy); ctx.scale(sd * (1 - Math.abs(flap)), 1); ctx.rotate(-0.4 + flap);
        ctx.beginPath(); ctx.ellipse(sz * 0.8, 0, sz, sz * 0.55, -0.3, 0, Math.PI * 2); fillStroke(ctx, col, 3); ctx.restore();
      }
      ctx.restore();
      cyl(ctx, 0, 0, 30, 100, '#C9A6FF', 4600 + k);
      door(ctx, 0, 14, 20, 32, '#FF5AC8', 4601 + k);
      rwin(ctx, -10, -52, 7, lit, 4602 + k); rwin(ctx, 12, -78, 7, lit, 4603 + k);
      G.poly(ctx, [[-40, -98], [40, -98], [0, -170]], { fill: '#FF5AC8', lw: 4, seed: 4604 + k });
      G.star(ctx, 0, -176, 9, { fill: '#FFD36E' });
      for (let q = 0; q < 7; q++) sparkle(ctx, -70 + U.hash(q, 4605) * 140, -20 - U.hash(q, 4606) * 160, 7, t * 5 + q);
      [[-34, 12, '#FF8AD8'], [30, 10, '#8FE3FF'], [-22, 20, '#FFD36E']].forEach(([dx, dy, c], i) => G.ellipse(ctx, dx, dy, 5, 5, { fill: c, lw: 2, seed: 4610 + i }));
      return { garland: [[-30, -96], [30, -96]], sag: 6, top: 185 };
    },
    burger(ctx, t, k, lit) { // a burger: bun, patty, cheese, lettuce, sesame; windows in the bun
      cyl(ctx, 0, 0, 60, 20, '#D9963F', 4700 + k);
      door(ctx, 0, 14, 20, 24, '#6B3A22', 4701 + k);
      cyl(ctx, 0, -20, 64, 14, '#6B3A22', 4702 + k);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-66, -34); for (let q = 0; q <= 8; q++) ctx.lineTo(-66 + q * 16.5, -34 + (q % 2 ? 14 : 4)); ctx.lineTo(66, -34); ctx.closePath(); fillStroke(ctx, '#FFC93C', 3); ctx.restore();
      ctx.save(); ctx.beginPath(); for (let q = 0; q <= 16; q++) ctx.lineTo(-68 + q * 8.5, -38 + (q % 2 ? 6 : -2)); ctx.lineTo(60, -46); ctx.lineTo(-60, -46); ctx.closePath(); fillStroke(ctx, '#5FBF4A', 3); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -44, 62, 60, 0, Math.PI, 0); ctx.ellipse(0, -44, 62, 14, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#E8A85E'); ctx.restore();
      for (let q = 0; q < 10; q++) G.ellipse(ctx, -40 + U.hash(q, 4703) * 80, -70 - U.hash(q, 4704) * 26, 3.5, 2, { fill: '#FFF6DC', lw: 0, seed: 4705 + q });
      rwin(ctx, -26, -60, 9, lit, 4710 + k); rwin(ctx, 24, -62, 9, lit, 4711 + k);
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = (q / 8) * Math.PI; return [Math.cos(an) * 60, -44 + Math.sin(an) * 14]; }), sag: 2, top: 125 };
    },
    goggle(ctx, t, k, lit) { // a yellow capsule house with one big goggle window and denim overalls
      ctx.save(); ctx.beginPath(); ctx.roundRect(-46, -128, 92, 128, [46, 46, 14, 14]); fillStroke(ctx, '#FFD83D'); ctx.clip();
      ctx.fillStyle = '#3F6EAE'; ctx.fillRect(-60, -44, 120, 60);
      ctx.fillRect(-26, -62, 52, 20);
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.roundRect(-46, -128, 92, 128, [46, 46, 14, 14]); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
      G.line(ctx, [[-26, -62], [-40, -84]], { color: '#3F6EAE', lw: 6, seed: 4801 }); G.line(ctx, [[26, -62], [40, -84]], { color: '#3F6EAE', lw: 6, seed: 4802 });
      G.rrect(ctx, -48, -94, 96, 12, 3, { fill: '#2A2320', lw: 0, seed: 4803 + k });
      G.ellipse(ctx, 0, -88, 25, 25, { fill: '#BFC8D6', lw: 4, seed: 4804 + k });
      rwin(ctx, 0, -88, 16, lit, 4805 + k);
      if (!lit) { G.ellipse(ctx, 0, -88, 7, 7, { fill: '#6B4430', lw: 0, seed: 4806 }); }
      G.line(ctx, [[-14, -58], [0, -52], [14, -58]], { color: INK, lw: 3, seed: 4807 + k });
      door(ctx, 0, 0, 20, 30, '#2C4F86', 4808 + k);
      for (const dx of [-8, 0, 8]) G.line(ctx, [[dx, -128], [dx + (dx / 4), -142]], { color: INK, lw: 2.5, seed: 4810 + dx });
      return { garland: [[-46, -40], [46, -40]], sag: 6, top: 150 };
    },
    cakeBlock(ctx, t, k, lit) { // a chocolate layer cake with cream stripes and strawberries on top
      const U0 = -0.32, U1 = 0.32, V0 = -0.3, V1 = 0.3;
      for (const [z0, z1, cL, cR] of [[0, 22, '#5B3423', '#734430'], [22, 30, '#FFF1DE', '#FFF8EC'], [30, 52, '#5B3423', '#734430'], [52, 60, '#FFF1DE', '#FFF8EC']]) box(ctx, U0, U1, V0, V1, z0, z1, cL, cR, null, 4900 + z0 + k);
      G.poly(ctx, quad(P(U0, V0, 60), P(U1, V0, 60), P(U1, V1, 60), P(U0, V1, 60)), { fill: '#FFFFFF', lw: 4, seed: 4910 + k });
      for (let q = 0; q < 7; q++) { const [x, y] = P(U0 + 0.04 + q * 0.09, V1, 60); G.rrect(ctx, x - 4, y - 2, 8, 8 + U.hash(q, 4911) * 10, 4, { fill: '#FFFFFF', lw: 0, seed: 4912 + q }); }
      for (let q = 0; q < 5; q++) { const [x, y] = P(U1, V1 - 0.04 - q * 0.13, 60); G.rrect(ctx, x - 4, y - 2, 8, 8 + U.hash(q, 4913) * 10, 4, { fill: '#FFFFFF', lw: 0, seed: 4914 + q }); }
      winL(ctx, -0.24, -0.08, 34, 48, V1, lit, 4920 + k); winL(ctx, 0.08, 0.24, 34, 48, V1, lit, 4921 + k); winR(ctx, 0.14, -0.14, 34, 48, U1, lit, 4922 + k);
      door(ctx, ...P(0, V1, 0), 16, 20, '#FFC2DD', 4923 + k);
      for (const [u, v] of [[-0.18, -0.12], [0.12, -0.16], [-0.06, 0.12], [0.18, 0.12], [0, -0.02]]) { const [x, y] = P(u, v, 60); G.ellipse(ctx, x, y - 8, 8, 9, { fill: '#E0394F', lw: 2.5, seed: 4930 + u * 100 }); G.poly(ctx, [[x - 6, y - 16], [x + 6, y - 16], [x, y - 20]], { fill: '#5FBF4A', lw: 0, seed: 4931 }); }
      return { garland: [P(U0, V1, 26), P(U1, V1, 26), P(U1, V0, 26)], sag: 4, top: 105 };
    },
    liberty(ctx, t, k, lit) { // a patina-green tower crowned with spikes, holding up a torch
      const U0 = -0.22, U1 = 0.22, V0 = -0.22, V1 = 0.22;
      box(ctx, -0.32, 0.32, -0.3, 0.3, 0, 26, '#B9B2A2', '#D2CBBB', '#E6E0D2', 5000 + k);
      door(ctx, ...P(0, 0.3, 0), 16, 22, '#6B4A33', 5001 + k);
      box(ctx, U0, U1, V0, V1, 26, 96, '#5FA897', '#7FC8B8', null, 5002 + k, { color: 'rgba(0,0,0,0.12)', gap: 8, angle: 1.57 });
      winL(ctx, -0.14, 0.14, 40, 60, V1, lit, 5003 + k, false); winR(ctx, 0.14, -0.14, 40, 60, U1, lit, 5004 + k, false);
      winL(ctx, -0.14, 0.14, 68, 84, V1, lit, 5005 + k, false);
      const [cx, cy] = P(0, 0, 96);
      for (let q = 0; q < 7; q++) { const an = Math.PI + (q + 0.5) / 7 * Math.PI; G.poly(ctx, [[cx + Math.cos(an) * 18 - 5, cy + Math.sin(an) * 10], [cx + Math.cos(an) * 18 + 5, cy + Math.sin(an) * 10], [cx + Math.cos(an) * 46, cy + Math.sin(an) * 40]], { fill: '#7FC8B8', lw: 3, seed: 5010 + q }); }
      G.ellipse(ctx, cx, cy - 4, 26, 12, { fill: '#5FA897', lw: 3, seed: 5020 + k });
      G.line(ctx, [[cx + 24, cy], [cx + 40, cy - 60]], { color: '#5FA897', lw: 8, seed: 5021 + k });
      G.poly(ctx, [[cx + 33, cy - 60], [cx + 47, cy - 60], [cx + 44, cy - 70], [cx + 36, cy - 70]], { fill: '#C9A13A', lw: 3, seed: 5022 + k });
      if (lit) glow(ctx, cx + 40, cy - 80, 30, '255,190,80', 0.7);
      G.ellipse(ctx, cx + 40, cy - 80, 6, 10 + Math.sin(t * 10), { fill: '#FFB347', lw: 2, seed: 5023 + k });
      return { garland: [P(-0.32, 0.3, 28), P(0.32, 0.3, 28), P(0.32, -0.3, 28)], sag: 4, top: 190 };
    },
    hamster(ctx, t, k, lit) { // a chubby hamster: orange back, white belly, pink ears and cheeks, window eyes
      shadowE(ctx, 66, 5100 + k);
      G.ellipse(ctx, 0, -50, 68, 54, { fill: '#E9A25F', lw: 4, seed: 5101 + k });
      for (const sd of [-1, 1]) { G.ellipse(ctx, sd * 40, -98, 15, 15, { fill: '#E9A25F', lw: 4, seed: 5102 + sd }); G.ellipse(ctx, sd * 40, -98, 8, 8, { fill: '#FFB3C7', lw: 0, seed: 5103 + sd }); }
      G.ellipse(ctx, 0, -36, 46, 36, { fill: '#FFF3E2', lw: 3, seed: 5104 + k });
      rwin(ctx, -22, -70, 9, lit, 5105 + k); rwin(ctx, 22, -70, 9, lit, 5106 + k);
      G.ellipse(ctx, 0, -56, 6, 4, { fill: '#FF8FB0', lw: 2, seed: 5107 + k });
      for (const sd of [-1, 1]) G.ellipse(ctx, sd * 40, -48, 9, 6, { fill: 'rgba(255,140,170,0.6)', lw: 0, seed: 5108 + sd });
      door(ctx, 0, 0, 22, 28, '#C98A4B', 5109 + k);
      for (const sd of [-1, 1]) G.ellipse(ctx, sd * 30, 0, 12, 6, { fill: '#F2C9A0', lw: 3, seed: 5110 + sd });
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = Math.PI * 1.1 + (q / 8) * Math.PI * 0.8; return [Math.cos(an) * 66, -50 + Math.sin(an) * 52]; }), sag: 2, top: 125 };
    },
    greenMushroom(ctx, t, k, lit) { return D.mushroom(ctx, t, k, lit, '#4FBF6A', '#FFF4E0', '#E9FFD9'); },
    fox(ctx, t, k, lit) { // a fox house: orange head with tall ears, white muzzle, a fluffy tail around it
      shadowE(ctx, 64, 5200 + k);
      ctx.save(); ctx.beginPath(); ctx.moveTo(40, -6); ctx.bezierCurveTo(90, -10, 96, -70, 66, -86); ctx.bezierCurveTo(78, -54, 64, -28, 30, -22); ctx.closePath(); fillStroke(ctx, '#E8792F'); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(66, -86); ctx.bezierCurveTo(60, -96, 80, -98, 82, -84); ctx.bezierCurveTo(78, -72, 70, -74, 66, -86); fillStroke(ctx, '#FFFFFF', 3); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.moveTo(-54, 0); ctx.lineTo(-54, -70); ctx.lineTo(-48, -128); ctx.lineTo(-16, -96); ctx.lineTo(16, -96); ctx.lineTo(48, -128); ctx.lineTo(54, -70); ctx.lineTo(54, 0); ctx.closePath(); fillStroke(ctx, '#E8792F'); ctx.restore();
      for (const sd of [-1, 1]) G.poly(ctx, [[sd * 46, -116], [sd * 50, -84], [sd * 26, -96]], { fill: '#3A2A2A', lw: 2, seed: 5201 + sd });
      ctx.save(); ctx.beginPath(); ctx.moveTo(-54, -40); ctx.quadraticCurveTo(0, -20, 54, -40); ctx.lineTo(54, 0); ctx.lineTo(-54, 0); ctx.closePath(); fillStroke(ctx, '#FFF4EA', 3); ctx.restore();
      rwin(ctx, -22, -66, 9, lit, 5202 + k); rwin(ctx, 22, -66, 9, lit, 5203 + k);
      G.ellipse(ctx, 0, -40, 7, 5, { fill: '#2A2320', lw: 0, seed: 5204 });
      door(ctx, 0, 0, 22, 30, '#9C4A2A', 5205 + k);
      return { garland: [[-54, -70], [-16, -96], [16, -96], [54, -70]], sag: 4, top: 145 };
    },
    brazil(ctx, t, k, lit) { // a house in Brazil's colours: green walls, yellow rhombus, blue globe, a palm tree
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 62;
      box(ctx, U0, U1, V0, V1, 0, h, '#1E9E4A', '#2DB85A', '#FFDF3D', 5300 + k);
      G.poly(ctx, [P(-0.3, V1, h / 2), P(0, V1, h - 6), P(0.3, V1, h / 2), P(0, V1, 6)], { fill: '#FFDF3D', lw: 3, seed: 5301 + k });
      const [cx, cy] = P(0, V1, h / 2); G.ellipse(ctx, cx, cy, 15, 13, { fill: '#2B4FA8', lw: 3, seed: 5302 + k });
      G.line(ctx, [[cx - 15, cy - 2], [cx + 15, cy + 4]], { color: '#FFFFFF', lw: 3, seed: 5303 + k });
      winR(ctx, 0.2, 0.02, 18, 42, U1, lit, 5304 + k); winR(ctx, -0.04, -0.22, 18, 42, U1, lit, 5305 + k);
      const [px, py] = P(-0.42, -0.2, 0);
      G.line(ctx, [[px, py], [px - 6, py - 60], [px + 2, py - 112]], { color: '#8A5A33', lw: 7, seed: 5306 + k });
      for (let q = 0; q < 6; q++) { const an = Math.PI + q / 5 * Math.PI; G.line(ctx, [[px + 2, py - 112], [px + 2 + Math.cos(an) * 34, py - 112 + Math.sin(an) * 14 + 16]], { color: '#2F9E4A', lw: 7, seed: 5310 + q }); }
      return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 5, top: 120 };
    },
    snowmanA(ctx, t, k, lit) { // a round snowman house: two big snowballs, a top hat for a roof, a carrot
      shadowE(ctx, 60, 5400 + k);
      G.ellipse(ctx, 0, -42, 58, 46, { fill: '#FFFFFF', lw: 4, seed: 5401 + k });
      G.ellipse(ctx, 0, -110, 38, 32, { fill: '#FFFFFF', lw: 4, seed: 5402 + k });
      rwin(ctx, -14, -116, 6, lit, 5403 + k); rwin(ctx, 14, -116, 6, lit, 5404 + k);
      G.poly(ctx, [[0, -106], [30, -100], [0, -98]], { fill: '#E0703E', lw: 2.5, seed: 5405 + k });
      G.rrect(ctx, -40, -84, 80, 14, 7, { fill: '#C8463D', lw: 3, seed: 5406 + k }); G.rrect(ctx, 18, -84, 14, 34, 5, { fill: '#C8463D', lw: 3, seed: 5407 + k });
      G.rrect(ctx, -34, -146, 68, 8, 3, { fill: '#2A2320', lw: 2, seed: 5408 + k }); G.rrect(ctx, -22, -178, 44, 34, 3, { fill: '#2A2320', lw: 2, seed: 5409 + k });
      G.rrect(ctx, -22, -154, 44, 6, 0, { fill: '#C8463D', lw: 0, seed: 5410 + k });
      rwin(ctx, -26, -44, 9, lit, 5411 + k); rwin(ctx, 28, -50, 9, lit, 5412 + k);
      door(ctx, 0, 0, 22, 32, '#6FB6FF', 5413 + k);
      for (let q = 0; q < 6; q++) sparkle(ctx, -80 + U.hash(q, 5414) * 160, -30 - U.hash(q, 5415) * 150, 6, t * 3 + q);
      return { garland: [[-40, -76], [40, -76]], sag: 8, top: 190, smoke: [0, -178] };
    },
    snowmanB(ctx, t, k, lit) { // a tall three-ball snowman with a bucket hat, blue scarf, button windows and a broom
      shadowE(ctx, 50, 5500 + k);
      G.line(ctx, [[46, 4], [62, -120]], { color: '#8A5A33', lw: 5, seed: 5501 });
      G.poly(ctx, [[56, -110], [70, -112], [78, -150], [52, -148]], { fill: '#D9A441', lw: 3, seed: 5502 });
      G.ellipse(ctx, 0, -36, 48, 38, { fill: '#F4FAFF', lw: 4, seed: 5503 + k });
      G.ellipse(ctx, 0, -98, 36, 30, { fill: '#F4FAFF', lw: 4, seed: 5504 + k });
      G.ellipse(ctx, 0, -150, 26, 23, { fill: '#F4FAFF', lw: 4, seed: 5505 + k });
      G.rrect(ctx, -30, -130, 60, 12, 6, { fill: '#3F6EAE', lw: 3, seed: 5506 + k }); G.rrect(ctx, -24, -130, 12, 30, 5, { fill: '#3F6EAE', lw: 3, seed: 5507 + k });
      for (const dy of [-110, -90, -72]) rwin(ctx, 0, dy + 6, 6, lit, 5508 + dy);
      rwin(ctx, -9, -156, 4, lit, 5509 + k); rwin(ctx, 9, -156, 4, lit, 5510 + k);
      G.poly(ctx, [[-2, -150], [-26, -146], [-2, -144]], { fill: '#E0703E', lw: 2, seed: 5511 });
      G.poly(ctx, [[-20, -168], [20, -168], [16, -194], [-16, -194]], { fill: '#8D97A8', lw: 3, seed: 5512 + k });
      door(ctx, 0, 0, 22, 30, '#C8463D', 5513 + k);
      return { garland: [[-34, -124], [34, -124]], sag: 7, top: 200, smoke: [0, -194] };
    },
    kremlin(ctx, t, k, lit) { // a red-brick Kremlin tower: clock, green tent roof, glowing red star, swallow-tail wall
      const U0 = -0.4, U1 = 0.4;
      box(ctx, U0, U1, 0.18, 0.34, 0, 34, '#A8302A', '#C23A32', '#B8342E', 5600 + k, { color: 'rgba(255,255,255,0.12)', gap: 6, angle: 0 });
      for (let q = 0; q < 8; q++) { const [x, y] = P(U0 + 0.05 + q * 0.1, 0.34, 34); G.poly(ctx, [[x - 5, y], [x + 5, y], [x + 5, y - 10], [x + 1, y - 6], [x - 1, y - 6], [x - 5, y - 10]].map(([a, b]) => [a, b]), { fill: '#C23A32', lw: 2, seed: 5601 + q }); }
      box(ctx, -0.16, 0.16, -0.16, 0.16, 0, 120, '#B8322A', '#D44A3C', null, 5602 + k, { color: 'rgba(255,255,255,0.12)', gap: 7, angle: 0 });
      const [cx, cy] = P(0, 0.16, 96); G.ellipse(ctx, cx - 6, cy - 3, 12, 12, { fill: '#FFF6DC', lw: 3, seed: 5603 + k });
      G.line(ctx, [[cx - 6, cy - 3], [cx - 6, cy - 11]], { color: INK, lw: 2, seed: 5604 }); G.line(ctx, [[cx - 6, cy - 3], [cx, cy - 1]], { color: INK, lw: 2, seed: 5605 });
      winL(ctx, -0.1, 0.06, 40, 66, 0.16, lit, 5606 + k, false); winR(ctx, 0.08, -0.08, 40, 66, 0.16, lit, 5607 + k, false);
      const [tx, ty] = P(0, 0, 120);
      G.poly(ctx, [[tx - 30, ty + 6], [tx + 30, ty + 6], [tx, ty - 70]], { fill: '#2F7A5A', lw: 4, seed: 5608 + k });
      G.poly(ctx, [[tx - 30, ty + 6], [tx, ty + 18], [tx, ty - 70]], { fill: '#24644A', lw: 3, seed: 5609 + k });
      if (lit) glow(ctx, tx, ty - 84, 36, '255,80,80', 0.6);
      G.star(ctx, tx, ty - 84, 13, { fill: '#E0303A' });
      // a striped onion dome beside it
      const [ox, oy] = P(-0.36, -0.2, 0);
      cyl(ctx, ox, oy, 14, 60, '#F2E3C6', 5610 + k);
      ctx.save(); ctx.beginPath(); ctx.moveTo(ox - 18, oy - 60); ctx.bezierCurveTo(ox - 26, oy - 84, ox - 4, oy - 92, ox, oy - 108); ctx.bezierCurveTo(ox + 4, oy - 92, ox + 26, oy - 84, ox + 18, oy - 60); ctx.closePath(); fillStroke(ctx, '#3FA9D6'); ctx.clip();
      for (let q = 0; q < 5; q++) { ctx.fillStyle = q % 2 ? '#FFD36E' : '#E0394F'; ctx.fillRect(ox - 30 + q * 12, oy - 110, 6, 60); }
      ctx.restore();
      return { garland: [P(U0, 0.34, 40), P(U1, 0.34, 40)], sag: 5, top: 225 };
    },
    star(ctx, t, k, lit) { // a big golden star standing on a pedestal
      box(ctx, -0.3, 0.3, -0.26, 0.26, 0, 18, '#7A5AA8', '#9A7AC8', '#B49AE0', 5700 + k);
      if (lit) glow(ctx, 0, -86, 110, '255,220,110', 0.45);
      const tw = 1 + 0.03 * Math.sin(t * 4);
      G.star(ctx, 0, -86, 70 * tw, { fill: '#FFD36E', lw: 4 });
      rwin(ctx, 0, -98, 10, lit, 5701 + k); rwin(ctx, -26, -80, 7, lit, 5702 + k); rwin(ctx, 26, -80, 7, lit, 5703 + k);
      door(ctx, 0, -18, 18, 28, '#C98A4B', 5704 + k);
      for (let q = 0; q < 5; q++) sparkle(ctx, -86 + U.hash(q, 5705) * 172, -20 - U.hash(q, 5706) * 150, 6, t * 4 + q);
      return { garland: [P(-0.3, 0.26, 18), P(0.3, 0.26, 18), P(0.3, -0.26, 18)], sag: 3, top: 170 };
    },
    heart(ctx, t, k, lit) { // a big red heart house
      shadowE(ctx, 60, 5800 + k);
      const beat = 1 + 0.04 * Math.max(0, Math.sin(t * 7));
      if (lit) glow(ctx, 0, -70, 100, '255,110,140', 0.4);
      ctx.save(); ctx.translate(0, -66); ctx.scale(beat, beat); heartPath(ctx, 0, 0, 66); fillStroke(ctx, '#E0394F'); ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.35; heartPath(ctx, -22, -96, 14); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.restore();
      rwin(ctx, -26, -76, 9, lit, 5801 + k); rwin(ctx, 26, -76, 9, lit, 5802 + k);
      door(ctx, 0, 0, 22, 34, '#8E1E2E', 5803 + k);
      return { garland: [[-60, -86], [-30, -110], [0, -98], [30, -110], [60, -86]], sag: 3, top: 150 };
    },
    pineapple(ctx, t, k, lit) { // a pineapple: golden criss-cross body, a crown of green leaves
      shadowE(ctx, 50, 5900 + k);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -62, 50, 64, 0, 0, Math.PI * 2); fillStroke(ctx, '#F2B233'); ctx.clip();
      ctx.strokeStyle = 'rgba(140,80,20,0.6)'; ctx.lineWidth = 3;
      for (let q = -6; q <= 6; q++) { ctx.beginPath(); ctx.moveTo(q * 18 - 70, -130); ctx.lineTo(q * 18 + 70, 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q * 18 + 70, -130); ctx.lineTo(q * 18 - 70, 10); ctx.stroke(); }
      ctx.restore();
      for (let q = 0; q < 7; q++) { const an = -Math.PI / 2 + (q - 3) * 0.32, L = 50 - Math.abs(q - 3) * 8; G.poly(ctx, [[-8, -122], [8, -122], [Math.cos(an) * L, -122 + Math.sin(an) * L]], { fill: q % 2 ? '#3E9E4E' : '#2F7A3E', lw: 3, seed: 5901 + q }); }
      rwin(ctx, -18, -76, 8, lit, 5910 + k); rwin(ctx, 20, -60, 8, lit, 5911 + k);
      door(ctx, 0, 0, 22, 32, '#8A5A33', 5912 + k);
      return { garland: Array.from({ length: 7 }, (_, q) => { const an = Math.PI * 1.05 + (q / 6) * Math.PI * 0.9; return [Math.cos(an) * 50, -62 + Math.sin(an) * 64 * 0.3]; }), sag: 3, top: 180 };
    },
    dog(ctx, t, k, lit) { // a black-and-tan dog: floppy ears, tan brows and muzzle, a wagging tail
      shadowE(ctx, 64, 6000 + k);
      const wag = Math.sin(t * 12) * 0.5;
      ctx.save(); ctx.translate(52, -40); ctx.rotate(-0.6 + wag); G.rrect(ctx, -6, -34, 12, 36, 6, { fill: '#1F1D24', lw: 3, seed: 6001 }); ctx.restore();
      G.rrect(ctx, -56, -80, 112, 82, 30, { fill: '#1F1D24', lw: 4, seed: 6002 + k });
      G.ellipse(ctx, 0, -110, 46, 40, { fill: '#1F1D24', lw: 4, seed: 6003 + k });
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 42, -128); ctx.rotate(sd * 0.35); G.ellipse(ctx, 0, 18, 13, 26, { fill: '#2E2A36', lw: 3, seed: 6004 + sd }); ctx.restore(); }
      for (const sd of [-1, 1]) G.ellipse(ctx, sd * 17, -128, 6, 3.5, { fill: '#D9893A', lw: 0, seed: 6005 + sd });
      G.ellipse(ctx, 0, -94, 24, 17, { fill: '#D9893A', lw: 3, seed: 6006 + k });
      G.ellipse(ctx, 0, -102, 8, 6, { fill: '#000000', lw: 0, seed: 6007 });
      rwin(ctx, -17, -116, 8, lit, 6008 + k); rwin(ctx, 17, -116, 8, lit, 6009 + k);
      G.ellipse(ctx, 0, -34, 32, 30, { fill: '#D9893A', lw: 3, seed: 6010 + k });
      for (const sd of [-1, 1]) G.ellipse(ctx, sd * 34, 0, 16, 8, { fill: '#D9893A', lw: 3, seed: 6011 + sd });
      door(ctx, 0, 0, 22, 32, '#6B3A22', 6012 + k);
      G.rrect(ctx, -28, -82, 56, 8, 4, { fill: '#C8463D', lw: 2, seed: 6013 + k });
      return { garland: [[-56, -78], [56, -78]], sag: 6, top: 160 };
    },
    penguin(ctx, t, k, lit) { // a penguin: black egg body, white belly, orange beak and feet, a red scarf
      shadowE(ctx, 54, 6100 + k);
      const sway = Math.sin(t * 4) * 0.12;
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 46, -70); ctx.rotate(sd * (0.4 + sway)); G.ellipse(ctx, 0, 18, 11, 30, { fill: '#26283A', lw: 3, seed: 6101 + sd }); ctx.restore(); }
      G.ellipse(ctx, 0, -76, 52, 76, { fill: '#26283A', lw: 4, seed: 6102 + k });
      G.ellipse(ctx, 0, -56, 36, 54, { fill: '#FFFFFF', lw: 3, seed: 6103 + k });
      rwin(ctx, -16, -118, 8, lit, 6104 + k); rwin(ctx, 16, -118, 8, lit, 6105 + k);
      G.poly(ctx, [[-10, -104], [10, -104], [0, -90]], { fill: '#F29A2E', lw: 2.5, seed: 6106 + k });
      G.rrect(ctx, -40, -88, 80, 10, 5, { fill: '#C8463D', lw: 3, seed: 6107 + k });
      for (const sd of [-1, 1]) G.ellipse(ctx, sd * 22, 2, 16, 6, { fill: '#F29A2E', lw: 3, seed: 6108 + sd });
      rwin(ctx, 0, -56, 9, lit, 6109 + k);
      door(ctx, 0, -2, 22, 30, '#6FB6FF', 6110 + k);
      return { garland: [[-40, -82], [40, -82]], sag: 6, top: 168 };
    },
    castle(ctx, t, k, lit) { // a stone castle: battlements, two round towers with blue cones and flags, a gate
      const U0 = -0.3, U1 = 0.3, V0 = -0.26, V1 = 0.26, h = 64;
      box(ctx, U0, U1, V0, V1, 0, h, '#8D96A8', '#A9B2C4', '#BAC3D4', 6200 + k, { color: 'rgba(0,0,0,0.12)', gap: 10 });
      for (let q = 0; q < 6; q++) { const [x, y] = P(U0 + 0.02 + q * 0.11, V1, h); G.rrect(ctx, x - 5, y - 10, 10, 11, 1, { fill: '#A9B2C4', lw: 2.5, seed: 6201 + q }); }
      const [gx, gy] = P(0, V1, 0); door(ctx, gx, gy, 24, 36, '#5A3A28', 6202 + k);
      winL(ctx, -0.24, -0.14, 32, 50, V1, lit, 6203 + k, false); winL(ctx, 0.14, 0.24, 32, 50, V1, lit, 6204 + k, false); winR(ctx, 0.08, -0.08, 30, 50, U1, lit, 6205 + k, false);
      for (const [u, v, hh] of [[U0, V1, 104], [U1, V0, 112]]) {
        const [tx, ty] = P(u, v, 0);
        cyl(ctx, tx, ty, 17, hh, '#9AA3B5', 6210 + u * 10);
        rwin(ctx, tx, ty - hh + 26, 5, lit, 6211 + u * 10);
        G.poly(ctx, [[tx - 22, ty - hh + 2], [tx + 22, ty - hh + 2], [tx, ty - hh - 42]], { fill: '#3F6EAE', lw: 4, seed: 6212 + u * 10 });
        G.line(ctx, [[tx, ty - hh - 42], [tx, ty - hh - 64]], { color: INK, lw: 3, seed: 6213 });
        const fl = Math.sin(t * 8 + u * 5) * 3;
        G.poly(ctx, [[tx, ty - hh - 64], [tx + 22, ty - hh - 58 + fl], [tx, ty - hh - 52]], { fill: '#C8463D', lw: 2.5, seed: 6214 + u * 10 });
      }
      return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 190 };
    },
    beanie(ctx, t, k, lit) { // a knitted winter hat: red with white stripes, ribbed band, a big pom-pom
      shadowE(ctx, 62, 6300 + k);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-62, -28); ctx.bezierCurveTo(-62, -150, 62, -150, 62, -28); ctx.closePath(); fillStroke(ctx, '#C8463D'); ctx.clip();
      ctx.fillStyle = '#FFFFFF'; for (const y of [-66, -96]) ctx.fillRect(-70, y, 140, 10);
      ctx.strokeStyle = 'rgba(0,0,0,0.15)'; ctx.lineWidth = 2; for (let q = -6; q <= 6; q++) { ctx.beginPath(); ctx.moveTo(q * 10, -28); ctx.lineTo(q * 9, -140); ctx.stroke(); }
      ctx.restore();
      G.rrect(ctx, -66, -34, 132, 34, 10, { fill: '#E9E2D6', lw: 4, seed: 6301 + k, hatch: { color: 'rgba(0,0,0,0.2)', gap: 7, angle: 1.57 } });
      const bob = Math.sin(t * 5) * 2;
      G.ellipse(ctx, 0, -126 + bob, 22, 22, { fill: '#FFFFFF', lw: 4, seed: 6302 + k, hatch: { color: 'rgba(0,0,0,0.1)', gap: 5 } });
      rwin(ctx, -28, -50, 8, lit, 6303 + k); rwin(ctx, 28, -50, 8, lit, 6304 + k); rwin(ctx, 0, -80, 8, lit, 6305 + k);
      door(ctx, 0, 0, 22, 30, '#7A3E78', 6306 + k);
      return { garland: [[-62, -34], [62, -34]], sag: 7, top: 160 };
    },
    observatory(ctx, t, k, lit) { // a white observatory: silver dome with a slit and a telescope aimed at the stars
      cyl(ctx, 0, 0, 52, 52, '#E9EEF3', 6400 + k);
      door(ctx, -12, 22, 20, 30, '#3F6EAE', 6401 + k); rwin(ctx, 28, -16, 8, lit, 6402 + k); rwin(ctx, -38, -20, 7, lit, 6403 + k);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -52, 54, 56, 0, Math.PI, 0); ctx.ellipse(0, -52, 54, 26, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#BFC8D6'); ctx.clip();
      ctx.fillStyle = lit ? '#FFD36E' : '#2A2D40'; ctx.fillRect(-9, -120, 18, 70); ctx.restore();
      ctx.save(); ctx.translate(0, -86); ctx.rotate(-0.7 + 0.05 * Math.sin(t)); G.rrect(ctx, -8, -44, 16, 52, 4, { fill: '#5E6A84', lw: 3, seed: 6404 + k }); G.rrect(ctx, -11, -50, 22, 10, 3, { fill: '#3A4258', lw: 3, seed: 6405 + k }); ctx.restore();
      for (let q = 0; q < 5; q++) sparkle(ctx, 20 + U.hash(q, 6406) * 70, -130 - U.hash(q, 6407) * 60, 6, t * 3 + q);
      return { garland: Array.from({ length: 9 }, (_, q) => { const an = (q / 8) * Math.PI; return [Math.cos(an) * 52, -52 + Math.sin(an) * 26]; }), sag: 2, top: 150 };
    },
    truck(ctx, t, k, lit) { // a big rig turned into a home: a trailer with windows and a red cab
      const V0 = -0.2, V1 = 0.2;
      for (const u of [-0.36, -0.12, 0.3]) for (const v of [V1]) { const [x, y] = P(u, v, 0); G.ellipse(ctx, x, y - 6, 9, 10, { fill: '#2A2320', lw: 2, seed: 6500 + u * 10 }); G.ellipse(ctx, x, y - 6, 4, 4, { fill: '#8D97A8', lw: 0, seed: 6501 }); }
      box(ctx, -0.46, 0.16, V0, V1, 10, 66, '#3F6EAE', '#5E90D2', '#F4FAFF', 6502 + k);
      for (const [a, b] of [[-0.42, -0.28], [-0.22, -0.08], [-0.02, 0.12]]) winL(ctx, a, b, 30, 50, V1, lit, 6503 + k + a * 10);
      box(ctx, 0.18, 0.44, V0 + 0.02, V1 - 0.02, 10, 54, '#B8342E', '#D44A3C', '#E0645A', 6510 + k);
      win(ctx, quad(P(0.44, 0.14, 34), P(0.44, -0.14, 34), P(0.44, -0.14, 50), P(0.44, 0.14, 50)), lit, 6511 + k, false);
      for (const v of [0.12, -0.12]) { const [x, y] = P(0.44, v, 18); if (lit) glow(ctx, x, y, 14, '255,240,180', 0.7); G.ellipse(ctx, x, y, 4, 4, { fill: '#FFF4C2', lw: 2, seed: 6512 }); }
      G.rrect(ctx, P(0.22, -0.16, 0)[0] - 3, P(0.22, -0.16, 74)[1], 6, 22, 2, { fill: '#8D97A8', lw: 2, seed: 6513 + k });
      return { garland: [P(-0.46, V1, 66), P(0.16, V1, 66), P(0.16, V0, 66)], sag: 4, top: 110, smoke: P(0.22, -0.16, 76) };
    },
    // ordinary homes for everyone else — still each one different
    plain(ctx, t, k, lit, seed) {
      const PAL = [['#C9643F', '#E08359', '#4E3256'], ['#3F6EAE', '#5E90D2', '#2C6A4A'], ['#D6A23A', '#F0C55C', '#6B4430'], ['#4E9E7C', '#73C29C', '#A83E3E'], ['#D9789E', '#F2A2C2', '#7A3E78'], ['#8E6A4E', '#A98466', '#3A4E7A'], ['#E9E2D6', '#FFF8EC', '#B8432F'], ['#6E5AA8', '#8E7AC8', '#2F7A5A']];
      const [cL, cR, roof] = PAL[Math.floor(U.hash(seed, 1) * PAL.length)];
      const type = Math.floor(U.hash(seed, 2) * 3), U0 = -0.3, U1 = 0.3, V0 = -0.26, V1 = 0.26;
      const h = type === 2 ? 74 : 46 + U.hash(seed, 3) * 10;
      box(ctx, U0, U1, V0, V1, 0, h, cL, cR, type === 1 ? '#F4FAFF' : null, 6600 + seed);
      winL(ctx, -0.22, -0.08, 14, 32, V1, lit, 6601 + seed); winL(ctx, 0.08, 0.22, 14, 32, V1, lit, 6602 + seed); winR(ctx, 0.12, -0.12, 14, 32, U1, lit, 6603 + seed);
      if (type === 2) { winL(ctx, -0.07, 0.07, 46, 64, V1, lit, 6604 + seed); }
      if (type !== 1) return { garland: gable(ctx, U0, U1, V0, V1, h, type === 2 ? 50 : 40, roof, cR, 6610 + seed), top: h + 60 };
      return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 4, top: h + 20 };
    },
  };

  Object.assign(D, globalThis.DESIGNS4({ G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT, D }));
  Object.assign(D, globalThis.DESIGNS5({ G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT, D }));
  Object.assign(D, globalThis.DESIGNS6({ G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT, D }));
  Object.assign(D, globalThis.DESIGNS7({ G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT, D }));
  Object.assign(D, globalThis.DESIGNS8({ G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT, D }));
  measureTops();

  // ---------- the 500-storey tower from episode 3 (drawn in world units: it is taller than everything) ----------
  function tower(ctx, t, hs) {
    const u = 1, hgt = S.towerH, [x, y] = iso(...hs.lot);
    const Q = (a, b, z) => [x + (a - b) * TW, y + (a + b) * TH - z];
    const A = 0.6;
    G.poly(ctx, [Q(-A, A, 0), Q(A, A, 0), Q(A, A, hgt), Q(-A, A, hgt)], { fill: '#33508A', lw: 2.5, seed: 7000 });
    G.poly(ctx, [Q(A, A, 0), Q(A, -A, 0), Q(A, -A, hgt), Q(A, A, hgt)], { fill: '#4C6EB0', lw: 2.5, seed: 7001 });
    const lit = true;
    for (let z = 6; z < hgt - 4; z += 9) {
      for (let c = 0; c < 3; c++) {
        const on = U.hash(Math.round(z), c, 7002) > 0.3;
        const l0 = Q(-A + 0.06 + c * 0.22, A, z), l1 = Q(-A + 0.2 + c * 0.22, A, z + 5);
        ctx.fillStyle = on ? (lit || U.hash(z, c) > 0.5 ? '#FFD36E' : '#7E8FB8') : '#22355E';
        ctx.beginPath(); ctx.moveTo(l0[0], l0[1]); ctx.lineTo(l1[0], l1[1] - 5 + 5); ctx.lineTo(l1[0], l1[1] - 5); ctx.lineTo(l0[0], l0[1] - 5); ctx.closePath(); ctx.fill();
        const r0 = Q(A, A - 0.06 - c * 0.22, z), r1 = Q(A, A - 0.2 - c * 0.22, z);
        ctx.fillStyle = U.hash(Math.round(z), c, 7003) > 0.35 ? '#FFE08A' : '#2A3F6E';
        ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.lineTo(r1[0], r1[1] - 5); ctx.lineTo(r0[0], r0[1] - 5); ctx.closePath(); ctx.fill();
      }
    }
    G.poly(ctx, [Q(-A, -A, hgt), Q(A, -A, hgt), Q(A, A, hgt), Q(-A, A, hgt)], { fill: '#F4FAFF', lw: 2.5, seed: 7004 });
    // a spire with a star at the very top, a garland down the corner
    const [sx, sy] = Q(0, 0, hgt);
    G.line(ctx, [[sx, sy], [sx, sy - 16]], { color: '#C9D3E6', lw: 3, seed: 7005 });
    G.star(ctx, sx, sy - 20, 7, { fill: '#FFD36E', lw: 2 });
    if (u >= 1) garland(ctx, [Q(A, A, hgt), Q(A, A, Math.max(0, hgt - 120))], 7006, 2, 12);
    // a puff of snow at the foot while it grows
    if (u < 1) for (let q = 0; q < 6; q++) { const ph = (t * 3 + q / 6) % 1; ctx.fillStyle = `rgba(255,255,255,${0.7 * (1 - ph)})`; ctx.beginPath(); ctx.arc(x + Math.cos(q) * (12 + ph * 30), y - ph * 10, 5, 0, Math.PI * 2); ctx.fill(); }
  }

  // ---------- one house: drops from the sky, squashes, lights up ----------
  const FALL = 0.32;
  const TOPS = {};
  function house(ctx, t, hs, k) {
    if (hs.until !== undefined && t >= hs.until) return poof(ctx, t - hs.until, hs);
    if (hs.kind === 'tower') return tower(ctx, t, hs);
    const [x, y0] = iso(...hs.lot);
    const still = hs.kind === 'old';
    const fall = hs.kind === 'plain' ? 0.2 : hs.kind === 'chick' ? 0.5 : FALL;
    if (!still && t < hs.t - fall) return;
    const u = still ? 1 : clamp((t - (hs.t - fall)) / fall);
    const dy = t < hs.t ? -(hs.kind === 'plain' ? 160 : 420) * (1 - ease.inQuad(u)) : 0;
    const a = t - hs.t;
    const sq = a >= 0 && !still ? Math.exp(-a * 9) * Math.cos(a * 30) : 0;
    const sx = 1 + 0.18 * sq, sy = 1 - 0.22 * sq;
    G.ellipse(ctx, x, y0 + 2, TW * 0.8 * (0.4 + 0.6 * u), TH * 0.8 * (0.4 + 0.6 * u), { fill: 'rgba(30,40,80,0.25)', lw: 0, seed: 600 + k });
    const lit = still || t >= hs.light;
    if (lit && !still) {
      const f = 1 + 0.7 * Math.exp(-(t - hs.light) * 4), ga = 0.45 * Math.exp(-(t - hs.light) * 1.2);
      const gl = ctx.createRadialGradient(x, y0 - 10, 3, x, y0 - 10, 70 * f);
      gl.addColorStop(0, `rgba(255,196,110,${ga})`); gl.addColorStop(1, 'rgba(255,196,110,0)');
      ctx.fillStyle = gl; ctx.fillRect(x - 150, y0 - 160, 300, 300);
    }
    ctx.save(); ctx.translate(x, y0 + dy); ctx.scale(sx * K, sy * K);
    const d = hs.style === 'plain' ? D.plain(ctx, t, k, lit, hs.seed) : D[hs.style](ctx, t, k, lit);
    TOPS[k] = d.top || 140;
    if (lit) {
      if (d.garland) garland(ctx, d.garland, 750 + k * 20, d.sag || 6);
      if (d.smoke) for (let s2 = 0; s2 < 3; s2++) {
        const ph = ((t - Math.max(0, hs.light)) * 0.6 + s2 / 3) % 1;
        G.ellipse(ctx, d.smoke[0] + ph * 26, d.smoke[1] - 10 - ph * 80, 9 + ph * 10, 7 + ph * 8, { fill: `rgba(240,240,250,${0.9 * (1 - ph)})`, lw: 2, seed: 690 + s2 });
      }
    }
    ctx.restore();
    if (a >= 0 && a < 0.5 && !still) for (let i = 0; i < 10; i++) { // landing puff
      const ang = (i / 10) * Math.PI * 2, dd = (30 + a * 170) * K;
      ctx.fillStyle = `rgba(255,255,255,${1 - a / 0.5})`;
      ctx.beginPath(); ctx.arc(x + Math.cos(ang) * dd, y0 + Math.sin(ang) * dd * 0.5, 8 * K, 0, Math.PI * 2); ctx.fill();
    }
  }

  function poof(ctx, a, hs) { // the old house is swapped out in a cloud of snow
    if (a > 0.45) return;
    const [x, y] = iso(...hs.lot), r = (16 + a * 90) * K * 3;
    for (let i = 0; i < 12; i++) { const ang = (i / 12) * Math.PI * 2; ctx.fillStyle = `rgba(255,255,255,${0.9 * (1 - a / 0.45)})`; ctx.beginPath(); ctx.arc(x + Math.cos(ang) * r, y - 20 * K * 3 + Math.sin(ang) * r * 0.7, (10 - a * 10) * K * 3, 0, Math.PI * 2); ctx.fill(); }
    for (let i = 0; i < 4; i++) sparkle(ctx, x + (U.hash(i, 77) - 0.5) * 60, y - 30 - U.hash(i, 78) * 50 - a * 40, 8, a * 20 + i);
  }

  // ---------- build cursor: hops to the next lot on the off-beat ----------
  function cursor(ctx, t) {
    const lead = (h) => (h.kind === 'chick' ? BEAT : BEAT * 0.8);
    const next = [CHICK, ...CUSTOM].find((h) => t >= h.t - lead(h) - 0.02 && t < h.t);
    if (!next) return;
    const [x, y] = iso(...next.lot);
    const pop = 1 + 0.2 * Math.exp(-(t - (next.t - lead(next))) * 12);
    ctx.save(); ctx.translate(x, y); ctx.scale(pop, pop);
    G.poly(ctx, diamond(0, 0, 0.95), { fill: 'rgba(124,227,139,0.35)', stroke: '#7CE38B', lw: 3, seed: 800 });
    ctx.restore();
    const by = y - 38 - 4 * Math.sin(t * 8);
    G.poly(ctx, [[x - 9, by - 14], [x + 9, by - 14], [x, by]], { fill: '#7CE38B', lw: 3, seed: 801 });
  }

  // ---------- the glass of the globe; cracks where the tower hits it ----------
  function dome(ctx, t) {
    const grown = clamp((t - ev.expand) / 1.6);
    const rx = DOME.rx, ry = DOME.ry;
    ctx.save();
    ctx.strokeStyle = 'rgba(200,225,255,0.35)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(DOME.cx, DOME.cy, rx, ry, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(DOME.cx, DOME.cy, rx - 45, ry - 45, 0, Math.PI * 1.1, Math.PI * 1.35); ctx.stroke();
    ctx.restore();
  }

  // ---------- screen-space labels ----------
  function tag(ctx, name, x, y, size, alpha, seed) {
    const tw = G.measure(ctx, name, size, FONT);
    ctx.save(); ctx.globalAlpha = alpha;
    G.rrect(ctx, x - tw / 2 - size * 0.45, y - size * 1.05, tw + size * 0.9, size * 1.5, size * 0.75, { fill: '#FFFFFF', lw: 3, seed });
    G.poly(ctx, [[x - 6, y + size * 0.45], [x + 6, y + size * 0.45], [x, y + size * 0.85]], { fill: '#FFFFFF', lw: 0, seed: seed + 1 });
    G.text(ctx, name, x, y + size * 0.1, { size, fam: FONT, color: '#2A2320', align: 'center' });
    ctx.restore();
  }
  // nicks stay over the houses: the house being built gets a big tag, every resident already standing keeps a smaller one
  // whenever the camera is close enough to read it; overlapping tags give way to the more important one
  function tags(ctx, t) {
    const cand = [];
    const zoom = CAM[2];
    ev.houses.forEach((hs, k) => {
      if (hs.kind === 'tower') return;
      if (hs.until !== undefined && t >= hs.until) return;
      const a = t - hs.t;
      if (hs.kind !== 'old' && a < -0.05) return;
      const [wx, wy] = iso(...hs.lot), top = (TOPS[k] || topOf(hs)) * K;
      const [x, y] = toScreen(wx, wy - top);
      if (x < -200 || x > W + 200 || y < -100 || y > H + 100) return;
      if (hs.kind === 'chick') {
        if (a >= 0 && a < 1.4) G.text(ctx, '+1 житель', x, y - 70 - a * 40, { size: 46, fam: FONT, color: '#7CE38B', align: 'center', alpha: a < 1 ? 1 : 1 - (a - 1) / 0.4, stroke: '#123018', strokeW: 9 });
        const p = clamp((t - hs.light) / 0.25);
        if (p <= 0) return;
        const big = 1 - clamp((t - ev.custom0 + 0.6) / 0.5);
        cand.push({ k, name: hs.name, x, y: y - 10 + 10 * (1 - ease.outBack(clamp((t - hs.light) / 0.3), 2)), size: 24 + 16 * big, alpha: p, pri: big > 0 ? 1e6 : 5e5 });
        return;
      }
      if (hs.kind === 'custom') {
        if (a >= 0 && a < 0.8) G.text(ctx, '+1', x + 60, y - 30 - a * 50, { size: 38, fam: FONT, color: '#7CE38B', align: 'center', alpha: 1 - a / 0.8, stroke: '#123018', strokeW: 8 });
        const p = clamp((t - hs.light) / 0.12);
        if (p <= 0) return;
        const big = 1 - clamp((t - hs.light - 1.1) / 0.35); // big while the camera is on it, then it settles to a small tag
        cand.push({ k, name: hs.name, x, y: y - 6 + 8 * (1 - ease.outBack(clamp((t - hs.light) / 0.2), 2)), size: 24 + 12 * big, alpha: p, pri: big > 0 ? 1e6 + k : 5e5 + k });
        return;
      }
      if (hs.kind === 'old') {
        const al = Math.max(clamp((t - 0.5) / 0.4) * (1 - clamp((t - ev.chick + 0.6) / 0.4)), clamp((t - ev.custom0 + 0.2) / 0.5)) * clamp((zoom - 1.9) / 0.4);
        if (al > 0) cand.push({ k, name: hs.name, x, y: y - 6, size: zoom > 2.6 ? 21 : 19, alpha: al * 0.95, pri: U.hash(k, 3) });
      }
    });
    // greedy: the most important tags claim their space first
    cand.sort((p, q) => q.pri - p.pri);
    const boxes = [], keep = [];
    for (const c of cand) {
      const w = G.measure(ctx, c.name, c.size, FONT) + c.size * 0.9, h = c.size * 1.5;
      const bx = [c.x - w / 2 - 4, c.y - c.size * 1.05 - 4, c.x + w / 2 + 4, c.y - c.size * 1.05 + h + 4];
      if (boxes.some((o) => bx[0] < o[2] && bx[2] > o[0] && bx[1] < o[3] && bx[3] > o[1])) continue;
      boxes.push(bx); keep.push(c);
    }
    for (let q = keep.length - 1; q >= 0; q--) { const c = keep[q]; tag(ctx, c.name, c.x, c.y, c.size, c.alpha, 700 + c.k); }
  }

  // ---------- HUD: population counter ----------
  function hud(ctx, t) {
    const pop = new Set(ev.houses.filter((h) => h.kind === 'old' || h.kind === 'tower' || t >= h.t).map((h) => h.name)).size;
    const last = [...ev.houses].filter((h) => h.kind !== 'old' && h.kind !== 'tower').reverse().find((h) => t >= h.t);
    const bump = last ? 1 + 0.2 * Math.exp(-(t - last.t) * 8) : 1;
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
    const stampK = (t0) => 1 + 0.3 * (1 - ease.outBack(clamp((t - t0) / 0.25), 2));
    const stamp = (text, t0, y, size, color, rot = -0.03, alpha = 1) => {
      ctx.save(); ctx.globalAlpha = alpha; ctx.translate(TX, y); const k = stampK(t0); ctx.scale(k, k); ctx.rotate(rot);
      G.text(ctx, text, 0, 0, { size, fam: FONT, color, align: 'center', stroke: '#1A1230', strokeW: 12 }); ctx.restore();
    };
    const ta = clamp((t - 0.3) / 0.5) * (1 - clamp((t - ev.expand - 0.6) / 0.4));
    if (ta > 0) {
      G.text(ctx, 'Город подписчиков', TX, SAFE.y + 100, { size: 96, fam: FONT, color: '#FFFFFF', align: 'center', alpha: ta, stroke: '#1A1230', strokeW: 12 });
      G.text(ctx, 'серия 8', TX, SAFE.y + 180, { size: 70, fam: FONT, color: '#FFD36E', align: 'center', alpha: ta, stroke: '#1A1230', strokeW: 10 });
    }
    { // greeting, one phrase at a time
      const L = [['Ура!', 120, '#FFD36E'], ['Нас уже 627!', 110, '#FFFFFF'], ['Город почти полный!', 84, '#7CE38B'], ['Строю ваши заказы!', 76, '#FFFFFF'], ['Первая — милая такса!', 70, '#FFD36E']];
      const out = 1 - clamp((t - ev.chick + 0.05) / 0.2);
      for (let i = L.length - 1; i >= 0; i--) { if (t < ev.intro[i] || out <= 0) continue; stamp(L[i][0], ev.intro[i], SAFE.y + 420, L[i][1], L[i][2], i % 2 ? 0.02 : -0.03, out); break; }
    }
    if (t >= ev.chick && t < ev.custom0) {
      const out = 1 - clamp((t - ev.midCap + 0.3) / 0.3);
      stamp(ev.firstTitle || 'ЦЫПЛЁНОК!', ev.chick, SAFE.y + 130, 110, '#FFD83D', -0.04, out);
      if (t >= ev.chick + 0.35) stamp('для ' + CHICK.name, ev.chick + 0.35, SAFE.y + 220, 60, '#FFFFFF', 0.02, out);
    }
    if (t >= ev.midCap && t < ev.pognali + 2.2) {
      const out = 1 - clamp((t - ev.pognali - 1.8) / 0.4);
      stamp('А теперь — ваши заказы!', ev.midCap, SAFE.y + 130, 80, '#7CE38B', -0.02, out);
      if (t >= ev.pognali) stamp('Ищи свой ник над домиком!', ev.pognali, SAFE.y + 220, 64, '#FFFFFF', 0.03, out);
    }
    // the end: the town is full, so the viewers choose where the next houses go (a poll in stories)
    if (t >= ev.opt[0] - 0.3) {
      const a = clamp((t - ev.opt[0] + 0.3) / 0.4);
      ctx.save(); ctx.globalAlpha = a * 0.55; ctx.fillStyle = '#0E1030'; ctx.fillRect(0, 0, W, H); ctx.restore();
    }
    if (t >= ev.cap1) stamp('Город переполнен!', ev.cap1, SAFE.y + 90, 96, '#FFD36E', -0.02);
    if (t >= ev.cap2) stamp('Где строим дальше?', ev.cap2, SAFE.y + 195, 80, '#FFFFFF', 0.01);
    const OPTS = [
      ['Новый остров', '#7CE38B', (x, y) => { G.ellipse(ctx, x, y + 18, 46, 16, { fill: '#F2D08A', lw: 3, seed: 9001 }); G.ellipse(ctx, x, y + 30, 64, 12, { fill: '#5AB6EE', lw: 3, seed: 9002 }); G.line(ctx, [[x, y + 14], [x + 8, y - 30]], { color: '#8A5226', lw: 6, seed: 9003 }); for (let q = 0; q < 5; q++) { const an = -Math.PI / 2 + (q - 2) * 0.6; G.ellipse(ctx, x + 8 + Math.cos(an) * 20, y - 32 + Math.sin(an) * 10 + 6, 18, 6, { fill: '#4EB85E', lw: 2.5, seed: 9004 + q }); } }],
      ['Город в облаках', '#BFE3FF', (x, y) => { for (const [dx, dy, r] of [[-26, 10, 22], [0, -4, 28], [28, 10, 22]]) G.ellipse(ctx, x + dx, y + dy, r, r * 0.8, { fill: '#FFFFFF', lw: 3, seed: 9010 + dx }); G.rrect(ctx, x - 10, y - 40, 20, 26, 3, { fill: '#FFB3D9', lw: 2.5, seed: 9015 }); G.poly(ctx, [[x - 14, y - 40], [x + 14, y - 40], [x, y - 58]], { fill: '#8E6FD8', lw: 2.5, seed: 9016 }); }],
      ['Подводный город', '#6FB6FF', (x, y) => { G.ellipse(ctx, x, y, 44, 34, { fill: 'rgba(120,200,255,0.5)', lw: 3, seed: 9020 }); G.ellipse(ctx, x - 6, y + 4, 16, 9, { fill: '#FF8A1E', lw: 2.5, seed: 9021 }); G.poly(ctx, [[x + 8, y + 4], [x + 20, y - 6], [x + 20, y + 14]], { fill: '#FF8A1E', lw: 2.5, seed: 9022 }); for (let q = 0; q < 3; q++) G.ellipse(ctx, x - 20 + q * 10, y - 18 - q * 6, 3 + q, 3 + q, { fill: '#FFFFFF', lw: 1.5, seed: 9023 + q }); }],
      ['Город на Луне', '#FFD36E', (x, y) => { ctx.save(); ctx.beginPath(); ctx.arc(x, y, 34, 0, Math.PI * 2); ctx.arc(x + 16, y - 10, 30, 0, Math.PI * 2, true); ctx.fillStyle = '#FFE38A'; ctx.fill('evenodd'); ctx.restore(); G.star(ctx, x + 30, y - 26, 8, { fill: '#FFFFFF', lw: 2 }); G.star(ctx, x + 40, y + 12, 6, { fill: '#FFFFFF', lw: 2 }); }],
    ];
    OPTS.forEach(([label, col, icon], q) => {
      const t0 = ev.opt[q]; if (t < t0) return;
      const cx = q % 2 ? W * 0.75 : W * 0.25, cy = SAFE.y + 480 + Math.floor(q / 2) * 330, k = stampK(t0);
      ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k);
      G.rrect(ctx, -230, -140, 460, 280, 40, { fill: '#FFFFFF', lw: 5, seed: 9100 + q });
      G.rrect(ctx, -230, -140, 460, 280, 40, { fill: 'rgba(0,0,0,0)', lw: 0, seed: 9104 + q });
      G.ellipse(ctx, -180, -95, 30, 30, { fill: col, lw: 4, seed: 9108 + q });
      G.text(ctx, String(q + 1), -180, -82, { size: 40, fam: FONT, color: '#1A1230', align: 'center' });
      ctx.save(); ctx.translate(0, -28); ctx.scale(1.75, 1.75); icon(0, 0); ctx.restore();
      G.text(ctx, label, 0, 100, { size: 48, fam: FONT, color: '#1A1230', align: 'center' });
      ctx.restore();
    });
    if (t >= ev.vote) stamp('Голосуй в опросе!', ev.vote, SAFE.y + 1190, 92, '#7CE38B', -0.02);
  }

  Studio.film({
    draw(ctx, t) {
      CAM = cam(t);
      sky(ctx, t);
      snowfall(ctx, t, 50, 40, 0.5);
      ctx.save();
      ctx.translate(AX, AY); ctx.scale(CAM[2], CAM[2]); ctx.translate(-CAM[0], -CAM[1]);
      island(ctx, t);
      const items = [];
      const vis = (fi, fj, up = 60) => { const [wx, wy] = iso(fi, fj); const [x, y] = toScreen(wx, wy); return x > -140 && x < W + 140 && y > -80 && y - up * CAM[2] < H + 80; };
      for (const [i, j] of [...S.trees, ...GAPTREES]) {
        const p = rise(i, j, t - 0.15); if (p <= 0 || !vis(i, j)) continue;
        items.push([i + j + 0.1, () => { const [x, y] = iso(i, j); tree(ctx, x + (U.hash(i, j, 3) - 0.5) * 14, y + 4, K * (0.9 + U.hash(i, j, 4) * 0.3) * ease.outBack(p, 2), 1000 + i * 17 + j); }]);
      }
      const prop = (ij, fn) => { const p = rise(ij[0], ij[1], t - 0.15); if (p <= 0) return; const [x, y] = iso(...ij); items.push([ij[0] + ij[1] + 0.2, () => scaledAt(ctx, x, y + 3, K * ease.outBack(p, 2), fn)]); };
      prop(S.decor.sign, () => sign(ctx, 0, 0));
      prop(S.decor.bigTree, () => bigTree(ctx, 0, 0));
      prop(S.decor.snowman, () => snowmanProp(ctx, 0, 0));
      S.props.forEach((pr, n) => {
        const [i, j] = pr.at, p = rise(i, j, t - 0.2); if (p <= 0 || !vis(i, j, 80)) return;
        const [x, y] = iso(i, j), d = i + j + (pr.w - 1) * 2 + 0.2;
        if (pr.kind === 'rink') items.push([i + j + 0.15, () => rink(ctx, t, x, y)]);
        else if (pr.kind === 'carousel') items.push([d, () => carousel(ctx, t, x, y)]);
        else items.push([d, () => scaledAt(ctx, x, y + 3, K * ease.outBack(p, 2), () => (pr.kind === 'stall' ? stall(ctx, t, n) : pr.kind === 'bigFir' ? bigFir(ctx, t, 1, 1550 + n * 40) : snowmanProp(ctx, 0, 0)))]);
      });
      S.arches.forEach(([i, j]) => { if (rise(i, j, t) >= 1 && vis(i, j, 40)) items.push([i + j + 0.06, () => arch(ctx, t, i, j)]); });
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (S.isBridge(i, j) && rise(i, j, t) >= 1 && vis(i, j)) { items.push([i + j - 0.3, () => rail(ctx, i, j, -1)]); items.push([i + j + 0.3, () => rail(ctx, i, j, 1)]); }
      CARS.forEach((o, n) => { const s2 = along(o, t), [fi, fj] = posOf(o, s2, 0); if (vis(fi, fj)) items.push([fi + fj + 0.02, () => car(ctx, t, o, n)]); });
      PEOPLE.forEach((o, n) => { const s2 = along(o, t), [fi, fj] = posOf(o, s2, o.side); if (vis(fi, fj)) items.push([fi + fj + 0.03, () => person(ctx, t, o, n)]); });
      LAMPS.forEach(([fi, fj], n) => { if (vis(fi, fj)) items.push([fi + fj + 0.04, () => lamp(ctx, t, fi, fj, n)]); });
      ev.houses.forEach((hs, k) => { if (hs.kind !== 'tower' && !vis(hs.lot[0], hs.lot[1], topOf(hs) * K + 40)) return; items.push([hs.lot[0] + hs.lot[1] + 0.05, () => house(ctx, t, hs, k)]); });
      cursor(ctx, t);
      items.sort((a, b) => a[0] - b[0]).forEach(([, f]) => f());
      dome(ctx, t);
      ctx.restore();
      tags(ctx, t);
      snowfall(ctx, t, 40, 80, 0.8);
      let flash = 0;
      for (const hs of CUSTOM) if (t >= hs.light && t < hs.light + 0.5) flash = Math.max(flash, 0.06 * Math.exp(-(t - hs.light) * 10));
      if (t >= CHICK.light) flash = Math.max(flash, 0.3 * Math.exp(-(t - CHICK.light) * 7));
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,230,170,${flash})`; ctx.fillRect(0, 0, W, H); }
      hud(ctx, t);
      words(ctx, t);
    },
    post: { paper: 0.2, vignette: 0.35, grain: 0.04 },
    fadeOut: 0.9,
  });
})();
