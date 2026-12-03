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
  const TREES = TILES.filter(([i, j]) => !isRoad(i, j) && !LOTS.has(key(i, j)) && !(i === 5 && j === 5) && (i === 0 || j === 0 || i === N - 1 || j === N - 1 ? U.hash(i, j, 7) > 0.3 : U.hash(i, j, 7) > 0.75));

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
  }

  function sign(ctx) {
    const [x, y] = iso(5, 5);
    G.rrect(ctx, x - 58, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 501 });
    G.rrect(ctx, x + 50, y - 70, 8, 72, 2, { fill: '#5A3A28', lw: 3, seed: 502 });
    G.rrect(ctx, x - 80, y - 98, 160, 46, 8, { fill: '#B8432F', lw: 4, seed: 503 });
    G.decor(() => G.text(ctx, 'GLOBETOWN', x, y - 64, { size: 24, fam: 'Bungee', weight: 400, color: '#FFE7A8', align: 'center', boil: 0 }));
    G.rrect(ctx, x - 84, y - 104, 168, 14, 7, { fill: '#FFFFFF', lw: 3, seed: 504 }); // snow on the sign
  }

  // ---------- iso house ----------
  const FALL = 0.34;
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
    if (lit) {
      const f = 1 + 0.7 * Math.exp(-(t - hs.light) * 4);
      const gl = ctx.createRadialGradient(x, y0 - 20, 5, x, y0 - 20, 150 * f);
      gl.addColorStop(0, 'rgba(255,196,110,0.55)'); gl.addColorStop(1, 'rgba(255,196,110,0)');
      ctx.fillStyle = gl; ctx.fillRect(x - 220, y0 - 240, 440, 440);
    }
    ctx.save(); ctx.translate(x, y0 + dy); ctx.scale(sx, sy);
    const A = TW * 0.7, B = TH * 0.7, Hh = 72, RH = 66;
    const L = [-A, 0], R = [A, 0], F = [0, B];
    const up = (p, h) => [p[0], p[1] - h];
    G.poly(ctx, [L, F, up(F, Hh), up(L, Hh)], { fill: '#C9643F', lw: 4, seed: 610 + k, hatch: { color: 'rgba(0,0,0,0.12)', gap: 8 } });
    G.poly(ctx, [F, R, up(R, Hh), up(F, Hh)], { fill: '#E08359', lw: 4, seed: 620 + k });
    G.poly(ctx, [[-A * 0.62, -B * 0.38 + 2], [-A * 0.3, B * 0.08 + 2], [-A * 0.3, B * 0.08 - 36], [-A * 0.62, -B * 0.38 - 36]], { fill: '#6B4A33', lw: 3, seed: 630 + k });
    G.poly(ctx, [[A * 0.22, B * 0.4 - 22], [A * 0.68, -B * 0.08 - 22], [A * 0.68, -B * 0.08 - 48], [A * 0.22, B * 0.4 - 48]], { fill: lit ? '#FFD36E' : '#3A3550', lw: 3, seed: 640 + k });
    const apex = [0, -Hh - RH], e = 8;
    const Le = [L[0] - e, L[1] - Hh], Re = [R[0] + e, R[1] - Hh], Fe = [F[0], F[1] - Hh + e * 0.5];
    G.poly(ctx, [Le, Fe, apex], { fill: '#4E3256', lw: 4, seed: 650 + k });
    G.poly(ctx, [Fe, Re, apex], { fill: '#6B4775', lw: 4, seed: 660 + k });
    const cap = (p) => [lerp(apex[0], p[0], 0.55), lerp(apex[1], p[1], 0.55)];
    G.poly(ctx, [cap(Le), cap(Fe), cap(Re), apex], { fill: '#FFFFFF', lw: 3, seed: 670 + k });
    G.rrect(ctx, A * 0.25, -Hh - RH * 0.75, 14, 30, 2, { fill: '#9C4A3A', lw: 3, seed: 680 + k });
    if (lit) for (let s2 = 0; s2 < 3; s2++) {
      const ph = ((t - hs.light) * 0.6 + s2 / 3) % 1;
      G.ellipse(ctx, A * 0.25 + 7 + ph * 26, -Hh - RH * 0.8 - 12 - ph * 80, 9 + ph * 10, 7 + ph * 8, { fill: `rgba(240,240,250,${0.9 * (1 - ph)})`, lw: 2, seed: 690 + s2 });
    }
    ctx.restore();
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
        G.text(ctx, '+1 житель', x, y0 - 240 - a * 60, { size: 46, fam: FONT, color: '#7CE38B', align: 'center', alpha: al, stroke: '#123018', strokeW: 9 });
      }
      const p = clamp((t - hs.light) / 0.25);
      if (p > 0) {
        const size = 36, tw = G.measure(ctx, hs.name, size, FONT);
        const yy = y0 - 190 + 10 * (1 - ease.outBack(p, 2));
        ctx.save(); ctx.globalAlpha = p;
        G.rrect(ctx, x - tw / 2 - 16, yy - 34, tw + 32, 50, 25, { fill: '#FFFFFF', lw: 4, seed: 700 + k });
        G.poly(ctx, [[x - 10, yy + 15], [x + 10, yy + 15], [x, yy + 30]], { fill: '#FFFFFF', lw: 0, seed: 710 + k });
        G.text(ctx, hs.name, x, yy + 3, { size, fam: FONT, color: '#2A2320', align: 'center' });
        ctx.restore();
      }
    });
  }

  // ---------- build cursor ----------
  function cursor(ctx, t) {
    const C = ev.cursor;
    if (t < C[0].t - 0.3 || t > ev.cursorOut + 0.3) return;
    let idx = -1;
    for (let i = 0; i < C.length; i++) if (t >= C[i].t) idx = i;
    const cur = idx < 0 ? C[0] : C[idx];
    const prev = idx <= 0 ? cur : C[idx - 1];
    const u = idx < 0 ? 1 : ease.outCubic(clamp((t - cur.t) / 0.15));
    const [x0, y0] = iso(...prev.tile), [x1, y1] = iso(...cur.tile);
    const x = lerp(x0, x1, u), y = lerp(y0, y1, u);
    const fade = clamp((t - (C[0].t - 0.3)) / 0.3) * (1 - clamp((t - ev.cursorOut) / 0.3));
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
    const a = clamp((t - 0.4) / 0.4);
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
      G.text(ctx, 'серия 1', TX, SAFE.y + 180, { size: 70, fam: FONT, color: '#FFD36E', align: 'center', alpha: a, stroke: '#1A1230', strokeW: 10 });
    }
    if (t >= ev.cap1) {
      const k = 1 + 0.35 * (1 - ease.outBack(clamp((t - ev.cap1) / 0.28), 2));
      ctx.save(); ctx.translate(TX, SAFE.y + 100); ctx.scale(k, k); ctx.rotate(-0.03);
      G.text(ctx, 'Каждый подписчик', 0, 0, { size: 96, fam: FONT, color: '#FFFFFF', align: 'center', stroke: '#1A1230', strokeW: 12 });
      G.text(ctx, '= новый дом', 0, 95, { size: 104, fam: FONT, color: '#FFD36E', align: 'center', stroke: '#1A1230', strokeW: 12 });
      ctx.restore();
    }
    if (t >= ev.cap2) {
      const k = 1 + 0.3 * (1 - ease.outBack(clamp((t - ev.cap2) / 0.28), 2));
      ctx.save(); ctx.translate(TX, 1420); ctx.scale(k, k);
      G.rrect(ctx, -380, -62, 760, 112, 56, { fill: '#C8463D', lw: 6, seed: 300 });
      G.text(ctx, 'Следующий дом — твой?', 0, 22, { size: 80, fam: FONT, color: '#FFFFFF', align: 'center' });
      ctx.restore();
    }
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
      items.push([10.2, () => sign(ctx)]);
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
    },
    post: { paper: 0.2, vignette: 0.35, grain: 0.04 },
  });
})();
