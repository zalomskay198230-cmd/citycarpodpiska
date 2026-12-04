// Episode 6: the ordered houses, read word for word from the liked comments (and the 39 waiting since episode 5).
// Same drawing space as designs4/5: origin at the lot centre, y up is negative, 70px tile; each returns { garland, sag, top, smoke }.
(function () {
  globalThis.DESIGNS6 = function (H) {
    const { G, U, P, box, gable, cyl, win, winL, winR, rwin, door, glow, icing, sparkle, heartPath, fillStroke, shadowE, garland, bulb, tree, quad, lerpP, LIT, DARK, INK, FONT } = H;
    const E = (ctx, x, y, rx, ry, fill, seed, lw = 4) => G.ellipse(ctx, x, y, rx, ry, { fill, lw, seed });
    const R = (ctx, x, y, w, h, r, fill, seed, lw = 3) => G.rrect(ctx, x, y, w, h, r, { fill, lw, seed });
    const poly = (ctx, pts, fill, seed, lw = 4, hatch) => G.poly(ctx, pts, { fill, lw, seed, hatch });
    const line = (ctx, pts, color, lw, seed) => G.line(ctx, pts, { color, lw, seed });
    const arcG = (n, cx, cy, rx, ry, a0 = Math.PI, a1 = 2 * Math.PI) => Array.from({ length: n }, (_, q) => { const a = a0 + (q / (n - 1)) * (a1 - a0); return [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]; });
    const label = (ctx, text, x, y, size, color = '#FFE7A8') => G.decor(() => G.text(ctx, text, x, y, { size, fam: FONT, color, align: 'center', boil: 0 }));
    const wreath = (ctx, x, y, r, seed) => { ctx.save(); ctx.lineWidth = r * 0.55; ctx.strokeStyle = '#2F7A5A'; ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); for (let q = 0; q < 6; q++) { const a = q / 6 * Math.PI * 2; E(ctx, x + Math.cos(a) * r, y + Math.sin(a) * r, 2.5, 2.5, '#E0394F', seed + q, 0); } poly(ctx, [[x - 6, y + r], [x + 6, y + r], [x, y + r + 6]], '#E0394F', seed + 9, 2); };
    const snowCap = (ctx, pts, seed) => poly(ctx, pts, '#FFFFFF', seed, 3);
    const presents = (ctx, list, seed) => list.forEach(([x, y, c, rib], q) => { R(ctx, x - 10, y - 18, 20, 18, 2, c, seed + q); line(ctx, [[x, y - 18], [x, y]], rib, 3, seed + 10 + q); });
    const eye = (ctx, x, y, r, lit, seed) => { rwin(ctx, x, y, r, lit, seed); if (!lit) E(ctx, x + r * 0.25, y - r * 0.25, r * 0.3, r * 0.3, '#FFFFFF', seed + 1, 0); };
    // a cottage body reused by several houses
    function cottageBody(ctx, k, lit, walls, roof, h = 52, seed = 0) {
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28;
      box(ctx, U0, U1, V0, V1, 0, h, walls[0], walls[1], null, seed + k, { color: 'rgba(0,0,0,0.1)', gap: 8 });
      door(ctx, ...P(0, V1, 0), 16, 30, '#8E3A2E', seed + 1 + k);
      winL(ctx, -0.27, -0.12, 14, 36, V1, lit, seed + 2 + k); winL(ctx, 0.12, 0.27, 14, 36, V1, lit, seed + 3 + k);
      winR(ctx, 0.18, 0.03, 14, 36, U1, lit, seed + 4 + k); winR(ctx, -0.03, -0.18, 14, 36, U1, lit, seed + 5 + k);
      return gable(ctx, U0, U1, V0, V1, h, 46, roof, walls[1], seed + 10 + k);
    }
    function castleG(ctx, t, k, lit, wallL, wallR, cone, flag, seed) {
      const U0 = -0.3, U1 = 0.3, V0 = -0.26, V1 = 0.26, h = 64;
      box(ctx, U0, U1, V0, V1, 0, h, wallL, wallR, G.tint(wallR, 0.15), seed + k, { color: 'rgba(0,0,0,0.1)', gap: 10 });
      for (let q = 0; q < 6; q++) { const [x, y] = P(U0 + 0.02 + q * 0.11, V1, h); R(ctx, x - 5, y - 10, 10, 11, 1, wallR, seed + 1 + q, 2.5); }
      door(ctx, ...P(0, V1, 0), 24, 36, '#5A3A28', seed + 8 + k);
      winL(ctx, -0.24, -0.14, 32, 50, V1, lit, seed + 9 + k, false); winL(ctx, 0.14, 0.24, 32, 50, V1, lit, seed + 10 + k, false); winR(ctx, 0.08, -0.08, 30, 50, U1, lit, seed + 11 + k, false);
      for (const [u, v, hh] of [[U0, V1, 104], [U1, V0, 112], [U1, V1, 92]]) {
        const [tx, ty] = P(u, v, 0);
        cyl(ctx, tx, ty, 17, hh, G.tint(wallR, -0.05), seed + 20 + u * 10 + v);
        rwin(ctx, tx, ty - hh + 26, 5, lit, seed + 21);
        poly(ctx, [[tx - 22, ty - hh + 2], [tx + 22, ty - hh + 2], [tx, ty - hh - 42]], cone, seed + 22 + u * 10, 4);
        line(ctx, [[tx, ty - hh - 42], [tx, ty - hh - 60]], INK, 3, seed + 23);
        const fl = Math.sin(t * 8 + u * 5 + v) * 3;
        poly(ctx, [[tx, ty - hh - 60], [tx + 20, ty - hh - 54 + fl], [tx, ty - hh - 48]], flag, seed + 24, 2.5);
      }
      return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 185 };
    }
    function twoStoreyG(ctx, t, k, lit, cL, cR, roof, seed, ny) {
      const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 92;
      box(ctx, U0, U1, V0, V1, 0, h, cL, cR, null, seed + k, { color: 'rgba(0,0,0,0.08)', gap: 9 });
      for (const z of [12, 56]) { winL(ctx, -0.28, -0.14, z, z + 24, V1, lit, seed + 1 + z); winL(ctx, 0.14, 0.28, z, z + 24, V1, lit, seed + 2 + z); winR(ctx, 0.18, 0.04, z, z + 24, U1, lit, seed + 3 + z); winR(ctx, -0.04, -0.18, z, z + 24, U1, lit, seed + 4 + z); }
      door(ctx, ...P(0, V1, 0), 16, 32, ny ? '#C8463D' : '#5A3A28', seed + 5 + k);
      poly(ctx, quad(P(-0.12, V1 + 0.12, 50), P(0.12, V1 + 0.12, 50), P(0.12, V1, 50), P(-0.12, V1, 50)), '#FFFFFF', seed + 6, 3); // balcony
      for (let q = 0; q < 5; q++) { const [x, y] = P(-0.12 + q * 0.06, V1 + 0.12, 50); line(ctx, [[x, y], [x, y - 10]], '#FFFFFF', 2.5, seed + 7 + q); }
      const g = gable(ctx, U0, U1, V0, V1, h, 50, roof, cR, seed + 20 + k);
      if (ny) { const [wx, wy] = P(0, V1, 44); wreath(ctx, wx, wy - 4, 8, seed + 30); }
      return { garland: g, top: 170, smoke: P(-0.18, -0.12, h + 50) };
    }
    function catG(ctx, t, k, lit, fur, belly, stripe, seed) {
      shadowE(ctx, 62, seed + k);
      const sw = Math.sin(t * 3) * 0.25;
      ctx.save(); ctx.translate(48, -16); ctx.rotate(-0.2 + sw); R(ctx, -7, -70, 14, 72, 7, fur, seed + 1); ctx.restore();
      R(ctx, -54, -76, 108, 78, 28, fur, seed + 2 + k, 4);
      E(ctx, 0, -110, 50, 40, fur, seed + 3 + k);
      for (const sd of [-1, 1]) { poly(ctx, [[sd * 46, -126], [sd * 40, -168], [sd * 16, -146]], fur, seed + 4 + sd); poly(ctx, [[sd * 40, -132], [sd * 37, -156], [sd * 24, -144]], '#FFB3C7', seed + 5 + sd, 0); }
      if (stripe) for (const dx of [-12, 0, 12]) line(ctx, [[dx, -148], [dx * 0.8, -132]], stripe, 4, seed + 6 + dx);
      eye(ctx, -18, -112, 9, lit, seed + 7); eye(ctx, 18, -112, 9, lit, seed + 8);
      poly(ctx, [[-5, -98], [5, -98], [0, -92]], '#FF8FB0', seed + 9, 2);
      for (const sd of [-1, 1]) for (const dy of [-4, 4]) line(ctx, [[sd * 14, -94 + dy * 0.5], [sd * 44, -98 + dy]], INK, 1.8, seed + 10 + dy);
      E(ctx, 0, -36, 34, 30, belly, seed + 11 + k, 3);
      door(ctx, 0, 0, 22, 32, G.tint(fur, -0.35), seed + 12 + k);
      for (const sd of [-1, 1]) E(ctx, sd * 30, 0, 15, 8, belly, seed + 13 + sd, 3);
      return { garland: [[-54, -70], [54, -70]], sag: 6, top: 175 };
    }
    function owlG(ctx, t, k, lit, body, belly, seed, holdTree) {
      shadowE(ctx, 56, seed + k);
      E(ctx, 0, -72, 56, 72, body, seed + 1 + k);
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 50, -70); ctx.rotate(sd * (0.25 + 0.06 * Math.sin(t * 5))); E(ctx, 0, 10, 14, 36, G.tint(body, -0.2), seed + 2 + sd); ctx.restore(); }
      E(ctx, 0, -46, 38, 42, belly, seed + 3 + k, 3);
      for (let q = 0; q < 6; q++) { const x = -22 + (q % 3) * 22, y = -60 + Math.floor(q / 3) * 16; ctx.save(); ctx.strokeStyle = G.tint(belly, -0.25); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, 6, 0.2, Math.PI - 0.2); ctx.stroke(); ctx.restore(); }
      for (const sd of [-1, 1]) { E(ctx, sd * 22, -110, 20, 20, '#FFFFFF', seed + 4 + sd); eye(ctx, sd * 22, -110, 11, lit, seed + 5 + sd); poly(ctx, [[sd * 10, -138], [sd * 40, -150], [sd * 34, -126]], body, seed + 6 + sd, 3); }
      poly(ctx, [[-7, -96], [7, -96], [0, -82]], '#F29A2E', seed + 7, 2.5);
      for (const sd of [-1, 1]) E(ctx, sd * 18, 2, 12, 6, '#F29A2E', seed + 8 + sd, 3);
      door(ctx, 0, -2, 20, 26, G.tint(body, -0.4), seed + 9 + k);
      if (holdTree) { tree(ctx, 58, -6, 0.75, seed + 20); }
      return { garland: [[-44, -132], [0, -140], [44, -132]], sag: 4, top: 170 };
    }
    function towerG(ctx, t, k, lit, hgt, w, col, colR, seed, crown) {
      const A = w;
      const Q = (a, b, z) => P(a, b, z);
      poly(ctx, quad(Q(-A, A, 0), Q(A, A, 0), Q(A, A, hgt), Q(-A, A, hgt)), col, seed, 3);
      poly(ctx, quad(Q(A, A, 0), Q(A, -A, 0), Q(A, -A, hgt), Q(A, A, hgt)), colR, seed + 1, 3);
      for (let z = 12; z < hgt - 8; z += 14) for (let c = 0; c < 3; c++) {
        const on = U.hash(z, c, seed) > 0.25, l0 = Q(-A + A * (0.18 + c * 0.6), A, z), l1 = Q(-A + A * (0.48 + c * 0.6), A, z);
        ctx.fillStyle = on && lit ? '#FFD36E' : on ? '#7E8FB8' : '#22355E';
        ctx.beginPath(); ctx.moveTo(l0[0], l0[1]); ctx.lineTo(l1[0], l1[1]); ctx.lineTo(l1[0], l1[1] - 7); ctx.lineTo(l0[0], l0[1] - 7); ctx.closePath(); ctx.fill();
        const r0 = Q(A, A - A * (0.18 + c * 0.6), z), r1 = Q(A, A - A * (0.48 + c * 0.6), z);
        ctx.fillStyle = U.hash(z, c, seed + 1) > 0.35 && lit ? '#FFE08A' : '#2A3F6E';
        ctx.beginPath(); ctx.moveTo(r0[0], r0[1]); ctx.lineTo(r1[0], r1[1]); ctx.lineTo(r1[0], r1[1] - 7); ctx.lineTo(r0[0], r0[1] - 7); ctx.closePath(); ctx.fill();
      }
      poly(ctx, quad(Q(-A, -A, hgt), Q(A, -A, hgt), Q(A, A, hgt), Q(-A, A, hgt)), '#F4FAFF', seed + 2, 3);
      door(ctx, ...Q(0, A, 0), 16, 26, '#3A4258', seed + 3);
      if (crown) crown(Q(0, 0, hgt));
      return { garland: [Q(-A, A, 30), Q(A, A, 30), Q(A, -A, 30)], sag: 3, top: hgt + 70 };
    }

    const onL = (ctx, u, z, fn, v = 0.28) => { const [x, y] = P(u, v, z); ctx.save(); ctx.translate(x, y); ctx.transform(1, 0.5, 0, 1, 0, 0); fn(); ctx.restore(); };
    const onR = (ctx, v, z, fn, u = 0.34) => { const [x, y] = P(u, v, z); ctx.save(); ctx.translate(x, y); ctx.transform(1, -0.5, 0, 1, 0, 0); fn(); ctx.restore(); };
    const sign = (ctx, x, y, w, h, text, size, bg = '#1A1D44', fg = '#FFD36E', seed = 0) => { R(ctx, x - w / 2, y - h / 2, w, h, 6, bg, seed, 3); label(ctx, text, x, y + size * 0.35, size, fg); };
    const flame = (ctx, x, y, s, t, seed) => { const f = 1 + 0.12 * Math.sin(t * 14 + seed); ctx.save(); ctx.translate(x, y); ctx.scale(s, s * f); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-16, -6, -14, -26, 0, -44); ctx.bezierCurveTo(4, -30, 16, -24, 12, -8); ctx.quadraticCurveTo(10, 0, 0, 0); fillStroke(ctx, '#FF7A1E', 3); ctx.beginPath(); ctx.moveTo(0, -2); ctx.bezierCurveTo(-8, -6, -6, -18, 1, -26); ctx.bezierCurveTo(6, -16, 8, -10, 0, -2); ctx.fillStyle = '#FFD83D'; ctx.fill(); ctx.restore(); };
    const towerLabel = (ctx, text, z, size, col = '#FFD36E', A = 0.2) => onL(ctx, 0, z, () => { R(ctx, -size * text.length * 0.34 - 8, -size * 0.95, size * text.length * 0.68 + 16, size * 1.3, 6, '#1A1D44', 777, 3); label(ctx, text, 0, 0, size, col); }, A);
    // a plain pretty cottage kit: walls, flower boxes, a porch lamp, a heart or round window under the gable
    function pretty(ctx, t, k, lit, o) {
      const U0 = -0.36, U1 = 0.36, V0 = -0.28, V1 = 0.28, h = o.h || 58;
      box(ctx, U0, U1, V0, V1, 0, h, o.L, o.R, null, o.seed + k, o.hatch);
      if (o.porch) { box(ctx, -0.14, 0.14, V1, V1 + 0.12, 0, 6, '#E9E2D6', '#D6CEC0', '#F4EEE4', o.seed + 40); }
      door(ctx, ...P(0, V1, 0), 18, 34, o.door, o.seed + 1 + k);
      for (const [a, b] of [[-0.3, -0.14], [0.14, 0.3]]) { winL(ctx, a, b, 16, 40, V1, lit, o.seed + 2 + a * 10); poly(ctx, quad(P(a - 0.01, V1 + 0.04, 14), P(b + 0.01, V1 + 0.04, 14), P(b + 0.01, V1 + 0.04, 8), P(a - 0.01, V1 + 0.04, 8)), '#8E5A3A', o.seed + 3 + a * 10, 2); for (let q = 0; q < 3; q++) { const [fx, fy] = P(a + (b - a) * (0.2 + q * 0.3), V1 + 0.04, 16); E(ctx, fx, fy, 3.5, 3.5, o.flower, o.seed + 4 + q, 1.5); } }
      winR(ctx, 0.2, 0.04, 16, 40, U1, lit, o.seed + 5); winR(ctx, -0.04, -0.2, 16, 40, U1, lit, o.seed + 6);
      const [lx, ly] = P(0.11, V1, 34); if (lit) glow(ctx, lx, ly, 18); E(ctx, lx, ly, 3, 4, lit ? '#FFF4C2' : '#C9D3E6', o.seed + 7, 2);
      const g = gable(ctx, U0, U1, V0, V1, h, o.rh || 50, o.roof, o.R, o.seed + 10 + k);
      const [gx, gy] = P(U1, 0, h + 18);
      if (o.heart) { heartPath(ctx, gx, gy, 8); fillStroke(ctx, lit ? '#FF8FB0' : '#B8607A', 2.5); } else rwin(ctx, gx, gy, 7, lit, o.seed + 12);
      if (o.extra) o.extra(g);
      return { garland: g, top: h + (o.rh || 50) + 30, smoke: P(-0.2, -0.1, h + (o.rh || 50) + 10) };
    }
    function bear(ctx, t, k, lit, fur, muzzle, seed, scarf) {
      shadowE(ctx, 62, seed + k);
      for (const sd of [-1, 1]) E(ctx, sd * 30, -2, 20, 12, fur, seed + 1 + sd);
      E(ctx, 0, -50, 58, 52, fur, seed + 3 + k);
      E(ctx, 0, -44, 36, 34, muzzle, seed + 4, 3);
      for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 56, -56); ctx.rotate(sd * (0.4 + 0.08 * Math.sin(t * 4))); E(ctx, 0, 0, 14, 26, fur, seed + 5 + sd); ctx.restore(); }
      E(ctx, 0, -128, 46, 40, fur, seed + 7 + k);
      for (const sd of [-1, 1]) { E(ctx, sd * 38, -160, 15, 15, fur, seed + 8 + sd); E(ctx, sd * 38, -160, 8, 8, muzzle, seed + 9 + sd, 2); }
      E(ctx, 0, -114, 20, 15, muzzle, seed + 10, 3); E(ctx, 0, -120, 7, 5, INK, seed + 11, 0);
      ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(0, -115); ctx.lineTo(0, -108); ctx.arc(-5, -108, 5, 0, Math.PI * 0.8); ctx.moveTo(0, -108); ctx.arc(5, -108, 5, Math.PI, Math.PI * 0.2, true); ctx.stroke(); ctx.restore();
      eye(ctx, -17, -138, 7, lit, seed + 12); eye(ctx, 17, -138, 7, lit, seed + 13);
      for (const sd of [-1, 1]) E(ctx, sd * 30, -118, 7, 5, 'rgba(255,130,150,0.6)', seed + 14 + sd, 0);
      if (scarf) { R(ctx, -44, -94, 88, 14, 7, scarf, seed + 16, 3); R(ctx, 16, -90, 14, 36, 5, scarf, seed + 17, 3); for (let q = 0; q < 3; q++) line(ctx, [[-36 + q * 26, -94], [-30 + q * 26, -80]], '#FFFFFF', 3, seed + 18 + q); }
      door(ctx, 0, -10, 22, 30, G.tint(fur, -0.4), seed + 20 + k);
      return { top: 190 };
    }
    function snowman(ctx, t, k, lit, s, hat, scarf, seed) {
      ctx.save(); ctx.scale(s, s);
      shadowE(ctx, 60, seed + k);
      E(ctx, 0, -44, 60, 48, '#FFFFFF', seed + 1); E(ctx, 0, -120, 44, 38, '#FFFFFF', seed + 2); E(ctx, 0, -182, 32, 28, '#F7FBFF', seed + 3);
      for (const z of [-30, -60, -110, -132]) E(ctx, 0, z, 5, 5, INK, seed + 4 + z, 0);
      for (const sd of [-1, 1]) { const a = Math.sin(t * 3 + sd) * 0.15; ctx.save(); ctx.translate(sd * 40, -126); ctx.rotate(sd * (0.6 + a)); line(ctx, [[0, 0], [sd * 0, -44]], '#6B4430', 4, seed + 5 + sd); line(ctx, [[0, -30], [sd * 12, -40]], '#6B4430', 3, seed + 6 + sd); ctx.restore(); }
      eye(ctx, -11, -188, 5, lit, seed + 8); eye(ctx, 11, -188, 5, lit, seed + 9);
      poly(ctx, [[-3, -178], [3, -178], [28, -172]], '#F27A1E', seed + 10, 2);
      for (let q = 0; q < 5; q++) E(ctx, -12 + q * 6, -166 + Math.abs(q - 2) * -1.5 + 2, 2, 2, INK, seed + 11 + q, 0);
      R(ctx, -34, -156, 68, 12, 6, scarf, seed + 16, 3); R(ctx, 12, -150, 12, 30, 4, scarf, seed + 17, 3);
      hat(ctx);
      door(ctx, 0, -2, 22, 30, '#7FB3E6', seed + 18 + k); rwin(ctx, -28, -50, 7, lit, seed + 19); rwin(ctx, 28, -50, 7, lit, seed + 20);
      ctx.restore();
      return { top: 240 * s };
    }
    function pineappleG(ctx, t, k, lit, body, dark, leaf, seed, sea) {
      shadowE(ctx, 56, seed + k);
      if (sea) for (let q = 0; q < 6; q++) { const ph = (t * 0.5 + q / 6) % 1; ctx.save(); ctx.globalAlpha = 0.7 * (1 - ph); E(ctx, -60 + q * 24, -40 - ph * 170, 4 + q % 3 * 2, 4 + q % 3 * 2, 'rgba(190,230,255,0.6)', seed + 50 + q, 2); ctx.restore(); }
      E(ctx, 0, -70, 54, 72, body, seed + 1 + k);
      ctx.save(); ctx.beginPath(); ctx.ellipse(0, -70, 54, 72, 0, 0, Math.PI * 2); ctx.clip(); ctx.strokeStyle = dark; ctx.lineWidth = 3;
      for (let q = -6; q <= 6; q++) { ctx.beginPath(); ctx.moveTo(q * 18 - 60, -150); ctx.lineTo(q * 18 + 60, 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q * 18 + 60, -150); ctx.lineTo(q * 18 - 60, 10); ctx.stroke(); }
      ctx.restore();
      const sw = Math.sin(t * 2.5) * 0.08;
      for (let q = 0; q < 7; q++) { const a = -0.9 + q * 0.3 + sw; ctx.save(); ctx.translate(0, -136); ctx.rotate(a); poly(ctx, [[-8, 0], [8, 0], [0, -46 - (q === 3 ? 20 : q % 2 * 8)]], q % 2 ? leaf : G.tint(leaf, -0.15), seed + 10 + q, 3); ctx.restore(); }
      if (sea) { for (const [x, y] of [[-26, -84], [24, -60]]) { E(ctx, x, y, 11, 11, '#9AA8B8', seed + 20 + x, 3); rwin(ctx, x, y, 7, lit, seed + 21 + x, '#BFE8FF'); } R(ctx, -14, -38, 28, 38, 4, '#9AA8B8', seed + 25, 3); for (const y of [-32, -18]) line(ctx, [[-10, y], [10, y]], '#6E7A8A', 2, seed + 26 + y); }
      else { rwin(ctx, -22, -82, 8, lit, seed + 20); rwin(ctx, 22, -82, 8, lit, seed + 21); door(ctx, 0, -2, 22, 34, '#8E5A3A', seed + 22 + k); }
      return { garland: arcG(9, 0, -70, 52, 64, Math.PI * 1.15, Math.PI * 1.85), sag: 2, top: 215 };
    }

    const D0 = H.D;
    const face = (ctx, x, y, s, lit, seed, blush = true) => { // a kawaii face: two shiny eyes, blush, a little smile
      for (const sd of [-1, 1]) { E(ctx, x + sd * 16 * s, y, 6 * s, 7 * s, INK, seed + sd, 0); E(ctx, x + sd * 16 * s + 2 * s, y - 3 * s, 2.2 * s, 2.2 * s, '#FFFFFF', seed + 2 + sd, 0); if (blush) E(ctx, x + sd * 27 * s, y + 9 * s, 7 * s, 4 * s, 'rgba(255,120,140,0.6)', seed + 4 + sd, 0); }
      ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2.5 * s; ctx.beginPath(); ctx.arc(x, y + 6 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore();
    };
    const stripesCyl = (ctx, cx, cy, r, h, c1, c2, n, seed) => { cyl(ctx, cx, cy, r, h, c1, seed); ctx.save(); ctx.beginPath(); ctx.moveTo(cx - r, cy - h); ctx.lineTo(cx - r, cy); ctx.ellipse(cx, cy, r, r * 0.5, 0, Math.PI, 0, true); ctx.lineTo(cx + r, cy - h); ctx.ellipse(cx, cy - h, r, r * 0.5, 0, 0, Math.PI, false); ctx.closePath(); ctx.clip(); ctx.fillStyle = c2; for (let q = 0; q < n; q++) { const x = cx - r + (q + 0.25) * (2 * r / n); ctx.fillRect(x, cy - h - r, r / n, h + 2 * r); } ctx.restore(); ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.moveTo(cx - r, cy - h); ctx.lineTo(cx - r, cy); ctx.ellipse(cx, cy, r, r * 0.5, 0, Math.PI, 0, true); ctx.lineTo(cx + r, cy - h); ctx.stroke(); ctx.restore(); };
    const tower = (col, colR, hgt, text, crown, seed, A = 0.2, size = 24) => (ctx, t, k, lit) => { const d = towerG(ctx, t, k, lit, hgt, A, col, colR, seed, crown && ((p) => crown(ctx, t, lit, p))); towerLabel(ctx, text, hgt - 70, size, '#FFD36E', A); return d; };
    const starCrown = (ctx, t, lit, [x, y]) => { line(ctx, [[x, y], [x, y - 40]], '#FFFFFF', 3, 1); G.star(ctx, x, y - 46, 12, { fill: '#FFD36E', lw: 2.5 }); if (lit) glow(ctx, x, y - 46, 34, '255,220,120', 0.7); };
    const heartCrown = (col, rgb) => (ctx, t, lit, [x, y]) => { heartPath(ctx, x, y - 26, 16); fillStroke(ctx, col, 3); if (lit) glow(ctx, x, y - 26, 36, rgb, 0.6); };
    const snowflake = (ctx, x, y, r, col, seed) => { for (let q = 0; q < 3; q++) { const a = q * Math.PI / 3; line(ctx, [[x - Math.cos(a) * r, y - Math.sin(a) * r], [x + Math.cos(a) * r, y + Math.sin(a) * r]], col, 3, seed + q); } };
    const wheel = (ctx, x, y, r, seed) => { E(ctx, x, y, r, r, '#2A2320', seed); E(ctx, x, y, r * 0.45, r * 0.45, '#BFC8D6', seed + 1, 2); };
    const kittenSmall = (ctx, x, y, s, fur, seed, lit) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); E(ctx, 0, -22, 26, 22, fur, seed); E(ctx, 0, -58, 24, 20, fur, seed + 1); for (const sd of [-1, 1]) poly(ctx, [[sd * 22, -66], [sd * 18, -88], [sd * 6, -74]], fur, seed + 2 + sd, 3); eye(ctx, -9, -60, 4.5, lit, seed + 5); eye(ctx, 9, -60, 4.5, lit, seed + 6); poly(ctx, [[-3, -52], [3, -52], [0, -48]], '#FF8FB0', seed + 7, 1.5); ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.strokeStyle = fur; ctx.beginPath(); ctx.moveTo(22, -10); ctx.quadraticCurveTo(46, -20, 36, -48 + Math.sin(G.t * 3) * 4); ctx.stroke(); ctx.restore(); ctx.restore(); };

    return {
      // ---------- first: the butter squish, asked for three times ----------
      butterSquish(ctx, t, k, lit) { // a squishy butter block on a blue plate: a kawaii face, a melting pat on top
        shadowE(ctx, 80, 30000 + k);
        E(ctx, 0, 0, 92, 40, '#6FB6FF', 30001); E(ctx, 0, -4, 76, 31, '#CFE8FF', 30002, 3);
        const sq = 1 + 0.03 * Math.sin(t * 4);
        ctx.save(); ctx.scale(1 + (sq - 1) * 0.6, 1 / sq);
        const U0 = -0.32, U1 = 0.32, V0 = -0.26, V1 = 0.26, h = 74;
        box(ctx, U0, U1, V0, V1, 0, h, '#FFE07A', '#FFD04A', '#FFF1A8', 30003 + k);
        box(ctx, -0.12, 0.14, -0.12, 0.1, h, h + 16, '#FFF0A0', '#FFE27A', '#FFF8CC', 30004);
        for (let q = 0; q < 5; q++) { const [x, y] = P(U0 + 0.1 + q * 0.12, V1, h); R(ctx, x - 4, y - 2, 8, 12 + (q % 2) * 10, 4, '#FFF1A8', 30010 + q, 2); }
        onL(ctx, 0, 44, () => face(ctx, 0, 0, 1.3, lit, 30020), 0.26);
        door(ctx, ...P(U1, 0, 0).map((v, q) => v + (q ? 0 : 0)), 18, 32, '#E8A93A', 30030 + k);
        winR(ctx, 0.2, 0.08, 34, 56, U1, lit, 30031, false); winR(ctx, -0.08, -0.2, 34, 56, U1, lit, 30032, false);
        ctx.restore();
        sign(ctx, -70, -8, 70, 22, 'BUTTER', 15, '#FFFFFF', '#E8A93A', 30040);
        return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 150 };
      },

      // ---------- in-place rebuilds ----------
      tower400b: tower('#2FA8A0', '#4CC8BE', 400, '400', heartCrown('#FF5A8A', '255,120,170'), 30100),
      console5(ctx, t, k, lit) { // a game console standing up: a black core between two curved white wings, a blue light, a controller at the door
        shadowE(ctx, 70, 30200 + k);
        if (lit) glow(ctx, 0, -110, 120, '90,150,255', 0.35);
        for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(sd * 14, 0); ctx.lineTo(sd * 40, 0); ctx.bezierCurveTo(sd * 56, -70, sd * 50, -150, sd * 74, -236); ctx.quadraticCurveTo(sd * 40, -250, sd * 14, -224); ctx.closePath(); fillStroke(ctx, sd < 0 ? '#F4F6FA' : '#DDE2EC'); ctx.restore(); }
        R(ctx, -16, -226, 32, 226, 6, '#1E2230', 30201, 3); R(ctx, -50, -8, 100, 10, 4, '#1E2230', 30209, 2.5);
        line(ctx, [[-15, -210], [-15, -6]], lit ? '#6FB6FF' : '#2E4A8E', 3, 30202); line(ctx, [[15, -210], [15, -6]], lit ? '#6FB6FF' : '#2E4A8E', 3, 30203);
        for (const [x, y] of [[-40, -150], [40, -150], [-42, -90], [42, -90]]) rwin(ctx, x, y, 8, lit, 30204 + x + y, '#BFE3FF');
        door(ctx, 0, -2, 18, 34, '#3A4258', 30210 + k);
        ctx.save(); ctx.translate(56, -6); R(ctx, -26, -14, 52, 18, 9, '#F4F6FA', 30211, 2.5); for (const sd of [-1, 1]) E(ctx, sd * 20, -2, 9, 9, '#F4F6FA', 30212 + sd, 2.5); E(ctx, -12, -6, 3, 3, INK, 30215, 0); E(ctx, 12, -6, 3, 3, INK, 30216, 0); ctx.restore();
        return { garland: [[-40, -6], [-56, -100], [-74, -236], [74, -236], [56, -100]], sag: 4, top: 270 };
      },
      gingerMan(ctx, t, k, lit) { // a gingerbread man house: icing outline, three button windows, a door in the belly, a red bow tie
        shadowE(ctx, 70, 30300 + k);
        const c = '#C07A40', sw = Math.sin(t * 3) * 0.12;
        for (const sd of [-1, 1]) { R(ctx, sd * 18 - 15, -60, 30, 64, 14, c, 30301 + sd, 4); ctx.save(); ctx.translate(sd * 46, -126); ctx.rotate(sd * (1.1 + (sd > 0 ? sw : 0))); R(ctx, -14, -10, 28, 66, 14, c, 30303 + sd, 4); ctx.restore(); }
        R(ctx, -46, -150, 92, 104, 34, c, 30305 + k, 4);
        E(ctx, 0, -186, 46, 42, c, 30306 + k);
        icing(ctx, arcG(9, 0, -186, 38, 34, Math.PI * 0.15, Math.PI * 0.85), 30307);
        for (const sd of [-1, 1]) { eye(ctx, sd * 15, -194, 6, lit, 30308 + sd); E(ctx, sd * 28, -176, 6, 4, 'rgba(255,120,120,0.7)', 30310 + sd, 0); }
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(0, -184, 14, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); ctx.restore();
        poly(ctx, [[-16, -152], [0, -144], [-16, -136]], '#E0394F', 30312, 2.5); poly(ctx, [[16, -152], [0, -144], [16, -136]], '#E0394F', 30313, 2.5);
        for (const y of [-124, -100]) rwin(ctx, 0, y, 8, lit, 30314 + y);
        door(ctx, 0, -48, 22, 36, '#7A3E1E', 30320 + k);
        for (const sd of [-1, 1]) icing(ctx, [[sd * 10, -6], [sd * 26, -6]], 30321 + sd);
        return { garland: [[-46, -150], [0, -158], [46, -150]], sag: 5, top: 250 };
      },
      paris(ctx, t, k, lit) { // Paris: an iron lattice tower with a little café house between its legs and a tricolour
        shadowE(ctx, 84, 30400 + k);
        const iron = '#8A6A4A', L = (a) => [[-74 + a * 56, -a * 150]];
        ctx.save(); ctx.lineJoin = 'round';
        for (const sd of [-1, 1]) { poly(ctx, [[sd * 80, 0], [sd * 52, 0], [sd * 12, -190], [sd * 24, -190]], iron, 30401 + sd, 3); for (let q = 0; q < 6; q++) { const y0 = -q * 30, y1 = -(q + 1) * 30; const x0 = sd * (66 - q * 9), x1 = sd * (66 - (q + 1) * 9); line(ctx, [[x0 - sd * 12, y0], [x1 + sd * 10, y1]], G.tint(iron, -0.3), 1.6, 30410 + q * 2 + sd); line(ctx, [[x0 + sd * 10, y0], [x1 - sd * 12, y1]], G.tint(iron, -0.3), 1.6, 30420 + q * 2 + sd); } }
        R(ctx, -66, -98, 132, 12, 3, iron, 30430, 3); R(ctx, -36, -196, 72, 10, 3, iron, 30431, 3);
        poly(ctx, [[-18, -196], [18, -196], [6, -300], [-6, -300]], iron, 30432, 3);
        for (let q = 0; q < 5; q++) line(ctx, [[-16 + q * 2, -200 - q * 20], [16 - q * 2, -220 - q * 20]], G.tint(iron, -0.3), 1.5, 30433 + q);
        line(ctx, [[0, -300], [0, -330]], INK, 3, 30440);
        ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, -88); ctx.quadraticCurveTo(0, -150, 50, -88); ctx.strokeStyle = iron; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
        box(ctx, -0.18, 0.18, -0.12, 0.12, 0, 40, '#F4E6CC', '#E6D2B0', null, 30441 + k);
        poly(ctx, [P(-0.2, 0.2, 40), P(0.2, 0.2, 40), P(0.2, 0.2, 30), P(-0.2, 0.2, 30)], '#E0394F', 30442, 2.5);
        door(ctx, ...P(0, 0.12, 0), 14, 24, '#2F5AA8', 30443 + k); winR(ctx, 0.08, -0.06, 8, 28, 0.18, lit, 30444, false);
        const fl = Math.sin(t * 8) * 3; const [fx, fy] = [0, -330];
        poly(ctx, [[fx, fy], [fx + 12, fy + fl * 0.3], [fx + 12, fy + 16 + fl * 0.3], [fx, fy + 16]], '#2F5AA8', 30445, 2); poly(ctx, [[fx + 12, fy + fl * 0.3], [fx + 24, fy + fl * 0.6], [fx + 24, fy + 16 + fl * 0.6], [fx + 12, fy + 16 + fl * 0.3]], '#FFFFFF', 30446, 2); poly(ctx, [[fx + 24, fy + fl * 0.6], [fx + 36, fy + fl], [fx + 36, fy + 16 + fl], [fx + 24, fy + 16 + fl * 0.6]], '#E0394F', 30447, 2);
        if (lit) for (let q = 0; q < 10; q++) { const tw = (Math.sin(t * 6 + q * 2.3) + 1) / 2; if (tw > 0.6) sparkle(ctx, (U.hash(q, 301) - 0.5) * 100 * (1 - q / 12), -40 - q * 26, 6, t * 8 + q); }
        sign(ctx, 0, -116, 66, 22, 'ПАРИЖ', 16, '#1A1D44', '#FFD36E', 30450);
        return { garland: [[-80, -4], [-30, -150], [-12, -196]], sag: 3, top: 350 };
      },
      block10: tower('#E9B872', '#F4CF94', 150, '10', (ctx, t, lit, [x, y]) => { R(ctx, x - 20, y - 26, 40, 22, 4, '#C8463D', 30501, 2.5); }, 30500, 0.3, 26),
      tower1000b: tower('#3A7BD5', '#5A9BEE', 520, '1000', heartCrown('#6FC2FF', '120,200,255'), 30600),
      breadLoaf(ctx, t, k, lit) { // a loaf of bread: a golden crust dome, the cut slice is the front wall with round windows
        shadowE(ctx, 84, 30700 + k);
        const loaf = (dx, dy, fill, crust, seed) => { ctx.save(); ctx.translate(dx, dy); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.lineTo(-70, -70); ctx.bezierCurveTo(-82, -110, -50, -140, -20, -124); ctx.bezierCurveTo(0, -150, 30, -150, 44, -124); ctx.bezierCurveTo(76, -136, 88, -100, 70, -70); ctx.lineTo(70, 0); ctx.closePath(); ctx.fillStyle = crust; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); if (fill) { ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-60, -70); ctx.bezierCurveTo(-70, -102, -46, -126, -20, -112); ctx.bezierCurveTo(0, -136, 30, -136, 42, -112); ctx.bezierCurveTo(68, -122, 76, -96, 60, -70); ctx.lineTo(60, 0); ctx.closePath(); ctx.fillStyle = fill; ctx.fill(); ctx.restore(); } ctx.restore(); };
        loaf(34, -20, null, '#B9692E', 30701); loaf(0, 0, '#F6DFA8', '#C8843A', 30702);
        for (let q = 0; q < 14; q++) E(ctx, (U.hash(q, 703) - 0.5) * 100, -20 - U.hash(q, 704) * 90, 2, 1.5, '#E2C080', 30705 + q, 0);
        rwin(ctx, -30, -76, 10, lit, 30720); rwin(ctx, 30, -76, 10, lit, 30721);
        door(ctx, 0, -2, 22, 40, '#8E5A3A', 30722 + k);
        for (const [x, y] of [[50, -128], [80, -132], [96, -118]]) line(ctx, [[x, y], [x + 10, y - 6]], '#8E4A1E', 3, 30730 + x);
        return { garland: [[-70, -70], [-20, -124], [44, -124], [70, -70]], sag: 4, top: 180 };
      },

      // ---------- the orders waiting since episode 5 ----------
      energyCan(ctx, t, k, lit) { // an energy-drink can: black with green claw stripes, a silver top with a tab
        shadowE(ctx, 60, 30800 + k);
        cyl(ctx, 0, 0, 54, 196, '#1C2420', 30801);
        ctx.save(); ctx.beginPath(); ctx.rect(-54, -200, 108, 200); ctx.clip();
        for (const dx of [-20, 0, 20]) { ctx.beginPath(); ctx.moveTo(dx - 6, -60); for (let q = 0; q < 6; q++) ctx.lineTo(dx + (q % 2 ? 6 : -6) + q * 1.5, -60 - q * 20); ctx.lineWidth = 8; ctx.strokeStyle = lit ? '#7CFF5A' : '#3FA82E'; ctx.stroke(); }
        ctx.restore();
        if (lit) glow(ctx, 0, -110, 70, '120,255,90', 0.35);
        E(ctx, 0, -196, 54, 27, '#C9D3E6', 30802); E(ctx, 0, -196, 42, 20, '#AEB8C8', 30803, 2); R(ctx, -10, -204, 20, 10, 5, '#DDE3EC', 30804, 2);
        rwin(ctx, -28, -160, 7, lit, 30805, '#B6FF9A'); rwin(ctx, 28, -160, 7, lit, 30806, '#B6FF9A');
        door(ctx, 0, 14, 20, 36, '#3FA82E', 30807 + k);
        return { garland: arcG(7, 0, -176, 54, 27, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 240 };
      },
      pointe(ctx, t, k, lit) { // a ballet pointe shoe standing on its toe, satin ribbons wound up and tied in a bow
        shadowE(ctx, 50, 30900 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-14, 0); ctx.bezierCurveTo(-30, -20, -52, -120, -48, -190); ctx.lineTo(48, -190); ctx.bezierCurveTo(52, -120, 30, -20, 14, 0); ctx.closePath(); fillStroke(ctx, '#F7B7C8'); ctx.restore();
        R(ctx, -16, -8, 32, 12, 4, '#E89AAE', 30901, 3);
        E(ctx, 0, -190, 48, 18, '#E8899E', 30902); E(ctx, 0, -190, 38, 12, '#B85A72', 30903, 2);
        ctx.save(); ctx.strokeStyle = '#FFC9D6'; ctx.lineWidth = 7; for (let q = 0; q < 4; q++) { ctx.beginPath(); ctx.moveTo(-42 + q * 3, -170 + q * 36); ctx.lineTo(40 - q * 4, -150 + q * 36); ctx.stroke(); } ctx.restore();
        const sw = Math.sin(t * 3) * 6;
        for (const sd of [-1, 1]) { poly(ctx, [[0, -206], [sd * 34, -228 + sw * sd * 0.3], [sd * 30, -196]], '#FF8FB0', 30905 + sd, 3); line(ctx, [[sd * 4, -200], [sd * 22 + sw, -150]], '#FF8FB0', 5, 30907 + sd); }
        E(ctx, 0, -206, 8, 8, '#FF8FB0', 30909, 3);
        rwin(ctx, -18, -110, 8, lit, 30910); rwin(ctx, 18, -80, 8, lit, 30911);
        door(ctx, 0, -14, 16, 28, '#B85A72', 30912 + k);
        return { garland: arcG(7, 0, -190, 48, 18, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 240 };
      },
      tower100000: tower('#7A4ACF', '#9A6AE6', 900, '100000', starCrown, 31000, 0.2, 22),
      whiteBlackRoof(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#FFFFFF', R: '#E6E9F0', roof: '#2A2A33', door: '#2A2A33', flower: '#E0394F', seed: 31100, porch: true }); },
      tower10000b: tower('#2FA87A', '#4CC898', 640, '10000', starCrown, 31200, 0.2, 22),
      stadium7(ctx, t, k, lit) { // a little football stadium: red stands round a green pitch, floodlights, a scoreboard with a big 7
        shadowE(ctx, 96, 31300 + k);
        E(ctx, 0, -16, 92, 46, '#C8263D', 31301); E(ctx, 0, -34, 92, 46, '#E0394F', 31302);
        for (let q = 0; q < 3; q++) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, -34, 88 - q * 10, 44 - q * 5, 0, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 2; ctx.stroke(); ctx.restore(); }
        E(ctx, 0, -34, 60, 28, '#3FA85A', 31303, 3);
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.ellipse(0, -34, 12, 6, 0, 0, Math.PI * 2); ctx.moveTo(-30, -48); ctx.lineTo(30, -20); ctx.stroke(); ctx.restore();
        E(ctx, 8 * Math.sin(t * 3), -36, 4, 4, '#FFFFFF', 31304, 1.5);
        for (const [x, y] of [[-84, -40], [84, -40]]) { line(ctx, [[x, y], [x, y - 90]], '#5A6278', 3, 31305 + x); R(ctx, x - 12, y - 102, 24, 12, 2, lit ? '#FFF4C2' : '#9AA3B8', 31306 + x, 2); if (lit) glow(ctx, x, y - 96, 36, '255,250,210', 0.6); }
        R(ctx, -36, -150, 72, 58, 6, '#1A1D44', 31310, 3); line(ctx, [[-20, -92], [-20, -70]], '#5A6278', 4, 31311); line(ctx, [[20, -92], [20, -70]], '#5A6278', 4, 31312);
        label(ctx, '7', 0, -104, 52, lit ? '#FFD36E' : '#C9A040');
        door(ctx, 0, 24, 20, 30, '#8E1A2E', 31313 + k);
        return { garland: arcG(9, 0, -34, 92, 46, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 170 };
      },
      kaaba(ctx, t, k, lit) { // the Kaaba: a black cube with a golden band and a golden door, on a white marble square
        shadowE(ctx, 90, 31400 + k);
        poly(ctx, quad(P(-0.56, -0.56, 0), P(0.56, -0.56, 0), P(0.56, 0.56, 0), P(-0.56, 0.56, 0)), '#F4F0E6', 31401, 3);
        const U0 = -0.3, U1 = 0.3, V0 = -0.3, V1 = 0.3, h = 112;
        box(ctx, U0, U1, V0, V1, 0, h, '#1E1E24', '#2A2A32', '#34343E', 31402 + k);
        for (const [z0, z1] of [[78, 92]]) { poly(ctx, quad(P(U0, V1, z0), P(U1, V1, z0), P(U1, V1, z1), P(U0, V1, z1)), '#D8A93A', 31403, 2); poly(ctx, quad(P(U1, V1, z0), P(U1, V0, z0), P(U1, V0, z1), P(U1, V1, z1)), '#C8992A', 31404, 2); }
        poly(ctx, quad(P(0.06, V1, 10), P(0.2, V1, 10), P(0.2, V1, 56), P(0.06, V1, 56)), '#D8A93A', 31405, 2.5);
        if (lit) for (const [u, v] of [[-0.48, 0.48], [0.48, 0.48], [0.48, -0.48]]) { const [x, y] = P(u, v, 0); line(ctx, [[x, y], [x, y - 34]], '#8E8A80', 2, 31406 + u * 10); glow(ctx, x, y - 36, 18, '255,220,150', 0.8); E(ctx, x, y - 36, 4, 4, '#FFF4C2', 31407, 1); }
        return { top: 190 };
      },
      firTurquoise(ctx, t, k, lit) { // a huge turquoise fir: five tiers, snow on every edge, silver baubles, a star
        ctx.save(); ctx.scale(1.2, 1.2);
        shadowE(ctx, 84, 31500 + k);
        R(ctx, -18, -34, 36, 36, 4, '#7A4A2A', 31501, 3);
        const tiers = [[-34, 92, 72], [-92, 76, 66], [-144, 60, 60], [-192, 44, 54], [-236, 30, 48]];
        tiers.forEach(([y, w, h], q) => { poly(ctx, [[-w, y], [w, y], [w * 0.18, y - h], [-w * 0.18, y - h]], q % 2 ? '#2FB8B0' : '#22A39A', 31502 + q, 4); poly(ctx, [[-w, y], [w, y], [w * 0.8, y - 10], [-w * 0.8, y - 10]], '#FFFFFF', 31508 + q, 2); });
        poly(ctx, [[-20, -280], [20, -280], [0, -312]], '#22A39A', 31515, 4);
        if (lit) glow(ctx, 0, -326, 50, '255,220,120', 0.8); G.star(ctx, 0, -326, 17, { fill: '#FFD36E', lw: 3 });
        for (const [x, y, c] of [[-56, -46, '#DDE6F4'], [48, -60, '#FFD36E'], [-30, -104, '#FFFFFF'], [40, -150, '#DDE6F4'], [-26, -198, '#FFD36E'], [16, -244, '#FFFFFF']]) E(ctx, x, y, 7, 7, c, 31520 + x, 2);
        for (const [x, y] of [[-20, -66], [24, -118], [-16, -170]]) rwin(ctx, x, y, 7, lit, 31530 + y);
        door(ctx, 0, 2, 16, 30, '#C8463D', 31540 + k);
        ctx.restore();
        return { garland: [[-96, -48], [84, -112], [-66, -176], [48, -232]].map(([x, y]) => [x * 1.2, y * 1.2]), sag: 8, top: 410 };
      },
      stoneTower(ctx, t, k, lit) { // a round stone tower: a spiral of windows, a violet cone roof and a flag
        shadowE(ctx, 56, 31600 + k);
        cyl(ctx, 0, 0, 44, 220, '#A8A2B4', 31601);
        ctx.save(); ctx.beginPath(); ctx.rect(-44, -222, 88, 222); ctx.clip(); for (let r = 0; r < 14; r++) for (let c = 0; c < 4; c++) { const x = -44 + c * 24 + (r % 2) * 12, y = -10 - r * 16; ctx.strokeStyle = 'rgba(60,50,80,0.35)'; ctx.lineWidth = 1.5; ctx.strokeRect(x, y - 14, 22, 14); } ctx.restore();
        for (let q = 0; q < 4; q++) rwin(ctx, -22 + q * 14, -60 - q * 38, 7, lit, 31602 + q);
        for (let q = 0; q < 6; q++) R(ctx, -44 + q * 16, -236, 12, 16, 2, '#B8B2C4', 31610 + q, 2.5);
        poly(ctx, [[-52, -232], [52, -232], [0, -330]], '#7A4ACF', 31620, 4);
        line(ctx, [[0, -330], [0, -360]], INK, 3, 31621); const fl = Math.sin(t * 8) * 3; poly(ctx, [[0, -360], [24, -354 + fl], [0, -346]], '#FFD36E', 31622, 2.5);
        door(ctx, 0, 18, 22, 36, '#5A3A28', 31623 + k);
        return { garland: arcG(7, 0, -220, 44, 22, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 370 };
      },
      f1car(ctx, t, k, lit) { // a Formula 1 car-house: a long red body, front and rear wings, fat tyres, a cockpit window
        shadowE(ctx, 96, 31700 + k);
        R(ctx, 70, -60, 18, 50, 3, '#1E2230', 31701, 3); R(ctx, 56, -74, 46, 14, 3, '#C8263D', 31702, 3);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-104, -20); ctx.lineTo(-104, -32); ctx.lineTo(-40, -44); ctx.lineTo(-10, -66); ctx.lineTo(40, -70); ctx.lineTo(80, -50); ctx.lineTo(84, -20); ctx.closePath(); fillStroke(ctx, '#E0263D'); ctx.restore();
        R(ctx, -116, -24, 30, 10, 3, '#1E2230', 31703, 3);
        win(ctx, [[-14, -62], [8, -82], [36, -80], [40, -64]], lit, 31704, false, '#BFE3FF');
        line(ctx, [[-6, -78], [34, -84]], '#1E2230', 4, 31705);
        R(ctx, -60, -42, 70, 8, 3, '#FFFFFF', 31706, 0);
        for (const x of [-74, 56]) wheel(ctx, x, -18, 22, 31707 + x);
        door(ctx, 16, -24, 14, 30, '#8E1A2E', 31710 + k);
        label(ctx, 'F1', -60, -22, 20, '#FFFFFF');
        return { garland: [[-104, -32], [-40, -44], [-10, -66], [40, -70], [80, -50]], sag: 3, top: 130 };
      },
      soccerBall(ctx, t, k, lit) { // a giant football: white hexagons, black pentagons, windows in the white, a door at the bottom
        shadowE(ctx, 80, 31800 + k);
        const r = 84, cy = -r;
        E(ctx, 0, cy, r, r, '#FFFFFF', 31801);
        const ng = (x, y, s, n, a0) => Array.from({ length: n }, (_, q) => [x + Math.cos(a0 + q * 2 * Math.PI / n) * s, y + Math.sin(a0 + q * 2 * Math.PI / n) * s]);
        ctx.save(); ctx.beginPath(); ctx.arc(0, cy, r - 2, 0, Math.PI * 2); ctx.clip();
        const c = ng(0, cy - 4, 26, 5, -Math.PI / 2); poly(ctx, c, '#1E1E24', 31802, 3);
        c.forEach(([x, y], q) => { const a = -Math.PI / 2 + q * 2 * Math.PI / 5; const o = [Math.cos(a) * 76, cy - 4 + Math.sin(a) * 76]; line(ctx, [[x, y], [Math.cos(a) * 48, cy - 4 + Math.sin(a) * 48]], '#5A5A66', 3, 31810 + q); poly(ctx, ng(o[0], o[1], 24, 5, a + Math.PI / 5), '#1E1E24', 31803 + q, 3); const b = a + Math.PI / 5; line(ctx, [[Math.cos(a) * 48, cy - 4 + Math.sin(a) * 48], [Math.cos(b) * 60, cy - 4 + Math.sin(b) * 60]], '#5A5A66', 3, 31815 + q); line(ctx, [[Math.cos(a) * 48, cy - 4 + Math.sin(a) * 48], [Math.cos(a - Math.PI / 5) * 60, cy - 4 + Math.sin(a - Math.PI / 5) * 60]], '#5A5A66', 3, 31820 + q); });
        ctx.restore();
        E(ctx, -30, cy - 40, 16, 10, 'rgba(255,255,255,0.5)', 31825, 0);
        for (const [x, y] of [[-40, -104], [40, -104]]) rwin(ctx, x, y, 8, lit, 31826 + x);
        door(ctx, 0, -4, 22, 34, '#3A62A8', 31828 + k);
        return { garland: arcG(9, 0, cy, r - 4, r - 4, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 190 };
      },
      mushroom(ctx, t, k, lit) { // the mushroom house from the picture: a brown cap, a cream stem with a round door, a ladder, clover
        shadowE(ctx, 80, 31900 + k);
        cyl(ctx, 0, 0, 40, 92, '#F4E6CC', 31901);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-96, -90); ctx.bezierCurveTo(-96, -190, 96, -190, 96, -90); ctx.quadraticCurveTo(0, -70, -96, -90); fillStroke(ctx, '#8E5A3A'); ctx.restore();
        for (const [x, y, r] of [[-50, -122, 9], [10, -150, 11], [56, -118, 8]]) E(ctx, x, y, r, r * 0.7, '#B27A52', 31902 + x, 0);
        icing(ctx, arcG(9, 0, -88, 92, 16, Math.PI * 0.05, Math.PI * 0.95), 31905);
        E(ctx, 0, -26, 20, 22, '#7A4A2A', 31906, 3); E(ctx, 8, -26, 2.5, 2.5, '#FFD36E', 31907, 0);
        rwin(ctx, -22, -66, 8, lit, 31908); rwin(ctx, 24, -60, 7, lit, 31909);
        ctx.save(); ctx.translate(52, 0); ctx.rotate(0.25); line(ctx, [[-8, 0], [-8, -96]], '#8E5A3A', 4, 31910); line(ctx, [[8, 0], [8, -96]], '#8E5A3A', 4, 31911); for (let q = 1; q < 6; q++) line(ctx, [[-8, -q * 16], [8, -q * 16]], '#8E5A3A', 3, 31912 + q); ctx.restore();
        for (const [x, y] of [[-62, -4], [-40, 8]]) { for (let q = 0; q < 3; q++) { const a = -Math.PI / 2 + q * 2 * Math.PI / 3; heartPath(ctx, x + Math.cos(a) * 6, y - 10 + Math.sin(a) * 6, 5); fillStroke(ctx, '#3FA85A', 1.5); } line(ctx, [[x, y - 8], [x + 2, y]], '#2F7A5A', 2, 31920 + x); }
        return { garland: arcG(9, 0, -100, 94, 30, Math.PI * 1.05, Math.PI * 1.95), sag: 3, top: 210 };
      },
      muscleCar(ctx, t, k, lit) { // a black muscle car-house: a long hood with a scoop, red stripes, fat wheels, bright headlights
        shadowE(ctx, 100, 32000 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-108, -22); ctx.lineTo(-108, -58); ctx.lineTo(-64, -62); ctx.lineTo(-40, -96); ctx.lineTo(24, -96); ctx.lineTo(44, -64); ctx.lineTo(108, -58); ctx.lineTo(110, -22); ctx.closePath(); fillStroke(ctx, '#24242C'); ctx.restore();
        R(ctx, 58, -72, 30, 10, 3, '#1A1A20', 32001, 2.5);
        win(ctx, [[-58, -64], [-36, -90], [-6, -90], [-6, -64]], lit, 32002, false); win(ctx, [[2, -64], [2, -90], [20, -90], [36, -64]], lit, 32003, false);
        for (const dy of [-46, -40]) R(ctx, -106, dy, 214, 3, 1, '#E0263D', 32004 + dy, 0);
        if (lit) glow(ctx, 112, -46, 30, '255,240,180', 0.8); R(ctx, 104, -52, 8, 10, 3, '#FFF4C2', 32006, 2);
        R(ctx, -112, -52, 6, 10, 2, '#FF3D3D', 32007, 2);
        for (const x of [-66, 66]) wheel(ctx, x, -20, 22, 32008 + x);
        door(ctx, -20, -24, 16, 36, '#3A3A44', 32010 + k);
        return { garland: [[-108, -58], [-64, -62], [-40, -96], [24, -96], [44, -64], [108, -58]], sag: 3, top: 130 };
      },
      swampHouse(ctx, t, k, lit) { // a swamp house: a big hollow stump on a green bog, a round wooden door, cattails, a "БОЛОТО" sign
        E(ctx, 0, 0, 104, 44, '#5E7A3A', 32100); E(ctx, 12, 4, 70, 26, '#6E8E44', 32101, 0);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-54, -110); ctx.lineTo(-66, -136); ctx.lineTo(-30, -126); ctx.lineTo(0, -144); ctx.lineTo(26, -124); ctx.lineTo(60, -134); ctx.lineTo(52, -106); ctx.lineTo(62, 0); ctx.closePath(); fillStroke(ctx, '#8A6A3E'); ctx.restore();
        for (const x of [-40, -14, 14, 40]) line(ctx, [[x, -10], [x + 4, -112]], '#6E522E', 2, 32102 + x);
        poly(ctx, [[-30, -126], [0, -144], [26, -124], [0, -112]], '#B79A62', 32106, 3);
        cyl(ctx, 30, -124, 8, 30, '#6E522E', 32107);
        E(ctx, 0, -32, 24, 30, '#7A4A2A', 32108, 3); line(ctx, [[0, -60], [0, -4]], '#5A3A1E', 2, 32109); E(ctx, 10, -32, 3, 3, '#FFD36E', 32110, 0);
        rwin(ctx, -30, -84, 8, lit, 32111); rwin(ctx, 30, -84, 8, lit, 32112);
        for (const [x, h] of [[-90, 70], [-80, 56], [84, 64]]) { line(ctx, [[x, 0], [x + Math.sin(t * 2 + x) * 3, -h]], '#3F6A2E', 3, 32113 + x); R(ctx, x - 4 + Math.sin(t * 2 + x) * 3, -h - 4, 8, 22, 4, '#6E4A2A', 32114 + x, 2); }
        line(ctx, [[74, 6], [70, -60]], '#6E522E', 4, 32120); ctx.save(); ctx.translate(70, -62); ctx.rotate(-0.12); sign(ctx, 0, 0, 74, 24, 'БОЛОТО', 15, '#B79A62', '#3A2A1A', 32121); ctx.restore();
        return { garland: [[-66, -136], [-30, -126], [0, -144], [26, -124], [60, -134]], sag: 3, top: 180 };
      },
      shawarmaHeart(ctx, t, k, lit) { // a shawarma house with a big pink heart sign on a pole
        const d = D0.shawarma(ctx, t, k, lit);
        line(ctx, [[-76, 4], [-76, -150]], '#5A6278', 4, 32201);
        const b = 1 + 0.08 * Math.max(0, Math.sin(t * 6)); ctx.save(); ctx.translate(-76, -168); ctx.scale(b, b); heartPath(ctx, 0, 0, 22); fillStroke(ctx, '#FF4F7A', 3.5); ctx.restore();
        if (lit) glow(ctx, -76, -168, 46, '255,100,140', 0.6);
        return { ...d, top: Math.max(d.top || 200, 220) };
      },
      diamond15: tower('#8FD8F5', '#B8ECFF', 214, '15', (ctx, t, lit, [x, y]) => { // a big cut diamond on the roof
        const g = [[x - 44, y - 30], [x - 26, y - 52], [x + 26, y - 52], [x + 44, y - 30], [x, y + 6]];
        poly(ctx, g, '#CFF4FF', 32301, 3); line(ctx, [[x - 44, y - 30], [x + 44, y - 30]], '#7FC8E8', 2, 32302); for (const dx of [-26, 0, 26]) line(ctx, [[x + dx * 0.6, y - 30], [x, y + 6]], '#7FC8E8', 2, 32303 + dx); line(ctx, [[x - 10, y - 52], [x - 16, y - 30]], '#7FC8E8', 2, 32307); line(ctx, [[x + 10, y - 52], [x + 16, y - 30]], '#7FC8E8', 2, 32308);
        if (lit) { glow(ctx, x, y - 26, 60, '180,240,255', 0.6); for (let q = 0; q < 3; q++) sparkle(ctx, x - 40 + q * 40, y - 64 + (q % 2) * 20, 9, t * 6 + q * 2); }
      }, 32300, 0.22, 24),
      catGreyOlivia(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#9AA0AE', '#E4E7EE', '#7A8090', 32400); for (const sd of [-1, 1]) poly(ctx, [[34, -150], [34 + sd * 16, -160], [34 + sd * 16, -140]], '#FF8FB0', 32401 + sd, 2.5); E(ctx, 34, -150, 5, 5, '#FF5A8A', 32404, 2); R(ctx, -30, -80, 60, 8, 4, '#6FB6FF', 32405, 2); return d; },
      car3(ctx, t, k, lit) { // a car three storeys tall: a big rounded blue car body with three rows of windows
        shadowE(ctx, 92, 32500 + k);
        R(ctx, -84, -226, 168, 206, 30, '#3FA9F5', 32501, 4);
        R(ctx, -84, -60, 168, 10, 4, '#FFFFFF', 32502, 0);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) win(ctx, [[-66 + c * 46, -80 - r * 52], [-30 + c * 46, -80 - r * 52], [-30 + c * 46, -116 - r * 52], [-66 + c * 46, -116 - r * 52]], lit && U.hash(r, c, 325) > 0.2, 32503 + r * 3 + c, false);
        line(ctx, [[-60, -232], [60, -232]], '#2A2D40', 4, 32520); for (const x of [-50, 50]) line(ctx, [[x, -232], [x, -226]], '#2A2D40', 3, 32521 + x);
        if (lit) glow(ctx, 86, -40, 30, '255,240,180', 0.7); R(ctx, 80, -48, 10, 14, 4, '#FFF4C2', 32523, 2);
        for (const x of [-52, 52]) wheel(ctx, x, -16, 24, 32524 + x);
        door(ctx, 0, -22, 18, 32, '#24589E', 32526 + k);
        sign(ctx, 0, -246, 46, 18, '3 эт.', 13, '#FFFFFF', '#24589E', 32527);
        return { garland: [[-84, -200], [-60, -226], [60, -226], [84, -200]], sag: 4, top: 270 };
      },
      washer(ctx, t, k, lit) { // a washing machine: white box, a big round porthole with foamy blue water turning, knobs on top
        shadowE(ctx, 76, 32600 + k);
        const U0 = -0.32, U1 = 0.32, V0 = -0.3, V1 = 0.3, h = 150;
        box(ctx, U0, U1, V0, V1, 0, h, '#F4F6FA', '#DDE2EC', '#FFFFFF', 32601 + k);
        poly(ctx, quad(P(U0, V1, h - 24), P(U1, V1, h - 24), P(U1, V1, h), P(U0, V1, h)), '#C9D3E6', 32602, 2.5);
        onL(ctx, 0, 70, () => {
          E(ctx, 0, 0, 40, 40, '#9AA3B8', 32603, 4); E(ctx, 0, 0, 31, 31, lit ? '#6FC2FF' : '#2E4A6E', 32604, 3);
          ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 30, 0, Math.PI * 2); ctx.clip(); for (let q = 0; q < 6; q++) { const a = t * 4 + q; E(ctx, Math.cos(a) * 16, Math.sin(a) * 16, 7, 7, 'rgba(255,255,255,0.8)', 32605 + q, 0); } ctx.restore();
          ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, 0, 24, 3.6, 4.6); ctx.stroke(); ctx.restore();
          for (const x of [-36, -22]) E(ctx, x, -60, 5, 5, '#5A6278', 32612 + x, 2); R(ctx, 8, -66, 30, 12, 3, lit ? '#7CE38B' : '#2E4A3E', 32615, 2);
        }, V1);
        door(ctx, ...P(U1, 0, 0), 18, 34, '#9AA3B8', 32620 + k);
        winR(ctx, 0.2, 0.08, 70, 100, U1, lit, 32621, false);
        return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 200 };
      },
      heartKitty(ctx, t, k, lit) { // a big red heart house with a little kitten sitting on top
        shadowE(ctx, 80, 32700 + k);
        heartPath(ctx, 0, -86, 78); fillStroke(ctx, '#E0394F', 4);
        heartPath(ctx, -20, -112, 22); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
        rwin(ctx, -32, -100, 10, lit, 32701); rwin(ctx, 32, -100, 10, lit, 32702);
        door(ctx, 0, -18, 22, 40, '#8E1A2E', 32703 + k);
        kittenSmall(ctx, 34, -148, 0.85, '#F6F2EC', 32704, lit);
        return { garland: [[-96, -110], [-56, -148], [-6, -140]], sag: 4, top: 240 };
      },
      phone(ctx, t, k, lit) { // a smartphone house standing upright: the screen is the front wall, full of glowing app icons
        shadowE(ctx, 70, 32800 + k);
        const U0 = -0.3, U1 = 0.3, V0 = -0.05, V1 = 0.05, h = 240;
        box(ctx, U0, U1, V0, V1, 0, h, '#2A2D3A', '#1E2028', '#3A3E50', 32801 + k);
        const S0 = P(U0 + 0.03, V1, 10), S1 = P(U1 - 0.03, V1, 10), S2 = P(U1 - 0.03, V1, h - 10), S3 = P(U0 + 0.03, V1, h - 10);
        if (lit) glow(ctx, ...lerpP(S0, S2, 0.5), 110, '150,200,255', 0.4);
        poly(ctx, [S0, S1, S2, S3], lit ? '#7FA8FF' : '#2E3A6E', 32802, 3);
        const I = (a, b) => lerpP(lerpP(S0, S1, a), lerpP(S3, S2, a), b);
        const C = ['#FF5A5A', '#FFD36E', '#7CE38B', '#6FB6FF', '#FF8AD8', '#B07ACF'];
        onL(ctx, 0, 0, () => {}, V1);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const [x, y] = I(0.2 + c * 0.3, 0.45 + r * 0.13); R(ctx, x - 7, y - 7, 14, 14, 4, lit ? C[(r * 3 + c) % 6] : '#4A5A8E', 32810 + r * 3 + c, 1.5); }
        { const [x, y] = I(0.5, 0.2); label(ctx, '12:00', x, y + 5, 16, '#FFFFFF'); }
        { const [x, y] = I(0.5, 0.96); R(ctx, x - 9, y - 3, 18, 5, 2, '#1E2028', 32830, 0); }
        door(ctx, ...P(0, V1, 0), 14, 22, '#1E2028', 32831 + k);
        return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 5, top: 280 };
      },
      candyVan(ctx, t, k, lit) { // a house on wheels that sells candy canes: a cream camper, a striped awning, a jar of canes
        shadowE(ctx, 100, 32900 + k);
        R(ctx, -96, -124, 176, 104, 24, '#FFF4DC', 32901, 4); R(ctx, -96, -70, 176, 14, 0, '#E0394F', 32902, 0);
        for (const x of [-56, 44]) wheel(ctx, x, -18, 20, 32903 + x);
        line(ctx, [[80, -40], [104, -34]], '#5A6278', 4, 32905);
        win(ctx, [[-80, -84], [-40, -84], [-40, -112], [-80, -112]], lit, 32906, false);
        ctx.save(); for (let q = 0; q < 6; q++) { poly(ctx, [[-30 + q * 18, -128], [-12 + q * 18, -128], [-8 + q * 18, -96], [-26 + q * 18, -96]], q % 2 ? '#FFFFFF' : '#E0394F', 32907 + q, 2); } ctx.restore();
        R(ctx, -32, -96, 110, 18, 3, '#C8A070', 32915, 3);
        R(ctx, 30, -120, 26, 24, 6, 'rgba(220,240,255,0.7)', 32916, 2.5);
        for (let q = 0; q < 3; q++) { ctx.save(); ctx.translate(36 + q * 7, -112); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 12); ctx.lineTo(0, -10); ctx.arc(4, -10, 4, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#E0394F'; ctx.lineWidth = 2; ctx.setLineDash([3, 3]); ctx.stroke(); ctx.restore(); }
        for (const x of [-60, 70]) { ctx.save(); ctx.translate(x, -136); ctx.rotate(x < 0 ? -0.2 : 0.2); ctx.strokeStyle = '#E0394F'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(0, 14); ctx.lineTo(0, -10); ctx.arc(8, -10, 8, Math.PI, 0); ctx.stroke(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 7; ctx.setLineDash([5, 5]); ctx.stroke(); ctx.restore(); }
        sign(ctx, -10, -152, 104, 22, 'КАРАМЕЛЬ', 15, '#E0394F', '#FFFFFF', 32920);
        door(ctx, -66, -22, 18, 36, '#C8463D', 32921 + k);
        return { garland: [[-96, -110], [-60, -124], [56, -124], [80, -110]], sag: 4, top: 180 };
      },
      kitten(ctx, t, k, lit) { ctx.save(); ctx.scale(0.75, 0.75); const d = catG(ctx, t, k, lit, '#F2A65A', '#FFF1DC', '#D9803A', 33000); ctx.restore(); return { garland: d.garland.map(([x, y]) => [x * 0.75, y * 0.75]), sag: 4, top: 140 }; },
      tower1000c: tower('#FF8A5A', '#FFA97E', 520, '1000', starCrown, 33100),
      bananaBow(ctx, t, k, lit) { // a banana standing up, gently curved, with a big pink bow tied round its middle
        shadowE(ctx, 60, 33200 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-30, 0); ctx.bezierCurveTo(-70, -80, -50, -180, 10, -236); ctx.lineTo(24, -228); ctx.bezierCurveTo(-6, -170, 10, -70, 46, -6); ctx.quadraticCurveTo(10, 8, -30, 0); fillStroke(ctx, '#FFD83D'); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(-10, -10); ctx.bezierCurveTo(-34, -80, -20, -170, 16, -228); ctx.strokeStyle = 'rgba(200,150,20,0.5)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        R(ctx, 6, -246, 14, 20, 4, '#6E4A2A', 33201, 3);
        rwin(ctx, -18, -150, 8, lit, 33202); rwin(ctx, -10, -60, 8, lit, 33203);
        for (const sd of [-1, 1]) poly(ctx, [[-14, -118], [-14 + sd * 38, -138], [-14 + sd * 34, -96]], '#FF6FA8', 33204 + sd, 3);
        E(ctx, -14, -118, 10, 10, '#FF4F92', 33207, 3); line(ctx, [[-18, -110], [-30, -80]], '#FF6FA8', 5, 33208); line(ctx, [[-10, -110], [0, -82]], '#FF6FA8', 5, 33209);
        door(ctx, 8, -4, 18, 30, '#C89A2E', 33210 + k);
        return { garland: [[-44, -60], [-46, -150], [10, -236]], sag: 3, top: 270 };
      },
      castleYellow(ctx, t, k, lit) { // a yellow castle — and a small snowman at the gate (her first wish)
        const d = castleG(ctx, t, k, lit, '#F6D36A', '#FFE28A', '#E89A2E', '#E0394F', 33300);
        ctx.save(); ctx.translate(-70, 30); snowman(ctx, t, k, lit, 0.35, (c) => { R(c, -16, -214, 32, 6, 2, '#1A1D44', 33301, 2); R(c, -10, -238, 20, 26, 3, '#1A1D44', 33302, 2); }, '#E0394F', 33303); ctx.restore();
        return d;
      },
      mecca(ctx, t, k, lit) { // the Great Mosque of Mecca in miniature: a white arcade round the Kaaba, four tall minarets
        shadowE(ctx, 100, 33400 + k);
        E(ctx, 0, -6, 100, 48, '#F4F0E6', 33401);
        for (let q = 0; q < 12; q++) { const a = Math.PI * (q / 11); const x = Math.cos(a) * 94, y = -6 - Math.sin(a) * 44; R(ctx, x - 7, y - 30, 14, 30, 6, '#FFFFFF', 33402 + q, 2); } // back arches
        E(ctx, 0, -8, 70, 32, '#EDE6D4', 33420, 2);
        const U0 = -0.17, U1 = 0.17, V0 = -0.17, V1 = 0.17, h = 66;
        box(ctx, U0, U1, V0, V1, 0, h, '#1E1E24', '#2A2A32', '#34343E', 33421 + k);
        poly(ctx, quad(P(U0, V1, 44), P(U1, V1, 44), P(U1, V1, 52), P(U0, V1, 52)), '#D8A93A', 33422, 2); poly(ctx, quad(P(U1, V1, 44), P(U1, V0, 44), P(U1, V0, 52), P(U1, V1, 52)), '#C8992A', 33423, 2);
        poly(ctx, quad(P(0.03, V1, 6), P(0.11, V1, 6), P(0.11, V1, 32), P(0.03, V1, 32)), '#D8A93A', 33424, 2);
        for (let q = 0; q < 9; q++) { const a = Math.PI * (1 + q / 8); const x = Math.cos(a) * 94, y = -6 - Math.sin(a) * 44; R(ctx, x - 7, y - 26, 14, 26, 6, '#FFFFFF', 33430 + q, 2); if (lit) glow(ctx, x, y - 14, 12, '255,220,150', 0.5); } // front arches
        for (const [x, y] of [[-96, -10], [96, -10], [-40, -50], [40, -50]]) { cyl(ctx, x, y, 7, 170, '#F4F0E6', 33440 + x); R(ctx, x - 9, y - 130, 18, 6, 2, '#C9D3E6', 33441, 1.5); poly(ctx, [[x - 7, y - 170], [x + 7, y - 170], [x, y - 196]], '#D8C9A0', 33442 + x, 2.5); line(ctx, [[x, y - 196], [x, y - 206]], '#D8A93A', 2.5, 33443); if (lit) glow(ctx, x, y - 140, 14, '255,230,160', 0.7); }
        return { top: 240 };
      },
      reindeer(ctx, t, k, lit) { // a New Year reindeer house: brown body, big antlers wound with fairy lights, a glowing red nose
        shadowE(ctx, 86, 33500 + k);
        for (const x of [-50, -26, 26, 50]) R(ctx, x - 8, -50, 16, 52, 6, '#7A4A2A', 33501 + x, 3);
        E(ctx, 0, -76, 78, 42, '#9A6038', 33505 + k);
        E(ctx, 0, -66, 50, 24, '#E8C9A0', 33506, 3);
        R(ctx, 42, -150, 30, 74, 14, '#9A6038', 33507, 4);
        E(ctx, 60, -168, 36, 30, '#9A6038', 33508);
        const ant = [[46, -190], [30, -236], [12, -250], [30, -236], [44, -262], [30, -236], [26, -214], [8, -220]], ant2 = ant.map(([x, y]) => [120 - x, y]);
        for (const a of [ant, ant2]) G.line(ctx, a, { color: '#C89A6A', lw: 7, seed: 33510 });
        eye(ctx, 50, -176, 6, lit, 33511); eye(ctx, 76, -176, 6, lit, 33512);
        if (lit) glow(ctx, 92, -160, 26, '255,60,60', 0.8); E(ctx, 92, -160, 10, 9, '#FF3D3D', 33513, 3);
        door(ctx, 0, -42, 18, 30, '#5A3A1E', 33514 + k);
        rwin(ctx, -44, -84, 8, lit, 33515);
        return { garland: [...ant.slice(0, 3), [46, -190], ...ant2.slice(0, 3)], sag: 2, top: 280 };
      },
      chickFreckles(ctx, t, k, lit) { // a round yellow chick with freckles on its cheeks
        shadowE(ctx, 74, 33600 + k);
        const b = Math.sin(t * 4) * 3;
        for (const sd of [-1, 1]) E(ctx, sd * 30, 0, 14, 7, '#F29A2E', 33601 + sd, 3);
        E(ctx, 0, -84 + b * 0.3, 80, 82, '#FFE14A', 33603 + k);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 76, -84); ctx.rotate(sd * (0.4 + 0.15 * Math.sin(t * 6))); E(ctx, 0, 10, 14, 28, '#FFD12A', 33604 + sd); ctx.restore(); }
        for (let q = 0; q < 3; q++) { ctx.save(); ctx.translate(-10 + q * 10, -164); ctx.rotate(-0.4 + q * 0.4); E(ctx, 0, -8, 4, 11, '#FFD12A', 33610 + q, 2); ctx.restore(); }
        for (const sd of [-1, 1]) { eye(ctx, sd * 26, -108, 8, lit, 33615 + sd); for (let q = 0; q < 4; q++) E(ctx, sd * (34 + (q % 2) * 8), -84 + Math.floor(q / 2) * 7 - (q % 2) * 3, 2.2, 2.2, '#B8742E', 33620 + q + sd * 5, 0); }
        poly(ctx, [[-9, -96], [9, -96], [0, -84]], '#F29A2E', 33630, 2.5);
        door(ctx, 0, -8, 22, 36, '#E0A82E', 33631 + k);
        return { garland: arcG(9, 0, -84, 78, 80, Math.PI * 1.15, Math.PI * 1.85), sag: 2, top: 190 };
      },
      cake(ctx, t, k, lit) { // a pastry house: a cupcake in a striped paper case, a swirl of pink cream and a cherry
        shadowE(ctx, 70, 33700 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-52, 0); ctx.lineTo(-64, -90); ctx.lineTo(64, -90); ctx.lineTo(52, 0); ctx.closePath(); fillStroke(ctx, '#FFF4DC'); ctx.clip(); for (let q = -5; q <= 5; q++) { ctx.fillStyle = '#FF9EBB'; ctx.beginPath(); ctx.moveTo(q * 12 - 3, 0); ctx.lineTo(q * 14 - 3, -90); ctx.lineTo(q * 14 + 4, -90); ctx.lineTo(q * 12 + 4, 0); ctx.fill(); } ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(-52, 0); ctx.lineTo(-64, -90); ctx.lineTo(64, -90); ctx.lineTo(52, 0); ctx.closePath(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        for (const [y, w] of [[-100, 74], [-132, 58], [-160, 40], [-182, 22]]) E(ctx, 0, y, w, 22, '#FFC1D6', 33701 + y);
        for (let q = 0; q < 8; q++) { const x = -54 + q * 15; R(ctx, x - 2, -116 - (q % 3) * 4, 4, 8, 2, ['#FFD36E', '#7CE38B', '#6FB6FF', '#FFFFFF'][q % 4], 33710 + q, 0); }
        E(ctx, 0, -210, 14, 14, '#D81B3D', 33720); line(ctx, [[2, -222], [12, -240]], '#2F7A5A', 3, 33721);
        rwin(ctx, -30, -50, 8, lit, 33722); rwin(ctx, 30, -50, 8, lit, 33723);
        door(ctx, 0, -2, 20, 34, '#E07AAE', 33724 + k);
        return { garland: arcG(9, 0, -100, 72, 22, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 250 };
      },
      tower100b: tower('#8E6FD8', '#AE8FF0', 300, '100', (ctx, t, lit, [x, y]) => { snowflake(ctx, x, y - 30, 20, '#FFFFFF', 33801); if (lit) glow(ctx, x, y - 30, 30, '200,230,255', 0.6); }, 33800),
      chickSmall(ctx, t, k, lit) { // a fluffy chick just hatched: its head and wings peeking out of a big cracked egg
        shadowE(ctx, 70, 33900 + k);
        E(ctx, 0, -120, 50, 46, '#FFE14A', 33901 + k);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 52, -96); ctx.rotate(sd * (0.6 + 0.3 * Math.sin(t * 8))); E(ctx, 0, -10, 12, 22, '#FFD12A', 33902 + sd); ctx.restore(); }
        poly(ctx, [[-6, -168], [0, -186], [6, -168]], '#FFD12A', 33905, 2);
        eye(ctx, -16, -128, 7, lit, 33906); eye(ctx, 16, -128, 7, lit, 33907); poly(ctx, [[-8, -116], [8, -116], [0, -104]], '#F29A2E', 33908, 2.5);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-64, -90); for (let q = 0; q <= 8; q++) ctx.lineTo(-64 + q * 16, -90 - (q % 2 ? 18 : 0)); ctx.lineTo(64, -60); ctx.bezierCurveTo(64, 10, -64, 10, -64, -60); ctx.closePath(); fillStroke(ctx, '#FFFFFF'); ctx.restore();
        for (const [x, y] of [[-30, -40], [30, -46]]) rwin(ctx, x, y, 8, lit, 33910 + x);
        door(ctx, 0, -4, 20, 34, '#F29A2E', 33912 + k);
        return { garland: [[-64, -90], [-32, -96], [0, -90], [32, -96], [64, -90]], sag: 3, top: 200 };
      },
      lollipop(ctx, t, k, lit) { // a New Year candy cane house: a tall red-and-white striped hook with a green bow
        shadowE(ctx, 60, 34000 + k);
        ctx.save(); ctx.lineCap = 'round';
        const path = () => { ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-10, -200); ctx.arc(30, -200, 40, Math.PI, 0); ctx.lineTo(70, -170); };
        path(); ctx.lineWidth = 58; ctx.strokeStyle = INK; ctx.stroke(); path(); ctx.lineWidth = 50; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
        path(); ctx.lineWidth = 50; ctx.strokeStyle = '#E0263D'; ctx.setLineDash([16, 16]); ctx.lineDashOffset = -t * 20; ctx.stroke(); ctx.restore();
        for (const sd of [-1, 1]) poly(ctx, [[-10, -150], [-10 + sd * 34, -168], [-10 + sd * 30, -132]], '#2F9A5A', 34001 + sd, 3);
        E(ctx, -10, -150, 9, 9, '#2F7A5A', 34004, 3);
        rwin(ctx, -10, -90, 9, lit, 34005); rwin(ctx, 34, -236, 7, lit, 34006);
        door(ctx, -10, 24, 22, 40, '#2F7A5A', 34007 + k);
        return { garland: [[-38, -60], [-40, -210], [10, -246], [70, -230]], sag: 3, top: 290 };
      },
      darkFortress(ctx, t, k, lit) { // a huge black fortress: jagged walls, a tall spiked tower, a fiery window between two horns
        shadowE(ctx, 96, 34100 + k);
        const U0 = -0.42, U1 = 0.42, V0 = -0.34, V1 = 0.34, h = 60;
        box(ctx, U0, U1, V0, V1, 0, h, '#2A2630', '#36313E', '#3E3846', 34101 + k, { color: 'rgba(0,0,0,0.25)', gap: 8 });
        for (let q = 0; q < 8; q++) { const [x, y] = P(U0 + 0.05 + q * 0.105, V1, h); poly(ctx, [[x - 6, y + 1], [x + 6, y + 1], [x, y - 16]], '#2A2630', 34102 + q, 2.5); }
        door(ctx, ...P(0, V1, 0), 26, 40, '#5A1A12', 34110 + k);
        const [cx, cy] = P(0, 0, h);
        poly(ctx, [[cx - 40, cy + 10], [cx + 40, cy + 10], [cx + 22, cy - 300], [cx - 22, cy - 300]], '#24202A', 34111, 4, { color: 'rgba(0,0,0,0.3)', gap: 7 });
        for (let q = 0; q < 5; q++) { const y = cy - 40 - q * 52, w = 40 - q * 3.6; for (const sd of [-1, 1]) poly(ctx, [[cx + sd * w, y], [cx + sd * (w + 18), y - 14], [cx + sd * w, y - 20]], '#1C1820', 34112 + q * 2 + sd, 2.5); if (lit) { glow(ctx, cx, y - 14, 14, '255,120,40', 0.6); R(ctx, cx - 4, y - 22, 8, 14, 2, '#FF8A3D', 34125 + q, 1.5); } }
        for (const sd of [-1, 1]) poly(ctx, [[cx + sd * 6, cy - 300], [cx + sd * 26, cy - 300], [cx + sd * 30, cy - 380], [cx + sd * 14, cy - 330]], '#1C1820', 34130 + sd, 3);
        if (lit) glow(ctx, cx, cy - 334, 60, '255,110,30', 0.85); E(ctx, cx, cy - 334, 11, 20, lit ? '#FF7A1E' : '#6A2A12', 34133, 2.5); if (lit) E(ctx, cx, cy - 334, 3, 14, '#FFE06A', 34134, 0);
        return { top: 470 };
      },
      grocery(ctx, t, k, lit) { // a grocery shop: a big shop window, a green-and-white awning, crates of fruit, a "ПРОДУКТЫ" sign
        shadowE(ctx, 86, 34200 + k);
        const U0 = -0.38, U1 = 0.38, V0 = -0.3, V1 = 0.3, h = 80;
        box(ctx, U0, U1, V0, V1, 0, h, '#F4E6CC', '#E6D2B0', '#FFF4E0', 34201 + k);
        win(ctx, quad(P(-0.32, V1, 10), P(-0.04, V1, 10), P(-0.04, V1, 52), P(-0.32, V1, 52)), lit, 34202, true);
        for (let q = 0; q < 5; q++) { const [x, y] = P(-0.3 + q * 0.055, V1, 16); E(ctx, x, y - 4, 4, 4, ['#FF5A3D', '#FFB02E', '#7CE38B', '#FFD83D', '#FF5A3D'][q], 34203 + q, 1.5); }
        door(ctx, ...P(0.18, V1, 0), 18, 38, '#2F7A5A', 34210 + k);
        for (let q = 0; q < 6; q++) { const a = U0 - 0.02 + q * 0.133, b = a + 0.133; poly(ctx, quad(P(a, V1, 62), P(b, V1, 62), P(b, V1 + 0.12, 50), P(a, V1 + 0.12, 50)), q % 2 ? '#FFFFFF' : '#2F9A5A', 34211 + q, 2); }
        winR(ctx, 0.2, 0.04, 20, 56, U1, lit, 34220); winR(ctx, -0.04, -0.2, 20, 56, U1, lit, 34221);
        onL(ctx, 0, h + 24, () => { R(ctx, -64, -20, 128, 30, 6, '#2F7A5A', 34222, 3); label(ctx, 'ПРОДУКТЫ', 0, 2, 18, '#FFFFFF'); }, V1);
        for (const [u, c] of [[-0.42, '#FF8A1E'], [0.44, '#E0263D']]) { const [x, y] = P(u, V1 + 0.22, 0); R(ctx, x - 14, y - 16, 28, 16, 2, '#B8865A', 34230 + u * 10, 2.5); for (let q = 0; q < 3; q++) E(ctx, x - 8 + q * 8, y - 18, 5, 5, c, 34232 + q, 1.5); }
        return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 150 };
      },
      burj(ctx, t, k, lit) { // the tallest building in the world, as asked: a stepped silver needle that beats every tower in town
        shadowE(ctx, 70, 34300 + k);
        const tiers = [[0, 300, 0.26], [300, 520, 0.21], [520, 720, 0.16], [720, 880, 0.12], [880, 1000, 0.08], [1000, 1080, 0.05]];
        let topZ = 0;
        tiers.forEach(([z0, z1, a], q) => {
          box(ctx, -a, a, -a, a, z0, z1, '#8EA0BE', '#B4C4DE', '#EAF2FF', 34301 + q * 3);
          for (let z = z0 + 10; z < z1 - 6; z += 12) { const on = lit && U.hash(z, q, 34320) > 0.25; line(ctx, [P(-a + 0.02, a, z), P(a - 0.02, a, z)], on ? '#FFE8A8' : '#5A6E96', 2.2, 34321 + z); line(ctx, [P(a, a - 0.02, z), P(a, -a + 0.02, z)], on ? '#FFF1C8' : '#6A80A8', 2.2, 34322 + z); }
          topZ = z1;
        });
        const [sx, sy] = P(0, 0, topZ);
        poly(ctx, [[sx - 5, sy], [sx + 5, sy], [sx, sy - 190]], '#DDE6F4', 34340, 3);
        const bl = 0.5 + 0.5 * Math.sin(t * 5); if (lit) glow(ctx, sx, sy - 194, 46, '255,80,80', 0.5 + 0.4 * bl); E(ctx, sx, sy - 194, 6, 6, '#FF5A5A', 34341, 0);
        onL(ctx, 0, 820, () => { R(ctx, -64, -20, 128, 28, 8, '#1A1D44', 34342, 3); label(ctx, 'Бурдж Халифа', 0, 0, 16, '#FFD36E'); }, 0.12);
        door(ctx, ...P(0, 0.26, 0), 18, 30, '#3A4258', 34343 + k);
        return { garland: [P(-0.26, 0.26, 40), P(0.26, 0.26, 40), P(0.26, -0.26, 40)], sag: 3, top: topZ + 230 };
      },
      snowyWhite(ctx, t, k, lit) { // a white winter house buried in snow: thick snow on the roof, icicles, drifts, a garland
        const d = pretty(ctx, t, k, lit, { L: '#FFFFFF', R: '#E9EEF6', roof: '#DDE6F4', door: '#6FA8DC', flower: '#6FB6FF', seed: 34400, porch: false, heart: false });
        for (let q = 0; q < 8; q++) { const [x, y] = P(-0.4 + q * 0.11, 0.35, 54); poly(ctx, [[x - 3, y], [x + 3, y], [x, y + 10 + (q % 3) * 6]], '#DFF2FF', 34410 + q, 1.5); }
        for (const [x, w] of [[-70, 34], [64, 40], [0, 26]]) E(ctx, x, 14, w, 12, '#FFFFFF', 34420 + x, 3);
        return d;
      },
      nugget(ctx, t, k, lit) { // a golden chicken nugget house with a little cup of sauce beside it
        shadowE(ctx, 84, 34500 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-80, -10); ctx.bezierCurveTo(-96, -70, -60, -130, -10, -122); ctx.bezierCurveTo(30, -140, 90, -110, 84, -60); ctx.bezierCurveTo(98, -24, 70, 4, 20, -2); ctx.bezierCurveTo(-20, 8, -64, 10, -80, -10); fillStroke(ctx, '#E8A93A'); ctx.restore();
        for (let q = 0; q < 26; q++) E(ctx, (U.hash(q, 451) - 0.5) * 150, -12 - U.hash(q, 452) * 104, 2.5, 2, U.hash(q, 453) > 0.5 ? '#C8862A' : '#F6C85A', 34501 + q, 0);
        rwin(ctx, -40, -66, 9, lit, 34530); rwin(ctx, 40, -70, 9, lit, 34531);
        door(ctx, 0, -4, 20, 36, '#8E5A1E', 34532 + k);
        cyl(ctx, 96, 6, 18, 20, '#FFFFFF', 34533); E(ctx, 96, -14, 15, 7, '#E0394F', 34534, 1.5);
        return { garland: [[-84, -50], [-40, -124], [30, -130], [86, -76]], sag: 3, top: 160 };
      },
      chickenBucket(ctx, t, k, lit) { // a big red-and-white striped bucket of chicken, drumsticks sticking out of the top
        shadowE(ctx, 74, 34600 + k);
        for (const [x, a] of [[-30, -0.3], [0, 0], [30, 0.35], [-10, 0.15]]) { ctx.save(); ctx.translate(x, -170); ctx.rotate(a); E(ctx, 0, -26, 20, 26, '#D8902E', 34601 + x); R(ctx, -5, -4, 10, 20, 4, '#FFF4DC', 34602 + x, 2.5); E(ctx, -5, 18, 6, 6, '#FFF4DC', 34603 + x, 2); E(ctx, 5, 18, 6, 6, '#FFF4DC', 34604 + x, 2); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-70, -170); ctx.lineTo(70, -170); ctx.lineTo(50, 0); ctx.closePath(); ctx.fillStyle = '#FFFFFF'; ctx.fill(); ctx.clip(); for (let q = -3; q <= 3; q++) { ctx.fillStyle = '#D81B3D'; ctx.beginPath(); ctx.moveTo(q * 17 - 6, 0); ctx.lineTo(q * 23 - 8, -170); ctx.lineTo(q * 23 + 4, -170); ctx.lineTo(q * 17 + 3, 0); ctx.fill(); } ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-70, -170); ctx.lineTo(70, -170); ctx.lineTo(50, 0); ctx.closePath(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        E(ctx, 0, -170, 70, 14, '#FFFFFF', 34610, 3);
        R(ctx, -36, -126, 72, 40, 8, '#FFFFFF', 34611, 3); label(ctx, 'КУРОЧКА', 0, -100, 14, '#D81B3D');
        rwin(ctx, -30, -60, 8, lit, 34612); rwin(ctx, 30, -60, 8, lit, 34613);
        door(ctx, 0, -2, 20, 34, '#8E1A2E', 34614 + k);
        return { garland: [[-70, -170], [0, -158], [70, -170]], sag: 4, top: 260 };
      },
      // ---------- the newest orders ----------
      smileyCool(ctx, t, k, lit) { // a big yellow smiley ball in black sunglasses, grinning
        shadowE(ctx, 80, 34700 + k);
        E(ctx, 0, -86, 84, 84, '#FFD83D', 34701 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-64, -114); ctx.lineTo(64, -114); ctx.lineTo(60, -100); ctx.quadraticCurveTo(44, -76, 20, -96); ctx.lineTo(-20, -96); ctx.quadraticCurveTo(-44, -76, -60, -100); ctx.closePath(); fillStroke(ctx, '#1E1E24', 3); ctx.restore();
        if (lit) { const g = (Math.sin(t * 3) + 1) / 2; line(ctx, [[-50 + g * 20, -110], [-40 + g * 20, -100]], 'rgba(255,255,255,0.8)', 3, 34702); line(ctx, [[30 + g * 20, -110], [40 + g * 20, -100]], 'rgba(255,255,255,0.8)', 3, 34703); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-40, -60); ctx.quadraticCurveTo(0, -26, 44, -66); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.lineCap = 'round'; ctx.stroke(); ctx.restore();
        door(ctx, 0, -4, 22, 30, '#E8A92E', 34704 + k);
        return { garland: arcG(9, 0, -86, 82, 82, Math.PI * 1.15, Math.PI * 1.85), sag: 2, top: 190 };
      },
      footballField(ctx, t, k, lit) { // a football pitch house: a striped green pitch, two goals with nets, a little clubhouse, a ball
        const U0 = -0.54, U1 = 0.54, V0 = -0.36, V1 = 0.36;
        poly(ctx, quad(P(U0, V0, 0), P(U1, V0, 0), P(U1, V1, 0), P(U0, V1, 0)), '#3FA85A', 34800, 3);
        for (let q = 0; q < 6; q++) { const a = U0 + q * (U1 - U0) / 6; if (q % 2) poly(ctx, quad(P(a, V0, 0), P(a + (U1 - U0) / 6, V0, 0), P(a + (U1 - U0) / 6, V1, 0), P(a, V1, 0)), '#4CB866', 34801 + q, 0); }
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; const L = (pts) => { ctx.beginPath(); pts.forEach((p, q) => (q ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.stroke(); };
        L([P(U0 + 0.04, V0 + 0.04), P(U1 - 0.04, V0 + 0.04), P(U1 - 0.04, V1 - 0.04), P(U0 + 0.04, V1 - 0.04), P(U0 + 0.04, V0 + 0.04)]); L([P(0, V0 + 0.04), P(0, V1 - 0.04)]); ctx.restore();
        { const [x, y] = P(0, 0); ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.ellipse(x, y, 22, 11, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        for (const u of [U0 + 0.04, U1 - 0.04]) { const a = P(u, -0.12, 0), b = P(u, 0.12, 0); line(ctx, [a, [a[0], a[1] - 26], [b[0], b[1] - 26], b], '#FFFFFF', 3.5, 34810 + u); ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 1; for (let q = 1; q < 5; q++) { const m = lerpP(a, b, q / 5); ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.lineTo(m[0], m[1] - 26); ctx.stroke(); } ctx.restore(); }
        box(ctx, -0.2, 0.2, V0 - 0.22, V0 - 0.02, 0, 54, '#F4F0E6', '#E2DCCD', null, 34820 + k);
        poly(ctx, quad(P(-0.24, V0 - 0.02, 54), P(0.24, V0 - 0.02, 54), P(0.24, V0 - 0.02, 44), P(-0.24, V0 - 0.02, 44)), '#2F5AA8', 34821, 2);
        door(ctx, ...P(0.06, V0 - 0.02, 0), 14, 26, '#2F5AA8', 34822 + k); winL(ctx, -0.16, -0.04, 14, 36, V0 - 0.02, lit, 34823);
        const bx = Math.sin(t * 2) * 0.2; { const [x, y] = P(bx, 0.1, 0); E(ctx, x, y - 6 - Math.abs(Math.sin(t * 6)) * 8, 6, 6, '#FFFFFF', 34824, 2); }
        for (const [u, v] of [[U0, V1], [U1, V0]]) { const [x, y] = P(u, v, 0); line(ctx, [[x, y], [x, y - 70]], '#5A6278', 3, 34830 + u); R(ctx, x - 10, y - 80, 20, 10, 2, lit ? '#FFF4C2' : '#9AA3B8', 34831 + u, 2); if (lit) glow(ctx, x, y - 76, 30, '255,250,210', 0.6); }
        return { garland: [P(-0.2, V0 - 0.02, 56), P(0.2, V0 - 0.02, 56)], sag: 4, top: 130 };
      },
      wizardCastle(ctx, t, k, lit) { // a wizard school castle: grey towers with pointed roofs, a red-and-gold banner with a lightning bolt, an owl flying round
        const d = castleG(ctx, t, k, lit, '#8A90A0', '#A4AAB8', '#3A3F6E', '#8E1A2E', 34900);
        const [x, y] = P(-0.3, 0.26, 0); cyl(ctx, x + 2, y - 10, 15, 150, '#7A8090', 34901); poly(ctx, [[x - 18, y - 158], [x + 22, y - 158], [x + 2, y - 220]], '#3A3F6E', 34902, 3); rwin(ctx, x + 2, y - 120, 5, lit, 34903);
        const [bx, by] = P(0.1, 0.26, 56); line(ctx, [[bx, by], [bx, by + 2]], INK, 2, 34904);
        R(ctx, bx - 14, by - 4, 28, 38, 2, '#8E1A2E', 34905, 2.5); poly(ctx, [[bx + 2, by + 2], [bx - 6, by + 16], [bx + 1, by + 16], [bx - 4, by + 30], [bx + 8, by + 12], [bx + 1, by + 12], [bx + 6, by + 2]], '#FFD36E', 34906, 1.5);
        const a = t * 1.6, ox = Math.cos(a) * 90, oy = -150 + Math.sin(a) * 26, fl = Math.sin(t * 14) * 8;
        E(ctx, ox, oy, 9, 8, '#FFFFFF', 34907, 2); for (const sd of [-1, 1]) poly(ctx, [[ox, oy], [ox + sd * 18, oy - 4 - fl], [ox + sd * 12, oy + 4]], '#F4F4F4', 34908 + sd, 1.5); E(ctx, ox - 3, oy - 2, 1.6, 1.6, INK, 34910, 0); E(ctx, ox + 3, oy - 2, 1.6, 1.6, INK, 34911, 0);
        return { ...d, top: 240 };
      },
    };
  };
})();
