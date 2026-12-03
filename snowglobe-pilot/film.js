// THE FILM — Globetown, episode 1. Every visual is a pure function of t, timed from score.js.
(function () {
  const U = globalThis.U, G = globalThis.G, S = globalThis.SCORE, Studio = globalThis.Studio;
  const { BEAT, ev, T } = S;
  const { clamp, lerp, ease } = U;
  const W = G.W, H = G.H;
  const SAFE = G.SAFE, TX = SAFE.x + SAFE.w / 2; // text centre inside the safe area
  const cx = 540, cy = 985, R = 330; // the globe
  const SILL = 1335; // top of the windowsill
  const PIVOT = [cx, SILL]; // the globe rocks around its base
  const floorY = (x) => cy + R * 0.5 - 28 * (1 - Math.pow((x - cx) / (R * 0.95), 2));
  const FONT = 'Caveat';

  // ---------- room, window, night outside ----------
  function room(ctx, t) {
    ctx.fillStyle = '#2B1F33'; ctx.fillRect(0, 0, W, H);
    // window
    const wx0 = 70, wx1 = 1010, wy0 = 120, wy1 = SILL;
    const g = ctx.createLinearGradient(0, wy0, 0, wy1);
    g.addColorStop(0, '#141633'); g.addColorStop(1, '#2E3A78');
    ctx.fillStyle = g; ctx.fillRect(wx0, wy0, wx1 - wx0, wy1 - wy0);
    ctx.save(); ctx.beginPath(); ctx.rect(wx0, wy0, wx1 - wx0, wy1 - wy0); ctx.clip();
    G.ellipse(ctx, 885, 560, 50, 50, { fill: '#FFF4D6', lw: 4, seed: 61 });
    G.ellipse(ctx, 905, 548, 41, 41, { fill: '#18204A', lw: 0, seed: 62 });
    // distant rooftops with a few lit windows (the future city)
    const roofs = [[60, 1130, 150], [200, 1090, 120], [330, 1150, 160], [690, 1110, 140], [820, 1070, 130], [940, 1140, 140]];
    roofs.forEach(([x, y, w], i) => {
      G.poly(ctx, [[x - w / 2, wy1], [x - w / 2, y], [x, y - 60], [x + w / 2, y], [x + w / 2, wy1]], { fill: '#1B1F44', lw: 3, seed: 70 + i, stroke: '#0E1030' });
      if (i % 2 === 0) G.rrect(ctx, x - 14, y + 30, 28, 28, 3, { fill: '#E9B45A', lw: 0, seed: 80 + i });
    });
    // snow falling outside
    for (let i = 0; i < 90; i++) {
      const sp = 60 + U.hash(i, 3) * 90, span = wy1 - wy0 + 40;
      const y = wy0 - 20 + ((U.hash(i, 2) * span + t * sp) % span);
      const x = wx0 + U.hash(i, 1) * (wx1 - wx0) + 14 * Math.sin(t * 1.3 + i);
      ctx.fillStyle = `rgba(255,255,255,${0.4 + U.hash(i, 4) * 0.5})`;
      ctx.beginPath(); ctx.arc(x, y, 2 + U.hash(i, 5) * 4, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    // frame + curtains
    G.rrect(ctx, wx0 - 18, wy0 - 18, wx1 - wx0 + 36, 30, 6, { fill: '#7A5236', lw: 5, seed: 90 });
    for (const [x0, x1, s] of [[0, 150, 91], [930, W, 92]]) {
      G.poly(ctx, [[x0, 90], [x1, 90], [x1 - (s === 91 ? 40 : -40), SILL], [x0, SILL]], { fill: '#8E3B46', lw: 5, seed: s, hatch: { color: 'rgba(0,0,0,0.18)', gap: 14, angle: 1.4 } });
    }
    G.rrect(ctx, -10, 70, W + 20, 34, 10, { fill: '#5A3A28', lw: 5, seed: 93 });
    // windowsill
    G.rrect(ctx, -20, SILL, W + 40, 60, 8, { fill: '#A0704A', lw: 5, seed: 94, hatch: { color: 'rgba(60,30,10,0.15)', gap: 12 } });
    G.rrect(ctx, -20, SILL + 58, W + 40, 40, 6, { fill: '#7A5236', lw: 5, seed: 95 });
    for (let x = 30; x < W; x += 90) G.line(ctx, [[x, SILL + 110], [x, H]], { color: 'rgba(255,220,180,0.06)', lw: 14, seed: 500 + x });
    // a mug of cocoa on the sill, steaming
    const mx = 140, my = SILL + 6;
    G.rrect(ctx, mx - 45, my - 95, 90, 95, 14, { fill: '#E9DCC3', lw: 5, seed: 96 });
    G.ellipse(ctx, mx + 52, my - 50, 22, 26, { fill: null, stroke: '#2A2320', lw: 8, seed: 97 });
    G.line(ctx, [[mx - 25, my - 60], [mx - 10, my - 42], [mx + 6, my - 60], [mx + 22, my - 42]], { color: '#C8463D', lw: 6, seed: 98 });
    for (let k = 0; k < 2; k++) {
      const ph = (t * 0.5 + k / 2) % 1;
      G.line(ctx, [[mx - 10 + k * 20, my - 110 - ph * 90], [mx + k * 20, my - 140 - ph * 90], [mx - 10 + k * 20, my - 170 - ph * 90]], { color: `rgba(255,255,255,${0.5 * Math.sin(Math.PI * ph)})`, lw: 6, seed: 99 + k });
    }
  }

  // ---------- shaking ----------
  function wobble(t) {
    let v = 0;
    ev.shakes.forEach((ts, k) => { if (t >= ts) v += (k % 2 ? -1 : 1) * Math.exp(-(t - ts) * 5) * Math.cos((t - ts) * Math.PI * 5); });
    return v;
  }

  // ---------- snow inside the globe ----------
  const NP = 130;
  const P = Array.from({ length: NP }, (_, i) => {
    const hx = cx + (U.hash(i, 21) * 2 - 1) * R * 0.8;
    return {
      hx, hy: floorY(hx) - 3,
      phi: U.hash(i, 22) * Math.PI * 2,
      w: (1.6 + 2.2 * U.hash(i, 23)) * (U.hash(i, 24) > 0.5 ? 1 : -1),
      r: R * (0.12 + 0.78 * U.hash(i, 25)),
      v: 120 + 190 * U.hash(i, 26),
      size: 3.5 + U.hash(i, 27) * 5,
    };
  });
  function swirl(p, t) {
    const a = p.phi + p.w * (t - ev.shakes[0]);
    return [cx + p.r * Math.cos(a), cy - 40 + p.r * 0.9 * Math.sin(a)];
  }
  function snowInside(ctx, t) {
    const t0 = ev.shakes[0], t1 = ev.handsOut;
    if (t < t0) return;
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    for (const p of P) {
      let x, y;
      if (t < t1) {
        const k = ease.outQuad(clamp((t - t0) / 0.3));
        const [sx, sy] = swirl(p, t);
        x = lerp(p.hx, sx, k); y = lerp(p.hy, sy, k);
      } else {
        const [x0, y0] = swirl(p, t1), dt = t - t1;
        x = x0 + 16 * Math.sin(dt * 2.2 + p.phi);
        y = Math.min(y0 + p.v * dt, floorY(x) - 3);
      }
      const d = Math.hypot(x - cx, y - cy);
      if (d > R - 10) { x = cx + ((x - cx) * (R - 10)) / d; y = cy + ((y - cy) * (R - 10)) / d; }
      ctx.beginPath(); ctx.arc(x, y, p.size, 0, Math.PI * 2); ctx.fill();
    }
  }

  // ---------- props ----------
  function tree(ctx, x, y, s, seed) {
    G.rrect(ctx, x - 7 * s, y - 14 * s, 14 * s, 18 * s, 3, { fill: '#6B4A33', lw: 3, seed });
    for (let k = 0; k < 3; k++) {
      const yy = y - 14 * s - k * 28 * s, w = (52 - k * 12) * s;
      G.poly(ctx, [[x - w, yy], [x + w, yy], [x, yy - 46 * s]], { fill: '#2F7A5A', lw: 4, seed: seed + k });
      G.poly(ctx, [[x - w * 0.5, yy - 23 * s], [x + w * 0.5, yy - 23 * s], [x, yy - 46 * s]], { fill: '#F7FBFF', lw: 0, seed: seed + 9 + k });
    }
  }

  function house(ctx, t, hs, x, y) {
    if (t < hs.t) return;
    const lit = t >= hs.light;
    const s = 0.7 * (0.45 + 0.55 * ease.outBack(clamp((t - hs.t) / 0.35), 2.2));
    ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
    const w = 190, h = 140;
    if (lit) {
      const k = 1 + 0.6 * Math.exp(-(t - hs.light) * 4);
      const gl = ctx.createRadialGradient(0, -60, 10, 0, -60, 270 * k);
      gl.addColorStop(0, 'rgba(255,196,110,0.6)'); gl.addColorStop(1, 'rgba(255,196,110,0)');
      ctx.fillStyle = gl; ctx.fillRect(-340, -380, 680, 680);
      for (let k2 = 0; k2 < 3; k2++) { // smoke puffs rise and loop
        const ph = ((t - hs.light) * 0.6 + k2 / 3) % 1;
        G.ellipse(ctx, 60 + ph * 40, -h - 110 - ph * 120, 14 + ph * 16, 11 + ph * 12, { fill: `rgba(240,240,250,${0.9 * (1 - ph)})`, lw: 3, seed: 30 + k2 });
      }
    }
    G.rrect(ctx, 40, -h - 95, 30, 60, 4, { fill: '#9C4A3A', lw: 4, seed: 21 });
    G.rrect(ctx, -w / 2, -h, w, h, 6, { fill: '#D9744F', lw: 5, seed: 11, hatch: { color: 'rgba(0,0,0,0.12)', gap: 10 } });
    G.poly(ctx, [[-w / 2 - 30, -h + 6], [w / 2 + 30, -h + 6], [0, -h - 110]], { fill: '#5B3A5E', lw: 5, seed: 12 });
    G.poly(ctx, [[-w / 2 - 34, -h + 4], [-w / 2 - 6, -h - 22], [0, -h - 114], [w / 2 + 6, -h - 22], [w / 2 + 34, -h + 4], [w / 2 + 4, -h - 8], [0, -h - 88], [-w / 2 - 4, -h - 8]], { fill: '#FFFFFF', lw: 4, seed: 13 });
    G.rrect(ctx, -62, -82, 44, 82, 14, { fill: '#6B4A33', lw: 4, seed: 14 });
    G.rrect(ctx, 10, -100, 56, 56, 6, { fill: lit ? '#FFD36E' : '#3A3550', lw: 5, seed: 16 });
    G.line(ctx, [[38, -100], [38, -44]], { color: '#5B3A2E', lw: 4, seed: 17 });
    G.line(ctx, [[10, -72], [66, -72]], { color: '#5B3A2E', lw: 4, seed: 18 });
    ctx.restore();
    // snow puff as it pops out
    const a = t - hs.t;
    if (a < 0.6) {
      for (let i = 0; i < 14; i++) {
        const ang = Math.PI + (i / 13) * Math.PI, d = 30 + a * 220;
        ctx.fillStyle = `rgba(255,255,255,${1 - a / 0.6})`;
        ctx.beginPath(); ctx.arc(x + Math.cos(ang) * d, y - 20 + Math.sin(ang) * d * 0.6, 7, 0, Math.PI * 2); ctx.fill();
      }
    }
    // the resident's name plate, on the snow in front of the house
    const pa = clamp((t - hs.t - 0.15) / 0.25);
    if (pa > 0) {
      const size = 36, tw = G.measure(ctx, hs.name, size, FONT);
      ctx.save(); ctx.globalAlpha = pa;
      G.rrect(ctx, x - tw / 2 - 12, y + 14, tw + 24, 48, 8, { fill: '#7A5236', lw: 4, seed: 400 + Math.round(x) });
      G.text(ctx, hs.name, x, y + 49, { size, fam: FONT, color: '#FFF4D6', align: 'center' });
      ctx.restore();
    }
  }

  function mitten(ctx, x, y, side) {
    // side = -1 left, +1 right; sleeve runs off-screen
    G.rrect(ctx, side < 0 ? x - 700 : x + 60, y - 55, 640, 110, 30, { fill: '#3E6FB0', lw: 5, seed: 200 + side });
    G.rrect(ctx, side < 0 ? x - 95 : x + 35, y - 70, 60, 140, 20, { fill: '#F4EDE0', lw: 5, seed: 210 + side });
    G.ellipse(ctx, x, y + 10, 85, 110, { fill: '#C8463D', lw: 5, seed: 220 + side });
    G.ellipse(ctx, x - side * 30, y - 95, 32, 48, { fill: '#C8463D', lw: 5, seed: 230 + side });
    for (let k = 0; k < 4; k++) G.ellipse(ctx, x - side * 10, y - 40 + k * 32, 7, 7, { fill: '#F4EDE0', lw: 0, seed: 240 + k });
  }

  function globe(ctx, t) {
    const v = wobble(t);
    const lift = t >= ev.shakes[0] && t < ev.handsOut ? -30 * Math.sin(Math.PI * clamp((t - ev.shakes[0]) / (ev.handsOut - ev.shakes[0]))) : 0;
    ctx.save();
    ctx.translate(PIVOT[0] + v * 40, PIVOT[1] + lift); ctx.rotate(v * 0.07); ctx.translate(-PIVOT[0], -PIVOT[1]);
    // shadow + base
    G.ellipse(ctx, cx, SILL + 6, 270, 18, { fill: 'rgba(0,0,0,0.3)', lw: 0, seed: 1 });
    // inside the glass
    ctx.save();
    ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.clip();
    const g = ctx.createLinearGradient(0, cy - R, 0, cy + R);
    g.addColorStop(0, '#3D5BA8'); g.addColorStop(1, '#9CC3E8');
    ctx.fillStyle = g; ctx.fillRect(cx - R, cy - R, 2 * R, 2 * R);
    G.poly(ctx, [[cx - R, cy + 80], [cx - 150, cy + 30], [cx + 20, cy + 90], [cx + 200, cy + 20], [cx + R, cy + 70], [cx + R, cy + R], [cx - R, cy + R]], { fill: '#C9DDF2', lw: 4, seed: 7 });
    const pts = [];
    for (let i = 0; i <= 30; i++) { const x = cx - R + (2 * R * i) / 30; pts.push([x, floorY(x)]); }
    pts.push([cx + R, cy + R], [cx - R, cy + R]);
    G.shape(ctx, pts, { fill: '#F7FBFF', lw: 5, seed: 8 });
    tree(ctx, cx - 262, floorY(cx - 262) + 6, 0.7, 40);
    tree(ctx, cx + 265, floorY(cx + 265) + 6, 0.62, 50);
    snowInside(ctx, t);
    for (const hs of ev.houses) house(ctx, t, hs, cx + hs.dx, floorY(cx + hs.dx) + 4);
    ctx.restore();
    // glass highlight + rim
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 20; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(cx, cy, R - 38, Math.PI * 1.08, Math.PI * 1.42); ctx.stroke();
    ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(cx, cy, R - 38, Math.PI * 1.5, Math.PI * 1.56); ctx.stroke();
    ctx.restore();
    G.ellipse(ctx, cx, cy, R, R, { fill: null, stroke: '#2A2320', lw: 7, seed: 9 });
    G.poly(ctx, [[cx - 220, cy + R * 0.86], [cx + 220, cy + R * 0.86], [cx + 260, SILL + 4], [cx - 260, SILL + 4]], { fill: '#B8432F', lw: 6, seed: 2, hatch: { color: 'rgba(0,0,0,0.15)', gap: 11 } });
    G.rrect(ctx, cx - 235, cy + R * 0.82, 470, 28, 10, { fill: '#E3B04B', lw: 5, seed: 3 });
    G.decor(() => G.text(ctx, 'GLOBETOWN', cx, SILL - 16, { size: 52, fam: 'Bungee', weight: 400, color: '#FFE7A8', align: 'center', stroke: '#5E1F16', strokeW: 8 }));
    // mittens hold the globe while it shakes
    let off = null;
    if (t >= ev.handsIn && t < ev.handsOut + 0.7) {
      off = t < ev.shakes[0] ? 600 * (1 - ease.outCubic(clamp((t - ev.handsIn) / (ev.shakes[0] - ev.handsIn)))) : 600 * ease.inCubic(clamp((t - ev.handsOut) / 0.6));
      mitten(ctx, cx - R - 15 - off, cy + 60, -1);
      mitten(ctx, cx + R + 15 + off, cy + 60, 1);
    }
    ctx.restore();
  }

  // ---------- words ----------
  function stamp(ctx, t, t0, lines) {
    if (t < t0) return;
    const k = 1 + 0.35 * (1 - ease.outBack(clamp((t - t0) / 0.28), 2));
    ctx.save(); ctx.translate(TX, lines[0].y); ctx.scale(k, k); ctx.rotate(-0.03);
    for (const l of lines) G.text(ctx, l.text, 0, l.y - lines[0].y, { size: l.size, fam: FONT, color: l.color, align: 'center', stroke: '#1A1230', strokeW: 12 });
    ctx.restore();
  }
  function words(ctx, t) {
    // title for the first bars
    const a = clamp((t - 0.5) / 0.6) * (1 - clamp((t - (ev.houses[0].t - 0.8)) / 0.5));
    if (a > 0) {
      G.text(ctx, 'Город подписчиков', TX, SAFE.y + 110, { size: 96, fam: FONT, color: '#FFFFFF', align: 'center', alpha: a, stroke: '#1A1230', strokeW: 12 });
      G.text(ctx, 'серия 1', TX, SAFE.y + 190, { size: 70, fam: FONT, color: '#FFD36E', align: 'center', alpha: a, stroke: '#1A1230', strokeW: 10 });
    }
    stamp(ctx, t, ev.cap1, [
      { text: 'Каждый подписчик', y: SAFE.y + 110, size: 96, color: '#FFFFFF' },
      { text: '= новый дом', y: SAFE.y + 210, size: 110, color: '#FFD36E' },
    ]);
    if (t >= ev.cap2) {
      const k = 1 + 0.3 * (1 - ease.outBack(clamp((t - ev.cap2) / 0.28), 2));
      const y = SILL + 120;
      ctx.save(); ctx.translate(TX, y); ctx.scale(k, k);
      G.rrect(ctx, -380, -62, 760, 112, 56, { fill: '#C8463D', lw: 6, seed: 300 });
      G.text(ctx, 'Следующий дом — твой?', 0, 22, { size: 80, fam: FONT, color: '#FFFFFF', align: 'center' });
      ctx.restore();
    }
  }

  Studio.film({
    draw(ctx, t) {
      const z = 1 + 0.06 * ease.inOutQuad(clamp(t / S.DURATION)); // slow push-in on the globe
      ctx.save();
      ctx.translate(cx, cy); ctx.scale(z, z); ctx.translate(-cx, -cy);
      room(ctx, t);
      globe(ctx, t);
      ctx.restore();
      let flash = 0; // each window lighting up warms the whole frame for a moment
      for (const hs of ev.houses) if (t >= hs.light) flash = Math.max(flash, 0.3 * Math.exp(-(t - hs.light) * 10));
      if (flash > 0.01) { ctx.fillStyle = `rgba(255,220,150,${flash})`; ctx.fillRect(0, 0, W, H); }
      words(ctx, t);
    },
    post: { paper: 0.25, vignette: 0.35, grain: 0.04 },
  });
})();
