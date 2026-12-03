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
  const N = 7, TW = 70, TH = 35, DEPTH = 50; // half tile width / height, island thickness
  const OX = 540, OY = 980;
  const iso = (i, j) => [OX + (i - j) * TW, OY + (i + j - 6) * TH];
  const onIsland = (i, j) => i >= 0 && j >= 0 && i < N && j < N;
  const key = (i, j) => i + ',' + j;
  const LOTS = new Set(S.lots.map(([i, j]) => key(i, j)));
  const isRoad = (i, j) => j === 3;
  const TILES = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (onIsland(i, j)) TILES.push([i, j]);
  TILES.sort((a, b) => a[0] + a[1] - (b[0] + b[1]) || a[0] - b[0]);
  const TREES = TILES.filter(([i, j]) => !isRoad(i, j) && !LOTS.has(key(i, j)) && !(i === 6 && j === 6) && !(i === S.decor.bigTree[0] && j === S.decor.bigTree[1]) && !(i === S.decor.snowman[0] && j === S.decor.snowman[1]) && (i === 0 || j === 0 || i === N - 1 || j === N - 1 ? U.hash(i, j, 7) > 0.3 : U.hash(i, j, 7) > 0.75));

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
    G.ellipse(ctx, OX, OY + 6 * TH + 120, 360, 40, { fill: 'rgba(0,0,0,0.25)', lw: 0, seed: 1 }); // it floats
    for (const [i, j] of TILES) {
      const [x, y] = iso(i, j);
      if (!onIsland(i, j + 1)) G.poly(ctx, [[x - TW, y], [x, y + TH], [x, y + TH + DEPTH], [x - TW, y + DEPTH]], { fill: '#6B4A6E', lw: 4, seed: 10 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.15)', gap: 9 } });
      if (!onIsland(i + 1, j)) G.poly(ctx, [[x, y + TH], [x + TW, y], [x + TW, y + DEPTH], [x, y + TH + DEPTH]], { fill: '#4E3552', lw: 4, seed: 60 + i * 7 + j, hatch: { color: 'rgba(0,0,0,0.2)', gap: 9 } });
      const road = isRoad(i, j);
      G.poly(ctx, diamond(x, y), { fill: road ? '#B9C4DA' : (i + j) % 2 ? '#F3F7FD' : '#E6EEF8', lw: 3, seed: 120 + i * 7 + j, stroke: 'rgba(60,70,110,0.35)' });
      if (road) G.line(ctx, [[x - TW * 0.45, y - TH * 0.45], [x - TW * 0.15, y - TH * 0.15]], { color: '#FFFFFF', lw: 5, seed: 170 + i });
    }
  }

  function lotMarker(ctx, t, i, j, k) {
    const [x, y] = iso(i, j);
    const p = 0.5 + 0.5 * Math.sin(t * 4 + k);
    ctx.save(); ctx.setLineDash([10, 8]); ctx.lineWidth = 3; ctx.strokeStyle = `rgba(80,140,220,${0.5 + 0.3 * p})`;
    G.path(ctx, diamond(x, y, 0.78), true); ctx.stroke(); ctx.restore();
    G.decor(() => G.text(ctx, '+', x, y + 12, { size: 40, fam: 'Inter', weight: 800, color: `rgba(80,140,220,${0.55 + 0.3 * p})`, align: 'center', boil: 0 }));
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
    const [x, y] = iso(6, 6);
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
  function house(ctx, t, hs, k) {
    const [x, y0] = iso(hs.lot[0], hs.lot[1]);
    if (t < hs.t - FALL) return;
    const u = clamp((t - (hs.t - FALL)) / FALL);
    const dy = t < hs.t ? -520 * (1 - ease.inQuad(u)) : 0; // drops from the sky...
    const a = t - hs.t;
    const sq = a >= 0 ? Math.exp(-a * 9) * Math.cos(a * 30) : 0; // ...and squashes on the downbeat
    const sx = 1 + 0.18 * sq, sy = 1 - 0.22 * sq;
    G.ellipse(ctx, x, y0 + 4, TW * 0.55 * (0.4 + 0.6 * u), TH * 0.55 * (0.4 + 0.6 * u), { fill: 'rgba(30,40,80,0.25)', lw: 0, seed: 600 + k });
    const lit = t >= hs.light;
    const P = PALETTES[hs.style] || PALETTES.cottage;
    if (lit) {
      const f = 1 + 0.7 * Math.exp(-(t - hs.light) * 4);
      const gl = ctx.createRadialGradient(x, y0 - 20, 5, x, y0 - 20, 150 * f);
      gl.addColorStop(0, 'rgba(255,196,110,0.55)'); gl.addColorStop(1, 'rgba(255,196,110,0)');
      ctx.fillStyle = gl; ctx.fillRect(x - 220, y0 - 240, 440, 440);
    }
    ctx.save(); ctx.translate(x, y0 + dy); ctx.scale(sx, sy);
    const A = TW * 0.7, B = TH * 0.7, Hh = 72, RH = 66;
    if (hs.style === 'igloo') { igloo(ctx, t, hs, k, lit, A, B); ctx.restore(); return puff(ctx, a, x, y0); }
    const L = [-A, 0], R = [A, 0], F = [0, B];
    const up = (p, h) => [p[0], p[1] - h];
    G.poly(ctx, [L, F, up(F, Hh), up(L, Hh)], { fill: P.wallL, lw: 4, seed: 610 + k, hatch: { color: 'rgba(0,0,0,0.12)', gap: 8 } });
    G.poly(ctx, [F, R, up(R, Hh), up(F, Hh)], { fill: P.wallR, lw: 4, seed: 620 + k });
    G.poly(ctx, [[-A * 0.62, -B * 0.38 + 2], [-A * 0.3, B * 0.08 + 2], [-A * 0.3, B * 0.08 - 36], [-A * 0.62, -B * 0.38 - 36]], { fill: '#6B4A33', lw: 3, seed: 630 + k });
    G.poly(ctx, [[A * 0.22, B * 0.4 - 22], [A * 0.68, -B * 0.08 - 22], [A * 0.68, -B * 0.08 - 48], [A * 0.22, B * 0.4 - 48]], { fill: lit ? '#FFD36E' : '#3A3550', lw: 3, seed: 640 + k });
    const apex = [0, -Hh - RH], e = 8;
    const Le = [L[0] - e, L[1] - Hh], Re = [R[0] + e, R[1] - Hh], Fe = [F[0], F[1] - Hh + e * 0.5];
    G.poly(ctx, [Le, Fe, apex], { fill: P.roofL, lw: 4, seed: 650 + k });
    G.poly(ctx, [Fe, Re, apex], { fill: P.roofR, lw: 4, seed: 660 + k });
    const cap = (p) => [lerp(apex[0], p[0], 0.55), lerp(apex[1], p[1], 0.55)];
    G.poly(ctx, [cap(Le), cap(Fe), cap(Re), apex], { fill: '#FFFFFF', lw: 3, seed: 670 + k });
    if (lit) garland(ctx, [Le, Fe, Re], 750 + k * 20, 7);
    G.rrect(ctx, A * 0.25, -Hh - RH * 0.75, 14, 30, 2, { fill: '#9C4A3A', lw: 3, seed: 680 + k });
    if (lit) for (let s2 = 0; s2 < 3; s2++) {
      const ph = ((t - hs.light) * 0.6 + s2 / 3) % 1;
      G.ellipse(ctx, A * 0.25 + 7 + ph * 26, -Hh - RH * 0.8 - 12 - ph * 80, 9 + ph * 10, 7 + ph * 8, { fill: `rgba(240,240,250,${0.9 * (1 - ph)})`, lw: 2, seed: 690 + s2 });
    }
    ctx.restore();
    puff(ctx, a, x, y0);
  }
  function puff(ctx, a, x, y0) {
    if (a >= 0 && a < 0.55) { // landing puff
      for (let i = 0; i < 12; i++) {
        const ang = (i / 12) * Math.PI * 2, d = 30 + a * 170;
        ctx.fillStyle = `rgba(255,255,255,${1 - a / 0.55})`;
        ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y0 + Math.sin(ang) * d * 0.5, 9, 0, Math.PI * 2); ctx.fill();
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
        G.text(ctx, '+1 житель', x, y0 - (hs.style === 'igloo' ? 170 : 240) - a * 60, { size: 46, fam: FONT, color: '#7CE38B', align: 'center', alpha: al, stroke: '#123018', strokeW: 9 });
      }
      const p = clamp((t - hs.light) / 0.25);
      if (p > 0) {
        const size = 28, tw = G.measure(ctx, hs.name, size, FONT);
        const yy = y0 - (hs.style === 'igloo' ? 100 : 165) + 10 * (1 - ease.outBack(p, 2));
        ctx.save(); ctx.globalAlpha = p;
        G.rrect(ctx, x - tw / 2 - 14, yy - 30, tw + 28, 44, 22, { fill: '#FFFFFF', lw: 4, seed: 700 + k });
        G.poly(ctx, [[x - 9, yy + 13], [x + 9, yy + 13], [x, yy + 26]], { fill: '#FFFFFF', lw: 0, seed: 710 + k });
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
    const by = y - 70 - 8 * Math.sin(t * 6);
    G.poly(ctx, [[x - 16, by - 26], [x + 16, by - 26], [x, by]], { fill: '#7CE38B', lw: 4, seed: 801 });
    ctx.restore();
  }

  // ---------- glass dome over the map: Globetown is still a snow globe ----------
  function dome(ctx) {
    ctx.save();
    ctx.strokeStyle = 'rgba(200,225,255,0.35)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.ellipse(OX, OY - 30, 520, 520, 0, Math.PI * 0.98, Math.PI * 2.02); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 18; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.ellipse(OX, OY - 30, 470, 470, 0, Math.PI * 1.1, Math.PI * 1.35); ctx.stroke();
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
      for (const [i, j] of TREES) items.push([i + j + 0.1, () => { const [x, y] = iso(i, j); tree(ctx, x + (U.hash(i, j, 3) - 0.5) * 30, y + 8, 0.9 + U.hash(i, j, 4) * 0.3, 1000 + i * 7 + j); }]);
      items.push([12.2, () => sign(ctx)]);
      { const [i, j] = S.decor.bigTree, [x, y] = iso(i, j); items.push([i + j + 0.05, () => bigTree(ctx, x, y + 6)]); }
      { const [i, j] = S.decor.snowman, [x, y] = iso(i, j); items.push([i + j + 0.05, () => snowman(ctx, x, y + 6)]); }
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
