// Episode 7 (595 followers): the ordered houses, read word for word from the liked comments.
// Same drawing space as designs4/5: origin at the lot centre, y up is negative, 70px tile; each returns { garland, sag, top, smoke }.
(function () {
  globalThis.DESIGNS7 = function (H) {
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
    const tiersBurj = [[0, 300, 0.26], [300, 520, 0.21], [520, 720, 0.16], [720, 880, 0.12], [880, 1000, 0.08], [1000, 1080, 0.05]];
    // a fir made of tiers: from z0 up to hgt, widest at the bottom; baubles, a garland, a star on top
    function firG(ctx, t, lit, x0, y0, hgt, w, n, col, seed, star = true) {
      const tiers = [];
      for (let q = 0; q < n; q++) { const zb = hgt * 0.06 + q * (hgt * 0.86 / n), zt = zb + hgt * 0.94 / n * 1.35, ww = w * (1 - q / (n + 0.6)); tiers.push([zb, zt, ww]); }
      R(ctx, x0 - w * 0.1, y0 - hgt * 0.08, w * 0.2, hgt * 0.08 + 2, 3, '#7A4A2A', seed, 3);
      tiers.forEach(([zb, zt, ww], q) => {
        ctx.save(); ctx.beginPath(); ctx.moveTo(x0 - ww, y0 - zb); for (let s = 0; s <= 6; s++) ctx.quadraticCurveTo(x0 - ww + (s - 0.5) * ww / 3, y0 - zb + 8, x0 - ww + s * ww / 3, y0 - zb); ctx.lineTo(x0, y0 - zt); ctx.closePath(); fillStroke(ctx, q % 2 ? G.tint(col, 0.08) : col, 3.5); ctx.restore();
        poly(ctx, [[x0 - ww * 0.45, y0 - zb - (zt - zb) * 0.55], [x0, y0 - zt], [x0 + ww * 0.3, y0 - zb - (zt - zb) * 0.65]], '#FFFFFF', seed + 20 + q, 2);
        for (let b = 0; b < 3 + (n - q); b++) { const u = (b + 0.5) / (3 + (n - q)), bx = x0 - ww * 0.85 + u * ww * 1.7, by = y0 - zb - 6 - U.hash(q, b, seed) * 10; const c = ['#E0394F', '#FFD36E', '#6FB6FF', '#FF8AD8', '#FFFFFF'][(b + q) % 5]; if (lit) glow(ctx, bx, by, 10, '255,220,150', 0.4); E(ctx, bx, by, 4.5, 4.5, c, seed + 40 + q * 9 + b, 1.5); }
      });
      for (let q = 0; q < tiers.length - 1; q++) { const [zb, , ww] = tiers[q]; garland(ctx, [[x0 - ww * 0.8, y0 - zb - 20], [x0 + ww * 0.8, y0 - zb - (tiers[q + 1][0] - zb) * 0.7]], seed + 200 + q, 6, 10); }
      if (star) { const sy = y0 - hgt - 6; if (lit) glow(ctx, x0, sy, 40, '255,220,120', 0.8); G.star(ctx, x0, sy, Math.max(12, w * 0.18), { fill: '#FFD36E', lw: 3, rot: Math.sin(t * 2) * 0.1 }); }
      return tiers;
    }
    // Grandfather Frost house: a long coat, a white beard, a hat, a staff and a sack of presents
    function dedMorozG(ctx, t, k, lit, coat, seed) {
      shadowE(ctx, 70, seed + k);
      const [bx, by] = [-64, -8];
      E(ctx, bx, by - 28, 32, 34, '#C8463D', seed + 1); line(ctx, [[bx - 10, by - 60], [bx + 8, by - 60]], '#E8C27A', 4, seed + 2); presents(ctx, [[bx - 6, by - 58, '#7CE38B', '#FFFFFF'], [bx + 12, by - 52, '#6FB6FF', '#FFD36E']], seed + 3);
      line(ctx, [[66, 2], [68, -186]], '#E8EEF8', 6, seed + 4); if (lit) glow(ctx, 68, -196, 30, '160,210,255', 0.8); G.star(ctx, 68, -196, 14, { fill: '#BFE3FF', lw: 2.5 });
      poly(ctx, [[-60, 2], [60, 2], [38, -128], [-38, -128]], coat, seed + 5 + k, 4);
      R(ctx, -64, -14, 128, 18, 9, '#FFFFFF', seed + 6, 3);
      line(ctx, [[0, -12], [0, -124]], '#FFFFFF', 11, seed + 7);
      for (let q = 0; q < 6; q++) { const x = q % 2 ? 26 : -26, y = -36 - Math.floor(q / 2) * 30; ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#F4F8FF'; ctx.lineWidth = 2.5; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke(); } ctx.restore(); }
      rwin(ctx, -24, -70, 8, lit, seed + 8); rwin(ctx, 24, -70, 8, lit, seed + 9);
      E(ctx, 0, -148, 29, 27, '#F6D2B6', seed + 10);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-30, -146); ctx.quadraticCurveTo(-34, -84, 0, -66); ctx.quadraticCurveTo(34, -84, 30, -146); ctx.quadraticCurveTo(0, -128, -30, -146); fillStroke(ctx, '#FFFFFF', 3); ctx.restore();
      for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(0, -132); ctx.quadraticCurveTo(sd * 16, -140, sd * 24, -130); fillStroke(ctx, '#FFFFFF', 2.5); ctx.restore(); }
      E(ctx, 0, -142, 7, 6, '#FF9C9C', seed + 11, 2); for (const sd of [-1, 1]) E(ctx, sd * 12, -156, 4, 4, INK, seed + 12 + sd, 0);
      ctx.save(); ctx.beginPath(); ctx.moveTo(-34, -166); ctx.quadraticCurveTo(0, -214, 34, -166); ctx.closePath(); fillStroke(ctx, coat); ctx.restore();
      R(ctx, -38, -172, 76, 15, 7, '#FFFFFF', seed + 14, 3);
      door(ctx, 0, 2, 22, 30, G.tint(coat, -0.4), seed + 15 + k);
      return { garland: [[-60, -14], [0, -6], [60, -14]], sag: 4, top: 230 };
    }
    // a cat house with its own coat: patches are [x, y, rx, ry, colour]
    function catCoat(ctx, t, k, lit, fur, belly, patches, seed) {
      const d = catG(ctx, t, k, lit, fur, belly, null, seed);
      patches.forEach(([x, y, rx, ry, c], q) => E(ctx, x, y, rx, ry, c, seed + 60 + q, 0));
      eye(ctx, -18, -112, 9, lit, seed + 7); eye(ctx, 18, -112, 9, lit, seed + 8);
      poly(ctx, [[-5, -98], [5, -98], [0, -92]], '#FF8FB0', seed + 9, 2);
      door(ctx, 0, 0, 22, 32, G.tint(fur, -0.35), seed + 12 + k);
      return d;
    }
    function castleTower(ctx, x, y, r, h, wall, cone, flag, t, lit, seed) {
      cyl(ctx, x, y, r, h, wall, seed);
      for (let q = 0; q < 3; q++) rwin(ctx, x, y - h * (0.3 + q * 0.22), r * 0.28, lit, seed + 1 + q);
      poly(ctx, [[x - r - 4, y - h], [x + r + 4, y - h], [x, y - h - r * 2.4]], cone, seed + 5, 3);
      line(ctx, [[x, y - h - r * 2.4], [x, y - h - r * 2.4 - 18]], INK, 2.5, seed + 6);
      const fl = Math.sin(t * 8 + seed) * 3; poly(ctx, [[x, y - h - r * 2.4 - 18], [x + 16, y - h - r * 2.4 - 13 + fl], [x, y - h - r * 2.4 - 8]], flag, seed + 7, 2);
    }

    return {
      // ---------- first: the Burj Khalifa wound in bright garlands ----------
      burjLights(ctx, t, k, lit) { ctx.save(); ctx.scale(1.35, 1.3); const r = this.burjLightsBody(ctx, t, k, lit); ctx.restore(); return { garland: r.garland.map(([x, y]) => [x * 1.35, y * 1.3]), sag: 3, top: r.top * 1.3 }; },
      burjLightsBody(ctx, t, k, lit) {
        if (lit) { for (let z = 60; z < 1200; z += 90) glow(ctx, 0, -z - 40, 110 - z * 0.05, '255,200,120', 0.32); }
        const d = D0.burj(ctx, t, k, lit);
        let s = 0;
        tiersBurj.forEach(([z0, z1, a], q) => {
          for (let z = z0 + 14; z < z1 - 10; z += 44) { garland(ctx, [P(-a - 0.02, a + 0.02, z), P(a + 0.02, a + 0.02, z + 16), P(a + 0.02, -a - 0.02, z + 32)], 41000 + s++, 2, 8); }
        });
        const [sx, sy] = P(0, 0, 1080);
        if (lit) { // searchlights from the top and fireworks round the spire: the first house of the episode
          for (const ph of [0, 2.2]) { const a = -Math.PI / 2 + Math.sin(t * 0.9 + ph) * 0.9; const L = 900, wd = 0.07; ctx.save(); ctx.globalAlpha = 0.22; const g = ctx.createLinearGradient(sx, sy - 190, sx + Math.cos(a) * L, sy - 190 + Math.sin(a) * L); g.addColorStop(0, 'rgba(255,245,200,1)'); g.addColorStop(1, 'rgba(255,245,200,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(sx, sy - 190); ctx.lineTo(sx + Math.cos(a - wd) * L, sy - 190 + Math.sin(a - wd) * L); ctx.lineTo(sx + Math.cos(a + wd) * L, sy - 190 + Math.sin(a + wd) * L); ctx.closePath(); ctx.fill(); ctx.restore(); }
          for (let f = 0; f < 4; f++) { const T0 = 1.3, ph = ((t + f * T0 / 4) % T0) / T0, cx = sx + (U.hash(f, Math.floor((t + f * T0 / 4) / T0), 77) - 0.5) * 360, cy = sy - 200 - U.hash(f, Math.floor((t + f * T0 / 4) / T0), 78) * 260; const c = ['255,90,90', '255,210,110', '120,230,140', '120,180,255'][f]; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.strokeStyle = `rgb(${c})`; ctx.lineWidth = 4; for (let q = 0; q < 12; q++) { const a = q / 12 * Math.PI * 2, r0 = ph * 70, r1 = ph * 100 + 6; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0 + ph * ph * 30); ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1 + ph * ph * 30); ctx.stroke(); } ctx.restore(); }
        }
        for (let q = 0; q < 8; q++) bulb(ctx, sx + (q % 2 ? 3 : -3), sy - 20 - q * 20, 4.5, q);
        if (lit) { glow(ctx, 0, -500, 260, '255,200,120', 0.18); for (let q = 0; q < 14; q++) { const tw = (Math.sin(t * 5 + q * 1.7) + 1) / 2; if (tw > 0.7) sparkle(ctx, (U.hash(q, 411) - 0.5) * 120, -60 - U.hash(q, 412) * 1150, 9, t * 8 + q); } }
        return { ...d, garland: [P(-0.27, 0.27, 6), P(0.27, 0.27, 6), P(0.27, -0.27, 6)] };
      },

      // ---------- in-place rebuilds ----------
      tower99999: tower('#E8B53A', '#F4CF6A', 1000, '99999', starCrown, 41100, 0.2, 20),
      parisNight(ctx, t, k, lit) { // the Eiffel tower again, this time all in golden night lights
        if (lit) glow(ctx, 0, -170, 190, '255,200,110', 0.35);
        const d = D0.paris(ctx, t, k, lit);
        for (const sd of [-1, 1]) for (let q = 0; q < 10; q++) { const u = q / 9; bulb(ctx, sd * (66 - u * 50), -u * 190, 3.6, q * 2 + (sd > 0 ? 1 : 0)); }
        for (let q = 0; q < 6; q++) bulb(ctx, (q % 2 ? 4 : -4) * (1 - q / 6), -206 - q * 18, 3.4, q);
        if (lit) { const sw = Math.sin(t * 1.5); ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFF1B8'; ctx.beginPath(); ctx.moveTo(0, -320); ctx.lineTo(sw * 220 - 30, -420); ctx.lineTo(sw * 220 + 30, -430); ctx.closePath(); ctx.fill(); ctx.restore(); }
        return d;
      },
      office200(ctx, t, k, lit) { // the office, now 200 floors: a taller glass grid, the same roof sign
        const d = towerG(ctx, t, k, lit, 520, 0.28, '#4E70A0', '#7A9CCA', 41200, ([x, y]) => { R(ctx, x - 44, y - 40, 88, 34, 6, '#1A1D44', 41201, 3); label(ctx, 'ОФИС', x, y - 15, 24, '#7CE38B'); });
        for (let z = 20; z < 516; z += 44) line(ctx, [P(-0.28, 0.28, z), P(0.28, 0.28, z)], '#C9D3E6', 2, 41202 + z);
        towerLabel(ctx, '200', 440, 26, '#FFD36E', 0.28);
        return d;
      },
      chocoHouse(ctx, t, k, lit) { // a chocolate house: chocolate-bar walls, a dark chocolate roof with white icing, candies
        const d = pretty(ctx, t, k, lit, { L: '#7A4A2A', R: '#5E3820', roof: '#3E2414', door: '#F4E1C0', flower: '#FF8AD8', seed: 41300, porch: true, heart: true, extra: (g) => icing(ctx, g, 41301, '#FFF4E0') });
        for (const z of [20, 44]) line(ctx, [P(-0.36, 0.28, z), P(-0.3, 0.28, z)], '#3E2414', 2, 41310 + z);
        for (const [x, c] of [[-74, '#E0394F'], [74, '#6FB6FF'], [-60, '#FFD36E']]) { E(ctx, x, 8, 8, 6, c, 41320 + x, 2); poly(ctx, [[x - 8, 8], [x - 15, 2], [x - 15, 14]], c, 41321 + x, 1.5); poly(ctx, [[x + 8, 8], [x + 15, 2], [x + 15, 14]], c, 41322 + x, 1.5); }
        sign(ctx, 0, -150, 88, 22, 'ШОКОЛАД', 14, '#3E2414', '#FFE7A8', 41330);
        return { ...d, top: 175 };
      },
      axolotl(ctx, t, k, lit) { // a pink axolotl: a round body, frilly gills, a happy smile, little legs and a tail
        shadowE(ctx, 76, 41400 + k);
        const sw = Math.sin(t * 3) * 0.2, pink = '#FFB3CF', dark = '#F27AA8';
        ctx.save(); ctx.translate(54, -26); ctx.rotate(-0.3 + sw); ctx.beginPath(); ctx.moveTo(0, -20); ctx.quadraticCurveTo(46, -30, 62, -6); ctx.quadraticCurveTo(40, 10, 0, 16); ctx.closePath(); fillStroke(ctx, pink); ctx.restore();
        E(ctx, 0, -46, 64, 46, pink, 41401 + k);
        for (const sd of [-1, 1]) { E(ctx, sd * 40, -4, 12, 8, pink, 41402 + sd, 3); E(ctx, sd * 20, 0, 11, 7, pink, 41404 + sd, 3); }
        for (const sd of [-1, 1]) for (let q = 0; q < 3; q++) { ctx.save(); ctx.translate(sd * 50, -136 + q * 18); ctx.rotate(sd * (-0.5 + q * 0.4) + Math.sin(t * 4 + q) * 0.08); E(ctx, sd * 22, 0, 24, 8, dark, 41410 + q * 3 + sd); for (let f = 0; f < 4; f++) E(ctx, sd * (8 + f * 10), -6, 4, 6, G.tint(dark, 0.2), 41420 + q * 9 + f + sd, 0); ctx.restore(); }
        E(ctx, 0, -122, 58, 44, pink, 41430 + k);
        for (const sd of [-1, 1]) { E(ctx, sd * 26, -128, 7, 8, INK, 41431 + sd, 0); E(ctx, sd * 26 + 2, -131, 2.5, 2.5, '#FFFFFF', 41433 + sd, 0); E(ctx, sd * 40, -112, 8, 5, 'rgba(255,90,140,0.6)', 41435 + sd, 0); }
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -120, 18, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore();
        rwin(ctx, -32, -46, 8, lit, 41440); rwin(ctx, 32, -46, 8, lit, 41441);
        door(ctx, 0, -4, 22, 36, dark, 41442 + k);
        return { garland: arcG(9, 0, -46, 62, 44, Math.PI * 1.05, Math.PI * 1.95), sag: 2, top: 200 };
      },
      maltipoo(ctx, t, k, lit) { // a small beige maltipoo: a curly round body, floppy ears, a black button nose, a pink tongue
        shadowE(ctx, 70, 41500 + k);
        const fur = '#E9D3B0', dk = '#D4B78E', wag = Math.sin(t * 10) * 0.4;
        ctx.save(); ctx.translate(56, -60); ctx.rotate(-0.5 + wag); for (let q = 0; q < 4; q++) E(ctx, 0, -q * 9, 10, 10, fur, 41501 + q, 2.5); ctx.restore();
        for (let q = 0; q < 10; q++) { const a = Math.PI * (q / 9); E(ctx, Math.cos(a) * 52, -40 - Math.sin(a) * 34, 20, 20, fur, 41510 + q, 3); }
        E(ctx, 0, -42, 56, 40, fur, 41520 + k, 0);
        for (const sd of [-1, 1]) for (const dx of [12, 34]) E(ctx, sd * dx, -2, 12, 8, fur, 41522 + dx + sd, 3);
        for (let q = 0; q < 9; q++) { const a = Math.PI * 2 * q / 9; E(ctx, Math.cos(a) * 40, -122 + Math.sin(a) * 34, 17, 17, fur, 41530 + q, 3); }
        E(ctx, 0, -122, 44, 38, fur, 41540 + k, 0);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 44, -128); ctx.rotate(sd * 0.2 + Math.sin(t * 4) * 0.05 * sd); for (let q = 0; q < 4; q++) E(ctx, 0, q * 14, 13, 12, dk, 41545 + q + sd * 5, 3); ctx.restore(); }
        E(ctx, 0, -110, 22, 16, '#F6E6CC', 41560, 2);
        for (const sd of [-1, 1]) { E(ctx, sd * 16, -132, 6, 7, INK, 41561 + sd, 0); E(ctx, sd * 16 + 2, -135, 2, 2, '#FFFFFF', 41563 + sd, 0); }
        E(ctx, 0, -116, 7, 5, INK, 41565, 0); E(ctx, 3, -100, 5, 7, '#FF7A9A', 41566, 2);
        R(ctx, -26, -94, 52, 9, 4, '#E0394F', 41567, 2); E(ctx, 0, -84, 6, 6, '#FFD36E', 41568, 2);
        rwin(ctx, -30, -40, 7, lit, 41569); rwin(ctx, 30, -40, 7, lit, 41570);
        door(ctx, 0, -4, 22, 32, '#B88E5E', 41571 + k);
        return { garland: [[-52, -70], [0, -80], [52, -70]], sag: 4, top: 190 };
      },
      ninjaRamen(ctx, t, k, lit) { // an orange ninja house: orange walls, a dark tiled roof, a red swirl, a steaming ramen bowl sign
        const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 62;
        shadowE(ctx, 70, 41600 + k);
        box(ctx, U0, U1, V0, V1, 0, h, '#FF8A1E', '#E8701A', null, 41601 + k, { color: 'rgba(0,0,0,0.1)', gap: 10 });
        poly(ctx, quad(P(U0, V1, 20), P(U1, V1, 20), P(U1, V1, 28), P(U0, V1, 28)), '#1E2230', 41602, 2);
        door(ctx, ...P(0.16, V1, 0), 18, 34, '#1E2230', 41603 + k);
        onL(ctx, -0.16, 42, () => { ctx.save(); ctx.strokeStyle = '#D81B3D'; ctx.lineWidth = 3.5; ctx.beginPath(); for (let a = 0; a < 4 * Math.PI; a += 0.2) { const r = 2 + a * 1.6; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); } ctx.stroke(); ctx.restore(); }, V1);
        winR(ctx, 0.18, 0.04, 16, 40, U1, lit, 41604); winR(ctx, -0.04, -0.18, 16, 40, U1, lit, 41605);
        const g = gable(ctx, U0, U1, V0, V1, h, 40, '#2A2E40', '#E8701A', 41606 + k, 0.12);
        for (const sd of [-1, 1]) { const [x, y] = P(sd > 0 ? U1 + 0.12 : U0 - 0.12, V1 + 0.12, h - 4); poly(ctx, [[x, y], [x + sd * 10, y - 12], [x + sd * 4, y - 2]], '#2A2E40', 41610 + sd, 2.5); }
        const [bx, by] = P(-0.1, 0.0, h + 40);
        ctx.save(); ctx.beginPath(); ctx.moveTo(bx - 34, by - 18); ctx.quadraticCurveTo(bx, by + 26, bx + 34, by - 18); ctx.closePath(); fillStroke(ctx, '#F4F0E6', 3); ctx.restore();
        E(ctx, bx, by - 18, 34, 8, '#F2C14E', 41620, 3); for (let q = 0; q < 3; q++) line(ctx, [[bx - 14 + q * 12, by - 20], [bx - 10 + q * 12, by - 22]], '#FFFFFF', 3, 41621 + q);
        E(ctx, bx + 10, by - 22, 6, 4, '#FFFFFF', 41624, 1.5); E(ctx, bx + 10, by - 22, 2.5, 2, '#F29A2E', 41625, 0);
        line(ctx, [[bx + 10, by - 18], [bx + 40, by - 54]], '#C8902E', 3, 41626); line(ctx, [[bx + 16, by - 18], [bx + 46, by - 50]], '#C8902E', 3, 41627);
        ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 3; for (let q = 0; q < 3; q++) { const ph = t * 2 + q; ctx.beginPath(); ctx.moveTo(bx - 12 + q * 12, by - 30); ctx.bezierCurveTo(bx - 20 + q * 12 + Math.sin(ph) * 6, by - 44, bx - 4 + q * 12, by - 54, bx - 12 + q * 12 + Math.sin(ph) * 4, by - 66); ctx.stroke(); } ctx.restore();
        sign(ctx, 0, -14, 60, 18, 'РАМЕН', 12, '#D81B3D', '#FFFFFF', 41630);
        return { garland: g, top: 200 };
      },

      // ---------- the new ring ----------
      knightHelmet(ctx, t, k, lit) { // a knight's helmet: a steel dome, a visor slit full of light, rivets, two big curved horns
        shadowE(ctx, 74, 41700 + k);
        const steel = '#A8B4C8';
        for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(sd * 46, -118); ctx.bezierCurveTo(sd * 96, -130, sd * 104, -190, sd * 82, -232); ctx.bezierCurveTo(sd * 80, -196, sd * 68, -156, sd * 40, -146); ctx.closePath(); fillStroke(ctx, '#F4ECD8'); ctx.restore(); line(ctx, [[sd * 54, -132], [sd * 62, -142]], '#D8CBB0', 3, 41701 + sd); line(ctx, [[sd * 76, -160], [sd * 86, -168]], '#D8CBB0', 3, 41703 + sd); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-64, 0); ctx.lineTo(-64, -96); ctx.bezierCurveTo(-64, -176, 64, -176, 64, -96); ctx.lineTo(64, 0); ctx.closePath(); fillStroke(ctx, steel); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(18, 0); ctx.lineTo(18, -100); ctx.bezierCurveTo(30, -150, 58, -140, 64, -96); ctx.lineTo(64, 0); ctx.closePath(); ctx.fillStyle = G.tint(steel, -0.15); ctx.fill(); ctx.restore();
        line(ctx, [[0, -168], [0, -4]], G.tint(steel, -0.3), 5, 41705);
        R(ctx, -54, -112, 108, 16, 6, lit ? '#FFD36E' : '#2A2E40', 41706, 3); if (lit) glow(ctx, 0, -104, 70, '255,210,120', 0.5);
        for (let q = 0; q < 5; q++) R(ctx, -40 + q * 18, -82, 8, 26, 3, lit ? '#FFD36E' : '#2A2E40', 41707 + q, 2);
        for (let q = 0; q < 7; q++) E(ctx, -54 + q * 18, -12, 3, 3, '#E8EEF8', 41715 + q, 1.5);
        door(ctx, -30, -2, 22, 36, '#5A6478', 41725 + k);
        return { garland: [[-64, -96], [-40, -146], [0, -158], [40, -146], [64, -96]], sag: 3, top: 260 };
      },
      sunHouse(ctx, t, k, lit) { // a sun: a big golden ball with turning rays and a happy face
        shadowE(ctx, 74, 41800 + k);
        if (lit) glow(ctx, 0, -100, 150, '255,200,80', 0.45);
        ctx.save(); ctx.translate(0, -100); ctx.rotate(t * 0.5);
        for (let q = 0; q < 12; q++) { ctx.save(); ctx.rotate(q * Math.PI / 6); poly(ctx, [[-12, -70], [12, -70], [0, -106 - (q % 2) * 12]], q % 2 ? '#FFB13D' : '#FFD83D', 41801 + q, 3); ctx.restore(); }
        ctx.restore();
        E(ctx, 0, -100, 72, 72, '#FFD83D', 41820 + k);
        E(ctx, -20, -124, 26, 18, 'rgba(255,255,255,0.35)', 41821, 0);
        face(ctx, 0, -104, 1.5, lit, 41822);
        door(ctx, 0, -30, 22, 36, '#E8902E', 41830 + k);
        R(ctx, -40, -8, 80, 10, 5, '#FFB13D', 41831, 3);
        return { garland: arcG(9, 0, -100, 74, 74, Math.PI * 0.1, Math.PI * 0.9), sag: 2, top: 230 };
      },
      gingerIcing(ctx, t, k, lit) { // a gingerbread house in white icing, with lollipops and gumdrops by the door
        const d = D0.gingerXmas(ctx, t, k, lit);
        for (const [x, c] of [[-80, '#E0394F'], [80, '#7CE38B']]) { line(ctx, [[x, 6], [x, -40]], '#FFFFFF', 4, 41900 + x); ctx.save(); ctx.translate(x, -52); ctx.rotate(t * 2); E(ctx, 0, 0, 14, 14, '#FFFFFF', 41901 + x, 3); ctx.strokeStyle = c; ctx.lineWidth = 4; ctx.beginPath(); for (let a = 0; a < 3 * Math.PI; a += 0.2) ctx.lineTo(Math.cos(a) * a * 1.4, Math.sin(a) * a * 1.4); ctx.stroke(); ctx.restore(); }
        for (const [x, c] of [[-50, '#FF8AD8'], [-36, '#FFD36E'], [44, '#6FB6FF'], [58, '#E0394F']]) { ctx.save(); ctx.beginPath(); ctx.moveTo(x - 7, 12); ctx.quadraticCurveTo(x, -6, x + 7, 12); ctx.closePath(); fillStroke(ctx, c, 2); ctx.restore(); }
        return d;
      },
      house67(ctx, t, k, lit) { // a house with a giant glowing "67" on the roof
        const d = pretty(ctx, t, k, lit, { L: '#6FB6FF', R: '#4E98E6', roof: '#2A2E40', door: '#FFD36E', flower: '#FFD36E', seed: 42000, porch: true });
        const [x, y] = P(0, 0, 112);
        const bob = Math.sin(t * 3) * 4;
        if (lit) glow(ctx, x, y - 30, 90, '255,120,200', 0.55);
        line(ctx, [[x - 26, y + 6], [x - 26, y - 10]], INK, 3, 42001); line(ctx, [[x + 26, y + 6], [x + 26, y - 10]], INK, 3, 42002);
        G.decor(() => G.text(ctx, '67', x, y - 8 + bob, { size: 84, fam: FONT, color: lit ? '#FF7AD8' : '#B8508E', align: 'center', stroke: '#1A1230', strokeW: 8, boil: 0 }));
        return { ...d, top: 220 };
      },
      fridge(ctx, t, k, lit) { // a fridge: a tall white box, freezer on top, long handles, colourful magnets, a soft light inside
        shadowE(ctx, 66, 42100 + k);
        const U0 = -0.28, U1 = 0.28, V0 = -0.24, V1 = 0.24, h = 190;
        box(ctx, U0, U1, V0, V1, 0, h, '#F4F7FB', '#DCE3EE', '#FFFFFF', 42101 + k);
        line(ctx, [P(U0, V1, 130), P(U1, V1, 130)], '#9AA6BA', 3, 42102);
        for (const [z0, z1] of [[140, 180], [70, 124]]) line(ctx, [P(U1 - 0.06, V1, z0), P(U1 - 0.06, V1, z1)], '#8A96AA', 5, 42103 + z0);
        for (const [u, z, c] of [[-0.2, 160, '#E0394F'], [-0.06, 150, '#FFD36E'], [-0.16, 100, '#7CE38B'], [0.0, 86, '#6FB6FF'], [-0.08, 60, '#FF8AD8']]) { const [x, y] = P(u, V1, z); E(ctx, x, y, 6, 6, c, 42110 + z, 2); }
        onL(ctx, -0.12, 110, () => { heartPath(ctx, 0, 0, 7); fillStroke(ctx, '#E0394F', 2); }, V1);
        winR(ctx, 0.14, -0.14, 150, 172, U1, lit, 42120, false, '#DDF2FF'); winR(ctx, 0.14, -0.14, 30, 110, U1, lit, 42121, false, '#DDF2FF');
        door(ctx, ...P(0, V1, 0), 18, 30, '#9AA6BA', 42122 + k);
        R(ctx, -8, -h * 1.0 - 18, 50, 10, 4, '#C9D3E6', 42123, 2);
        return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 4, top: 250 };
      },
      firHouse(ctx, t, k, lit) { // a big New Year fir you can live in: a door at the trunk, windows among the branches
        shadowE(ctx, 86, 42200 + k);
        firG(ctx, t, lit, 0, 0, 330, 92, 5, '#2F8A5A', 42201);
        door(ctx, 0, 0, 24, 36, '#8E3A2E', 42290 + k);
        rwin(ctx, -30, -90, 8, lit, 42291); rwin(ctx, 28, -150, 8, lit, 42292); rwin(ctx, -14, -210, 7, lit, 42293);
        presents(ctx, [[-56, 6, '#E0394F', '#FFD36E'], [52, 6, '#6FB6FF', '#FFFFFF'], [70, 10, '#FFD36E', '#E0394F']], 42295);
        return { top: 380 };
      },
      cr7Cup(ctx, t, k, lit) { // a golden trophy cup house with "CR7" on it: handles, a stepped base, a star on the lid
        shadowE(ctx, 74, 42300 + k);
        const gold = '#F2C14E', dk = '#C8902E';
        if (lit) glow(ctx, 0, -130, 150, '255,210,90', 0.4);
        box(ctx, -0.32, 0.32, -0.26, 0.26, 0, 30, '#2A2E40', '#1E2230', '#3A3F55', 42301);
        onL(ctx, 0, 14, () => label(ctx, 'CR7', 0, 6, 16, '#FFD36E'), 0.26);
        R(ctx, -16, -86, 32, 58, 6, gold, 42302, 3); E(ctx, 0, -86, 34, 12, dk, 42303, 3);
        for (const sd of [-1, 1]) { ctx.save(); ctx.lineWidth = 12; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(sd * 70, -170, 30, sd > 0 ? -Math.PI * 0.6 : Math.PI * 0.6, sd > 0 ? Math.PI * 0.6 : Math.PI * 1.4, sd < 0); ctx.stroke(); ctx.lineWidth = 7; ctx.strokeStyle = gold; ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-74, -226); ctx.quadraticCurveTo(-80, -120, 0, -92); ctx.quadraticCurveTo(80, -120, 74, -226); ctx.closePath(); fillStroke(ctx, gold); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(30, -220); ctx.quadraticCurveTo(40, -140, 10, -104); ctx.quadraticCurveTo(60, -126, 64, -220); ctx.closePath(); ctx.fillStyle = dk; ctx.fill(); ctx.restore();
        E(ctx, 0, -226, 74, 16, '#FFE08A', 42304, 3);
        G.decor(() => G.text(ctx, 'CR7', -4, -150, { size: 40, fam: FONT, color: '#FFFFFF', align: 'center', stroke: '#8A5A10', strokeW: 6, boil: 0 }));
        rwin(ctx, -30, -186, 7, lit, 42305); rwin(ctx, 22, -186, 7, lit, 42306);
        door(ctx, 0, -30, 18, 30, '#8A5A10', 42307 + k);
        G.star(ctx, 0, -258, 16, { fill: '#FFFFFF', lw: 3, rot: t });
        if (lit) for (let q = 0; q < 5; q++) { const tw = (Math.sin(t * 6 + q * 2) + 1) / 2; if (tw > 0.6) sparkle(ctx, -60 + q * 30, -120 - (q % 2) * 60, 8, t * 8 + q); }
        return { garland: [[-74, -226], [0, -212], [74, -226]], sag: 5, top: 290 };
      },
      playButton(ctx, t, k, lit) { // a red video-play house: a red rounded block, a big white play triangle on the front, a silver plaque
        shadowE(ctx, 74, 42400 + k);
        const U0 = -0.42, U1 = 0.42, V0 = -0.16, V1 = 0.16, h = 140;
        box(ctx, U0, U1, V0, V1, 0, h, '#FF2E2E', '#D81B1B', '#FF6A6A', 42401 + k);
        const tri = [P(-0.2, V1, 116), P(-0.2, V1, 26), P(0.26, V1, 71)];
        if (lit) glow(ctx, ...lerpP(tri[0], tri[2], 0.5), 60, '255,255,255', 0.4);
        poly(ctx, tri, '#FFFFFF', 42402, 3);
        winR(ctx, 0.1, -0.1, 40, 100, U1, lit, 42403);
        door(ctx, ...P(0.34, V1, 0), 16, 28, '#8A1010', 42405 + k);
        box(ctx, -0.22, 0.22, -0.1, 0.1, h, h + 10, '#C9D3E6', '#AEB8CC', '#E8EEF8', 42406);
                return { garland: [P(U0, V1, h - 4), P(U1, V1, h - 4), P(U1, V0, h - 4)], sag: 3, top: 210 };
      },
      blueAlien(ctx, t, k, lit) { // a blue alien-koala house: a round blue body, huge ears with pink insides, big dark eyes, a wide smile
        shadowE(ctx, 74, 42500 + k);
        const blue = '#3E7FD8', lt = '#9CC8F6';
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 44, -150); ctx.rotate(sd * (0.35 + Math.sin(t * 3 + sd) * 0.08)); ctx.beginPath(); ctx.moveTo(0, 10); ctx.quadraticCurveTo(sd * 70, -40, sd * 96, -10); ctx.quadraticCurveTo(sd * 60, 24, 0, 30); ctx.closePath(); fillStroke(ctx, blue); ctx.beginPath(); ctx.moveTo(sd * 8, 14); ctx.quadraticCurveTo(sd * 60, -24, sd * 80, -6); ctx.quadraticCurveTo(sd * 50, 16, sd * 8, 24); ctx.closePath(); ctx.fillStyle = '#F29AB8'; ctx.fill(); ctx.restore(); }
        E(ctx, 0, -48, 58, 50, blue, 42501 + k);
        E(ctx, 0, -40, 36, 32, lt, 42502, 3);
        for (const sd of [-1, 1]) E(ctx, sd * 24, -2, 14, 8, blue, 42503 + sd, 3);
        E(ctx, 0, -140, 62, 50, blue, 42505 + k);
        for (const sd of [-1, 1]) { E(ctx, sd * 26, -146, 16, 18, '#1A1D2E', 42506 + sd, 3); E(ctx, sd * 26 + 4, -152, 5, 5, '#FFFFFF', 42508 + sd, 0); }
        E(ctx, 0, -124, 14, 10, '#1E2A5A', 42510, 2);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-30, -108); ctx.quadraticCurveTo(0, -92, 30, -108); ctx.stroke(); ctx.restore();
        for (const sd of [-1, 1]) line(ctx, [[sd * 8, -186], [sd * 14, -204]], '#2A5AA8', 3, 42511 + sd);
        rwin(ctx, -24, -56, 7, lit, 42513); rwin(ctx, 24, -56, 7, lit, 42514);
        door(ctx, 0, -4, 20, 30, '#2A5AA8', 42515 + k);
        return { garland: [[-58, -56], [0, -64], [58, -56]], sag: 5, top: 220 };
      },
      ghost(ctx, t, k, lit) { // a friendly ghost floating over the snow: a wavy white sheet, big eyes, an "o" mouth, a soft glow
        const b = Math.sin(t * 2.5) * 8;
        G.ellipse(ctx, 0, 6, 54 - b, 22, { fill: 'rgba(30,40,80,0.22)', lw: 0, seed: 42600 + k });
        if (lit) glow(ctx, 0, -110 + b, 120, '200,230,255', 0.4);
        ctx.save(); ctx.translate(0, b - 18);
        ctx.beginPath(); ctx.moveTo(-62, 0); ctx.lineTo(-62, -110); ctx.bezierCurveTo(-62, -200, 62, -200, 62, -110); ctx.lineTo(62, 0);
        for (let q = 0; q < 5; q++) { const x0 = 62 - q * 24.8; ctx.quadraticCurveTo(x0 - 12.4, 18 + Math.sin(t * 5 + q) * 4, x0 - 24.8, 0); }
        ctx.closePath(); fillStroke(ctx, '#F6FAFF');
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 60, -90); ctx.rotate(sd * (0.6 + Math.sin(t * 4) * 0.2)); E(ctx, 0, 0, 12, 22, '#F6FAFF', 42601 + sd); ctx.restore(); }
        for (const sd of [-1, 1]) { E(ctx, sd * 22, -128, 10, 14, '#1A1D2E', 42603 + sd, 0); E(ctx, sd * 22 + 3, -133, 3, 3, '#FFFFFF', 42605 + sd, 0); E(ctx, sd * 36, -108, 8, 5, 'rgba(255,140,170,0.5)', 42607 + sd, 0); }
        E(ctx, 0, -100, 8, 10, '#1A1D2E', 42609, 0);
        rwin(ctx, -28, -58, 7, lit, 42610, '#BFE3FF'); rwin(ctx, 28, -58, 7, lit, 42611, '#BFE3FF');
        door(ctx, 0, -6, 20, 30, '#C9D8EE', 42612 + k);
        ctx.restore();
        return { garland: arcG(9, 0, -128 + b, 62, 64, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 220 };
      },
      blackCat(ctx, t, k, lit) { // a black cat with big white eyes
        const d = catG(ctx, t, k, lit, '#26242E', '#3A3846', null, 42700);
        for (const sd of [-1, 1]) { E(ctx, sd * 18, -112, 13, 15, '#FFFFFF', 42710 + sd, 2.5); E(ctx, sd * 18, -110, 3, 10, '#1A1D2E', 42712 + sd, 0); if (lit) glow(ctx, sd * 18, -112, 22, '255,255,255', 0.35); }
        poly(ctx, [[-5, -96], [5, -96], [0, -90]], '#FF8FB0', 42714, 2);
        return d;
      },
      bigMosque(ctx, t, k, lit) { // a very big mosque: the mosque, half again as large, with four tall minarets and golden crescents
        shadowE(ctx, 120, 42800 + k);
        for (const [x, y] of [[-110, -40], [110, -40]]) { cyl(ctx, x, y, 12, 290, '#F4F0E6', 42801 + x); R(ctx, x - 15, y - 210, 30, 8, 3, '#2FA8A0', 42802 + x, 2); poly(ctx, [[x - 13, y - 290], [x + 13, y - 290], [x, y - 330]], '#2FA8A0', 42803 + x, 3); line(ctx, [[x, y - 330], [x, y - 342]], '#E8B53A', 3, 42804 + x); if (lit) glow(ctx, x, y - 240, 18, '255,230,160', 0.7); }
        ctx.save(); ctx.scale(1.45, 1.45); const d = D0.mosque(ctx, t, k, lit); ctx.restore();
        for (const [x, y] of [[-118, 10], [118, 10]]) { cyl(ctx, x, y, 12, 300, '#F4F0E6', 42810 + x); R(ctx, x - 15, y - 220, 30, 8, 3, '#2FA8A0', 42811 + x, 2); poly(ctx, [[x - 13, y - 300], [x + 13, y - 300], [x, y - 340]], '#2FA8A0', 42812 + x, 3); ctx.save(); ctx.strokeStyle = '#E8B53A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y - 352, 7, 0.6, Math.PI * 1.6); ctx.stroke(); ctx.restore(); if (lit) glow(ctx, x, y - 250, 18, '255,230,160', 0.7); }
        return { garland: (d.garland || []).map(([x, y]) => [x * 1.45, y * 1.45]), sag: 4, top: 380 };
      },
      yakutTower: tower('#3A9BD5', '#5AB6EE', 860, '5000', (ctx, t, lit, [x, y]) => { // the flag of Yakutia on top: blue, a white sun, white-red-green stripes
        line(ctx, [[x, y], [x, y - 80]], '#FFFFFF', 3, 42901);
        const fl = Math.sin(t * 7) * 3, w = 50, hh = 32, x0 = x, y0 = y - 80;
        const Fq = (a, b) => [x0 + a * w, y0 + b * hh + Math.sin(t * 7 + a * 3) * 3 * a];
        poly(ctx, [Fq(0, 0), Fq(1, 0), Fq(1, 0.72), Fq(0, 0.72)], '#5AB6EE', 42902, 2);
        poly(ctx, [Fq(0, 0.72), Fq(1, 0.72), Fq(1, 0.8), Fq(0, 0.8)], '#FFFFFF', 42903, 0); poly(ctx, [Fq(0, 0.8), Fq(1, 0.8), Fq(1, 0.88), Fq(0, 0.88)], '#E0394F', 42904, 0); poly(ctx, [Fq(0, 0.88), Fq(1, 0.88), Fq(1, 1), Fq(0, 1)], '#2F9A5A', 42905, 0);
        const [cx, cy] = Fq(0.5, 0.36); E(ctx, cx, cy, 7, 7, '#FFFFFF', 42906, 0); if (lit) glow(ctx, cx, cy, 20, '255,255,255', 0.5); void fl;
        G.poly(ctx, [Fq(0, 0), Fq(1, 0), Fq(1, 1), Fq(0, 1)], { fill: 'rgba(0,0,0,0)', lw: 2.5, seed: 42907 });
      }, 42900, 0.2, 22),
      prettyA(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#FFE7F0', R: '#F6CFE0', roof: '#7A5AD8', door: '#7A5AD8', flower: '#FF5A8A', seed: 43000, porch: true, heart: true }); },
      kickHouse(ctx, t, k, lit) { // a house that kicks a ball: a big leg in a sneaker swings out of the wall, the ball bounces away and back
        const d = pretty(ctx, t, k, lit, { L: '#7CE38B', R: '#5CC870', roof: '#2F5AA8', door: '#2F5AA8', flower: '#FFD36E', seed: 43100 });
        const ph = (t * 1.4) % 1, kick = Math.sin(Math.min(1, ph * 3) * Math.PI) * 0.9;
        const [hx, hy] = P(0.36, 0.1, 30);
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.2 - kick); ctx.scale(1.5, 1.5);
        R(ctx, -9, -4, 18, 56, 8, '#2F5AA8', 43101, 3); R(ctx, -10, 46, 40, 18, 8, '#FFFFFF', 43102, 3); line(ctx, [[-6, 60], [28, 60]], '#E0394F', 3, 43103);
        ctx.restore();
        const fly = ph < 0.33 ? 0 : (ph - 0.33) / 0.67, bx = hx + 60 + Math.sin(fly * Math.PI) * 80, by = hy + 74 - Math.sin(fly * Math.PI) * 100;
        E(ctx, bx, by, 16, 16, '#FFFFFF', 43104, 3); poly(ctx, [[bx - 4, by - 4], [bx + 4, by - 4], [bx + 6, by + 3], [bx, by + 7], [bx - 6, by + 3]], INK, 43105, 0);
        return d;
      },
      flower(ctx, t, k, lit) { // a flower house: a terracotta pot with a door, a tall stem with leaves and a big pink bloom that turns to the sun
        shadowE(ctx, 66, 43200 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, -76); ctx.lineTo(50, -76); ctx.lineTo(38, 0); ctx.lineTo(-38, 0); ctx.closePath(); fillStroke(ctx, '#D8703A'); ctx.restore();
        R(ctx, -56, -90, 112, 18, 5, '#E8844A', 43201, 3);
        door(ctx, 0, 0, 20, 36, '#8E3A2E', 43202 + k); rwin(ctx, -26, -44, 7, lit, 43203); rwin(ctx, 26, -44, 7, lit, 43204);
        const sw = Math.sin(t * 1.6) * 0.06;
        ctx.save(); ctx.translate(0, -90); ctx.rotate(sw);
        line(ctx, [[0, 0], [0, -120]], '#3E9A4E', 7, 43205);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(0, sd < 0 ? -40 : -66); ctx.rotate(sd * 0.6); E(ctx, sd * 22, 0, 24, 9, '#4EB85E', 43206 + sd); ctx.restore(); }
        for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4 + t * 0.3; E(ctx, Math.cos(a) * 34, -150 + Math.sin(a) * 34, 22, 22, q % 2 ? '#FF7AB0' : '#FF9EC6', 43210 + q); }
        E(ctx, 0, -150, 26, 26, '#FFD83D', 43220);
        face(ctx, 0, -152, 0.9, lit, 43221);
        ctx.restore();
        return { garland: [[-56, -88], [0, -80], [56, -88]], sag: 4, top: 300 };
      },
      presidential(ctx, t, k, lit) { // a presidential residence: a wide white house, a columned porch, a round balcony, a flag on top
        shadowE(ctx, 100, 43300 + k);
        const U0 = -0.5, U1 = 0.5, V0 = -0.26, V1 = 0.26, h = 80;
        box(ctx, U0, U1, V0, V1, 0, h, '#FAFAF6', '#E4E4DC', '#FFFFFF', 43301 + k);
        for (let q = 0; q < 6; q++) { const u = -0.44 + q * 0.18; if (Math.abs(u + 0.01) < 0.12) continue; winL(ctx, u - 0.04, u + 0.04, 14, 34, V1, lit, 43310 + q, true); winL(ctx, u - 0.04, u + 0.04, 48, 68, V1, lit, 43320 + q, true); }
        winR(ctx, 0.16, 0.04, 20, 60, U1, lit, 43330); winR(ctx, -0.04, -0.16, 20, 60, U1, lit, 43331);
        poly(ctx, [P(-0.16, V1 + 0.14, h + 6), P(0.16, V1 + 0.14, h + 6), lerpP(P(-0.16, V1 + 0.14, h + 6), P(0.16, V1 + 0.14, h + 6), 0.5).map((v, q) => q ? v - 30 : v)], '#FFFFFF', 43332, 3);
        box(ctx, -0.16, 0.16, V1, V1 + 0.14, h, h + 6, '#FFFFFF', '#EEEEE6', '#FFFFFF', 43333);
        for (let q = 0; q < 5; q++) { const [x, y] = P(-0.14 + q * 0.07, V1 + 0.13, 0); R(ctx, x - 3.5, y - h, 7, h, 2, '#FFFFFF', 43340 + q, 2); }
        door(ctx, ...P(0, V1, 0), 18, 34, '#5A3A28', 43350 + k);
        box(ctx, -0.5, 0.5, -0.26, 0.26, h, h + 8, '#F0F0E8', '#DCDCD4', '#F8F8F2', 43351);
        const [fx, fy] = P(0, 0, h + 8); line(ctx, [[fx, fy], [fx, fy - 70]], INK, 3, 43352);
        const fl = Math.sin(t * 7) * 3;
        poly(ctx, [[fx, fy - 70], [fx + 34, fy - 68 + fl], [fx + 34, fy - 58 + fl], [fx, fy - 60]], '#FFFFFF', 43353, 2); poly(ctx, [[fx, fy - 60], [fx + 34, fy - 58 + fl], [fx + 34, fy - 48 + fl], [fx, fy - 50]], '#2F5AA8', 43354, 2); poly(ctx, [[fx, fy - 50], [fx + 34, fy - 48 + fl], [fx + 34, fy - 38 + fl], [fx, fy - 40]], '#E0394F', 43355, 2);
        for (const sd of [-1, 1]) tree(ctx, sd * 110, 4, 0.55, 43360 + sd);
        return { garland: [P(U0, V1, h + 4), P(U1, V1, h + 4), P(U1, V0, h + 4)], sag: 3, top: 200 };
      },
      choron(ctx, t, k, lit) { // a choron, the Yakut wooden goblet: a carved bowl on a stem and three little legs, a door in the bowl
        shadowE(ctx, 70, 43400 + k);
        const wood = '#B8743A', dk = '#8A5226';
        for (const x of [-34, 0, 34]) poly(ctx, [[x - 10, 0], [x + 10, 0], [x + 6, -34], [x - 6, -34]], dk, 43401 + x, 3);
        E(ctx, 0, -36, 46, 14, wood, 43405, 3);
        R(ctx, -14, -84, 28, 50, 6, wood, 43406, 3);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-74, -190); ctx.bezierCurveTo(-80, -110, -40, -84, 0, -84); ctx.bezierCurveTo(40, -84, 80, -110, 74, -190); ctx.closePath(); fillStroke(ctx, wood); ctx.restore();
        E(ctx, 0, -190, 74, 18, dk, 43407, 3); E(ctx, 0, -190, 64, 13, '#F4E6CC', 43408, 2);
        ctx.save(); ctx.strokeStyle = '#5A3418'; ctx.lineWidth = 3; for (const y of [-170, -118]) { ctx.beginPath(); for (let q = 0; q <= 12; q++) { const x = -66 + q * 11; ctx.lineTo(x, y + (q % 2 ? -7 : 7) * (y < -150 ? 1 : 0.7)); } ctx.stroke(); } ctx.restore();
        for (let q = 0; q < 5; q++) { const x = -40 + q * 20; ctx.save(); ctx.strokeStyle = '#5A3418'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.arc(x, -144, 6, Math.PI, 0); ctx.stroke(); ctx.restore(); }
        door(ctx, 0, -92, 18, 30, '#5A3418', 43410 + k); rwin(ctx, -40, -134, 7, lit, 43411); rwin(ctx, 40, -134, 7, lit, 43412);
        return { garland: arcG(9, 0, -190, 74, 18, Math.PI * 0.05, Math.PI * 0.95), sag: 3, top: 250 };
      },
      leopardCat(ctx, t, k, lit) { // a leopard (Bengal) cat: golden fur covered in dark-ringed rosettes
        const d = catG(ctx, t, k, lit, '#EDA94E', '#FBE6C0', null, 43500);
        const ros = (x, y, r, q) => { E(ctx, x, y, r, r * 0.8, '#C97A2A', 43560 + q, 0); ctx.save(); ctx.strokeStyle = '#3A2414'; ctx.lineWidth = 2.6; ctx.setLineDash([r * 0.9, r * 0.45]); ctx.beginPath(); ctx.ellipse(x, y, r, r * 0.8, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); };
        [[-38, -58, 8], [-14, -66, 7], [40, -56, 8], [-44, -22, 7], [44, -24, 7], [-30, -88, 5], [30, -90, 5], [-24, -140, 6], [24, -142, 6], [0, -150, 5], [-40, -112, 5], [40, -114, 5]].forEach(([x, y, r], q) => ros(x, y, r, q));
        E(ctx, 0, -36, 34, 30, '#FBE6C0', 43590, 3); for (const [x, y] of [[-12, -40], [14, -30], [2, -52]]) E(ctx, x, y, 3.5, 3, '#3A2414', 43591 + x, 0);
        for (const sd of [-1, 1]) { E(ctx, sd * 18, -112, 10, 10, '#B8E05A', 43595 + sd, 2.5); E(ctx, sd * 18, -112, 3, 8, '#1A1D2E', 43597 + sd, 0); if (lit) glow(ctx, sd * 18, -112, 16, '200,255,120', 0.35); }
        poly(ctx, [[-5, -98], [5, -98], [0, -92]], '#FF8FB0', 43599, 2);
        door(ctx, 0, 0, 22, 32, '#8A5226', 43600 + k);
        return d;
      },
      kingdom(ctx, t, k, lit) { // a kingdom: a castle in the middle, a wall with four towers round it, a golden crown on the keep
        shadowE(ctx, 110, 43600 + k);
        for (const [x, y] of [[-96, -30], [96, -30]]) castleTower(ctx, x, y, 16, 110, '#E6DCCB', '#6A4AC8', '#FFD36E', t, lit, 43601 + x);
        const d = castleG(ctx, t, k, lit, '#F1E7D6', '#E0D4BE', '#6A4AC8', '#FFD36E', 43620);
        R(ctx, -110, -40, 220, 40, 4, '#D8CCB4', 43640, 3); for (let q = 0; q < 11; q++) R(ctx, -108 + q * 20, -50, 12, 12, 2, '#D8CCB4', 43641 + q, 2.5);
        door(ctx, 0, 0, 26, 36, '#5A3A28', 43655 + k);
        for (const [x, y] of [[-112, 14], [112, 14]]) castleTower(ctx, x, y, 18, 90, '#E6DCCB', '#6A4AC8', '#E0394F', t, lit, 43660 + x);
        const [cx, cy] = [0, -230 + Math.sin(t * 2) * 3];
        if (lit) glow(ctx, cx, cy, 60, '255,215,100', 0.6);
        poly(ctx, [[cx - 34, cy + 14], [cx - 34, cy - 16], [cx - 18, cy - 2], [cx, cy - 24], [cx + 18, cy - 2], [cx + 34, cy - 16], [cx + 34, cy + 14]], '#FFD36E', 43670, 3);
        for (const [x, c] of [[-17, '#E0394F'], [0, '#6FB6FF'], [17, '#7CE38B']]) E(ctx, cx + x, cy + 4, 4, 4, c, 43671 + x, 1.5);
        return { ...d, top: 270 };
      },
      moto(ctx, t, k, lit) { // a motorcycle house: a red tank with windows, a black seat, chrome pipes, a bright headlight
        shadowE(ctx, 86, 43700 + k);
        const spin = t * 6;
        for (const x of [-62, 62]) { E(ctx, x, -34, 36, 36, '#24242C', 43701 + x); E(ctx, x, -34, 18, 18, '#C9D3E6', 43702 + x, 3); ctx.save(); ctx.strokeStyle = '#8A96AA'; ctx.lineWidth = 2; for (let q = 0; q < 4; q++) { const a = spin + q * Math.PI / 4; ctx.beginPath(); ctx.moveTo(x - Math.cos(a) * 16, -34 - Math.sin(a) * 16); ctx.lineTo(x + Math.cos(a) * 16, -34 + Math.sin(a) * 16); ctx.stroke(); } ctx.restore(); }
        line(ctx, [[-60, -34], [-30, -80]], '#C9D3E6', 6, 43710); line(ctx, [[62, -34], [44, -108]], '#C9D3E6', 6, 43711);
        R(ctx, -40, -44, 70, 10, 4, '#C9D3E6', 43712, 2.5);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-60, -84); ctx.quadraticCurveTo(-40, -130, 10, -128); ctx.quadraticCurveTo(54, -126, 60, -92); ctx.quadraticCurveTo(40, -64, -10, -66); ctx.quadraticCurveTo(-50, -66, -60, -84); ctx.closePath(); fillStroke(ctx, '#E0394F'); ctx.restore();
        R(ctx, -78, -104, 58, 18, 9, '#24242C', 43713, 3);
        line(ctx, [[44, -108], [36, -144]], '#24242C', 5, 43714); line(ctx, [[26, -146], [52, -142]], '#24242C', 6, 43715);
        if (lit) { ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#FFF1B8'; ctx.beginPath(); ctx.moveTo(70, -100); ctx.lineTo(150, -130); ctx.lineTo(150, -60); ctx.closePath(); ctx.fill(); ctx.restore(); }
        E(ctx, 66, -100, 10, 12, lit ? '#FFF4C2' : '#C9D3E6', 43716, 3);
        rwin(ctx, -10, -100, 9, lit, 43717); rwin(ctx, 20, -102, 9, lit, 43718);
        R(ctx, -96, -52, 40, 8, 4, '#C9D3E6', 43720, 2);
        return { garland: [[-60, -84], [10, -128], [60, -92]], sag: 3, top: 180 };
      },
      prettyB(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#FFF4D6', R: '#F2E2B4', roof: '#C8463D', door: '#2F7A5A', flower: '#E0394F', seed: 43800, porch: true, heart: false, extra: (g) => { const [x, y] = P(0, 0.28, 46); wreath(ctx, x, y, 8, 43801); } }); },
      giantFir(ctx, t, k, lit) { // a fir taller than 2000 floors, in fairy lights from the bottom to the star
        shadowE(ctx, 90, 43900 + k);
        firG(ctx, t, lit, 0, 0, 1180, 100, 11, '#2A7A50', 43901);
        towerLabel(ctx, '2000+', 120, 22, '#FFD36E', 0.2);
        door(ctx, 0, 0, 24, 36, '#8E3A2E', 43990 + k);
        return { top: 1230 };
      },
      cloudCastle(ctx, t, k, lit) { // the biggest castle in the world, above the clouds: a rock pillar, a ring of clouds, towers on top
        shadowE(ctx, 96, 44000 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-80, 0); ctx.lineTo(-56, -300); ctx.lineTo(-70, -560); ctx.lineTo(70, -560); ctx.lineTo(56, -300); ctx.lineTo(80, 0); ctx.closePath(); fillStroke(ctx, '#8A8FA8'); ctx.restore();
        for (let q = 0; q < 8; q++) line(ctx, [[-60 + U.hash(q, 4401) * 120, -40 - q * 64], [-60 + U.hash(q, 4402) * 120, -60 - q * 64]], '#6A6F88', 2.5, 44001 + q);
        door(ctx, 0, 0, 24, 36, '#4A4E66', 44010 + k);
        const castle = [[-70, -560, 18, 150], [70, -560, 18, 150], [-30, -580, 22, 220], [32, -580, 20, 190], [0, -600, 26, 290]];
        R(ctx, -84, -650, 168, 90, 4, '#F1E7D6', 44020, 3); for (let q = 0; q < 8; q++) R(ctx, -82 + q * 22, -660, 12, 12, 2, '#F1E7D6', 44021 + q, 2.5);
        castle.forEach(([x, y, r, h], q) => castleTower(ctx, x, y, r, h, q === 4 ? '#FFFFFF' : '#EFE6D4', '#3E6AD8', q === 4 ? '#FFD36E' : '#E0394F', t, lit, 44040 + q * 10));
        for (let q = 0; q < 7; q++) { const x = -150 + q * 50 + Math.sin(t * 0.6 + q) * 10, y = -500 + (q % 2) * 20; E(ctx, x, y, 44, 22, 'rgba(255,255,255,0.92)', 44100 + q, 2.5); }
        for (let q = 0; q < 5; q++) { const x = -120 + q * 60 - Math.sin(t * 0.5 + q) * 10, y = -470; E(ctx, x, y, 40, 18, '#F4F8FF', 44110 + q, 2.5); }
        return { top: 930 };
      },
      dedMorozRed(ctx, t, k, lit) { return dedMorozG(ctx, t, k, lit, '#C8263D', 44200); },
      dedMoroz100(ctx, t, k, lit) { // Grandfather Frost, 100 floors tall: a red tower with white fur bands, his face and beard at the top, a hat with a pompom
        const hgt = 360;
        const d = towerG(ctx, t, k, lit, hgt, 0.24, '#C8263D', '#E0394F', 44300, null);
        for (const z of [0, 120, 240]) box(ctx, -0.25, 0.25, -0.25, 0.25, z, z + 14, '#FFFFFF', '#E8EEF8', null, 44301 + z);
        const [x, y] = P(0, 0.12, hgt);
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - 40, y - 30); ctx.quadraticCurveTo(x - 48, y + 60, x, y + 90); ctx.quadraticCurveTo(x + 48, y + 60, x + 40, y - 30); ctx.closePath(); fillStroke(ctx, '#FFFFFF', 3); ctx.restore();
        E(ctx, x, y - 40, 34, 30, '#F6D2B6', 44310);
        for (const sd of [-1, 1]) { E(ctx, sd * 13 + x, y - 46, 4, 4, INK, 44311 + sd, 0); ctx.save(); ctx.beginPath(); ctx.moveTo(x, y - 26); ctx.quadraticCurveTo(x + sd * 18, y - 34, x + sd * 28, y - 22); fillStroke(ctx, '#FFFFFF', 2.5); ctx.restore(); }
        E(ctx, x, y - 32, 7, 6, '#FF9C9C', 44313, 2);
        ctx.save(); ctx.beginPath(); ctx.moveTo(x - 38, y - 60); ctx.quadraticCurveTo(x + 6, y - 120, x + 50, y - 96); ctx.quadraticCurveTo(x + 20, y - 80, x + 38, y - 60); ctx.closePath(); fillStroke(ctx, '#C8263D'); ctx.restore();
        R(ctx, x - 42, y - 68, 84, 16, 8, '#FFFFFF', 44314, 3); E(ctx, x + 52, y - 96, 10, 10, '#FFFFFF', 44315, 3);
        towerLabel(ctx, '100', 190, 26, '#FFD36E', 0.24);
        return { ...d, top: hgt + 150 };
      },
      towerHuge: tower('#D8263D', '#F0475C', 1240, '100000000000000', (ctx, t, lit, [x, y]) => { G.star(ctx, x, y - 30, 18, { fill: '#FFD36E', lw: 3, rot: t }); if (lit) glow(ctx, x, y - 30, 50, '255,220,120', 0.8); }, 44400, 0.2, 13),
      chocoTower(ctx, t, k, lit) { // a 100-floor chocolate tower: brown chocolate walls, white icing drips at the top, a cherry
        const hgt = 320;
        const d = towerG(ctx, t, k, lit, hgt, 0.22, '#6B3F25', '#86522F', 44500, ([x, y]) => { E(ctx, x, y - 14, 14, 14, '#D81B3D', 44501); line(ctx, [[x + 2, y - 26], [x + 12, y - 44]], '#2F7A5A', 3, 44502); });
        icing(ctx, [P(-0.22, 0.22, hgt - 4), P(0.22, 0.22, hgt - 4), P(0.22, -0.22, hgt - 4)], 44503, '#FFF4E0');
        for (const z of [80, 180]) icing(ctx, [P(-0.22, 0.22, z), P(0.22, 0.22, z), P(0.22, -0.22, z)], 44504 + z, '#F2C1D6');
        towerLabel(ctx, '100', 250, 24, '#FFD36E', 0.22);
        return d;
      },
      calicoCat(ctx, t, k, lit) { // a calico cat: white with ginger and black patches
        return catCoat(ctx, t, k, lit, '#FBF6EE', '#FFFFFF', [[-30, -50, 18, 14, '#F2A65A'], [30, -20, 16, 12, '#2A2630'], [-20, -128, 20, 16, '#F2A65A'], [28, -134, 14, 10, '#2A2630'], [40, -60, 10, 14, '#F2A65A']], 44600);
      },
      tower400c: tower('#A8323A', '#C8484F', 400, '400', (ctx, t, lit, [x, y]) => { R(ctx, x - 14, y - 36, 28, 30, 4, '#E8B53A', 44701, 2.5); G.star(ctx, x, y - 50, 10, { fill: '#FFD36E', lw: 2 }); if (lit) glow(ctx, x, y - 40, 34, '255,210,120', 0.6); }, 44700),
      princess(ctx, t, k, lit) { // a bright princess house: a pink castle, pointed lilac towers, heart flags, sparkles
        if (lit) glow(ctx, 0, -110, 140, '255,140,220', 0.3);
        const d = castleG(ctx, t, k, lit, '#FFB3D9', '#FF9ECB', '#B48AF2', '#FF5A8A', 44800);
        for (const [x, y] of [[-78, -20], [78, -20]]) castleTower(ctx, x, y, 14, 100, '#FFC8E2', '#B48AF2', '#FFD36E', t, lit, 44810 + x);
        const [hx, hy] = P(0, 0.26, 50); heartPath(ctx, hx, hy, 10); fillStroke(ctx, lit ? '#FF5A8A' : '#C8407A', 2.5);
        if (lit) for (let q = 0; q < 8; q++) { const tw = (Math.sin(t * 6 + q * 2.1) + 1) / 2; if (tw > 0.55) sparkle(ctx, (U.hash(q, 481) - 0.5) * 180, -40 - U.hash(q, 482) * 180, 8, t * 8 + q); }
        return { ...d, top: 220 };
      },
      pryanik(ctx, t, k, lit) { // a big glazed pryanik (Russian gingerbread): a round honey cake standing on its edge, white patterns, a door
        shadowE(ctx, 70, 44900 + k);
        ctx.save(); ctx.translate(10, 0); E(ctx, 0, -86, 78, 82, '#9A5A2A', 44901); ctx.restore();
        E(ctx, 0, -86, 78, 82, '#C8803A', 44902 + k);
        E(ctx, 0, -86, 66, 70, '#D89850', 44903, 0);
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.ellipse(0, -86, 62, 66, 0, 0, Math.PI * 2); ctx.stroke();
        for (let q = 0; q < 16; q++) { const a = q * Math.PI / 8; ctx.beginPath(); ctx.arc(Math.cos(a) * 62, -86 + Math.sin(a) * 66, 5, 0, Math.PI * 2); ctx.stroke(); }
        ctx.restore();
        heartPath(ctx, 0, -124, 14); fillStroke(ctx, '#E0394F', 2.5);
        for (const sd of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(sd * 10, -100); ctx.bezierCurveTo(sd * 40, -110, sd * 44, -80, sd * 20, -76); ctx.stroke(); ctx.restore(); E(ctx, sd * 30, -132, 4, 4, '#7CE38B', 44910 + sd, 0); }
        rwin(ctx, -34, -60, 8, lit, 44915); rwin(ctx, 34, -60, 8, lit, 44916);
        door(ctx, 0, -6, 22, 38, '#7A3E1E', 44917 + k);
        return { garland: arcG(9, 0, -86, 78, 82, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 200 };
      },
      prettyC(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#D8F0FF', R: '#B8DDF4', roof: '#2F5AA8', door: '#FFD36E', flower: '#FF8AD8', seed: 45000, porch: true, heart: true }); },
      hamsterSandwich(ctx, t, k, lit) { // a hamster eating a sandwich with butter and red caviar: puffed cheeks, little paws holding the bread
        shadowE(ctx, 76, 45100 + k);
        const fur = '#F2B266', wh = '#FFF4E4', chew = Math.abs(Math.sin(t * 8)) * 3;
        E(ctx, 0, -62, 70, 62, fur, 45101 + k);
        E(ctx, 0, -48, 46, 44, wh, 45102, 3);
        for (const sd of [-1, 1]) { E(ctx, sd * 46, -146, 16, 16, fur, 45103 + sd); E(ctx, sd * 46, -146, 8, 8, '#FFB3C7', 45105 + sd, 0); }
        E(ctx, 0, -124, 56, 44, fur, 45107 + k);
        for (const sd of [-1, 1]) E(ctx, sd * 36, -110, 22 + chew, 18 + chew, wh, 45108 + sd, 3);
        for (const sd of [-1, 1]) { E(ctx, sd * 20, -136, 6, 7, INK, 45110 + sd, 0); E(ctx, sd * 20 + 2, -139, 2, 2, '#FFFFFF', 45112 + sd, 0); }
        E(ctx, 0, -120, 5, 4, '#FF8FB0', 45114, 0);
        ctx.save(); ctx.translate(0, -92); ctx.rotate(-0.08);
        R(ctx, -36, -10, 72, 24, 8, '#E8B870', 45115, 3); R(ctx, -32, -14, 64, 8, 4, '#FFE27A', 45116, 2);
        for (let q = 0; q < 12; q++) E(ctx, -26 + (q % 6) * 10, -16 - Math.floor(q / 6) * 5, 3.2, 3.2, '#E8401E', 45117 + q, 0.8);
        ctx.restore();
        for (const sd of [-1, 1]) E(ctx, sd * 30, -82, 9, 7, '#FFB3C7', 45130 + sd, 2);
        for (const sd of [-1, 1]) E(ctx, sd * 30, -2, 14, 8, '#FFB3C7', 45132 + sd, 3);
        door(ctx, 0, -2, 20, 30, '#B87A3A', 45134 + k);
        return { garland: arcG(9, 0, -62, 70, 62, Math.PI * 1.08, Math.PI * 1.92).filter(([, y]) => y > -110), sag: 3, top: 200 };
      },
      tower1e8: tower('#2FA8A0', '#4CC8BE', 960, '100000000', starCrown, 45200, 0.2, 18),
      tower700: tower('#E86AA8', '#F48CC0', 560, '700', heartCrown('#FFFFFF', '255,255,255'), 45300),
      iceRink(ctx, t, k, lit) { // a crystal ice rink: a glassy oval of ice under crystal arches, two figure skaters gliding round
        shadowE(ctx, 110, 45400 + k);
        if (lit) glow(ctx, 0, -60, 160, '180,230,255', 0.4);
        E(ctx, 0, -8, 110, 50, '#BFE3FF', 45401);
        E(ctx, 0, -10, 96, 42, '#E8F6FF', 45402, 2);
        ctx.save(); ctx.strokeStyle = 'rgba(120,180,230,0.6)'; ctx.lineWidth = 2; for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.ellipse(0, -10, 30 + q * 20, 12 + q * 9, 0, 0, Math.PI * 2); ctx.stroke(); } ctx.restore();
        const skater = (a, col, seed) => { const x = Math.cos(a) * 66, y = -10 + Math.sin(a) * 26; ctx.save(); ctx.translate(x, y); const sp = Math.sin(t * 10 + seed) * 0.3; line(ctx, [[0, 0], [0, -26]], INK, 3, seed); poly(ctx, [[-10, -8], [10, -8], [4, -26], [-4, -26]], col, seed + 1, 2); line(ctx, [[0, -22], [-14 - sp * 10, -30]], INK, 2.5, seed + 2); line(ctx, [[0, -22], [14 + sp * 10, -32]], INK, 2.5, seed + 3); E(ctx, 0, -32, 6, 6, '#F6D2B6', seed + 4, 2); line(ctx, [[0, 0], [8, 2]], '#C9D3E6', 2, seed + 5); ctx.restore(); };
        const back = [], front = []; [[t * 1.2, '#FF5A8A', 45410], [t * 1.2 + Math.PI, '#6FB6FF', 45420]].forEach((s) => (Math.sin(s[0]) < 0 ? back : front).push(s));
        back.forEach((s) => skater(...s));
        for (let q = 0; q < 6; q++) { const a = Math.PI * (1 + q / 5); const x = Math.cos(a) * 104, y = -8 + Math.sin(a) * 48; poly(ctx, [[x - 7, y], [x + 7, y], [x + 3, y - 80 - (q % 2) * 26], [x - 3, y - 80 - (q % 2) * 26]], 'rgba(200,235,255,0.75)', 45430 + q, 2.5); }
        ctx.save(); ctx.strokeStyle = 'rgba(220,245,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.ellipse(0, -96, 104, 40, 0, Math.PI, Math.PI * 2); ctx.stroke(); ctx.lineWidth = 2.5; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        poly(ctx, [[-14, -136], [0, -170], [14, -136], [0, -122]], '#DDF2FF', 45440, 2.5); if (lit) glow(ctx, 0, -146, 40, '200,240,255', 0.7);
        front.forEach((s) => skater(...s));
        for (let q = 0; q < 5; q++) { const a = Math.PI * (q / 4); const x = Math.cos(a) * 108, y = -8 + Math.sin(a) * 50; R(ctx, x - 6, y - 16, 12, 18, 3, 'rgba(200,235,255,0.85)', 45450 + q, 2); }
        if (lit) for (let q = 0; q < 8; q++) { const tw = (Math.sin(t * 6 + q * 2.4) + 1) / 2; if (tw > 0.6) sparkle(ctx, (U.hash(q, 451) - 0.5) * 200, -20 - U.hash(q, 452) * 130, 7, t * 8 + q); }
        return { garland: arcG(9, 0, -96, 104, 40, Math.PI * 1.05, Math.PI * 1.95), sag: 3, top: 200 };
      },

      // ---------- added: the 8 orders first queued for episode 8 ----------
      xmasHouse(ctx, t, k, lit) { // a New Year house dressed up all over: garlands, a wreath, a fir by the door, presents, a snowman
        const d = pretty(ctx, t, k, lit, { L: '#FFF4E0', R: '#F0E0C0', roof: '#C8263D', door: '#2F7A5A', flower: '#E0394F', seed: 46000, porch: true, extra: (g) => { const [x, y] = P(0, 0.28, 46); wreath(ctx, x, y, 9, 46001); } });
        for (const z of [16, 38]) garland(ctx, [P(-0.36, 0.29, z), P(0.36, 0.29, z), P(0.36, -0.28, z)], 46010 + z, 3, 10);
        tree(ctx, -78, 6, 0.7, 46020); presents(ctx, [[60, 8, '#E0394F', '#FFD36E'], [78, 12, '#6FB6FF', '#FFFFFF'], [-50, 14, '#7CE38B', '#E0394F']], 46030);
        const [cx, cy] = P(-0.1, -0.1, 140); G.star(ctx, cx, cy - 10, 12, { fill: '#FFD36E', lw: 2.5, rot: Math.sin(t * 2) * 0.2 }); if (lit) glow(ctx, cx, cy - 10, 34, '255,220,120', 0.7);
        return { ...d, top: 190 };
      },
      salamander(ctx, t, k, lit) { // a salamander house: a long black-and-orange lizard curled round its round door, a wiggling tail
        shadowE(ctx, 86, 46100 + k);
        const body = '#1E1E26', spot = '#FF8A1E', sw = Math.sin(t * 3) * 10;
        ctx.save(); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
        const path = () => { ctx.beginPath(); ctx.moveTo(70, -10); ctx.bezierCurveTo(110, -30 + sw, 100, -80, 60, -70); ctx.bezierCurveTo(20, -60, 40, -130, -10, -130); ctx.bezierCurveTo(-60, -130, -80, -80, -50, -60); };
        path(); ctx.strokeStyle = INK; ctx.lineWidth = 50; ctx.stroke(); path(); ctx.strokeStyle = body; ctx.lineWidth = 42; ctx.stroke();
        ctx.restore();
        for (const [x, y] of [[88, -46], [60, -70], [30, -96], [-4, -128], [-40, -118], [-62, -84]]) E(ctx, x, y, 8, 7, spot, 46101 + x, 0);
        E(ctx, -40, -40, 50, 42, body, 46110 + k);
        for (const [x, y] of [[-60, -60], [-20, -56], [-44, -20]]) E(ctx, x, y, 9, 8, spot, 46111 + x, 0);
        E(ctx, -46, -110, 38, 30, body, 46120);
        for (const sd of [-1, 1]) { E(ctx, -46 + sd * 18, -122, 9, 10, '#FFD36E', 46121 + sd, 2.5); E(ctx, -46 + sd * 18, -122, 3, 7, INK, 46123 + sd, 0); }
        ctx.save(); ctx.strokeStyle = spot; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(-46, -102, 14, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke(); ctx.restore();
        for (const [x, sd] of [[-80, -1], [0, 1], [40, 1], [80, 1]]) E(ctx, x, 0, 12, 6, body, 46130 + x, 3);
        door(ctx, -40, -4, 22, 34, spot, 46140 + k); rwin(ctx, -14, -50, 7, lit, 46141);
        return { garland: [[-90, -40], [-40, -84], [10, -40]], sag: 4, top: 190 };
      },
      firSnowy(ctx, t, k, lit) { // a fir house under thick snow: blue-green tiers, a little door, round windows, a golden star
        shadowE(ctx, 80, 46200 + k);
        firG(ctx, t, lit, 0, 0, 260, 86, 4, '#2F7A6A', 46201);
        for (const [x, y, w] of [[-40, -40, 30], [36, -90, 26], [-18, -150, 22], [10, -200, 14]]) E(ctx, x, y, w, 7, '#FFFFFF', 46280 + x, 2);
        door(ctx, 0, 0, 22, 34, '#C8463D', 46290 + k); rwin(ctx, -26, -70, 7, lit, 46291); rwin(ctx, 24, -128, 7, lit, 46292);
        return { top: 310 };
      },
      bubble(ctx, t, k, lit) { // a soap-bubble house: a little cottage inside a big shimmering bubble that wobbles
        shadowE(ctx, 80, 46300 + k);
        const d = cottageBody(ctx, k, lit, ['#FFE0F0', '#F6C8E0'], '#8E6FD8', 40, 46301);
        const wob = Math.sin(t * 3) * 4, cx = 0, cy = -78, rx = 96 + wob, ry = 92 - wob;
        ctx.save(); const g = ctx.createRadialGradient(cx - 30, cy - 30, 10, cx, cy, rx); g.addColorStop(0, 'rgba(255,255,255,0.25)'); g.addColorStop(0.7, 'rgba(180,220,255,0.12)'); g.addColorStop(1, 'rgba(255,170,240,0.35)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
        const hue = (t * 60) % 360; ctx.lineWidth = 5; ctx.strokeStyle = `hsla(${hue},90%,75%,0.9)`; ctx.stroke(); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(42,35,32,0.6)'; ctx.stroke();
        ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.beginPath(); ctx.ellipse(cx, cy, rx - 16, ry - 16, 0, Math.PI * 1.15, Math.PI * 1.4); ctx.stroke(); ctx.restore();
        for (let q = 0; q < 3; q++) { const ph = (t * 0.4 + q / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - ph; ctx.strokeStyle = '#BFE3FF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(70 + q * 14, -150 - ph * 120, 6 + q * 3, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        return { garland: d, sag: 4, top: 190 };
      },
      glassStar(ctx, t, k, lit) { // a glass star house: a big five-pointed crystal star standing on a pedestal, light shining through it
        shadowE(ctx, 74, 46400 + k);
        box(ctx, -0.22, 0.22, -0.18, 0.18, 0, 24, '#C9D3E6', '#AEB8CC', '#E8EEF8', 46401);
        door(ctx, ...P(0, 0.18, 0), 16, 22, '#6F7FA0', 46402 + k); R(ctx, -7, -46, 14, 26, 3, '#C9D3E6', 46420, 2);
        const cy = -78, R0 = 88, r0 = 36, rot = Math.sin(t * 1.2) * 0.08;
        if (lit) glow(ctx, 0, cy, 170, '200,235,255', 0.5);
        const pts = []; for (let q = 0; q < 10; q++) { const a = -Math.PI / 2 + q * Math.PI / 5 + rot, r = q % 2 ? r0 : R0; pts.push([Math.cos(a) * r, cy + Math.sin(a) * r]); }
        for (let q = 0; q < 10; q++) { const a = pts[q], b = pts[(q + 1) % 10]; ctx.save(); ctx.beginPath(); ctx.moveTo(0, cy); ctx.lineTo(...a); ctx.lineTo(...b); ctx.closePath(); ctx.fillStyle = q % 2 ? 'rgba(170,215,255,0.75)' : 'rgba(225,245,255,0.8)'; ctx.fill(); ctx.restore(); }
        ctx.save(); ctx.beginPath(); pts.forEach((p, q) => (q ? ctx.lineTo(...p) : ctx.moveTo(...p))); ctx.closePath(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        for (let q = 0; q < 10; q += 2) line(ctx, [[0, cy], pts[q]], 'rgba(255,255,255,0.9)', 2, 46410 + q);
                rwin(ctx, -16, cy + 4, 7, lit, 46421, '#FFF4C2'); rwin(ctx, 16, cy + 4, 7, lit, 46422, '#FFF4C2');
        if (lit) for (let q = 0; q < 6; q++) { const tw = (Math.sin(t * 6 + q * 2.2) + 1) / 2; if (tw > 0.55) sparkle(ctx, pts[q * 2 % 10][0] * 0.9, pts[q * 2 % 10][1], 9, t * 8 + q); }
        return { garland: [pts[8], pts[0], pts[2]], sag: 4, top: 260 };
      },
      quranBook(ctx, t, k, lit) { // an open holy book as a house: a green leather cover with gold ornament, open pages for a roof, a stand below
        shadowE(ctx, 90, 46500 + k);
        for (const sd of [-1, 1]) poly(ctx, [[0, -10], [sd * 70, -60], [sd * 74, -50], [sd * 6, 4]], '#8A5226', 46501 + sd, 3);
        box(ctx, -0.4, 0.4, -0.22, 0.22, 0, 70, '#1F7A4E', '#16603C', null, 46503 + k);
        onL(ctx, 0, 40, () => { ctx.save(); ctx.strokeStyle = '#E8B53A'; ctx.lineWidth = 3; ctx.strokeRect(-46, -26, 92, 52); ctx.beginPath(); for (let q = 0; q < 8; q++) { const a = q * Math.PI / 4; ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16); ctx.lineTo(Math.cos(a + Math.PI / 8) * 9, Math.sin(a + Math.PI / 8) * 9); } ctx.closePath(); ctx.stroke(); ctx.restore(); }, 0.22);
        winR(ctx, 0.14, -0.14, 20, 52, 0.4, lit, 46504, false);
        door(ctx, ...P(0.28, 0.22, 0), 16, 30, '#E8B53A', 46505 + k);
        const [lx, ly] = P(-0.4, 0, 70), [rx, ry] = P(0.4, 0, 70), [mx, my] = P(0, 0, 76);
        for (const [ex, ey, sd] of [[lx, ly, -1], [rx, ry, 1]]) { ctx.save(); ctx.beginPath(); ctx.moveTo(mx, my); ctx.quadraticCurveTo((mx + ex) / 2, my - 40, ex + sd * 6, ey - 26); ctx.lineTo(ex, ey); ctx.quadraticCurveTo((mx + ex) / 2, my - 14, mx, my + 6); ctx.closePath(); fillStroke(ctx, '#FFF8E6', 3); ctx.restore(); for (let q = 1; q < 5; q++) line(ctx, [[mx + sd * 10, my - 6 - q * 6 + (sd > 0 ? 0 : 0)], [mx + sd * (24 + q * 8), my - 16 - q * 4]], '#C8B48A', 1.5, 46510 + q + sd * 5); }
        if (lit) glow(ctx, mx, my - 30, 70, '255,230,160', 0.55);
        return { garland: [P(-0.4, 0.22, 66), P(0.4, 0.22, 66), P(0.4, -0.22, 66)], sag: 4, top: 170 };
      },
      loveHotel12: tower('#FF7AB0', '#FF9EC6', 300, '12', heartCrown('#E0394F', '255,90,120'), 46600, 0.26, 26),
    };
  };
})();
