// Episode 5: the ordered houses, read word for word from the liked comments. Same drawing space as designs4:
// origin at the lot centre, y up is negative, 70px tile; each returns { garland, sag, top, smoke }.
(function () {
  globalThis.DESIGNS5 = function (H) {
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

    return {
      // ---------- the complaints first: plain houses become what they asked for ----------
      tower400(ctx, t, k, lit) { const d = towerG(ctx, t, k, lit, 400, 0.2, '#B07ACF', '#C99AE6', 20000, ([x, y]) => { heartPath(ctx, x, y - 24, 14); fillStroke(ctx, '#FF5A8A', 3); if (lit) glow(ctx, x, y - 24, 30, '255,120,170', 0.6); }); towerLabel(ctx, '400', 330, 24); return d; },
      catCream(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#F6E3C6', '#FFF8EC', '#D9A066', 20100); R(ctx, -26, -76, 52, 9, 4, '#7CC4FF', 20101, 2.5); return d; },
      tower100fire(ctx, t, k, lit) { const d = towerG(ctx, t, k, lit, 300, 0.22, '#2F8F8A', '#47B0A8', 20200, ([x, y]) => { for (const dx of [-22, 0, 22]) flame(ctx, x + dx, y - 2 + Math.abs(dx) * 0.3, dx ? 0.8 : 1.1, t, 20201 + dx); }); towerLabel(ctx, '100', 240, 24); return d; },
      tower200(ctx, t, k, lit) { const d = towerG(ctx, t, k, lit, 360, 0.24, '#3A62A8', '#5A86CC', 20300, ([x, y]) => { line(ctx, [[x, y], [x, y - 40]], '#C9D3E6', 3, 20301); if (lit) glow(ctx, x, y - 42, 20, '255,80,80', 0.8); E(ctx, x, y - 42, 5, 5, '#FF5A5A', 20302, 2); }); towerLabel(ctx, '200', 290, 24); return d; },
      catBlack(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#2E2E3E', '#4C4C62', null, 20400); for (const sd of [-1, 1]) if (lit) glow(ctx, sd * 18, -112, 22, '150,255,120', 0.55); heartPath(ctx, 0, -70, 9); fillStroke(ctx, '#FF3D5A', 2.5); R(ctx, -30, -80, 60, 8, 4, '#E0394F', 20401, 2); return d; },
      computer(ctx, t, k, lit) { // a desktop computer house: a wide monitor on a stand, a keyboard porch with a mouse, a PC tower beside it
        shadowE(ctx, 82, 20500 + k);
        box(ctx, 0.34, 0.5, -0.4, -0.06, 0, 110, '#3A3F55', '#4C5270', '#5E6588', 20501);
        for (let q = 0; q < 4; q++) { const [x, y] = P(0.5, -0.34 + q * 0.06, 90); E(ctx, x, y, 3, 3, q === 0 ? '#7CE38B' : '#2A2D40', 20502 + q, 1); }
        winR(ctx, -0.34, -0.12, 20, 70, 0.5, lit, 20506, false, '#9AE6FF');
        box(ctx, -0.12, 0.04, -0.06, 0.06, 0, 34, '#5E6588', '#4C5270', '#6E76A0', 20507);
        const F = (u, z) => P(u, 0.06, z);
        poly(ctx, [F(-0.62, 34), F(0.3, 34), F(0.3, 124), F(-0.62, 124)], '#2A2D40', 20512, 4);
        const S0 = F(-0.58, 42), S1 = F(0.26, 42), S2 = F(0.26, 116), S3 = F(-0.58, 116);
        if (lit) glow(ctx, ...F(-0.16, 79), 100, '140,220,255', 0.5);
        poly(ctx, [S0, S1, S2, S3], lit ? '#5FC8FF' : '#2E4A6E', 20513, 3);
        onL(ctx, -0.16, 78, () => { R(ctx, -26, -20, 52, 30, 4, lit ? '#FFFFFF' : '#9AB0C8', 20514, 2); poly(ctx, [[-20, -6], [0, -22], [20, -6]], '#E0394F', 20515, 2); R(ctx, -12, -6, 24, 16, 2, '#FFD36E', 20516, 2); }, 0.06);
        box(ctx, -0.46, 0.12, 0.16, 0.34, 0, 10, '#E9ECF5', '#C9CED8', '#F4F6FA', 20517);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 9; c++) { const [x, y] = P(-0.43 + c * 0.062, 0.19 + r * 0.05, 10); R(ctx, x - 4, y - 3, 8, 5, 1, '#3A3F55', 20520 + r * 9 + c, 1); }
        const [mx, my] = P(0.24, 0.3, 0); E(ctx, mx, my - 6, 9, 7, '#E9ECF5', 20550, 2.5); line(ctx, [[mx, my - 13], [mx, my - 7]], '#3A3F55', 1.5, 20551);
        door(ctx, ...P(0.42, -0.06, 0), 14, 28, '#7CE38B', 20540 + k);
        return { garland: [F(-0.62, 126), F(0.3, 126)], sag: 5, top: 180 };
      },
      laptop(ctx, t, k, lit) { // an open laptop: the base is the ground floor with the keyboard as a roof, the lid is a lit screen-wall
        shadowE(ctx, 80, 20600 + k);
        box(ctx, -0.42, 0.42, -0.34, 0.3, 0, 26, '#B8C0D0', '#9AA3B8', '#D6DCE8', 20601);
        winL(ctx, -0.3, -0.12, 6, 20, 0.3, lit, 20602, false); winL(ctx, 0.12, 0.3, 6, 20, 0.3, lit, 20603, false); door(ctx, ...P(0, 0.3, 0), 14, 20, '#5A6278', 20604 + k);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 10; c++) { const p0 = P(-0.36 + c * 0.072, -0.26 + r * 0.08, 26); R(ctx, p0[0] - 5, p0[1] - 3, 10, 6, 1.5, '#3A3F55', 20610 + r * 10 + c, 1); }
        const L0 = P(-0.42, -0.34, 26), L1 = P(0.42, -0.34, 26), L2 = P(0.42, -0.42, 180), L3 = P(-0.42, -0.42, 180);
        poly(ctx, [L0, L1, L2, L3], '#9AA3B8', 20650, 4);
        const I = (a, b) => lerpP(lerpP(L0, L1, a), lerpP(L3, L2, a), b);
        if (lit) glow(ctx, ...I(0.5, 0.5), 110, '160,210,255', 0.45);
        poly(ctx, [I(0.06, 0.08), I(0.94, 0.08), I(0.94, 0.92), I(0.06, 0.92)], lit ? '#7FD0FF' : '#2E4A6E', 20651, 3);
        const [hx, hy] = I(0.5, 0.45); heartPath(ctx, hx, hy, 16); fillStroke(ctx, '#FF8FB0', 3);
        for (const a of [0.25, 0.75]) { const [sx, sy] = I(a, 0.78); G.star(ctx, sx, sy, 7, { fill: '#FFF4C2', lw: 1.5 }); }
        return { garland: [L3, L2], sag: 6, top: 220 };
      },
      jeep(ctx, t, k, lit) { // a car-house: a tall blue off-roader, a spare wheel on the back, skis on the roof
        shadowE(ctx, 78, 20700 + k);
        for (const x of [-46, 46]) { E(ctx, x, -16, 20, 20, '#2A2320', 20701 + x); E(ctx, x, -16, 9, 9, '#BFC8D6', 20702 + x, 2); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-80, -22); ctx.lineTo(-80, -60); ctx.lineTo(-62, -62); ctx.lineTo(-50, -112); ctx.lineTo(48, -112); ctx.lineTo(58, -64); ctx.lineTo(82, -60); ctx.lineTo(82, -22); ctx.closePath(); fillStroke(ctx, '#2F6FC4'); ctx.restore();
        win(ctx, [[-56, -66], [-44, -104], [-4, -104], [-4, -66]], lit, 20703, false); win(ctx, [[4, -66], [4, -104], [42, -104], [50, -66]], lit, 20704, false);
        R(ctx, -80, -48, 162, 8, 4, '#FFFFFF', 20705, 0);
        E(ctx, -86, -50, 12, 18, '#2A2320', 20706, 3);
        if (lit) glow(ctx, 86, -52, 26, '255,240,180', 0.7); R(ctx, 80, -58, 8, 10, 3, '#FFF4C2', 20707, 2);
        line(ctx, [[-46, -114], [44, -114]], '#2A2D40', 4, 20708);
        for (const [dy, c] of [[-118, '#E0394F'], [-124, '#FFD36E']]) R(ctx, -56, dy - 3, 112, 6, 3, c, 20709 + dy, 2);
        door(ctx, -24, -22, 16, 40, '#24589E', 20712 + k);
        return { garland: [[-80, -60], [-50, -112], [48, -112], [82, -60]], sag: 3, top: 150 };
      },
      catGreyScarf(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#8E95A6', '#D6DAE4', '#6A7184', 20800); R(ctx, -40, -84, 80, 14, 7, '#E0394F', 20801, 3); R(ctx, 14, -80, 14, 40, 5, '#E0394F', 20802, 3); for (let q = 0; q < 3; q++) line(ctx, [[-32 + q * 24, -84], [-26 + q * 24, -71]], '#FFFFFF', 3, 20803 + q); return d; },
      catYellow(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#FFC94A', '#FFF1C2', '#E89A2E', 20900); for (const sd of [-1, 1]) E(ctx, sd * 32, -100, 8, 5, 'rgba(255,120,120,0.6)', 20901 + sd, 0); return d; },
      giantSnowman(ctx, t, k, lit) { // the very biggest snowman in town, with a top hat and a broom
        const d = snowman(ctx, t, k, lit, 1.3, (c) => { R(c, -30, -214, 60, 8, 3, '#1A1D44', 21001, 3); R(c, -20, -258, 40, 46, 4, '#1A1D44', 21002, 3); R(c, -20, -226, 40, 8, 0, '#E0394F', 21003, 0); }, '#2F7A5A', 21000);
        ctx.save(); ctx.translate(-92, -10); ctx.rotate(-0.25); line(ctx, [[0, 0], [0, -150]], '#8E5A3A', 6, 21010); poly(ctx, [[-16, 0], [16, 0], [10, 26], [-10, 26]], '#E8C27A', 21011, 3); ctx.restore();
        return d;
      },
      office100(ctx, t, k, lit) { // an office with 100 floors: a glass grid, a roof sign
        const d = towerG(ctx, t, k, lit, 320, 0.28, '#5E7FA8', '#86A8D0', 21100, ([x, y]) => { R(ctx, x - 44, y - 40, 88, 34, 6, '#1A1D44', 21101, 3); label(ctx, 'ОФИС', x, y - 15, 24, '#7CE38B'); });
        for (let z = 20; z < 316; z += 44) line(ctx, [P(-0.28, 0.28, z), P(0.28, 0.28, z)], '#C9D3E6', 2, 21102 + z);
        towerLabel(ctx, '100', 250, 24, '#FFD36E', 0.28);
        return d;
      },
      mosque(ctx, t, k, lit) { // a mosque: white walls, a big turquoise dome with a golden crescent, two minarets
        shadowE(ctx, 80, 21200 + k);
        const U0 = -0.34, U1 = 0.34, V0 = -0.28, V1 = 0.28, h = 64;
        for (const [u, v] of [[U0 - 0.06, V1 + 0.02], [U1 + 0.04, V0 - 0.04]]) { const [x, y] = P(u, v, 0); cyl(ctx, x, y, 11, 170, '#F4F0E6', 21201 + u * 10); R(ctx, x - 13, y - 120, 26, 8, 3, '#2FA8A0', 21202, 2); poly(ctx, [[x - 12, y - 170], [x + 12, y - 170], [x, y - 206]], '#2FA8A0', 21203 + u, 3); line(ctx, [[x, y - 206], [x, y - 214]], '#E8B53A', 3, 21204); rwin(ctx, x, y - 140, 4, lit, 21205 + u); }
        box(ctx, U0, U1, V0, V1, 0, h, '#F4F0E6', '#E2DCCD', '#FFFFFF', 21210 + k);
        for (const [a, b] of [[-0.28, -0.14], [0.14, 0.28]]) { const p = [P(a, V1, 14), P(b, V1, 14), P(b, V1, 38), lerpP(P(a, V1, 46), P(b, V1, 46), 0.5), P(a, V1, 38)]; win(ctx, p, lit, 21211 + a * 10, false); }
        const dp = [P(-0.07, V1, 0), P(0.07, V1, 0), P(0.07, V1, 34), lerpP(P(-0.07, V1, 46), P(0.07, V1, 46), 0.5), P(-0.07, V1, 34)]; poly(ctx, dp, '#2FA8A0', 21215, 3);
        winR(ctx, 0.16, 0.02, 14, 40, U1, lit, 21216, false); winR(ctx, -0.02, -0.16, 14, 40, U1, lit, 21217, false);
        for (let q = 0; q < 8; q++) { const [x, y] = P(U0 + q * 0.097, V1, h); poly(ctx, [[x - 5, y], [x + 5, y], [x, y - 8]], '#2FA8A0', 21220 + q, 1.5); }
        const [cx, cy] = P(0, 0, h);
        R(ctx, cx - 40, cy - 22, 80, 24, 4, '#E2DCCD', 21230, 3);
        ctx.save(); ctx.beginPath(); ctx.moveTo(cx - 44, cy - 20); ctx.bezierCurveTo(cx - 48, cy - 80, cx - 8, cy - 94, cx, cy - 112); ctx.bezierCurveTo(cx + 8, cy - 94, cx + 48, cy - 80, cx + 44, cy - 20); ctx.closePath(); fillStroke(ctx, '#2FB8B0'); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.35; E(ctx, cx - 16, cy - 64, 8, 20, '#FFFFFF', 21231, 0); ctx.restore();
        line(ctx, [[cx, cy - 112], [cx, cy - 126]], '#E8B53A', 3, 21232);
        ctx.save(); ctx.beginPath(); ctx.arc(cx, cy - 136, 10, 0, Math.PI * 2); ctx.arc(cx + 5, cy - 139, 8.5, 0, Math.PI * 2, true); ctx.fillStyle = '#FFD36E'; ctx.fill('evenodd'); ctx.restore();
        if (lit) glow(ctx, cx, cy - 136, 24, '255,220,120', 0.6);
        return { garland: [P(U0, V1, h + 2), P(U1, V1, h + 2), P(U1, V0, h + 2)], sag: 4, top: 260 };
      },
      dedMorozBlue(ctx, t, k, lit) { // a house in the shape of Grandfather Frost: a long blue coat with silver snowflakes, a sack of presents
        shadowE(ctx, 66, 21300 + k);
        const [bx, by] = [-62, -10];
        E(ctx, bx, by - 26, 30, 32, '#C8463D', 21301); line(ctx, [[bx - 10, by - 56], [bx + 8, by - 56]], '#E8C27A', 4, 21302); presents(ctx, [[bx - 6, by - 56, '#7CE38B', '#FFFFFF']], 21303);
        line(ctx, [[64, 2], [66, -176]], '#C9D3E6', 5, 21304); if (lit) glow(ctx, 66, -186, 26, '160,210,255', 0.7); G.star(ctx, 66, -186, 13, { fill: '#BFE3FF', lw: 2.5 });
        poly(ctx, [[-58, 2], [58, 2], [36, -124], [-36, -124]], '#2F5FB8', 21305 + k, 4);
        R(ctx, -62, -12, 124, 16, 8, '#FFFFFF', 21306, 3);
        line(ctx, [[0, -10], [0, -120]], '#FFFFFF', 10, 21307);
        for (let q = 0; q < 6; q++) { const x = -34 + (q % 3) * 34 - (q > 2 ? 14 : 0) + (q > 2 ? 14 : 0), y = -40 - Math.floor(q / 3) * 40; ctx.save(); ctx.translate(x === 0 ? 18 : x, y); ctx.strokeStyle = '#DDEBFF'; ctx.lineWidth = 2.5; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-7, 0); ctx.lineTo(7, 0); ctx.stroke(); } ctx.restore(); }
        rwin(ctx, -26, -64, 8, lit, 21310); rwin(ctx, 26, -64, 8, lit, 21311);
        E(ctx, 0, -142, 28, 26, '#F6D2B6', 21312);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-28, -142); ctx.quadraticCurveTo(-32, -82, 0, -66); ctx.quadraticCurveTo(32, -82, 28, -142); ctx.quadraticCurveTo(0, -124, -28, -142); fillStroke(ctx, '#FFFFFF', 3); ctx.restore();
        for (const sd of [-1, 1]) { ctx.save(); ctx.beginPath(); ctx.moveTo(0, -128); ctx.quadraticCurveTo(sd * 16, -136, sd * 22, -126); fillStroke(ctx, '#FFFFFF', 2.5); ctx.restore(); }
        E(ctx, 0, -138, 7, 6, '#FF9C9C', 21313, 2); for (const sd of [-1, 1]) E(ctx, sd * 12, -152, 4, 4, INK, 21314 + sd, 0);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-32, -160); ctx.quadraticCurveTo(0, -206, 32, -160); ctx.closePath(); fillStroke(ctx, '#2F5FB8'); ctx.restore();
        R(ctx, -36, -166, 72, 14, 7, '#FFFFFF', 21316, 3);
        door(ctx, 0, 2, 20, 28, '#1E3F80', 21317 + k);
        return { garland: [[-56, -16], [56, -16]], sag: 6, top: 220 };
      },
      // ---------- "where's mine?": pretty cottages ----------
      prettyLilac(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#B99AD8', R: '#CDB4E6', roof: '#6A4A9A', door: '#FF8FB0', flower: '#FF6FA8', seed: 21400, heart: true, porch: true }); },
      prettyMint(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#8FD6BE', R: '#B0E8D4', roof: '#2F7A6A', door: '#FFFFFF', flower: '#FFD36E', seed: 21500, extra: () => { const [x, y] = P(-0.36, 0.28, 0); cyl(ctx, x, y, 18, 96, '#B0E8D4', 21501); rwin(ctx, x, y - 60, 6, lit, 21502); poly(ctx, [[x - 24, y - 94], [x + 24, y - 94], [x, y - 140]], '#2F7A6A', 21503, 3); G.star(ctx, x, y - 146, 7, { fill: '#FFD36E', lw: 2 }); } }); },
      prettyChalet(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#A9744E', R: '#C08A60', roof: '#5A3A28', door: '#2F7A5A', flower: '#E0394F', seed: 21600, h: 66, rh: 40, hatch: { color: 'rgba(60,30,10,0.35)', gap: 7, angle: 0 }, extra: () => { poly(ctx, quad(P(-0.2, 0.4, 44), P(0.2, 0.4, 44), P(0.2, 0.28, 44), P(-0.2, 0.28, 44)), '#8E5A3A', 21601, 3); for (let q = 0; q < 6; q++) { const [x, y] = P(-0.2 + q * 0.08, 0.4, 44); line(ctx, [[x, y], [x, y - 12]], '#8E5A3A', 3, 21602 + q); } line(ctx, [P(-0.2, 0.4, 56), P(0.2, 0.4, 56)], '#8E5A3A', 3, 21610); } }); },
      prettyPeach(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#F2A98A', R: '#FFC4A8', roof: '#8E4A6A', door: '#6FB6FF', flower: '#FFFFFF', seed: 21700, heart: true, extra: (g) => icing(ctx, g.slice(0, 2), 21701) }); },
      prettyBlueStar(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#6F9EDC', R: '#8EB8EE', roof: '#E9EEF8', door: '#FFD36E', flower: '#FF8FB0', seed: 21800, porch: true, extra: () => { const [x, y] = P(0.36, 0, 58 + 50 + 4); if (lit) glow(ctx, x, y - 14, 30, '255,220,120', 0.7); G.star(ctx, x, y - 14, 12, { fill: '#FFD36E', lw: 2.5 }); } }); },
      prettyTurret(ctx, t, k, lit) { return pretty(ctx, t, k, lit, { L: '#F2D46A', R: '#FFE48E', roof: '#C8463D', door: '#2F5FB8', flower: '#7CE38B', seed: 21900, h: 70, extra: () => { const [x, y] = P(0.36, 0.28, 0); cyl(ctx, x, y, 17, 112, '#FFE48E', 21901); rwin(ctx, x, y - 84, 6, lit, 21902); poly(ctx, [[x - 23, y - 110], [x + 23, y - 110], [x, y - 158]], '#C8463D', 21903, 3); const fl = Math.sin(t * 7) * 3; line(ctx, [[x, y - 158], [x, y - 174]], INK, 2.5, 21904); poly(ctx, [[x, y - 174], [x + 16, y - 169 + fl], [x, y - 164]], '#7CE38B', 21905, 2); } }); },
      chocolate(ctx, t, k, lit) { // a bar of chocolate standing up: squares on the front, a torn gold-and-red wrapper at the bottom
        shadowE(ctx, 66, 22000 + k);
        box(ctx, -0.3, 0.3, -0.1, 0.1, 0, 200, '#6B3E26', '#55301C', '#7A4A30', 22001 + k);
        for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const u0 = -0.27 + c * 0.18, z0 = 92 + r * 26; poly(ctx, quad(P(u0, 0.1, z0), P(u0 + 0.15, 0.1, z0), P(u0 + 0.15, 0.1, z0 + 22), P(u0, 0.1, z0 + 22)), '#7E4A2E', 22010 + r * 3 + c, 2.5); line(ctx, [P(u0 + 0.01, 0.1, z0 + 20), P(u0 + 0.14, 0.1, z0 + 20)], '#9A6040', 2, 22030 + r * 3 + c); }
        const zz = [], N0 = 9; for (let q = 0; q <= N0; q++) zz.push(P(-0.3 + q * 0.6 / N0, 0.1, 88 + (q % 2 ? 8 : 0)));
        poly(ctx, [P(-0.3, 0.1, 0), P(0.3, 0.1, 0), ...zz.reverse()], '#C8263A', 22040, 4);
        poly(ctx, [P(0.3, 0.1, 0), P(0.3, -0.1, 0), P(0.3, -0.1, 92), P(0.3, 0.1, 88)], '#A81E30', 22041, 4);
        poly(ctx, quad(P(-0.3, 0.1, 74), P(0.3, 0.1, 74), P(0.3, 0.1, 84), P(-0.3, 0.1, 84)), '#E8B53A', 22042, 2);
        onL(ctx, 0, 44, () => label(ctx, 'ШОКОЛАД', 0, 6, 18, '#FFFFFF'), 0.1);
        door(ctx, ...P(0, 0.1, 0), 18, 30, '#E8B53A', 22043 + k);
        winR(ctx, 0.06, -0.06, 120, 160, 0.3, lit, 22044, false);
        return { garland: [P(-0.3, 0.1, 202), P(0.3, 0.1, 202), P(0.3, -0.1, 202)], sag: 3, top: 240 };
      },
      // ---------- replacements: they asked for a new house ----------
      jersey7(ctx, t, k, lit) { // a football shirt-house with a big 7, a football at the door, a little trophy on the roof
        shadowE(ctx, 74, 22100 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, 0); ctx.lineTo(-50, -110); ctx.lineTo(-84, -92); ctx.lineTo(-100, -130); ctx.lineTo(-56, -168); ctx.lineTo(-22, -168); ctx.quadraticCurveTo(0, -150, 22, -168); ctx.lineTo(56, -168); ctx.lineTo(100, -130); ctx.lineTo(84, -92); ctx.lineTo(50, -110); ctx.lineTo(50, 0); ctx.closePath(); fillStroke(ctx, '#E0263A'); ctx.restore();
        for (const sd of [-1, 1]) line(ctx, [[sd * 84, -96], [sd * 100, -128]], '#FFFFFF', 6, 22101 + sd);
        line(ctx, [[-22, -166], [0, -150], [22, -166]], '#FFFFFF', 5, 22103);
        G.text(ctx, '7', 0, -62, { size: 88, fam: FONT, color: '#FFFFFF', align: 'center', stroke: INK, strokeW: 4, boil: 0 });
        rwin(ctx, -28, -128, 8, lit, 22104); rwin(ctx, 28, -128, 8, lit, 22105);
        door(ctx, 0, 0, 22, 34, '#8A1424', 22106 + k);
        const [bx, by] = [62, -14]; E(ctx, bx, by, 16, 16, '#FFFFFF', 22107); for (const [dx, dy] of [[0, 0], [-8, -8], [8, -8], [-8, 7], [8, 7]]) E(ctx, bx + dx, by + dy, 4, 4, INK, 22108 + dx * 3 + dy, 0);
        const [cx, cy] = [0, -176]; R(ctx, cx - 10, cy - 6, 20, 6, 2, '#C9A030', 22120, 2); poly(ctx, [[cx - 12, cy - 30], [cx + 12, cy - 30], [cx + 6, cy - 8], [cx - 6, cy - 8]], '#FFD36E', 22121, 2.5); if (lit) glow(ctx, cx, cy - 20, 26, '255,220,120', 0.6);
        return { garland: [[-56, -166], [-22, -166], [22, -166], [56, -166]], sag: 3, top: 225 };
      },
      pineapple(ctx, t, k, lit) { return pineappleG(ctx, t, k, lit, '#F2C14E', '#C8902E', '#4E9E5C', 22200, false); },
      tallest(ctx, t, k, lit) { // the tallest house in town: a stepped silver needle with a beacon and a ribbon "самый высокий"
        shadowE(ctx, 60, 22300 + k);
        const tiers = [[0, 260, 0.28, '#5A6E9A', '#7A90BE'], [260, 480, 0.21, '#6A80AE', '#8EA6D2'], [480, 660, 0.15, '#7A92C0', '#A0B8E2'], [660, 780, 0.09, '#8EA6D2', '#B6CCEE']];
        let topZ = 0;
        tiers.forEach(([z0, z1, a, cl, cr], q) => { box(ctx, -a, a, -a, a, z0, z1, cl, cr, '#EAF2FF', 22301 + q * 3); for (let z = z0 + 10; z < z1 - 6; z += 13) { const on = lit && U.hash(z, q, 22310) > 0.3; line(ctx, [P(-a + 0.02, a, z), P(a - 0.02, a, z)], on ? '#FFE08A' : '#3E5486', 2.5, 22311 + z); line(ctx, [P(a, a - 0.02, z), P(a, -a + 0.02, z)], on ? '#FFE9A8' : '#4E6696', 2.5, 22312 + z); } topZ = z1; });
        const [sx, sy] = P(0, 0, topZ);
        poly(ctx, [[sx - 6, sy], [sx + 6, sy], [sx, sy - 150]], '#DDE6F4', 22330, 3);
        const bl = 0.5 + 0.5 * Math.sin(t * 6); if (lit) glow(ctx, sx, sy - 154, 40, '255,80,80', 0.5 + 0.4 * bl); E(ctx, sx, sy - 154, 6, 6, '#FF5A5A', 22331, 0);
        onL(ctx, 0, 560, () => { R(ctx, -58, -20, 116, 28, 8, '#E0394F', 22332, 3); label(ctx, 'самый высокий', 0, 0, 17, '#FFFFFF'); }, 0.15);
        door(ctx, ...P(0, 0.28, 0), 18, 28, '#3A4258', 22333 + k);
        return { garland: [P(-0.28, 0.28, 30), P(0.28, 0.28, 30), P(0.28, -0.28, 30)], sag: 3, top: topZ + 190 };
      },
      fawnGarland(ctx, t, k, lit) { // a fawn-house: spotted, big ears, little antlers wrapped in a garland
        shadowE(ctx, 64, 22400 + k);
        for (const x of [-38, -14, 14, 38]) R(ctx, x - 7, -40, 14, 42, 6, '#B87A4A', 22401 + x, 3);
        E(ctx, 0, -66, 62, 40, '#C88A56', 22410 + k);
        for (const [x, y] of [[-30, -76], [-8, -88], [16, -74], [34, -84], [-40, -58]]) E(ctx, x, y, 6, 4, '#FFF1DC', 22411 + x, 0);
        E(ctx, 0, -50, 34, 20, '#F6E3C6', 22420, 3);
        door(ctx, 0, -30, 18, 26, '#7A4A2A', 22421 + k);
        E(ctx, 44, -128, 34, 32, '#C88A56', 22430);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(44 + sd * 32, -144); ctx.rotate(sd * 0.8); E(ctx, 0, 0, 10, 20, '#C88A56', 22431 + sd); E(ctx, 0, 0, 5, 12, '#FFC4B0', 22432 + sd, 0); ctx.restore(); }
        const ant = (sd) => [[44 + sd * 12, -156], [44 + sd * 18, -186], [44 + sd * 30, -200], [44 + sd * 18, -186], [44 + sd * 10, -200]];
        for (const sd of [-1, 1]) line(ctx, ant(sd), '#8E5A3A', 5, 22440 + sd);
        for (const sd of [-1, 1]) for (let q = 0; q < 4; q++) { const [x, y] = ant(sd)[q + 1]; bulb(ctx, x + sd * 2, y + 4, 4, q + (sd > 0 ? 2 : 0)); }
        E(ctx, 44, -112, 16, 12, '#F6E3C6', 22450, 3); E(ctx, 50, -116, 5, 4, INK, 22451, 0);
        eye(ctx, 30, -134, 7, lit, 22452); eye(ctx, 58, -134, 7, lit, 22453);
        rwin(ctx, -32, -74, 7, lit, 22454);
        return { garland: [[-60, -70], [0, -106], [44, -158]], sag: 3, top: 225 };
      },
      tower10000(ctx, t, k, lit) { const d = towerG(ctx, t, k, lit, 600, 0.2, '#E07AAE', '#F29ACB', 22500, ([x, y]) => { line(ctx, [[x, y], [x, y - 50]], '#FFFFFF', 3, 22501); G.star(ctx, x, y - 56, 12, { fill: '#FFD36E', lw: 2.5 }); if (lit) glow(ctx, x, y - 56, 34, '255,220,120', 0.7); }); towerLabel(ctx, '10000', 520, 22, '#FFFFFF'); for (const z of [120, 260, 400]) icing(ctx, [P(-0.2, 0.2, z), P(0.2, 0.2, z), P(0.2, -0.2, z)], 22510 + z, '#FFFFFF'); return d; },
      // ---------- new residents ----------
      stable(ctx, t, k, lit) { // a stable: a red barn with white crosses on the doors, two horses looking out, a hay bale
        shadowE(ctx, 80, 22600 + k);
        const U0 = -0.4, U1 = 0.4, V0 = -0.3, V1 = 0.3, h = 62;
        box(ctx, U0, U1, V0, V1, 0, h, '#B8382E', '#D04A3E', null, 22601 + k, { color: 'rgba(0,0,0,0.15)', gap: 8, angle: Math.PI / 2 });
        for (const [a, b] of [[-0.34, -0.06], [0.06, 0.34]]) { const q4 = quad(P(a, V1, 0), P(b, V1, 0), P(b, V1, 42), P(a, V1, 42)); poly(ctx, q4, '#8A2A22', 22602 + a * 10, 3); line(ctx, [q4[0], q4[2]], '#FFFFFF', 3, 22603 + a); line(ctx, [q4[1], q4[3]], '#FFFFFF', 3, 22604 + a); line(ctx, [q4[0], q4[1], q4[2], q4[3], q4[0]], '#FFFFFF', 3, 22605 + a); }
        for (const [v, c, m] of [[0.12, '#8E5A3A', '#3A2418'], [-0.14, '#F4F0E6', '#8E8A80']]) { const [x, y] = P(U1, v, 40); poly(ctx, quad(P(U1, v - 0.08, 26), P(U1, v + 0.08, 26), P(U1, v + 0.08, 52), P(U1, v - 0.08, 52)), '#3A2418', 22610 + v * 10, 3); const nod = Math.sin(t * 3 + v * 9) * 2; E(ctx, x + 6, y - 4 + nod, 11, 16, c, 22611 + v * 10, 3); E(ctx, x + 10, y + 8 + nod, 8, 7, G.tint(c, -0.1), 22612 + v, 2); poly(ctx, [[x - 2, y - 14 + nod], [x + 6, y - 20 + nod], [x + 4, y - 10 + nod]], c, 22613 + v, 2); line(ctx, [[x - 4, y - 16 + nod], [x - 8, y + 6 + nod]], m, 5, 22614 + v); E(ctx, x + 9, y - 6 + nod, 2.5, 2.5, INK, 22615 + v, 0); }
        const g = gable(ctx, U0, U1, V0, V1, h, 50, '#5A3A28', '#D04A3E', 22620 + k);
        const [hx, hy] = P(U1, 0, h + 20); poly(ctx, [[hx - 8, hy + 8], [hx + 8, hy], [hx + 8, hy - 12], [hx - 8, hy - 4]], '#F2C14E', 22621, 2);
        const [bx, by] = P(-0.2, V1 + 0.22, 0); E(ctx, bx, by - 10, 18, 12, '#F2C14E', 22622, 3); for (let q = 0; q < 3; q++) line(ctx, [[bx - 12 + q * 12, by - 18], [bx - 10 + q * 12, by - 2]], '#C8902E', 2, 22623 + q);
        const [fx, fy] = P(0.46, 0.46, 0);
        for (let q = 0; q < 4; q++) line(ctx, [[fx - 40 + q * 22, fy + q * -2], [fx - 40 + q * 22, fy - 18 + q * -2]], '#8E5A3A', 3, 22630 + q);
        line(ctx, [[fx - 44, fy - 10], [fx + 30, fy - 16]], '#8E5A3A', 3, 22635);
        return { garland: g, top: 150 };
      },
      teddyBrown(ctx, t, k, lit) { return bear(ctx, t, k, lit, '#A8703E', '#E8C49A', 22700, null); },
      colossalTitan(ctx, t, k, lit) { // a huge red giant looking over a stone wall, steam rising — the house is the wall with a gate
        shadowE(ctx, 84, 22800 + k);
        for (let q = 0; q < 5; q++) { const ph = (t * 0.4 + q / 5) % 1; ctx.save(); ctx.globalAlpha = 0.55 * (1 - ph); E(ctx, -50 + q * 25, -230 - ph * 80, 16 + ph * 20, 12 + ph * 14, '#F4F0F0', 22801 + q, 0); ctx.restore(); }
        E(ctx, 0, -168, 78, 74, '#C8463D', 22810);
        ctx.save(); ctx.strokeStyle = '#8A2420'; ctx.lineWidth = 3; for (let q = -3; q <= 3; q++) { ctx.beginPath(); ctx.moveTo(q * 18, -236); ctx.quadraticCurveTo(q * 22, -190, q * 16, -140); ctx.stroke(); } ctx.restore();
        for (const sd of [-1, 1]) { E(ctx, sd * 28, -186, 16, 11, '#FFF4C2', 22811 + sd, 3); E(ctx, sd * 28, -186, 6, 6, INK, 22812 + sd, 0); if (lit) glow(ctx, sd * 28, -186, 24, '255,240,180', 0.5); }
        R(ctx, -34, -150, 68, 20, 6, '#F4F0E6', 22815, 3); for (let q = 1; q < 6; q++) line(ctx, [[-34 + q * 11.3, -150], [-34 + q * 11.3, -130]], '#C9B8A0', 2, 22816 + q);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 78, -112); R(ctx, -18, -10, 36, 28, 10, '#C8463D', 22820 + sd, 3); for (let q = 0; q < 4; q++) E(ctx, -12 + q * 8, -10, 4, 6, '#D85A50', 22822 + q, 2); ctx.restore(); }
        box(ctx, -0.48, 0.48, -0.12, 0.12, 0, 110, '#9A9488', '#B4AE9E', '#C9C3B4', 22830 + k, { color: 'rgba(0,0,0,0.12)', gap: 12, angle: 0 });
        for (let q = 0; q < 8; q++) { const [x, y] = P(-0.46 + q * 0.12, 0.12, 110); R(ctx, x - 6, y - 12, 12, 13, 1, '#B4AE9E', 22840 + q, 2.5); }
        const gp = [P(-0.1, 0.12, 0), P(0.1, 0.12, 0), P(0.1, 0.12, 50), lerpP(P(-0.1, 0.12, 66), P(0.1, 0.12, 66), 0.5), P(-0.1, 0.12, 50)]; poly(ctx, gp, '#5A3A28', 22850, 3);
        winL(ctx, -0.38, -0.26, 60, 80, 0.12, lit, 22851, false); winL(ctx, 0.26, 0.38, 60, 80, 0.12, lit, 22852, false);
        return { garland: [P(-0.48, 0.12, 112), P(0.48, 0.12, 112)], sag: 5, top: 260 };
      },
      catGreyBell(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#B4BAC8', '#F4F6FA', '#8E95A6', 22900); R(ctx, -26, -78, 52, 9, 4, '#7CE38B', 22901, 2.5); E(ctx, 0, -66, 7, 7, '#FFD36E', 22902, 2.5); for (const sd of [-1, 1]) E(ctx, sd * 30, -2, 14, 7, '#FFFFFF', 22903 + sd, 2.5); return d; },
      kittyBow(ctx, t, k, lit) { const d = catG(ctx, t, k, lit, '#FFE2CF', '#FFF6EE', null, 23000); for (const sd of [-1, 1]) { poly(ctx, [[30, -150], [30 + sd * 26, -166], [30 + sd * 26, -134]], '#FF4D8B', 23001 + sd, 3); } E(ctx, 30, -150, 8, 8, '#FF4D8B', 23003, 3); for (const sd of [-1, 1]) E(ctx, sd * 32, -100, 8, 5, 'rgba(255,120,150,0.7)', 23004 + sd, 0); for (const [x, y] of [[-70, -150], [-82, -110]]) { heartPath(ctx, x, y + Math.sin(t * 3 + x) * 4, 7); fillStroke(ctx, '#FF4D8B', 2); } return d; },
      spiderTower(ctx, t, k, lit) { // a huge red-and-blue tower in a web pattern, with big white eye-shapes at the top
        shadowE(ctx, 62, 23100 + k);
        const A = 0.26, hgt = 520;
        box(ctx, -A, A, -A, A, 0, hgt * 0.42, '#2F4FB8', '#4268D0', null, 23101);
        box(ctx, -A, A, -A, A, hgt * 0.42, hgt, '#D0283A', '#E8404E', null, 23102);
        ctx.save(); ctx.strokeStyle = 'rgba(30,10,20,0.55)'; ctx.lineWidth = 2;
        for (const face of [0, 1]) { const Fp = (a, z) => face ? P(A, A - a * 2 * A, z) : P(-A + a * 2 * A, A, z); for (let z = hgt * 0.45; z < hgt; z += 30) { ctx.beginPath(); for (let q = 0; q <= 6; q++) { const [x, y] = Fp(q / 6, z + (q % 2) * 6); q ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } for (let q = 0; q <= 4; q++) { ctx.beginPath(); const [x0, y0] = Fp(q / 4, hgt * 0.44); const [x1, y1] = Fp(q / 4, hgt); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); } }
        ctx.restore();
        poly(ctx, quad(P(-A, -A, hgt), P(A, -A, hgt), P(A, A, hgt), P(-A, A, hgt)), '#E8404E', 23103, 3);
        for (const sd of [-1, 1]) { const [x, y] = P(sd * 0.13, A, hgt - 70); ctx.save(); ctx.translate(x, y); ctx.transform(1, 0.5, 0, 1, 0, 0); ctx.beginPath(); ctx.moveTo(-sd * 4, 10); ctx.quadraticCurveTo(sd * 28, 10, sd * 22, -22); ctx.quadraticCurveTo(0, -18, -sd * 4, 10); fillStroke(ctx, lit ? '#FFFFFF' : '#DDE6F4', 4); ctx.restore(); if (lit) glow(ctx, x + sd * 10, y - 4, 26, '255,255,255', 0.5); }
        for (let z = 20; z < hgt * 0.4; z += 26) { winL(ctx, -0.18, -0.06, z, z + 14, A, lit, 23110 + z, false); winL(ctx, 0.06, 0.18, z, z + 14, A, lit, 23111 + z, false); winR(ctx, 0.12, -0.12, z, z + 14, A, lit, 23112 + z, false); }
        door(ctx, ...P(0, A, 0), 18, 28, '#1A2A6E', 23120 + k);
        return { garland: [P(-A, A, hgt * 0.42), P(A, A, hgt * 0.42), P(A, -A, hgt * 0.42)], sag: 3, top: hgt + 50 };
      },
      yurt(ctx, t, k, lit) { // Kyrgyzstan: a white yurt with red felt patterns, the tunduk on top, a flag and the snowy Tian Shan behind
        shadowE(ctx, 84, 23200 + k);
        for (const [x, h, w] of [[-50, 150, 56], [10, 190, 66], [64, 140, 50]]) { poly(ctx, [[x - w, -40], [x + w, -40], [x, -h]], '#7A8AB0', 23201 + x, 3); poly(ctx, [[x - w * 0.34, -h + h * 0.34 * 0.6], [x + w * 0.34, -h + h * 0.34 * 0.6], [x, -h]], '#FFFFFF', 23202 + x, 2); }
        cyl(ctx, 0, 0, 66, 54, '#F4F0E6', 23210);
        ctx.save(); ctx.strokeStyle = '#C8263A'; ctx.lineWidth = 5; ctx.beginPath(); ctx.ellipse(0, -16, 66, 33, 0, 0.1, Math.PI - 0.1); ctx.stroke(); ctx.restore();
        for (let q = 0; q < 5; q++) { const x = -48 + q * 24, y = -34 + Math.abs(q - 2) * -2; ctx.save(); ctx.strokeStyle = '#C8263A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(x - 7, y); ctx.quadraticCurveTo(x - 7, y - 10, x, y - 8); ctx.quadraticCurveTo(x + 7, y - 10, x + 7, y); ctx.stroke(); ctx.restore(); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-70, -54); ctx.quadraticCurveTo(0, -150, 70, -54); ctx.ellipse(0, -54, 70, 30, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, '#EDE6D6'); ctx.restore();
        for (let q = -3; q <= 3; q++) line(ctx, [[q * 18, -60 + Math.abs(q) * -2], [q * 3, -108]], '#C9B8A0', 2, 23211 + q);
        E(ctx, 0, -110, 16, 7, '#C8263A', 23220, 3); line(ctx, [[-12, -110], [12, -110]], '#FFD36E', 2, 23221); line(ctx, [[0, -116], [0, -104]], '#FFD36E', 2, 23222);
        door(ctx, 0, 8, 22, 34, '#C8263A', 23223 + k); rwin(ctx, -38, -24, 7, lit, 23224); rwin(ctx, 38, -24, 7, lit, 23225);
        const fl = Math.sin(t * 6) * 3; line(ctx, [[74, 6], [74, -120]], '#8E5A3A', 3, 23226);
        poly(ctx, [[74, -120], [118, -116 + fl], [118, -88 + fl], [74, -92]], '#E0263A', 23227, 2.5); E(ctx, 96, -104 + fl, 8, 8, '#FFD83D', 23228, 1.5);
        return { garland: arcG(9, 0, -54, 70, 66, Math.PI * 1.08, Math.PI * 1.92), sag: 2, top: 200 };
      },
      flagKG(ctx, t, k, lit) { // a house painted as the flag of Kyrgyzstan: red walls, a golden sun with rays and the tunduk on the front
        const d = pretty(ctx, t, k, lit, { L: '#E0263A', R: '#C81E30', roof: '#8A1424', door: '#FFD83D', flower: '#FFD83D', seed: 23300, h: 66 });
        onL(ctx, 0, 72, () => {}, 0.28);
        const [cx, cy] = P(0.34, 0, 66 + 22);
        ctx.save(); ctx.translate(cx, cy); ctx.transform(1, -0.5, 0, 1, 0, 0);
        for (let q = 0; q < 20; q++) { const a = q / 20 * Math.PI * 2; poly(ctx, [[Math.cos(a - 0.08) * 12, Math.sin(a - 0.08) * 12], [Math.cos(a) * 22, Math.sin(a) * 22], [Math.cos(a + 0.08) * 12, Math.sin(a + 0.08) * 12]], '#FFD83D', 23301 + q, 0); }
        E(ctx, 0, 0, 12, 12, '#FFD83D', 23330, 2); ctx.strokeStyle = '#E0263A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.moveTo(-8, 0); ctx.lineTo(8, 0); ctx.moveTo(0, -8); ctx.lineTo(0, 8); ctx.stroke();
        ctx.restore();
        const fl = Math.sin(t * 6) * 3, [px, py] = P(-0.36, 0.28, 0); line(ctx, [[px, py], [px, py - 150]], '#C9D3E6', 3, 23331); poly(ctx, [[px, py - 150], [px + 40, py - 146 + fl], [px + 40, py - 120 + fl], [px, py - 124]], '#E0263A', 23332, 2.5); E(ctx, px + 20, py - 136 + fl, 7, 7, '#FFD83D', 23333, 1.5);
        return d;
      },
      castlePink2(ctx, t, k, lit) { const d = castleG(ctx, t, k, lit, '#F2A2C8', '#FFC2DE', '#D9589E', '#FFE7F2', 23400); for (const [x, y] of [[-40, -130], [30, -150], [-4, -104], [50, -110]]) { heartPath(ctx, x, y + Math.sin(t * 3 + x) * 3, 6); fillStroke(ctx, '#FF6FA8', 2); } const [x, y] = P(0, 0.26, 70); sparkle(ctx, x, y - 20, 10, t * 4); return d; },
      capybara(ctx, t, k, lit) { // a capybara-house: a big calm brown body, a tiny orange on its head, small ears
        shadowE(ctx, 76, 23500 + k);
        for (const x of [-46, -20, 22, 48]) R(ctx, x - 9, -26, 18, 28, 6, '#8E5E3A', 23501 + x, 3);
        R(ctx, -76, -110, 140, 92, 40, '#A87446', 23510 + k, 4);
        R(ctx, 20, -150, 76, 78, 30, '#A87446', 23511, 4);
        R(ctx, 64, -122, 34, 44, 14, '#8E5E3A', 23512, 3);
        E(ctx, 84, -112, 4, 3, INK, 23513, 0); E(ctx, 92, -112, 4, 3, INK, 23514, 0);
        for (const x of [36, 70]) E(ctx, x, -150, 8, 7, '#8E5E3A', 23515 + x, 3);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(48, -128); ctx.quadraticCurveTo(54, -124, 60, -128); ctx.stroke(); ctx.restore();
        if (lit) glow(ctx, 50, -128, 16, '255,220,140', 0.5);
        E(ctx, 58, -164, 13, 12, '#FF8C1A', 23520, 3); poly(ctx, [[58, -176], [70, -184], [66, -174]], '#4E9E5C', 23521, 2);
        rwin(ctx, -40, -70, 9, lit, 23522); rwin(ctx, -4, -70, 9, lit, 23523);
        door(ctx, -22, -20, 20, 30, '#5A3A28', 23524 + k);
        return { garland: [[-72, -98], [-20, -110], [24, -138], [92, -136]], sag: 4, top: 200 };
      },
      cucumber(ctx, t, k, lit) { // a cucumber standing up, bumpy, with a yellow flower on top and a leaf awning over the door
        shadowE(ctx, 50, 23600 + k);
        R(ctx, -40, -210, 80, 212, 40, '#4E9E4C', 23601 + k, 4);
        ctx.save(); ctx.globalAlpha = 0.35; R(ctx, -26, -196, 14, 160, 7, '#B8E6A6', 23602, 0); ctx.restore();
        for (let q = 0; q < 14; q++) E(ctx, -28 + U.hash(q, 23603) * 56, -190 + q * 13, 3, 3, '#2F7A3A', 23604 + q, 0);
        for (let q = 0; q < 5; q++) { const a = q / 5 * Math.PI * 2 + t; E(ctx, Math.cos(a) * 10, -220 + Math.sin(a) * 6, 7, 5, '#FFD83D', 23620 + q, 2); } E(ctx, 0, -220, 5, 5, '#F29A2E', 23626, 2);
        for (const y of [-150, -96]) rwin(ctx, 0, y, 9, lit, 23630 + y);
        ctx.save(); ctx.translate(0, -44); ctx.beginPath(); ctx.moveTo(-32, 0); ctx.quadraticCurveTo(0, -26, 32, 0); ctx.quadraticCurveTo(0, -8, -32, 0); fillStroke(ctx, '#7CC85A', 3); ctx.restore();
        door(ctx, 0, 0, 22, 34, '#8E5A3A', 23640 + k);
        return { garland: [[-40, -60], [0, -50], [40, -60]], sag: 4, top: 260 };
      },
      shashlik(ctx, t, k, lit) { // a shashlik skewer as a tower: meat, onion and pepper chunks, the bottom chunk is the house, glowing coals below
        shadowE(ctx, 66, 23700 + k);
        R(ctx, -66, -26, 132, 26, 6, '#3A3F55', 23701, 3);
        for (let q = 0; q < 9; q++) { const x = -54 + q * 13.5; E(ctx, x, -24, 7, 4, lit ? (q % 2 ? '#FF7A1E' : '#FFB34A') : '#6A4030', 23702 + q, 1.5); }
        if (lit) glow(ctx, 0, -26, 70, '255,140,60', 0.35 + 0.1 * Math.sin(t * 9));
        line(ctx, [[0, -26], [0, -250]], '#C9D3E6', 5, 23710); E(ctx, 0, -254, 6, 6, '#C9D3E6', 23711, 2);
        const ch = [['#8E4A2E', 46, 40], ['#F4F0E6', 30, 14], ['#9A5634', 40, 34], ['#E0394F', 32, 16], ['#8A4428', 38, 32], ['#F4F0E6', 28, 12], ['#7CB84A', 30, 16]];
        let y = -30;
        ch.forEach(([c, w, h], q) => { y -= h; R(ctx, -w, y, w * 2, h, Math.min(12, h / 2), c, 23720 + q, 3); if (c !== '#F4F0E6' && h > 20) for (let s = 0; s < 3; s++) line(ctx, [[-w + 10 + s * w * 0.6, y + 6], [-w + 18 + s * w * 0.6, y + h - 6]], G.tint(c, -0.3), 3, 23730 + q * 3 + s); });
        door(ctx, 0, -30, 18, 30, '#5A2A18', 23750 + k); rwin(ctx, -26, -52, 6, lit, 23751); rwin(ctx, 26, -52, 6, lit, 23752);
        for (let s = 0; s < 3; s++) { const ph = (t * 0.6 + s / 3) % 1; G.ellipse(ctx, 10 + ph * 20, y - 30 - ph * 60, 8 + ph * 8, 6 + ph * 6, { fill: `rgba(240,240,250,${0.7 * (1 - ph)})`, lw: 0, seed: 23760 + s }); }
        return { garland: [[-46, -70], [46, -70]], sag: 4, top: 280 };
      },
      spongePineapple(ctx, t, k, lit) { return pineappleG(ctx, t, k, lit, '#F29A2E', '#B8641E', '#3E8E3A', 23800, true); },
      shawarma(ctx, t, k, lit) { // a shawarma roll standing up: lavash, filling peeking at the top, foil and a paper band
        shadowE(ctx, 54, 23900 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-46, 0); ctx.lineTo(-52, -176); ctx.quadraticCurveTo(0, -196, 52, -176); ctx.lineTo(46, 0); ctx.closePath(); fillStroke(ctx, '#F2D9A6'); ctx.restore();
        for (const [x, y] of [[-24, -150], [20, -128], [-10, -100], [28, -170], [-30, -120]]) E(ctx, x, y, 7, 5, '#C8902E', 23901 + x, 0);
        for (const [x, c] of [[-34, '#7CC85A'], [-12, '#E0394F'], [10, '#7CC85A'], [32, '#F4F0E6'], [-24, '#B8642E'], [22, '#B8642E']]) E(ctx, x, -182 + Math.abs(x) * 0.12, 12, 9, c, 23910 + x, 2.5);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-47, -6); ctx.lineTo(-49, -74); ctx.lineTo(-24, -64); ctx.lineTo(0, -78); ctx.lineTo(24, -64); ctx.lineTo(49, -74); ctx.lineTo(47, -6); ctx.closePath(); fillStroke(ctx, '#C9D3E6'); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.5; for (let q = 0; q < 4; q++) line(ctx, [[-40 + q * 22, -10], [-34 + q * 22, -60]], '#FFFFFF', 2, 23920 + q); ctx.restore();
        R(ctx, -50, -96, 100, 18, 3, '#E0394F', 23925, 3); label(ctx, 'ШАУРМА', 0, -82, 15, '#FFFFFF');
        rwin(ctx, -18, -136, 8, lit, 23926); rwin(ctx, 20, -150, 8, lit, 23927);
        door(ctx, 0, -6, 20, 32, '#8E5A3A', 23928 + k);
        return { garland: [[-50, -96], [50, -96]], sag: 5, top: 230 };
      },
      bigFirHouse(ctx, t, k, lit) { // a big fir-tree house: four tiers, garlands, a bright star, a door in the trunk
        shadowE(ctx, 80, 24000 + k);
        R(ctx, -18, -34, 36, 36, 4, '#7A4A2A', 24001, 3);
        const tiers = [[-34, 86, 70], [-90, 70, 64], [-140, 54, 58], [-186, 38, 52]];
        tiers.forEach(([y, w, h], q) => { poly(ctx, [[-w, y], [w, y], [w * 0.18, y - h], [-w * 0.18, y - h]], q % 2 ? '#2F8A5A' : '#2A7A50', 24002 + q, 4); poly(ctx, [[-w, y], [w, y], [w * 0.8, y - 10], [-w * 0.8, y - 10]], '#FFFFFF', 24006 + q, 2); });
        poly(ctx, [[-24, -236], [24, -236], [0, -270]], '#2A7A50', 24010, 4);
        if (lit) glow(ctx, 0, -284, 46, '255,220,120', 0.8); G.star(ctx, 0, -284, 16, { fill: '#FFD36E', lw: 3 });
        for (const [x, y] of [[-30, -60], [32, -110], [-24, -160], [20, -200]]) rwin(ctx, x, y, 7, lit, 24011 + x);
        door(ctx, 0, 2, 16, 30, '#C8463D', 24020 + k);
        presents(ctx, [[-50, 4, '#E0394F', '#FFD36E'], [50, 4, '#6FB6FF', '#FFFFFF'], [36, 10, '#FF8AD8', '#FFFFFF']], 24021);
        return { garland: [[-80, -40], [70, -100], [-54, -150], [36, -196]], sag: 8, top: 310 };
      },
      castleBlue(ctx, t, k, lit) { const d = castleG(ctx, t, k, lit, '#9AA3B5', '#B6BECE', '#3F6EAE', '#FFD36E', 24100); return d; },
      horse(ctx, t, k, lit) { // a horse-house: a chestnut body with a white blaze, a long dark mane and tail, a saddle-blanket roof
        shadowE(ctx, 76, 24200 + k);
        for (const x of [-48, -26, 30, 52]) { R(ctx, x - 8, -54, 16, 56, 6, '#A0582E', 24201 + x, 3); R(ctx, x - 9, -10, 18, 12, 3, '#3A2418', 24202 + x, 2); }
        const sw = Math.sin(t * 3) * 0.2;
        ctx.save(); ctx.translate(-74, -86); ctx.rotate(0.5 + sw); R(ctx, -8, 0, 16, 60, 8, '#3A2418', 24210, 3); ctx.restore();
        R(ctx, -80, -116, 152, 66, 30, '#B8683A', 24211 + k, 4);
        R(ctx, -40, -124, 70, 22, 6, '#2F5FB8', 24212, 3); for (let q = 0; q < 4; q++) E(ctx, -32 + q * 18, -104, 3, 3, '#FFD36E', 24213 + q, 0);
        ctx.save(); ctx.translate(58, -106); ctx.rotate(-0.5); R(ctx, -18, -76, 40, 84, 16, '#B8683A', 24220, 4); ctx.restore();
        ctx.save(); ctx.translate(90, -168); ctx.rotate(0.35); R(ctx, -22, -18, 70, 36, 16, '#B8683A', 24221, 4); R(ctx, 30, -14, 18, 28, 8, '#8E4A2A', 24222, 3); line(ctx, [[-4, -16], [24, -14]], '#FFFFFF', 7, 24223); E(ctx, 6, -6, 4, 4, INK, 24224, 0); ctx.restore();
        for (const sd of [-0.6, 0.6]) poly(ctx, [[74 + sd * 8, -188], [80 + sd * 14, -214], [88 + sd * 8, -190]], '#B8683A', 24225 + sd, 3);
        for (let q = 0; q < 6; q++) { const yy = -176 + q * 14 + Math.sin(t * 4 + q) * 1.5; R(ctx, 54 - q * 3, yy - 4, 18, 12, 6, '#3A2418', 24230 + q, 2); }
        rwin(ctx, -48, -86, 8, lit, 24240); rwin(ctx, -14, -86, 8, lit, 24241);
        door(ctx, 20, -56, 18, 28, '#6A3418', 24242 + k);
        return { garland: [[-76, -110], [-6, -122], [60, -150]], sag: 4, top: 240 };
      },
      tower100orange(ctx, t, k, lit) { const d = towerG(ctx, t, k, lit, 300, 0.24, '#D9783A', '#F0965A', 24300, ([x, y]) => { R(ctx, x - 20, y - 30, 40, 26, 4, '#F4FAFF', 24301, 3); poly(ctx, [[x - 26, y - 28], [x + 26, y - 28], [x, y - 52]], '#C8463D', 24302, 3); }); towerLabel(ctx, '100', 230, 24, '#FFFFFF'); return d; },
      firCosy(ctx, t, k, lit) { // a round little fir-house: three soft tiers with baubles, a round door, a snow cap
        shadowE(ctx, 66, 24400 + k);
        const tiers = [[0, 66, 66], [-50, 54, 56], [-94, 40, 48], [-134, 26, 40]];
        tiers.forEach(([y, w, h], q) => { ctx.save(); ctx.beginPath(); ctx.moveTo(-w, y); ctx.quadraticCurveTo(0, y + 12, w, y); ctx.lineTo(0, y - h - 20); ctx.closePath(); fillStroke(ctx, q % 2 ? '#3FA06A' : '#358E5C'); ctx.restore(); });
        poly(ctx, [[-14, -168], [14, -168], [0, -188]], '#FFFFFF', 24401, 3);
        for (const [x, y, c] of [[-38, -12, '#E0394F'], [30, -20, '#FFD36E'], [-20, -66, '#6FB6FF'], [26, -72, '#E0394F'], [-10, -112, '#FFD36E'], [16, -140, '#FF8AD8']]) E(ctx, x, y, 6, 6, c, 24402 + x, 2);
        rwin(ctx, 8, -100, 7, lit, 24410);
        ctx.save(); ctx.beginPath(); ctx.arc(0, -16, 16, 0, Math.PI * 2); fillStroke(ctx, '#8E5A3A', 3); ctx.restore(); E(ctx, 6, -16, 2.5, 2.5, '#FFD36E', 24411, 0);
        if (lit) glow(ctx, 0, -196, 30, '255,220,120', 0.7); G.star(ctx, 0, -196, 11, { fill: '#FFD36E', lw: 2.5 });
        return { garland: [[-60, -8], [50, -54], [-40, -96], [26, -130]], sag: 6, top: 230 };
      },
      polarBear(ctx, t, k, lit) { return bear(ctx, t, k, lit, '#F4F6FA', '#FFFFFF', 24500, '#6FB6FF'); },
      pineappleB(ctx, t, k, lit) { const d = pineappleG(ctx, t, k, lit, '#FFD24A', '#D8A02E', '#5FBF5A', 24600, false); R(ctx, -40, -112, 80, 14, 6, '#2A2D40', 24601, 2); for (const sd of [-1, 1]) E(ctx, sd * 20, -106, 16, 11, '#2A2D40', 24602 + sd, 2); return d; },
      snowmanCute(ctx, t, k, lit) { return snowman(ctx, t, k, lit, 1.0, (c) => { E(c, 0, -206, 30, 9, '#E0394F', 24701, 3); c.save(); c.beginPath(); c.moveTo(-22, -208); c.quadraticCurveTo(0, -250, 22, -208); c.closePath(); fillStroke(c, '#E0394F', 3); c.restore(); E(c, 0, -240, 8, 8, '#FFFFFF', 24702, 2); }, '#FFD36E', 24700); },
      terem(ctx, t, k, lit) { // Grandfather Frost's terem: a carved log tower-house with a pointed red roof, a porch and a snowflake sign
        shadowE(ctx, 84, 24800 + k);
        const U0 = -0.36, U1 = 0.36, V0 = -0.3, V1 = 0.3, h = 70;
        box(ctx, U0, U1, V0, V1, 0, h, '#B07848', '#C88E5A', null, 24801 + k, { color: 'rgba(60,30,10,0.4)', gap: 8, angle: 0 });
        for (const [a, b] of [[-0.3, -0.14], [0.14, 0.3]]) { winL(ctx, a, b, 18, 44, V1, lit, 24802 + a * 10); poly(ctx, [P(a - 0.03, V1, 44), P(b + 0.03, V1, 44), lerpP(P(a, V1, 58), P(b, V1, 58), 0.5)], '#C8263A', 24803 + a * 10, 2.5); }
        winR(ctx, 0.2, 0.04, 18, 44, U1, lit, 24805); winR(ctx, -0.04, -0.2, 18, 44, U1, lit, 24806);
        box(ctx, -0.12, 0.12, V1, V1 + 0.14, 0, 8, '#C88E5A', '#B07848', '#D8A070', 24807);
        for (const sd of [-1, 1]) { const [x, y] = P(sd * 0.11, V1 + 0.13, 0); line(ctx, [[x, y], [x, y - 46]], '#8E5A3A', 4, 24808 + sd); }
        poly(ctx, [P(-0.15, V1 + 0.15, 46), P(0.15, V1 + 0.15, 46), lerpP(P(-0.15, V1 + 0.15, 76), P(0.15, V1 + 0.15, 76), 0.5)], '#C8263A', 24810, 3);
        door(ctx, ...P(0, V1, 0), 18, 34, '#7A1424', 24811 + k);
        const [tx, ty] = P(0.05, -0.05, h);
        R(ctx, tx - 30, ty - 70, 60, 72, 4, '#C88E5A', 24812, 3); rwin(ctx, tx, ty - 40, 9, lit, 24813);
        poly(ctx, [[tx - 40, ty - 68], [tx + 40, ty - 68], [tx, ty - 150]], '#C8263A', 24814, 4);
        poly(ctx, [[tx - 40, ty - 68], [tx + 40, ty - 68], [tx + 30, ty - 80], [tx - 30, ty - 80]], '#FFFFFF', 24815, 2);
        line(ctx, [[tx, ty - 150], [tx, ty - 166]], '#FFD36E', 3, 24816); if (lit) glow(ctx, tx, ty - 172, 26, '160,210,255', 0.7); G.star(ctx, tx, ty - 172, 9, { fill: '#BFE3FF', lw: 2 });
        const g = gable(ctx, U0, U1, V0, V1, h, 30, '#C8263A', '#C88E5A', 24820 + k);
        onL(ctx, 0, 62, () => { R(ctx, -40, -14, 80, 20, 6, '#2F5FB8', 24830, 2.5); label(ctx, 'Дед Мороз', 0, 1, 13, '#FFFFFF'); }, V1 + 0.01);
        return { garland: g, top: 260, smoke: P(-0.24, -0.16, h + 50) };
      },
    };
  };
})();
