// Episode 8 (627 followers): the ordered houses, read word for word from the liked comments.
// Same drawing space as designs4/5: origin at the lot centre, y up is negative, 70px tile; each returns { garland, sag, top, smoke }.
(function () {
  globalThis.DESIGNS8 = function (H) {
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
    const flagUSA = (ctx, x, y, w, t, seed) => { const h = w * 0.6, fl = (a) => Math.sin(t * 7 + a * 3) * 2 * a; for (let q = 0; q < 7; q++) { const y0 = y + q * h / 7; G.poly(ctx, [[x, y0], [x + w, y0 + fl(1)], [x + w, y0 + h / 7 + fl(1)], [x, y0 + h / 7]], { fill: q % 2 ? '#FFFFFF' : '#D8263D', lw: 0, seed: seed + q }); } G.poly(ctx, [[x, y], [x + w * 0.42, y + fl(0.42)], [x + w * 0.42, y + h * 4 / 7 + fl(0.42)], [x, y + h * 4 / 7]], { fill: '#2F4AA8', lw: 0, seed: seed + 8 }); for (let q = 0; q < 6; q++) E(ctx, x + 4 + (q % 3) * w * 0.13, y + 5 + Math.floor(q / 3) * h * 0.22, 1.6, 1.6, '#FFFFFF', seed + 10 + q, 0); G.poly(ctx, [[x, y], [x + w, y + fl(1)], [x + w, y + h + fl(1)], [x, y + h]], { fill: 'rgba(0,0,0,0)', lw: 2, seed: seed + 20 }); };
    const melon = (ctx, x, y, rx, ry, seed) => { E(ctx, x, y, rx, ry, '#3E9A4E', seed); ctx.save(); ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.clip(); ctx.strokeStyle = '#1E5A2A'; ctx.lineWidth = rx * 0.12; for (let q = -3; q <= 3; q++) { ctx.beginPath(); ctx.moveTo(x + q * rx * 0.3, y - ry); ctx.quadraticCurveTo(x + q * rx * 0.42, y, x + q * rx * 0.3, y + ry); ctx.stroke(); } ctx.restore(); ctx.save(); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); };
    const catBody = (ctx, t, k, lit, fur, belly, patches, seed) => { const d = catG(ctx, t, k, lit, fur, belly, null, seed); patches.forEach(([x, y, rx, ry, c], q) => E(ctx, x, y, rx, ry, c, seed + 60 + q, 0)); eye(ctx, -18, -112, 9, lit, seed + 7); eye(ctx, 18, -112, 9, lit, seed + 8); poly(ctx, [[-5, -98], [5, -98], [0, -92]], '#FF8FB0', seed + 9, 2); door(ctx, 0, 0, 22, 32, G.tint(fur, -0.35), seed + 12 + k); return d; };
    const lightsOn = (ctx, pts, seed, n = 3) => { for (let q = 0; q < n; q++) garland(ctx, pts.map(([x, y]) => [x, y + q * 22]), seed + q, 4, 10); };

    return {
      // ---------- first: the dachshund from the DM photo request ----------
      dachshund(ctx, t, k, lit) { // a cute brown dachshund house: a long sausage body with a door, short legs, long floppy ears, a wagging tail
        shadowE(ctx, 100, 50000 + k);
        const fur = '#9A5A2A', dk = '#6E3A18', lt = '#C88A52', wag = Math.sin(t * 9) * 0.35;
        ctx.save(); ctx.translate(-92, -64); ctx.rotate(-0.6 + wag); R(ctx, -6, -40, 12, 44, 6, fur, 50001, 3.5); ctx.restore();
        for (const x of [-70, -44, 44, 70]) R(ctx, x - 11, -34, 22, 36, 9, x < 0 && x > -60 || x > 50 ? dk : fur, 50002 + x, 3.5);
        R(ctx, -100, -112, 190, 84, 42, fur, 50010 + k, 4);
        E(ctx, -6, -48, 70, 16, lt, 50011, 0);
        const [hx, hy] = [80, -132];
        ctx.save(); ctx.translate(hx, hy); ctx.rotate(Math.sin(t * 2) * 0.05);
        E(ctx, 0, 0, 44, 38, fur, 50012);
        ctx.save(); ctx.beginPath(); ctx.moveTo(18, -6); ctx.quadraticCurveTo(70, -6, 78, 16); ctx.quadraticCurveTo(70, 34, 20, 26); ctx.closePath(); fillStroke(ctx, fur); ctx.restore();
        E(ctx, 76, 12, 10, 8, INK, 50013, 0);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 30 - 6, -12); ctx.rotate(sd * 0.25 + Math.sin(t * 4 + sd) * 0.08); E(ctx, 0, 30, 15, 34, dk, 50014 + sd); ctx.restore(); }
        E(ctx, 14, -6, 8, 9, INK, 50016, 0); E(ctx, 17, -9, 3, 3, '#FFFFFF', 50017, 0); E(ctx, 40, 8, 7, 4, 'rgba(255,120,140,0.6)', 50018, 0);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(56, 22, 8, 0.1 * Math.PI, 0.8 * Math.PI); ctx.stroke(); ctx.restore();
        E(ctx, 54, 34, 6, 8, '#FF7A9A', 50019, 2);
        ctx.restore();
        R(ctx, 30, -116, 32, 12, 6, '#E0394F', 50020, 2.5); E(ctx, 46, -102, 7, 7, '#FFD36E', 50021, 2);
        door(ctx, -10, -30, 24, 44, dk, 50022 + k);
        rwin(ctx, -62, -72, 10, lit, 50023); rwin(ctx, 34, -72, 10, lit, 50024);
        heartPath(ctx, -38, -96, 9); fillStroke(ctx, lit ? '#FF8FB0' : '#B8607A', 2.5);
        return { garland: [[-96, -100], [-60, -112], [-10, -114], [26, -110]], sag: 5, top: 200 };
      },

      // ---------- rebuilt in place ----------
      alyosha(ctx, t, k, lit) { // the Alyosha monument in Murmansk: a huge soldier in a cape-coat and helmet on a tall stone pedestal, an eternal flame
        shadowE(ctx, 90, 50100 + k);
        box(ctx, -0.42, 0.42, -0.34, 0.34, 0, 16, '#B8BCC8', '#9EA2AE', '#CDD1DC', 50101);
        box(ctx, -0.3, 0.3, -0.24, 0.24, 16, 120, '#8A8E9A', '#767A86', '#A0A4B0', 50102);
        door(ctx, ...P(0, 0.24, 16), 18, 30, '#4A4E5A', 50103 + k);
        onL(ctx, 0, 84, () => label(ctx, 'АЛЁША', 0, 0, 14, '#FFE7A8'), 0.24);
        const [x0, y0] = P(0, 0, 120), st = '#9AA0AE', dk = '#7A808E';
        ctx.save(); ctx.translate(x0, y0);
        for (const sd of [-1, 1]) R(ctx, sd * 14 - 9, -60, 18, 62, 6, dk, 50104 + sd, 3);
        ctx.beginPath(); ctx.moveTo(-34, -40); ctx.lineTo(-26, -150); ctx.quadraticCurveTo(0, -164, 26, -150); ctx.lineTo(40, -36); ctx.quadraticCurveTo(0, -26, -34, -40); fillStroke(ctx, st);
        ctx.beginPath(); ctx.moveTo(-26, -148); ctx.lineTo(-44, -60); ctx.lineTo(-30, -56); ctx.lineTo(-16, -130); ctx.closePath(); fillStroke(ctx, dk, 3);
        line(ctx, [[18, -150], [46, -196]], '#5A5E6A', 5, 50106); R(ctx, 36, -206, 16, 20, 4, '#5A5E6A', 50107, 2.5);
        E(ctx, 0, -166, 16, 19, '#B4BAC8', 50108);
        ctx.beginPath(); ctx.arc(0, -176, 18, Math.PI, 0); ctx.lineTo(22, -174); ctx.lineTo(-22, -174); ctx.closePath(); fillStroke(ctx, dk, 3);
        for (const sd of [-1, 1]) E(ctx, sd * 6, -164, 2.2, 2.6, '#4A4E5A', 50109 + sd, 0); line(ctx, [[-5, -154], [5, -154]], '#4A4E5A', 2, 50112);
        ctx.restore();
        const [fx, fy] = P(0, 0.42, 16); if (lit) glow(ctx, fx, fy - 14, 34, '255,150,60', 0.8); G.star(ctx, fx, fy - 4, 10, { fill: '#C8463D', lw: 2 }); ctx.save(); ctx.translate(fx, fy - 8); ctx.scale(0.5, 0.5 * (1 + 0.15 * Math.sin(t * 14))); ctx.beginPath(); ctx.moveTo(0, 0); ctx.bezierCurveTo(-16, -6, -14, -26, 0, -44); ctx.bezierCurveTo(4, -30, 16, -24, 12, -8); ctx.closePath(); fillStroke(ctx, '#FF8A1E', 3); ctx.restore();
        return { garland: [P(-0.42, 0.34, 14), P(0.42, 0.34, 14), P(0.42, -0.34, 14)], sag: 3, top: 340 };
      },
      bigKaaba(ctx, t, k, lit) { // a big Kaaba: a large black cube with the golden band and door, on a wide white marble square with lanterns
        shadowE(ctx, 110, 50200 + k);
        E(ctx, 0, -2, 112, 50, '#F4F0E6', 50201);
        E(ctx, 0, -4, 96, 40, '#FFFFFF', 50202, 2);
        const U0 = -0.3, U1 = 0.3, V0 = -0.3, V1 = 0.3, h = 130;
        box(ctx, U0, U1, V0, V1, 0, h, '#1E1E24', '#2A2A32', '#34343E', 50203 + k);
        for (const [z0, z1] of [[86, 100]]) { poly(ctx, quad(P(U0, V1, z0), P(U1, V1, z0), P(U1, V1, z1), P(U0, V1, z1)), '#D8A93A', 50204, 2); poly(ctx, quad(P(U1, V1, z0), P(U1, V0, z0), P(U1, V0, z1), P(U1, V1, z1)), '#C8992A', 50205, 2); }
        for (let q = 0; q < 6; q++) { const [x, y] = P(U0 + 0.05 + q * 0.1, V1, 93); E(ctx, x, y, 2, 2, '#1E1E24', 50206 + q, 0); }
        poly(ctx, quad(P(0.08, V1, 8), P(0.22, V1, 8), P(0.22, V1, 60), P(0.08, V1, 60)), '#D8A93A', 50214, 2.5);
        for (const [x, y] of [[-104, 0], [104, 0], [-60, 30], [60, 30], [0, 42]]) { line(ctx, [[x, y], [x, y - 40]], '#8A8E9A', 3, 50220 + x); E(ctx, x, y - 44, 6, 7, lit ? '#FFE7A8' : '#C9D3E6', 50221 + x, 2); if (lit) glow(ctx, x, y - 44, 18, '255,230,160', 0.7); }
        return { garland: [P(U0, V1, h - 4), P(U1, V1, h - 4), P(U1, V0, h - 4)], sag: 3, top: 230 };
      },
      palette(ctx, t, k, lit) { // an artist's palette house: a big wooden palette standing up with blobs of paint as windows, a brush leaning on it
        shadowE(ctx, 90, 50300 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-90, -60); ctx.bezierCurveTo(-100, -170, 40, -200, 92, -140); ctx.bezierCurveTo(120, -100, 90, -40, 50, -50); ctx.bezierCurveTo(20, -56, 30, -10, 0, -4); ctx.bezierCurveTo(-60, 6, -86, -20, -90, -60); ctx.closePath(); fillStroke(ctx, '#E8C08A'); ctx.restore();
        E(ctx, 40, -100, 14, 12, '#C8A070', 50301, 3);
        const blobs = [[-60, -80, '#E0394F'], [-50, -130, '#FFD36E'], [-10, -156, '#7CE38B'], [40, -160, '#6FB6FF'], [76, -132, '#B48AF2'], [-20, -60, '#FF8AD8']];
        blobs.forEach(([x, y, c], q) => { E(ctx, x, y, 16, 13, c, 50302 + q, 3); if (lit) glow(ctx, x, y, 22, '255,240,200', 0.25); E(ctx, x - 5, y - 4, 4, 3, 'rgba(255,255,255,0.6)', 50310 + q, 0); });
        ctx.save(); ctx.translate(70, -20); ctx.rotate(-0.5); R(ctx, -5, -130, 10, 120, 4, '#C8463D', 50320, 3); R(ctx, -6, -146, 12, 18, 3, '#C9D3E6', 50321, 2.5); ctx.beginPath(); ctx.moveTo(-6, -146); ctx.quadraticCurveTo(0, -178, 6, -146); fillStroke(ctx, '#6FB6FF', 2.5); ctx.restore();
        door(ctx, -36, -10, 20, 32, '#8A5A2A', 50322 + k);
        return { garland: [[-90, -60], [-80, -140], [0, -182], [80, -150]], sag: 4, top: 230 };
      },
      whiteBread(ctx, t, k, lit) { // a loaf of white bread: a tall sliced loaf with a golden crust, the soft white slice as the front wall
        shadowE(ctx, 80, 50400 + k);
        for (let q = 2; q >= 0; q--) { ctx.save(); ctx.translate(q * 14, -q * 7); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(-60, -90); ctx.bezierCurveTo(-90, -100, -86, -170, -40, -164); ctx.bezierCurveTo(-20, -190, 20, -190, 40, -164); ctx.bezierCurveTo(86, -170, 90, -100, 60, -90); ctx.lineTo(60, 0); ctx.closePath(); fillStroke(ctx, '#D89848'); ctx.beginPath(); ctx.moveTo(-50, -6); ctx.lineTo(-50, -94); ctx.bezierCurveTo(-74, -104, -70, -160, -36, -154); ctx.bezierCurveTo(-18, -176, 18, -176, 36, -154); ctx.bezierCurveTo(70, -160, 74, -104, 50, -94); ctx.lineTo(50, -6); ctx.closePath(); ctx.fillStyle = q ? '#F8F0DE' : '#FFFAF0'; ctx.fill(); ctx.restore(); }
        for (let q = 0; q < 14; q++) E(ctx, -40 + U.hash(q, 5401) * 80, -20 - U.hash(q, 5402) * 130, 2, 1.6, '#E8DCC4', 50401 + q, 0);
        rwin(ctx, -24, -110, 9, lit, 50420); rwin(ctx, 24, -110, 9, lit, 50421);
        door(ctx, 0, -6, 24, 40, '#C8843A', 50422 + k);
        return { garland: [[-60, -90], [-40, -164], [40, -164], [60, -90]], sag: 4, top: 230 };
      },
      messiHouse(ctx, t, k, lit) { // a football-star house: light-blue and white striped walls like the Argentina shirt, a big 10, a golden ball on the roof
        const d = pretty(ctx, t, k, lit, { L: '#FFFFFF', R: '#E8F2FA', roof: '#2A2E40', door: '#2A2E40', flower: '#6FB6FF', seed: 50500, h: 70 });
        for (let q = 0; q < 4; q++) { const u0 = -0.32 + q * 0.18; poly(ctx, quad(P(u0, 0.28, 2), P(u0 + 0.07, 0.28, 2), P(u0 + 0.07, 0.28, 6), P(u0, 0.28, 6)), '#7EC8F0', 50501 + q, 0); }
        for (let q = 0; q < 4; q++) { const u0 = -0.33 + q * 0.18; poly(ctx, quad(P(u0, 0.281, 44), P(u0 + 0.07, 0.281, 44), P(u0 + 0.07, 0.281, 68), P(u0, 0.281, 68)), '#7EC8F0', 50510 + q, 1.5); }
        onR(ctx, 0, 40, () => G.decor(() => G.text(ctx, '10', 0, 10, { size: 40, fam: FONT, color: '#1A1D44', align: 'center', stroke: '#FFFFFF', strokeW: 5, boil: 0 })), 0.36);
        const [bx, by] = P(0, 0, 130); const s = Math.sin(t * 3) * 4; if (lit) glow(ctx, bx, by - 20 + s, 40, '255,220,120', 0.7); E(ctx, bx, by - 20 + s, 18, 18, '#FFD36E', 50520, 3); poly(ctx, [[bx - 5, by - 25 + s], [bx + 5, by - 25 + s], [bx + 7, by - 17 + s], [bx, by - 12 + s], [bx - 7, by - 17 + s]], '#C8902E', 50521, 0);
        return { ...d, top: 210 };
      },
      harryHouse(ctx, t, k, lit) { // a young wizard house: a big round face with round glasses, a lightning scar, messy black hair, a red-and-gold scarf, a wand
        shadowE(ctx, 74, 50600 + k);
        R(ctx, -56, -76, 112, 78, 20, '#2A2430', 50601 + k, 4);
        for (const [y, c] of [[-70, '#A8323A'], [-60, '#E8B53A'], [-50, '#A8323A']]) R(ctx, -60, y, 120, 10, 4, c, 50602 + y, 2);
        R(ctx, 26, -60, 18, 60, 6, '#A8323A', 50606, 2.5); for (const y of [-44, -24]) R(ctx, 26, y, 18, 8, 2, '#E8B53A', 50607 + y, 0);
        E(ctx, 0, -130, 54, 52, '#F6D2B6', 50610 + k);
        for (let q = 0; q < 9; q++) { const a = Math.PI * (1.05 + q * 0.1); poly(ctx, [[Math.cos(a) * 50, -136 + Math.sin(a) * 48], [Math.cos(a + 0.12) * 66, -136 + Math.sin(a + 0.12) * 62], [Math.cos(a + 0.2) * 48, -136 + Math.sin(a + 0.2) * 46]], '#1E1A22', 50611 + q, 2); }
        E(ctx, 0, -176, 50, 16, '#1E1A22', 50625, 0);
        for (const sd of [-1, 1]) { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(sd * 20, -128, 15, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); if (lit) glow(ctx, sd * 20, -128, 18, '255,230,160', 0.4); E(ctx, sd * 20, -128, 4, 5, INK, 50626 + sd, 0); }
        line(ctx, [[-5, -128], [5, -128]], INK, 4, 50628);
        poly(ctx, [[-12, -170], [-4, -160], [-10, -158], [-2, -146], [-14, -160], [-8, -162]], '#C8263D', 50629, 1.5);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(0, -104, 10, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); ctx.restore();
        ctx.save(); ctx.translate(-62, -40); ctx.rotate(-0.5 + Math.sin(t * 3) * 0.15); R(ctx, -3, -70, 6, 70, 3, '#6E3A18', 50630, 2.5); if (lit) { glow(ctx, 0, -74, 22, '255,255,200', 0.9); sparkle(ctx, 0, -74, 9, t * 8); } ctx.restore();
        door(ctx, 0, 0, 22, 32, '#5A3A28', 50631 + k);
        return { garland: [[-56, -74], [0, -80], [56, -74]], sag: 4, top: 210 };
      },
      tallestTower: tower('#E8B53A', '#F4CF6A', 1820, '№1', (ctx, t, lit, [x, y]) => { // the tallest house in the whole town: a golden crown on top
        if (lit) glow(ctx, x, y - 40, 80, '255,215,100', 0.8);
        poly(ctx, [[x - 30, y - 6], [x - 30, y - 36], [x - 15, y - 22], [x, y - 46], [x + 15, y - 22], [x + 30, y - 36], [x + 30, y - 6]], '#FFD36E', 50701, 3);
        for (const [dx, c] of [[-15, '#E0394F'], [0, '#6FB6FF'], [15, '#7CE38B']]) E(ctx, x + dx, y - 14, 3.5, 3.5, c, 50702 + dx, 1.5);
      }, 50700, 0.22, 26),
      bananaBig(ctx, t, k, lit) { // a big banana house, half again as large as before, with its pink bow and a little banana bunch by the door
        ctx.save(); ctx.scale(1.5, 1.5); const d = D0.bananaBow(ctx, t, k, lit); ctx.restore();
        for (let q = 0; q < 3; q++) { ctx.save(); ctx.translate(-80 + q * 9, 4); ctx.rotate(-0.4 + q * 0.3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-10, -26, 4, -44); ctx.quadraticCurveTo(4, -22, 10, 0); ctx.closePath(); fillStroke(ctx, '#FFE14A', 2.5); ctx.restore(); }
        sign(ctx, 70, -10, 70, 22, 'БАНАН', 15, '#FFE14A', '#6E4A18', 50800);
        return { garland: (d.garland || []).map(([x, y]) => [x * 1.5, y * 1.5]), sag: 5, top: (d.top || 200) * 1.5 };
      },
      snowTop(ctx, t, k, lit) { // a house with snow and a garland, the snow only on the roof: clean walls, a thick snow cap, icicles
        const d = pretty(ctx, t, k, lit, { L: '#FFB3CF', R: '#F29ABD', roof: '#FFFFFF', door: '#8E6FD8', flower: '#8E6FD8', seed: 50900, porch: true, heart: true });
        const g = d.garland;
        poly(ctx, [[g[0][0] - 6, g[0][1] + 2], [g[1][0] + 6, g[1][1] + 2], [g[2][0], g[2][1] - 6], [g[2][0] - (g[1][0] - g[0][0]) - 4, g[2][1] - 4]], '#FFFFFF', 50901, 3);
        for (let q = 0; q < 8; q++) { const [x, y] = lerpP(g[0], g[1], (q + 0.5) / 8); poly(ctx, [[x - 3, y], [x + 3, y], [x, y + 8 + (q % 3) * 5]], '#DFF2FF', 50910 + q, 1.5); }
        return d;
      },
      whiteLights(ctx, t, k, lit) { // a tall New Year house wound in white garlands: a slim white tower, warm-white lights spiralling round it, a silver star
        const hgt = 420, A = 0.22;
        const d = towerG(ctx, t, k, lit, hgt, A, '#F4F6FA', '#DCE3EE', 51000, ([x, y]) => { G.star(ctx, x, y - 30, 18, { fill: '#E8EEF8', lw: 3, rot: t * 0.6 }); if (lit) glow(ctx, x, y - 30, 50, '255,250,230', 0.8); });
        for (let z = 20; z < hgt - 10; z += 34) { const a = [P(-A - 0.01, A + 0.01, z), P(A + 0.01, A + 0.01, z + 12), P(A + 0.01, -A - 0.01, z + 24)]; G.line(ctx, a, { color: '#C9D3E6', lw: 1.5, seed: 51010 + z }); for (let s = 0; s < 2; s++) for (let q = 0; q <= 4; q++) { const [x, y] = lerpP(a[s], a[s + 1], q / 4); const on = (q + s + Math.floor(t * 4) + z) % 3 !== 0; if (on && lit) glow(ctx, x, y, 10, '255,250,220', 0.6); E(ctx, x, y + 2, 3.2, 3.2, on ? '#FFFBE8' : '#D8DCE6', 51020 + z + q + s * 5, 0); } }
        return { ...d, garland: null };
      },
      mosqueTall(ctx, t, k, lit) { // the mosque again, now really big: a tall prayer hall of several storeys, a great turquoise dome and four high minarets
        shadowE(ctx, 120, 51100 + k);
        const U0 = -0.42, U1 = 0.42, V0 = -0.36, V1 = 0.36, h = 200;
        for (const [u, v] of [[U0 - 0.08, V0 - 0.08], [U1 + 0.06, V0 - 0.08], [U0 - 0.08, V1 + 0.06]]) { const [x, y] = P(u, v, 0); cyl(ctx, x, y, 13, 400, '#F4F0E6', 51101 + u * 10 + v); for (const z of [160, 300]) R(ctx, x - 16, y - z, 32, 8, 3, '#2FA8A0', 51102 + z, 2); poly(ctx, [[x - 14, y - 400], [x + 14, y - 400], [x, y - 446]], '#2FA8A0', 51103 + u, 3); if (lit) glow(ctx, x, y - 340, 16, '255,230,160', 0.7); }
        box(ctx, U0, U1, V0, V1, 0, h, '#F4F0E6', '#E2DCCD', '#FFFFFF', 51110 + k);
        for (const z of [16, 66, 116, 156]) for (const [a, b] of [[-0.36, -0.22], [-0.12, 0.02], [0.12, 0.26]]) { const p = [P(a, V1, z), P(b, V1, z), P(b, V1, z + 26), lerpP(P(a, V1, z + 34), P(b, V1, z + 34), 0.5), P(a, V1, z + 26)]; win(ctx, p, lit, 51120 + z + a * 10, false); }
        for (const z of [40, 110]) winR(ctx, 0.2, -0.2, z, z + 40, U1, lit, 51150 + z, false);
        door(ctx, ...P(0.32, V1, 0), 24, 40, '#2FA8A0', 51160 + k);
        const [dx, dy] = P(0, 0, h);
        ctx.save(); ctx.beginPath(); ctx.moveTo(dx - 80, dy); ctx.bezierCurveTo(dx - 84, dy - 110, dx + 84, dy - 110, dx + 80, dy); ctx.closePath(); fillStroke(ctx, '#2FA8A0'); ctx.restore();
        E(ctx, dx - 24, dy - 50, 14, 22, 'rgba(255,255,255,0.3)', 51161, 0);
        line(ctx, [[dx, dy - 82], [dx, dy - 110]], '#E8B53A', 4, 51162); ctx.save(); ctx.strokeStyle = '#E8B53A'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(dx, dy - 122, 11, 0.6, Math.PI * 1.6); ctx.stroke(); ctx.restore();
        { const [x, y] = P(U1 + 0.06, V1 + 0.06, 0); cyl(ctx, x, y, 13, 400, '#F4F0E6', 51170); for (const z of [160, 300]) R(ctx, x - 16, y - z, 32, 8, 3, '#2FA8A0', 51171 + z, 2); poly(ctx, [[x - 14, y - 400], [x + 14, y - 400], [x, y - 446]], '#2FA8A0', 51172, 3); if (lit) glow(ctx, x, y - 340, 16, '255,230,160', 0.7); }
        return { garland: [P(U0, V1, h - 4), P(U1, V1, h - 4), P(U1, V0, h - 4)], sag: 4, top: 470 };
      },
      dedMorozBig(ctx, t, k, lit) { // Grandfather Frost himself as a big house: the red coat-house from episode 7, twice the size
        ctx.save(); ctx.scale(1.45, 1.45); const d = D0.dedMorozRed(ctx, t, k, lit); ctx.restore();
        return { garland: d.garland.map(([x, y]) => [x * 1.45, y * 1.45]), sag: 5, top: d.top * 1.45 };
      },
      pinkDream(ctx, t, k, lit) { // not an ordinary pink house any more: a pink two-storey villa with a heart window, a balcony of flowers, a fountain and lights
        shadowE(ctx, 100, 51300 + k);
        const U0 = -0.44, U1 = 0.44, V0 = -0.3, V1 = 0.3, h = 110;
        box(ctx, U0, U1, V0, V1, 0, h, '#FFB3D9', '#FF9ECB', null, 51301 + k, { color: 'rgba(255,255,255,0.25)', gap: 10 });
        for (const z of [14, 64]) for (const [a, b] of [[-0.38, -0.24], [0.24, 0.38]]) winL(ctx, a, b, z, z + 32, V1, lit, 51302 + z + a * 10, true, '#FFE7F0');
        winR(ctx, 0.2, 0.04, 20, 60, U1, lit, 51310); winR(ctx, -0.04, -0.2, 20, 60, U1, lit, 51311);
        door(ctx, ...P(0, V1, 0), 22, 42, '#E0397F', 51312 + k);
        poly(ctx, quad(P(-0.18, V1 + 0.14, 60), P(0.18, V1 + 0.14, 60), P(0.18, V1, 60), P(-0.18, V1, 60)), '#FFFFFF', 51313, 3);
        for (let q = 0; q < 6; q++) { const [x, y] = P(-0.16 + q * 0.064, V1 + 0.14, 60); E(ctx, x, y - 4, 5, 5, ['#FF5A8A', '#FFD36E', '#FFFFFF'][q % 3], 51314 + q, 1.5); }
        const [hx, hy] = P(0, V1, 92); heartPath(ctx, hx, hy, 14); fillStroke(ctx, lit ? '#FF5A8A' : '#C8407A', 3); if (lit) glow(ctx, hx, hy, 30, '255,100,160', 0.6);
        const g = gable(ctx, U0, U1, V0, V1, h, 60, '#B48AF2', '#FF9ECB', 51320 + k);
        const [fx, fy] = P(0.1, V1 + 0.4, 0); E(ctx, fx, fy, 24, 10, '#BFE3FF', 51330, 3); for (let q = 0; q < 5; q++) { const ph = (t * 1.5 + q / 5) % 1; E(ctx, fx + (q - 2) * 5 * ph, fy - 30 * Math.sin(ph * Math.PI), 2.5, 2.5, '#DFF2FF', 51331 + q, 0); }
        if (lit) for (let q = 0; q < 6; q++) { const tw = (Math.sin(t * 6 + q * 2.1) + 1) / 2; if (tw > 0.6) sparkle(ctx, (U.hash(q, 513) - 0.5) * 170, -30 - U.hash(q, 514) * 150, 7, t * 8 + q); }
        return { garland: g, top: 210 };
      },

      // ---------- the last free lots ----------
      gingerCookie(ctx, t, k, lit) { // a gingerbread cookie house: a big round brown cookie standing on its edge, white icing swirls, sugar buttons, a door
        shadowE(ctx, 70, 51400 + k);
        E(ctx, 8, -84, 76, 78, '#8A4E22', 51401);
        E(ctx, 0, -84, 76, 78, '#B8743A', 51402 + k);
        ctx.save(); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 5; ctx.setLineDash([10, 7]); ctx.beginPath(); ctx.ellipse(0, -84, 62, 64, 0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
        ctx.lineWidth = 4; for (let q = 0; q < 3; q++) { ctx.beginPath(); ctx.moveTo(-34, -140 + q * 10); ctx.quadraticCurveTo(0, -126 + q * 10, 34, -140 + q * 10); ctx.stroke(); } ctx.restore();
        for (const [x, y, c] of [[-30, -100, '#E0394F'], [30, -100, '#7CE38B'], [0, -114, '#FFD36E']]) E(ctx, x, y, 7, 7, c, 51410 + x, 2);
        rwin(ctx, -36, -64, 8, lit, 51420); rwin(ctx, 36, -64, 8, lit, 51421);
        door(ctx, 0, -8, 24, 40, '#6E3A18', 51422 + k);
        return { garland: arcG(9, 0, -84, 76, 78, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 190 };
      },
      moneyHouse(ctx, t, k, lit) { // a house made of money: walls of stacked banknotes, a roof of gold coins, a dollar sign, coins on the doorstep
        shadowE(ctx, 80, 51500 + k);
        const U0 = -0.36, U1 = 0.36, V0 = -0.28, V1 = 0.28, h = 80;
        box(ctx, U0, U1, V0, V1, 0, h, '#7CC88A', '#5CAE6E', null, 51501 + k);
        for (let z = 10; z < h; z += 10) { line(ctx, [P(U0, V1, z), P(U1, V1, z)], '#3E7A4A', 1.6, 51502 + z); line(ctx, [P(U1, V1, z), P(U1, V0, z)], '#3E7A4A', 1.6, 51503 + z); }
        onL(ctx, -0.18, 44, () => { E(ctx, 0, 0, 16, 16, '#E8F4E8', 51510, 2.5); label(ctx, '$', 0, 8, 22, '#2F7A3A'); }, V1);
        door(ctx, ...P(0.16, V1, 0), 18, 34, '#2F7A3A', 51511 + k);
        winR(ctx, 0.14, -0.14, 26, 56, U1, lit, 51512, false);
        const g = gable(ctx, U0, U1, V0, V1, h, 50, '#E8B53A', '#5CAE6E', 51513 + k, 0.07, false);
        for (let q = 0; q < 7; q++) { const [x, y] = lerpP(lerpP(g[0], g[1], q / 6), P(-0.36 + q * 0.12, 0, h + 50), 0.4); E(ctx, x, y, 7, 4, '#FFD36E', 51520 + q, 2); }
        for (let q = 0; q < 5; q++) E(ctx, -70 + q * 8, 10 - q * 5, 10, 4, '#FFD36E', 51530 + q, 2);
        if (lit) for (let q = 0; q < 5; q++) { const tw = (Math.sin(t * 6 + q * 2) + 1) / 2; if (tw > 0.6) sparkle(ctx, -60 + q * 30, -100 - (q % 2) * 20, 7, t * 8 + q); }
        return { garland: g, top: 170 };
      },
      shrimpTank(ctx, t, k, lit) { // an aquarium house with a big pink shrimp: a glass tank with water, weed and bubbles, the shrimp curled on top
        shadowE(ctx, 84, 51600 + k);
        const U0 = -0.4, U1 = 0.4, V0 = -0.26, V1 = 0.26, h = 100;
        box(ctx, U0, U1, V0, V1, 0, h, 'rgba(110,190,240,0.75)', 'rgba(90,170,230,0.75)', 'rgba(200,235,255,0.8)', 51601 + k);
        box(ctx, U0, U1, V0, V1, 0, 12, '#E8D2A0', '#D8BE88', null, 51602);
        for (const u of [-0.3, 0.1, 0.28]) { const [x, y] = P(u, V1, 10); ctx.save(); ctx.strokeStyle = '#3E9A4E'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + Math.sin(t * 2 + u * 9) * 10, y - 30, x, y - 60); ctx.stroke(); ctx.restore(); }
        for (let q = 0; q < 5; q++) { const ph = (t * 0.6 + q / 5) % 1; const [x, y] = P(-0.2 + q * 0.1, V1, 14 + ph * 80); ctx.save(); ctx.globalAlpha = 1 - ph; E(ctx, x, y, 3, 3, '#FFFFFF', 51610 + q, 1); ctx.restore(); }
        const [fx, fy] = P(-0.1, V1, 50); E(ctx, fx, fy, 10, 6, '#FF8A1E', 51615, 2); poly(ctx, [[fx + 9, fy], [fx + 17, fy - 6], [fx + 17, fy + 6]], '#FF8A1E', 51616, 2);
        door(ctx, ...P(0.24, V1, 12), 16, 28, '#2F5AA8', 51617 + k);
        const [sx, sy] = P(0, 0, h);
        ctx.save(); ctx.translate(sx, sy - 34); ctx.rotate(Math.sin(t * 2) * 0.05);
        for (let q = 0; q < 6; q++) { const a = Math.PI * (0.15 + q * 0.17); E(ctx, Math.cos(a) * 40 - 6, -Math.sin(a) * 30 + 6, 16 - q, 13 - q * 0.8, q % 2 ? '#FF9A8A' : '#FF8070', 51620 + q, 3); }
        poly(ctx, [[-50, 10], [-66, 0], [-64, 22]], '#FF8070', 51630, 2.5);
        E(ctx, 40, -6, 18, 15, '#FF8070', 51631);
        E(ctx, 44, -12, 4, 4, INK, 51632, 0);
        for (const sd of [0, 1]) { ctx.save(); ctx.strokeStyle = '#E8604E'; ctx.lineWidth = 2.5; ctx.beginPath(); ctx.moveTo(50, -14); ctx.quadraticCurveTo(80, -50 - sd * 10, 70 + sd * 14, -70 - sd * 6 + Math.sin(t * 3 + sd) * 4); ctx.stroke(); ctx.restore(); }
        for (let q = 0; q < 4; q++) line(ctx, [[-10 + q * 12, 10], [-14 + q * 12, 24]], '#E8604E', 2.5, 51633 + q);
        ctx.restore();
        return { garland: [P(U0, V1, h - 2), P(U1, V1, h - 2), P(U1, V0, h - 2)], sag: 3, top: 200 };
      },
      ogre(ctx, t, k, lit) { // a big green ogre house: a round green head-house with trumpet ears, a brown vest, a wide grin, a swamp-wood door
        shadowE(ctx, 90, 51700 + k);
        const g = '#8CBF3A', dk = '#6A9A26';
        R(ctx, -72, -96, 144, 98, 34, '#F0E2C0', 51701 + k, 4);
        for (const sd of [-1, 1]) poly(ctx, [[sd * 72, -90], [sd * 36, -90], [sd * 30, 0], [sd * 70, 0]], '#7A4E2A', 51702 + sd, 3);
        R(ctx, -76, -24, 152, 14, 6, '#4A3420', 51704, 3);
        E(ctx, 0, -158, 70, 66, g, 51705 + k);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 70, -176); ctx.rotate(sd * 0.3); R(ctx, -8, -8, 16, 26, 6, g, 51706 + sd, 3); E(ctx, 0, -10, 12, 8, dk, 51708 + sd, 3); ctx.restore(); }
        E(ctx, 0, -192, 52, 10, dk, 51710, 0);
        for (const sd of [-1, 1]) { E(ctx, sd * 24, -168, 11, 11, '#FFFFFF', 51711 + sd, 2.5); E(ctx, sd * 24, -166, 5, 6, '#5A3A1E', 51713 + sd, 0); }
        E(ctx, 0, -148, 12, 9, dk, 51715, 2.5);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-34, -126); ctx.quadraticCurveTo(0, -104, 34, -126); ctx.stroke(); ctx.restore();
        rwin(ctx, -40, -60, 9, lit, 51716); rwin(ctx, 40, -60, 9, lit, 51717);
        door(ctx, 0, 0, 26, 44, '#6E4A28', 51718 + k);
        for (const [x, h] of [[-96, 50], [-84, 40], [94, 46]]) { line(ctx, [[x, 6], [x, -h]], '#5A7A2A', 3, 51720 + x); R(ctx, x - 4, -h - 16, 8, 18, 4, '#7A4E2A', 51721 + x, 2); }
        return { garland: [[-72, -90], [0, -98], [72, -90]], sag: 5, top: 250 };
      },
      prettyD(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#E8F6E0', R: '#CCE8C0', roof: '#2F7A5A', door: '#C8463D', flower: '#FFD36E', seed: 51800, porch: true, heart: true }); },
      catGreyWhite(ctx, t, k, lit) { // a grey-and-white kitten: grey back and ears, white muzzle, chest and paws
        return catBody(ctx, t, k, lit, '#A4AAB8', '#FFFFFF', [[0, -100, 26, 16, '#FFFFFF'], [-40, -4, 14, 8, '#FFFFFF'], [40, -4, 14, 8, '#FFFFFF']], 51900);
      },
      federation(ctx, t, k, lit) { // the Federation Tower of Moscow-City: two blue glass towers of different heights, joined, with a spire on the tall one
        shadowE(ctx, 90, 52000 + k);
        const tw = (u0, v0, a, hgt, cL, cR, seed) => { const Q = (u, v, z) => P(u0 + u, v0 + v, z); poly(ctx, quad(Q(-a, a, 0), Q(a, a, 0), Q(a, a, hgt), Q(-a, a, hgt)), cL, seed, 3); poly(ctx, quad(Q(a, a, 0), Q(a, -a, 0), Q(a, -a, hgt), Q(a, a, hgt)), cR, seed + 1, 3); poly(ctx, quad(Q(-a, -a, hgt), Q(a, -a, hgt), Q(a, a, hgt), Q(-a, a, hgt)), '#DDEBFF', seed + 2, 3); for (let z = 12; z < hgt; z += 12) { const on = lit && U.hash(z, seed) > 0.3; line(ctx, [Q(-a + 0.02, a, z), Q(a - 0.02, a, z)], on ? '#FFE8A8' : '#2E4A7E', 2, seed + 3 + z); line(ctx, [Q(a, a - 0.02, z), Q(a, -a + 0.02, z)], on ? '#FFF1C8' : '#3A5A8E', 2, seed + 4 + z); } return Q(0, 0, hgt); };
        tw(-0.14, -0.1, 0.16, 600, '#4E7AB8', '#6E9AD8', 52001);
        const top = tw(0.12, 0.12, 0.18, 760, '#3E6AA8', '#5E8AC8', 52100);
        poly(ctx, [[top[0] - 4, top[1]], [top[0] + 4, top[1]], [top[0], top[1] - 120]], '#DDEBFF', 52200, 2.5);
        if (lit) glow(ctx, top[0], top[1] - 124, 30, '255,90,90', 0.8); E(ctx, top[0], top[1] - 124, 5, 5, '#FF5A5A', 52201, 0);
        door(ctx, ...P(0.12, 0.3, 0), 16, 26, '#2A3A5A', 52202 + k);
        onL(ctx, 0.12, 640, () => { R(ctx, -40, -14, 80, 22, 6, '#1A1D44', 52203, 3); label(ctx, 'Федерация', 0, 2, 12, '#FFD36E'); }, 0.3);
        return { garland: [P(-0.3, 0.3, 30), P(0.3, 0.3, 30), P(0.3, -0.06, 30)], sag: 3, top: 920 };
      },
      printer3d(ctx, t, k, lit) { // a 3D printer house: a box frame with a glowing nozzle printing a little house layer by layer, a spool of filament
        shadowE(ctx, 84, 52300 + k);
        const U0 = -0.36, U1 = 0.36, V0 = -0.3, V1 = 0.3, h = 150;
        box(ctx, U0, U1, V0, V1, 0, 20, '#2A2E40', '#1E2230', '#3A3F55', 52301 + k);
        for (const [u, v] of [[U0, V1], [U1, V1], [U1, V0]]) { const a = P(u, v, 20), b = P(u, v, h); line(ctx, [a, b], '#3A3F55', 7, 52302 + u * 10 + v); }
        poly(ctx, quad(P(U0, V0, h), P(U1, V0, h), P(U1, V1, h), P(U0, V1, h)), 'rgba(0,0,0,0)', 52305, 4);
        line(ctx, [P(U0, V1, h), P(U1, V1, h)], '#3A3F55', 7, 52306); line(ctx, [P(U1, V1, h), P(U1, V0, h)], '#3A3F55', 7, 52307);
        const layers = 1 + Math.floor((t * 3) % 8);
        for (let q = 0; q < layers; q++) box(ctx, -0.16, 0.16, -0.14, 0.14, 20 + q * 8, 28 + q * 8, '#FF8AD8', '#E86AB8', q === layers - 1 ? '#FFB3E6' : null, 52310 + q);
        const nz = 34 + layers * 8, nx = Math.sin(t * 6) * 0.12;
        line(ctx, [P(U0, 0, nz + 30), P(U1, 0, nz + 30)], '#8A96AA', 5, 52320);
        const [px, py] = P(nx, 0, nz + 30); R(ctx, px - 14, py - 6, 28, 22, 4, '#E0394F', 52321, 2.5); poly(ctx, [[px - 5, py + 16], [px + 5, py + 16], [px, py + 26]], '#C9D3E6', 52322, 2); if (lit) glow(ctx, px, py + 26, 16, '255,160,90', 0.8);
        const [sx, sy] = P(-0.1, -0.3, h + 26); E(ctx, sx, sy, 22, 22, '#FF8AD8', 52323, 3); E(ctx, sx, sy, 8, 8, '#2A2E40', 52324, 2);
        door(ctx, ...P(0.2, V1, 0), 14, 18, '#7CE38B', 52325 + k);
        onL(ctx, -0.18, 10, () => label(ctx, '3D', 0, 4, 12, '#7CE38B'), V1);
        return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 4, top: 230 };
      },
      blockHouse(ctx, t, k, lit) { // a block-game house: a cube cottage of grass, dirt and plank blocks, a stepped plank roof, a torch
        shadowE(ctx, 80, 52400 + k);
        const U0 = -0.36, U1 = 0.36, V0 = -0.3, V1 = 0.3, h = 72, s = 0.12;
        box(ctx, U0, U1, V0, V1, 0, h, '#B8864A', '#9E7038', null, 52401 + k);
        for (let z = 0; z < h; z += 12) for (let u = U0; u < U1 - 0.01; u += s) { const c = U.hash(z, Math.round(u * 100), 524) > 0.5 ? '#A87A40' : '#C89458'; poly(ctx, quad(P(u, V1, z), P(u + s, V1, z), P(u + s, V1, z + 12), P(u, V1, z + 12)), c, 52410 + z + Math.round(u * 100), 1); }
        for (let z = 0; z < h; z += 12) for (let v = V1; v > V0 + 0.01; v -= s) { const c = U.hash(z, Math.round(v * 100), 525) > 0.5 ? '#8E6234' : '#A27444'; poly(ctx, quad(P(U1, v, z), P(U1, v - s, z), P(U1, v - s, z + 12), P(U1, v, z + 12)), c, 52500 + z + Math.round(v * 100), 1); }
        for (let q = 0; q < 4; q++) { const z0 = h + q * 14, w = 0.36 - q * 0.08; box(ctx, -0.42, 0.42, -w, w, z0, z0 + 14, '#6E4A28', '#5A3A1E', q === 3 ? '#7E5A34' : null, 52600 + q); }
        poly(ctx, quad(P(-0.12, V1, 0), P(0.06, V1, 0), P(0.06, V1, 38), P(-0.12, V1, 38)), '#5A3A1E', 52610, 2.5);
        winR(ctx, 0.14, -0.1, 28, 52, U1, lit, 52611, true);
        winL(ctx, 0.14, 0.3, 30, 52, V1, lit, 52612, true);
        const [tx, ty] = P(-0.3, V1, 40); line(ctx, [[tx, ty], [tx, ty - 18]], '#8A5A2A', 4, 52613); if (lit) glow(ctx, tx, ty - 22, 20, '255,190,80', 0.9); R(ctx, tx - 3, ty - 26, 6, 8, 1, '#FFB13D', 52614, 0);
        return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 3, top: 170 };
      },
      abuDhabiPlaza(ctx, t, k, lit) { // Abu Dhabi Plaza: a cluster of four slim glass towers of different heights on one podium, the tallest in the middle
        shadowE(ctx, 100, 52700 + k);
        box(ctx, -0.46, 0.46, -0.4, 0.4, 0, 30, '#D8D2C4', '#C4BEB0', '#E8E2D4', 52701 + k);
        const tws = [[-0.26, -0.22, 0.1, 380, '#5E8AB8'], [0.24, -0.2, 0.1, 440, '#4E7AA8'], [-0.02, 0.0, 0.13, 620, '#3E6A98'], [-0.22, 0.24, 0.09, 300, '#6E9AC8'], [0.26, 0.22, 0.09, 340, '#5E8AB8']];
        tws.forEach(([u0, v0, a, hgt, c], q) => { const Q = (u, v, z) => P(u0 + u, v0 + v, z); poly(ctx, quad(Q(-a, a, 30), Q(a, a, 30), Q(a, a, hgt), Q(-a, a, hgt)), c, 52710 + q * 9, 3); poly(ctx, quad(Q(a, a, 30), Q(a, -a, 30), Q(a, -a, hgt), Q(a, a, hgt)), G.tint(c, 0.15), 52711 + q * 9, 3); poly(ctx, [Q(-a, a, hgt), Q(a, a, hgt), Q(a, -a, hgt), Q(0, 0, hgt + 30)], '#DDEBFF', 52712 + q * 9, 3); for (let z = 42; z < hgt; z += 14) { const on = lit && U.hash(z, q, 527) > 0.35; line(ctx, [Q(-a + 0.01, a, z), Q(a - 0.01, a, z)], on ? '#FFE8A8' : G.tint(c, -0.3), 2, 52713 + q * 9 + z); } });
        door(ctx, ...P(0, 0.4, 0), 18, 26, '#3A4258', 52790 + k);
        onL(ctx, 0, 18, () => label(ctx, 'ABU DHABI PLAZA', 0, 4, 9, '#3A4258'), 0.4);
        return { garland: [P(-0.46, 0.4, 28), P(0.46, 0.4, 28), P(0.46, -0.4, 28)], sag: 3, top: 700 };
      },
      tower10000c: tower('#3AB8A0', '#5AD8C0', 680, '10000', heartCrown('#FF8AD8', '255,140,220'), 52800, 0.2, 22),
      whiteUSA(ctx, t, k, lit) { // a white house with the flag of America on the roof
        const d = pretty(ctx, t, k, lit, { L: '#FFFFFF', R: '#E8ECF2', roof: '#3A4258', door: '#2F4AA8', flower: '#D8263D', seed: 52900, porch: true });
        const [x, y] = P(-0.1, 0, 108); line(ctx, [[x, y], [x, y - 70]], INK, 3, 52901); flagUSA(ctx, x, y - 70, 50, t, 52910);
        return { ...d, top: 200 };
      },
      airport(ctx, t, k, lit) { // an airport: a glass terminal, a control tower, a runway with lights, and a plane that flies round over the town
        shadowE(ctx, 110, 53000 + k);
        poly(ctx, [P(-0.5, 0.6, 0), P(0.5, 0.6, 0), P(0.5, 0.2, 0), P(-0.5, 0.2, 0)], '#3A3F55', 53001, 2.5);
        for (let q = 0; q < 6; q++) { const [x, y] = lerpP(P(-0.46, 0.4, 0), P(0.46, 0.4, 0), q / 5); line(ctx, [[x - 6, y - 3], [x + 6, y + 3]], '#FFFFFF', 3, 53002 + q); const on = (q + Math.floor(t * 6)) % 3 === 0; E(ctx, ...lerpP(P(-0.48, 0.58, 0), P(0.48, 0.58, 0), q / 5), 3, 3, on ? '#FFD36E' : '#8A8E9A', 53010 + q, 0); }
        box(ctx, -0.46, 0.2, -0.36, 0.14, 0, 46, 'rgba(150,210,250,0.85)', 'rgba(120,190,240,0.85)', '#DDEBFF', 53020 + k);
        for (let q = 0; q < 6; q++) { const [a, b] = [P(-0.44 + q * 0.11, 0.14, 2), P(-0.44 + q * 0.11, 0.14, 44)]; line(ctx, [a, b], '#5A7AA8', 2, 53021 + q); }
        if (lit) glow(ctx, ...P(-0.14, 0.14, 24), 60, '255,230,160', 0.35);
        sign(ctx, ...P(-0.14, 0.14, 58), 96, 20, 'АЭРОПОРТ', 12, '#1A1D44', '#7CE38B', 53030);
        const [cx, cy] = P(0.34, -0.24, 0); cyl(ctx, cx, cy, 10, 120, '#E8ECF2', 53031); poly(ctx, [[cx - 22, cy - 120], [cx + 22, cy - 120], [cx + 16, cy - 146], [cx - 16, cy - 146]], lit ? '#BFE3FF' : '#5A7AA8', 53032, 3); R(ctx, cx - 18, cy - 156, 36, 10, 4, '#3A4258', 53033, 2.5); if (lit) glow(ctx, cx, cy - 162, 16, '255,80,80', 0.5 + 0.4 * Math.sin(t * 5)); E(ctx, cx, cy - 162, 4, 4, '#FF5A5A', 53034, 0);
        door(ctx, ...P(-0.1, 0.14, 0), 16, 26, '#3A4258', 53035 + k);
        // the plane: a big loop over the town, much wider than the lot
        const a = t * 0.9, px = Math.cos(a) * 260, py = -280 + Math.sin(a) * 90, dir = -Math.sin(a) >= 0 ? 1 : -1, tilt = Math.cos(a) * 0.15;
        ctx.save(); ctx.translate(px, py); ctx.scale(dir * 1.3, 1.3); ctx.rotate(tilt);
        R(ctx, -46, -9, 92, 18, 9, '#FFFFFF', 53040, 3); poly(ctx, [[46, -9], [62, 0], [46, 9]], '#FFFFFF', 53041, 3);
        poly(ctx, [[-6, 0], [14, 0], [-14, 34], [-26, 34]], '#C9D3E6', 53042, 3); poly(ctx, [[-6, -2], [14, -2], [-14, -30], [-26, -30]], '#DDE3EE', 53043, 3);
        poly(ctx, [[-46, -6], [-30, -6], [-48, -34], [-56, -34]], '#E0394F', 53044, 3);
        for (let q = 0; q < 6; q++) E(ctx, -24 + q * 10, -2, 3, 3, lit ? '#FFD36E' : '#5A7AA8', 53045 + q, 0);
        E(ctx, 50, -3, 5, 4, '#2A3A5A', 53052, 0);
        if (lit) { glow(ctx, 0, 34, 10, '255,80,80', 0.8); glow(ctx, 0, -30, 10, '120,255,120', 0.8); }
        ctx.restore();
        return { garland: [P(-0.46, 0.14, 44), P(0.2, 0.14, 44), P(0.2, -0.36, 44)], sag: 3, top: 200 };
      },
      bluePalace(ctx, t, k, lit) { // a big three-storey blue palace with garlands: columns, a central dome, two wings, golden trim
        shadowE(ctx, 120, 53100 + k);
        const U0 = -0.5, U1 = 0.5, V0 = -0.34, V1 = 0.34, h = 140;
        box(ctx, U0, U1, V0, V1, 0, h, '#6FA8E8', '#5A94D8', '#9CC8F6', 53101 + k);
        for (const z of [12, 58, 102]) { for (let q = 0; q < 7; q++) { const u = -0.44 + q * 0.145; winL(ctx, u, u + 0.07, z, z + 28, V1, lit, 53110 + z + q, false); } winR(ctx, 0.26, 0.12, z, z + 28, U1, lit, 53150 + z, false); winR(ctx, -0.12, -0.26, z, z + 28, U1, lit, 53160 + z, false); }
        for (const z of [50, 96]) line(ctx, [P(U0, V1, z), P(U1, V1, z), P(U1, V0, z)], '#E8B53A', 3, 53170 + z);
        for (let q = 0; q < 4; q++) { const [x, y] = P(-0.12 + q * 0.08, V1 + 0.08, 0); R(ctx, x - 4, y - 60, 8, 60, 2, '#FFFFFF', 53180 + q, 2); }
        door(ctx, ...P(0, V1, 0), 22, 40, '#E8B53A', 53185 + k);
        const [dx, dy] = P(0, 0, h);
        cyl(ctx, dx, dy, 44, 26, '#5A94D8', 53186);
        ctx.save(); ctx.beginPath(); ctx.moveTo(dx - 46, dy - 26); ctx.bezierCurveTo(dx - 48, dy - 96, dx + 48, dy - 96, dx + 46, dy - 26); ctx.closePath(); fillStroke(ctx, '#E8B53A'); ctx.restore();
        line(ctx, [[dx, dy - 90], [dx, dy - 116]], INK, 3, 53187); G.star(ctx, dx, dy - 122, 9, { fill: '#FFD36E', lw: 2 });
        for (const z of [h - 4, 96, 50]) garland(ctx, [P(U0, V1 + 0.01, z), P(U1, V1 + 0.01, z), P(U1, V0, z)], 53190 + z, 4, 11);
        return { garland: null, top: 270 };
      },
      cakeLights(ctx, t, k, lit) { // a cake house wound in garlands: three round tiers with cream and berries, candles, lights round every tier
        shadowE(ctx, 90, 53200 + k);
        const tiers = [[0, 60, 84, '#FFE4F0'], [60, 110, 64, '#FFF4DC'], [110, 150, 44, '#FFE4F0']];
        tiers.forEach(([z0, z1, r, c], q) => { cyl(ctx, 0, -z0, r, z1 - z0, c, 53201 + q); for (let s = 0; s < 9; s++) { const a = (s + 0.5) / 9 * Math.PI; E(ctx, Math.cos(a) * r * 0.96, -z1 + Math.sin(a) * r * 0.5 + 4, 5, 7, '#FFFFFF', 53210 + q * 10 + s, 0); } const pts = Array.from({ length: 9 }, (_, s) => { const a = (s / 8) * Math.PI; return [Math.cos(a) * r, -z0 - (z1 - z0) * 0.45 + Math.sin(a) * r * 0.5]; }); garland(ctx, pts, 53240 + q * 10, 3, 10); });
        for (const [x, y] of [[-20, -150], [0, -158], [20, -150]]) { R(ctx, x - 3, y - 26, 6, 26, 2, '#FFFFFF', 53260 + x, 2); flame(ctx, x, y - 26, 0.35, t, 53261 + x); }
        E(ctx, 0, -166, 9, 9, '#D81B3D', 53270, 2);
        rwin(ctx, -40, -30, 8, lit, 53271); rwin(ctx, 40, -30, 8, lit, 53272); rwin(ctx, 0, -84, 7, lit, 53273);
        door(ctx, 0, 0, 22, 36, '#E07AAE', 53274 + k);
        return { garland: null, top: 230 };
      },
      catLights(ctx, t, k, lit) { // a cat house in a garland: a ginger cat with a string of lights wound round it and a red bow
        const d = catBody(ctx, t, k, lit, '#F2A65A', '#FFF1DC', [], 53300);
        garland(ctx, [[-54, -60], [-20, -48], [20, -48], [54, -60]], 53301, 5, 10); garland(ctx, [[-48, -30], [0, -20], [48, -30]], 53302, 4, 10);
        R(ctx, -26, -82, 52, 9, 4, '#E0394F', 53303, 2); E(ctx, 0, -78, 8, 8, '#E0394F', 53304, 2);
        return { ...d, garland: [[-44, -132], [0, -140], [44, -132]] };
      },
      chairHouse(ctx, t, k, lit) { // a little chair house (стульчик): a big wooden chair, the seat is the floor of a cosy cottage, a cushion roof
        shadowE(ctx, 80, 53400 + k);
        const w = '#B8743A', dk = '#8A5226';
        for (const [u, v] of [[-0.3, -0.26], [0.3, -0.26], [-0.3, 0.26], [0.3, 0.26]]) { const a = P(u, v, 0), b = P(u, v, 70); line(ctx, [a, b], INK, 12, 53401 + u * 10 + v); line(ctx, [a, b], w, 8, 53402 + u * 10 + v); }
        box(ctx, -0.34, 0.34, -0.3, 0.3, 70, 84, w, dk, '#C8844A', 53410 + k);
        box(ctx, -0.34, 0.34, -0.3, -0.22, 84, 230, w, dk, '#C8844A', 53411);
        for (const z of [130, 180]) poly(ctx, quad(P(-0.3, -0.22, z), P(0.3, -0.22, z), P(0.3, -0.22, z + 16), P(-0.3, -0.22, z + 16)), '#C8844A', 53412 + z, 2);
        box(ctx, -0.26, 0.26, -0.2, 0.24, 84, 140, '#FFF1DC', '#F4E1C0', null, 53420);
        door(ctx, ...P(0, 0.24, 84), 16, 30, '#C8463D', 53421 + k); winR(ctx, 0.14, -0.1, 100, 126, 0.26, lit, 53422);
        const g = gable(ctx, -0.26, 0.26, -0.2, 0.24, 140, 34, '#E0394F', '#F4E1C0', 53430 + k);
        return { garland: g, top: 260 };
      },
      watermelon(ctx, t, k, lit) { // a watermelon house: a big striped green melon, a slice cut away to show red flesh with seeds as the front, a door
        shadowE(ctx, 88, 53500 + k);
        melon(ctx, 0, -76, 88, 74, 53501 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-60, -10); ctx.quadraticCurveTo(-74, -80, -20, -140); ctx.lineTo(30, -136); ctx.quadraticCurveTo(-20, -80, 10, -10); ctx.closePath(); fillStroke(ctx, '#FFFFFF', 3); ctx.beginPath(); ctx.moveTo(-52, -14); ctx.quadraticCurveTo(-64, -80, -16, -132); ctx.lineTo(20, -130); ctx.quadraticCurveTo(-26, -80, 2, -14); ctx.closePath(); ctx.fillStyle = '#FF4E5E'; ctx.fill(); ctx.restore();
        for (let q = 0; q < 8; q++) E(ctx, -40 + (q % 3) * 14 + Math.floor(q / 3) * 6, -120 + Math.floor(q / 3) * 34 + (q % 2) * 8, 2.5, 4, INK, 53510 + q, 0);
        rwin(ctx, 46, -100, 9, lit, 53520);
        door(ctx, -22, -12, 22, 36, '#2F7A3A', 53521 + k);
        return { garland: arcG(9, 0, -76, 88, 74, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 190 };
      },
      fridgeLights(ctx, t, k, lit) { // a fridge house decorated with garlands
        const d = D0.fridge(ctx, t, k, lit);
        for (const z of [40, 90, 150]) garland(ctx, [P(-0.29, 0.25, z), P(0.29, 0.25, z + 10), P(0.29, -0.25, z + 20)], 53600 + z, 3, 9);
        const [x, y] = P(0, 0, 190); G.star(ctx, x, y - 28, 12, { fill: '#FFD36E', lw: 2.5, rot: t }); if (lit) glow(ctx, x, y - 28, 30, '255,220,120', 0.7);
        return { ...d, garland: null };
      },
      melonCottage(ctx, t, k, lit) { // a house with a watermelon: a cosy cottage with a giant watermelon beside it and a melon slice on the roof
        const d = pretty(ctx, t, k, lit, { L: '#FFF4D6', R: '#F2E2B4', roof: '#3E9A4E', door: '#E0394F', flower: '#FF4E5E', seed: 53700, porch: true });
        melon(ctx, 82, -30, 40, 34, 53701);
        const [x, y] = P(0, 0, 112); ctx.save(); ctx.beginPath(); ctx.arc(x, y, 26, Math.PI, 0); ctx.closePath(); fillStroke(ctx, '#3E9A4E', 3); ctx.beginPath(); ctx.arc(x, y, 21, Math.PI, 0); ctx.closePath(); ctx.fillStyle = '#FF4E5E'; ctx.fill(); ctx.restore(); for (let q = 0; q < 4; q++) E(ctx, x - 12 + q * 8, y - 8 - (q % 2) * 5, 1.6, 2.6, INK, 53710 + q, 0);
        return { ...d, top: 190 };
      },
    };
  };
})();
