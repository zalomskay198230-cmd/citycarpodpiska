// Episode 4: every ordered house. Each design draws in the lot's own design space (70px tile, origin at the lot
// centre, y up is negative) and returns { garland, sag, top, smoke } like the episode-3 designs.
(function () {
  globalThis.DESIGNS4 = function (H) {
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

    return {
      chick(ctx, t, k, lit) { // the yellow chick, first in the episode: fluffy body, wings, a cracked eggshell skirt
        shadowE(ctx, 64, 8000);
        const bob = Math.sin(t * 6) * 2;
        for (const sd of [-1, 1]) E(ctx, sd * 22, 2, 16, 7, '#F29A2E', 8001 + sd, 3);
        E(ctx, 0, -64 + bob, 60, 64, '#FFD83D', 8002);
        ctx.save(); ctx.globalAlpha = 0.5; E(ctx, -20, -92 + bob, 18, 12, '#FFF3A0', 8003, 0); ctx.restore();
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 56, -62 + bob); ctx.rotate(sd * (0.5 + 0.25 * Math.sin(t * 9))); E(ctx, 0, 0, 14, 28, '#FFC21F', 8004 + sd, 3); ctx.restore(); }
        for (let q = 0; q < 3; q++) line(ctx, [[-6 + q * 6, -124 + bob], [-10 + q * 10, -140 + bob - (q === 1 ? 6 : 0)]], '#FFC21F', 5, 8006 + q);
        eye(ctx, -20, -86 + bob, 10, lit, 8010); eye(ctx, 20, -86 + bob, 10, lit, 8012);
        for (const sd of [-1, 1]) E(ctx, sd * 36, -70 + bob, 9, 6, 'rgba(255,130,150,0.7)', 8014 + sd, 0);
        poly(ctx, [[-10, -72 + bob], [10, -72 + bob], [0, -58 + bob]], '#F27A1E', 8016, 3);
        // eggshell skirt with a zigzag rim
        const zig = [[-62, -24]]; for (let q = 1; q <= 10; q++) zig.push([-62 + q * 12.4, -24 + (q % 2 ? -14 : 0)]);
        poly(ctx, [...zig, [60, -10], [52, 2], [-52, 2], [-60, -10]], '#FFFDF6', 8017, 4);
        line(ctx, [[-30, -18], [-24, -8], [-30, 0]], '#C9B8A0', 2, 8018); line(ctx, [[34, -20], [28, -10]], '#C9B8A0', 2, 8019);
        door(ctx, 0, 0, 22, 26, '#E8792F', 8020);
        R(ctx, -40, -46 + bob, 80, 10, 5, '#E0394F', 8021);
        for (let q = 0; q < 5; q++) sparkle(ctx, -90 + U.hash(q, 8022) * 180, -40 - U.hash(q, 8023) * 120, 7, t * 4 + q);
        return { garland: [[-56, -40], [-20, -32], [20, -32], [56, -40]], sag: 4, top: 165 };
      },
      turtle(ctx, t, k, lit, shell = '#5FBF7A', skin = '#B8E6A6') { // plush turtle: a soft shell dome with patches, a smiling head
        shadowE(ctx, 72, 8100 + k);
        for (const [x, y] of [[-46, -4], [46, -4], [-30, 6], [30, 6]]) E(ctx, x, y, 14, 10, skin, 8101 + x, 3);
        const nod = Math.sin(t * 3) * 3;
        E(ctx, 70, -40 + nod, 26, 24, skin, 8102 + k); eye(ctx, 78, -46 + nod, 5, lit, 8103);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(80, -36 + nod, 6, 0.2, Math.PI - 0.6); ctx.stroke(); ctx.restore();
        E(ctx, 84, -34 + nod, 5, 3, 'rgba(255,130,150,0.7)', 8104, 0);
        ctx.save(); ctx.beginPath(); ctx.ellipse(0, -18, 70, 76, 0, Math.PI, 0); ctx.ellipse(0, -18, 70, 18, 0, 0, Math.PI); ctx.closePath(); fillStroke(ctx, shell); ctx.clip();
        for (const [x, y, r] of [[0, -62, 18], [-36, -40, 14], [36, -40, 14], [-20, -22, 12], [20, -22, 12], [0, -88, 10]]) E(ctx, x, y, r, r * 0.8, G.tint(shell, 0.25), 8105 + x, 2.5);
        ctx.restore();
        R(ctx, -72, -24, 144, 14, 7, '#FFE7A8', 8106 + k);
        rwin(ctx, -36, -46, 7, lit, 8107); rwin(ctx, 36, -46, 7, lit, 8108);
        door(ctx, 0, -8, 18, 24, '#7A5A33', 8109 + k);
        return { garland: arcG(9, 0, -18, 66, 70), sag: 2, top: 125 };
      },
      turtleTower(ctx, t, k, lit) { // a turtle carrying a 100-storey tower on its shell
        const d = this.turtle(ctx, t, k, lit, '#3FA98A', '#A6E0C8');
        const r = towerG(ctx, t, k, lit, 330, 0.16, '#E07A5F', '#F29A7E', 8150, (([x, y]) => { line(ctx, [[x, y], [x, y - 20]], INK, 3, 8155); G.star(ctx, x, y - 24, 8, { fill: '#FFD36E', lw: 2 }); }));
        ctx.save(); const [x, y] = P(0, 0.16, 300); ctx.translate(x, y); label(ctx, '100', 0, 0, 20); ctx.restore();
        return { garland: d.garland, sag: 2, top: r.top };
      },
      villa(ctx, t, k, lit) { // a lovely villa: cream walls, blue roof, arched windows, a little fountain
        const U0 = -0.38, U1 = 0.38, V0 = -0.3, V1 = 0.3, h = 60;
        box(ctx, U0, U1, V0, V1, 0, h, '#F1DCC0', '#FFEFD8', null, 8200 + k);
        for (const [a, b] of [[-0.32, -0.2], [-0.12, 0.0], [0.2, 0.32]]) winL(ctx, a, b, 14, 44, V1, lit, 8201 + a * 10);
        winR(ctx, 0.2, 0.06, 14, 44, U1, lit, 8202 + k); winR(ctx, -0.06, -0.2, 14, 44, U1, lit, 8203 + k);
        door(ctx, ...P(0.1, V1, 0), 18, 36, '#3F6EAE', 8204 + k);
        const g = gable(ctx, U0, U1, V0, V1, h, 44, '#3F6EAE', '#FFEFD8', 8205 + k);
        const [fx, fy] = P(0.1, V1 + 0.28, 0);
        E(ctx, fx, fy, 22, 9, '#BFC8D6', 8210); E(ctx, fx, fy - 3, 17, 6, '#8FD3FF', 8211, 2);
        R(ctx, fx - 3, fy - 24, 6, 22, 2, '#E9EEF3', 8212, 2);
        for (let q = 0; q < 4; q++) { const ph = (t * 1.5 + q / 4) % 1; E(ctx, fx + (q - 1.5) * 6 * ph, fy - 26 + 20 * ph * ph - 10 * ph, 2.5, 2.5, `rgba(180,230,255,${1 - ph})`, 8213 + q, 0); }
        for (const u of [-0.3, 0.32]) { const [x, y] = P(u, V1 + 0.2, 0); E(ctx, x, y - 10, 12, 12, '#3E9E4E', 8220 + u * 10, 3); E(ctx, x + 4, y - 14, 3, 3, '#FF8AD8', 8221, 0); }
        return { garland: g, top: 140 };
      },
      fluffy(ctx, t, k, lit) { // a fluffy pom-pom house: puffs of white fluff, a pale pink door
        shadowE(ctx, 64, 8300 + k);
        const puffs = [[-40, -24, 30], [0, -20, 34], [40, -24, 30], [-26, -64, 30], [22, -66, 32], [0, -100, 28], [-48, -54, 22], [50, -52, 22]];
        puffs.forEach(([x, y, r], q) => { const b = 1 + 0.03 * Math.sin(t * 3 + q); E(ctx, x, y, r * b, r * 0.92 * b, '#FFFFFF', 8301 + q, 3.5); });
        puffs.forEach(([x, y, r], q) => { ctx.save(); ctx.globalAlpha = 0.35; E(ctx, x - r * 0.3, y - r * 0.35, r * 0.4, r * 0.25, '#E4ECF8', 8310 + q, 0); ctx.restore(); });
        rwin(ctx, -26, -64, 8, lit, 8320); rwin(ctx, 22, -66, 8, lit, 8321); rwin(ctx, 0, -100, 7, lit, 8322);
        door(ctx, 0, 2, 22, 32, '#FFB3D1', 8323 + k);
        for (let q = 0; q < 5; q++) { const ph = (t * 0.6 + q / 5) % 1; E(ctx, -60 + q * 30, -40 - ph * 120, 4, 4, `rgba(255,255,255,${0.9 * (1 - ph)})`, 8324 + q, 0); }
        return { garland: [[-60, -40], [-30, -88], [0, -124], [30, -92], [64, -44]], sag: 4, top: 145 };
      },
      stocking(ctx, t, k, lit) { // a giant Christmas stocking: red with a white fluffy cuff, green heel and toe
        shadowE(ctx, 60, 8400 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-34, -150); ctx.lineTo(24, -150); ctx.lineTo(24, -50); ctx.bezierCurveTo(24, -30, 40, -24, 66, -22); ctx.bezierCurveTo(90, -20, 92, 6, 66, 6); ctx.lineTo(-20, 6); ctx.bezierCurveTo(-40, 6, -34, -20, -34, -40); ctx.closePath(); fillStroke(ctx, '#D9263A'); ctx.clip();
        ctx.fillStyle = '#FFFFFF'; for (let y = -130; y < 0; y += 26) for (let x = -40; x < 90; x += 26) { ctx.save(); ctx.translate(x + ((y / 26) % 2 ? 13 : 0), y); for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-5, -1, 10, 2); } ctx.restore(); }
        ctx.fillStyle = '#2F9E5A'; ctx.beginPath(); ctx.arc(76, -8, 26, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(-30, -4, 22, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        R(ctx, -42, -170, 74, 28, 14, '#FFFFFF', 8401 + k, 4);
        line(ctx, [[20, -168], [34, -186], [40, -170]], '#C9A13A', 3, 8402);
        rwin(ctx, -4, -110, 9, lit, 8403); rwin(ctx, -4, -76, 9, lit, 8404); rwin(ctx, 46, -10, 7, lit, 8405);
        door(ctx, 6, 6, 20, 28, '#7A1E2E', 8406 + k);
        return { garland: [[-42, -160], [32, -160]], sag: 6, top: 200 };
      },
      kitty(ctx, t, k, lit) { // a white kitty with a big pink bow, yellow nose and whiskers
        shadowE(ctx, 66, 8500 + k);
        R(ctx, -50, -66, 100, 68, 26, '#FFB3D1', 8501 + k, 4);
        door(ctx, 0, 0, 22, 30, '#FF6FAE', 8502 + k);
        rwin(ctx, -30, -34, 7, lit, 8503); rwin(ctx, 30, -34, 7, lit, 8504);
        E(ctx, 0, -108, 64, 50, '#FFFFFF', 8505 + k);
        for (const sd of [-1, 1]) poly(ctx, [[sd * 58, -126], [sd * 54, -172], [sd * 22, -152]], '#FFFFFF', 8506 + sd, 4);
        eye(ctx, -24, -108, 7, lit, 8507); eye(ctx, 24, -108, 7, lit, 8508);
        E(ctx, 0, -96, 7, 5, '#FF8FB0', 8509, 2.5);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-5, -88, 5, 0.1, Math.PI - 0.3); ctx.stroke(); ctx.beginPath(); ctx.arc(5, -88, 5, 0.3, Math.PI - 0.1); ctx.stroke(); ctx.restore();
        for (const sd of [-1, 1]) for (const dy of [-6, 2, 10]) line(ctx, [[sd * 40, -100 + dy * 0.6], [sd * 74, -104 + dy]], INK, 2, 8510 + dy);
        // the bow by the left ear
        const [bx, by] = [-40, -152], fl = Math.sin(t * 4) * 0.08;
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(bx, by); ctx.rotate(sd * (0.4 + fl)); E(ctx, sd * 20, 0, 22, 14, '#FF3D8B', 8511 + sd); ctx.restore(); }
        E(ctx, bx, by, 9, 9, '#FF6FAE', 8513);
        return { garland: [[-50, -60], [50, -60]], sag: 6, top: 190 };
      },
      firHouse(ctx, t, k, lit, green = '#2F7A5A', snow = false) { // a house shaped like a Christmas tree: tiers, baubles, a star
        shadowE(ctx, 66, 8600 + k);
        R(ctx, -20, -36, 40, 38, 4, '#6B4A33', 8601 + k);
        door(ctx, 0, 0, 20, 30, '#C8463D', 8602 + k);
        const tiers = [[72, -26, 60], [60, -66, 56], [46, -104, 50], [32, -138, 46]];
        tiers.forEach(([w, y, hh], q) => {
          poly(ctx, [[-w, y], [w, y], [0, y - hh - 18]], q % 2 ? green : G.tint(green, -0.1), 8603 + q, 4);
          if (snow) poly(ctx, [[-w * 0.4, y - hh * 0.6], [w * 0.4, y - hh * 0.6], [0, y - hh - 18]], '#FFFFFF', 8610 + q, 0);
        });
        [[-40, -40], [36, -46], [-24, -82], [22, -86], [0, -60], [-10, -122], [14, -120], [0, -150]].forEach(([x, y], q) => (q % 3 === 0 ? rwin(ctx, x, y, 6, lit, 8620 + q) : E(ctx, x, y, 6, 6, ['#E0394F', '#FFD36E', '#6FB6FF', '#FF8AD8'][q % 4], 8620 + q, 2)));
        const tw = 1 + 0.15 * Math.sin(t * 6);
        if (lit) glow(ctx, 0, -192, 30, '255,220,110', 0.6);
        G.star(ctx, 0, -192, 14 * tw, { fill: '#FFD36E', lw: 3 });
        return { garland: [[-66, -34], [40, -60], [-44, -96], [30, -118]], sag: 5, top: 215 };
      },
      firHouseB(ctx, t, k, lit) { return this.firHouse(ctx, t, k, lit, '#24805E', true); },
      twoStorey(ctx, t, k, lit) { return twoStoreyG(ctx, t, k, lit, '#6E8FB8', '#8EAFD8', '#4E3256', 8700, false); },
      twoStoreyNY(ctx, t, k, lit) { return twoStoreyG(ctx, t, k, lit, '#E9E2D6', '#FFF8EC', '#A83E3E', 8750, true); },
      twoStoreyPink(ctx, t, k, lit) { const d = twoStoreyG(ctx, t, k, lit, '#FF8AB8', '#FFB0D0', '#C23A7A', 8800, true); return d; },
      swing(ctx, t, k, lit) { // a cottage with a big swing in the yard
        const g = cottageBody(ctx, k, lit, ['#7FB8A0', '#9FD8C0'], '#5B3A5E', 50, 8850);
        const [x0, y0] = P(0.1, 0.62, 0);
        line(ctx, [[x0 - 40, y0], [x0 - 30, y0 - 70], [x0 - 20, y0]], '#8A5A33', 5, 8870);
        line(ctx, [[x0 + 20, y0], [x0 + 30, y0 - 70], [x0 + 40, y0]], '#8A5A33', 5, 8871);
        line(ctx, [[x0 - 30, y0 - 70], [x0 + 30, y0 - 70]], '#6B4430', 6, 8872);
        const a = Math.sin(t * 3.5) * 0.45;
        ctx.save(); ctx.translate(x0, y0 - 70); ctx.rotate(a);
        line(ctx, [[-12, 0], [-12, 52]], INK, 2, 8873); line(ctx, [[12, 0], [12, 52]], INK, 2, 8874);
        R(ctx, -16, 50, 32, 6, 2, '#E0394F', 8875, 2.5); ctx.restore();
        return { garland: g, top: 125, smoke: P(-0.16, -0.12, 104) };
      },
      nutJar(ctx, t, k, lit) { // a jar of chocolate-hazelnut spread with a white lid and a nut on the label
        shadowE(ctx, 56, 8900 + k);
        cyl(ctx, 0, 0, 50, 110, '#5B3423', 8901 + k);
        R(ctx, -50, -78, 100, 44, 4, '#FFFFFF', 8902 + k, 3);
        E(ctx, -20, -58, 11, 13, '#B8752E', 8903, 2.5); line(ctx, [[-20, -70], [-20, -76]], '#6B4430', 2, 8904);
        label(ctx, 'орехи', 14, -52, 18, '#5B3423');
        cyl(ctx, 0, -110, 52, 20, '#FFFFFF', 8905 + k);
        rwin(ctx, -26, -14, 8, lit, 8906); rwin(ctx, 26, -14, 8, lit, 8907); rwin(ctx, 0, -96, 7, lit, 8908);
        door(ctx, 0, 22, 20, 28, '#8A5A33', 8909 + k);
        return { garland: arcG(9, 0, -110, 50, 25, 0, Math.PI), sag: 2, top: 165 };
      },
      guitar(ctx, t, k, lit) { // an acoustic guitar standing upright: body, sound-hole window, neck and pegs
        shadowE(ctx, 60, 9000 + k);
        ctx.save(); ctx.beginPath(); ctx.ellipse(0, -40, 56, 44, 0, 0, Math.PI * 2); ctx.ellipse(0, -104, 42, 36, 0, 0, Math.PI * 2); fillStroke(ctx, '#D9963F'); ctx.restore();
        E(ctx, 0, -40, 50, 38, '#E8A85E', 9001, 0); E(ctx, 0, -104, 36, 30, '#E8A85E', 9002, 0);
        rwin(ctx, 0, -86, 15, lit, 9003);
        R(ctx, -22, -32, 44, 10, 3, '#5B3423', 9004);
        R(ctx, -8, -240, 16, 140, 4, '#6B4430', 9005);
        R(ctx, -14, -268, 28, 32, 6, '#5B3423', 9006);
        for (const sd of [-1, 1]) for (const y of [-260, -248]) E(ctx, sd * 18, y, 4, 4, '#E9EEF3', 9007 + y, 2);
        for (const dx of [-4, 0, 4]) line(ctx, [[dx, -30], [dx, -238]], '#F4F4F4', 1.2, 9010 + dx);
        door(ctx, 0, 0, 22, 26, '#8A4F24', 9015 + k);
        rwin(ctx, -32, -46, 7, lit, 9016); rwin(ctx, 32, -46, 7, lit, 9017);
        return { garland: arcG(9, 0, -40, 54, 40, Math.PI * 0.05, Math.PI * 0.95), sag: 2, top: 290 };
      },
      cityHall(ctx, t, k, lit) { // the town hall: columns, steps, a clock tower and a flag
        const U0 = -0.42, U1 = 0.42, V0 = -0.3, V1 = 0.3, h = 66;
        box(ctx, U0, U1, V0, V1, 0, 8, '#BFC8D6', '#D6DEE9', '#E9EEF3', 9100 + k);
        box(ctx, U0 + 0.04, U1 - 0.04, V0 + 0.02, V1 - 0.04, 8, h, '#E9E2D6', '#FFF8EC', '#F4FAFF', 9101 + k);
        for (let q = 0; q < 6; q++) { const [x, y] = P(-0.3 + q * 0.12, V1 + 0.02, 8); R(ctx, x - 4, y - 52, 8, 52, 2, '#FFFFFF', 9102 + q, 2.5); }
        poly(ctx, [P(-0.38, V1 + 0.02, h), P(0.38, V1 + 0.02, h), P(0, V1 + 0.02, h + 30)], '#E9E2D6', 9110, 4);
        winR(ctx, 0.2, 0.04, 22, 48, U1 - 0.04, lit, 9111); winR(ctx, -0.04, -0.2, 22, 48, U1 - 0.04, lit, 9112);
        door(ctx, ...P(0, V1 - 0.04, 8), 18, 34, '#6B4A33', 9113 + k);
        const [cx, cy] = P(0, -0.1, h);
        R(ctx, cx - 22, cy - 70, 44, 72, 3, '#F4F0E6', 9114);
        E(ctx, cx, cy - 44, 15, 15, '#FFFFFF', 9115, 3);
        const ang = t * 0.5;
        line(ctx, [[cx, cy - 44], [cx + Math.cos(ang) * 10, cy - 44 + Math.sin(ang) * 10]], INK, 2, 9116); line(ctx, [[cx, cy - 44], [cx, cy - 55]], INK, 2, 9117);
        poly(ctx, [[cx - 28, cy - 68], [cx + 28, cy - 68], [cx, cy - 104]], '#3F6EAE', 9118, 4);
        line(ctx, [[cx, cy - 104], [cx, cy - 130]], INK, 3, 9119);
        const fl = Math.sin(t * 7) * 3;
        poly(ctx, [[cx, cy - 130], [cx + 18, cy - 126 + fl], [cx, cy - 120]], '#FFFFFF', 9120, 2); poly(ctx, [[cx, cy - 120], [cx + 18, cy - 116 + fl], [cx, cy - 112]], '#3F6EAE', 9121, 2);
        return { garland: [P(U0 + 0.04, V1 - 0.04, h), P(U1 - 0.04, V1 - 0.04, h), P(U1 - 0.04, V0, h)], sag: 4, top: 200 };
      },
      crow(ctx, t, k, lit) { // a blue crow house in a red bow tie, with a little piano bench by the door
        shadowE(ctx, 60, 9200 + k);
        ctx.save(); ctx.translate(-46, -40); ctx.rotate(0.5); poly(ctx, [[0, 0], [-30, -20], [-34, 6]], '#2C4F86', 9201, 3); ctx.restore();
        E(ctx, 0, -62, 54, 62, '#3F6EAE', 9202 + k);
        E(ctx, 0, -40, 34, 36, '#9FC3F0', 9203 + k, 3);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 50, -62); ctx.rotate(sd * (0.3 + 0.1 * Math.sin(t * 4))); E(ctx, 0, 10, 14, 32, '#2C4F86', 9204 + sd); ctx.restore(); }
        for (let q = 0; q < 4; q++) poly(ctx, [[-10 + q * 7, -118], [-4 + q * 7, -118], [-12 + q * 9, -140 + (q % 2) * 6]], '#2C4F86', 9206 + q, 2.5);
        for (const sd of [-1, 1]) { E(ctx, sd * 18, -96, 13, 13, '#FFFFFF', 9210 + sd); eye(ctx, sd * 18, -96, 7, lit, 9212 + sd); }
        poly(ctx, [[-12, -82], [12, -82], [24, -72], [0, -66]], '#F2B233', 9214, 3);
        for (const sd of [-1, 1]) poly(ctx, [[0, -60], [sd * 16, -68], [sd * 16, -52]], '#E0394F', 9215 + sd, 2.5);
        E(ctx, 0, -60, 5, 5, '#C8463D', 9217, 2);
        door(ctx, 0, 0, 20, 30, '#2C4F86', 9218 + k);
        for (const sd of [-1, 1]) E(ctx, sd * 20, 2, 14, 6, '#F2B233', 9219 + sd, 3);
        return { garland: [[-52, -50], [0, -30], [52, -50]], sag: 4, top: 160 };
      },
      mandarin(ctx, t, k, lit) { // a mandarin: dimpled orange ball, green leaves, a peeled segment for a porch
        shadowE(ctx, 62, 9300 + k);
        E(ctx, 0, -56, 64, 58, '#F28C1E', 9301 + k);
        for (let q = 0; q < 24; q++) E(ctx, -50 + U.hash(q, 9302) * 100, -100 + U.hash(q, 9303) * 86, 2, 2, 'rgba(160,70,0,0.35)', 9304 + q, 0);
        ctx.save(); ctx.globalAlpha = 0.35; E(ctx, -24, -84, 18, 10, '#FFE0A0', 9330, 0); ctx.restore();
        line(ctx, [[0, -112], [2, -124]], '#6B4430', 4, 9331);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(2, -122); ctx.rotate(sd * 0.7 + Math.sin(t * 3) * 0.06); E(ctx, sd * 18, -4, 18, 8, '#3E9E4E', 9332 + sd, 3); ctx.restore(); }
        rwin(ctx, -28, -62, 9, lit, 9334); rwin(ctx, 28, -66, 9, lit, 9335);
        door(ctx, 0, 0, 22, 32, '#FFE0A0', 9336 + k);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 46, 2); ctx.rotate(sd * 0.3); E(ctx, 0, 0, 16, 8, '#FFB347', 9337 + sd, 3); ctx.restore(); }
        return { garland: arcG(9, 0, -56, 62, 22, 0.1, Math.PI - 0.1), sag: 2, top: 150 };
      },
      heel(ctx, t, k, lit) { // a red high-heel shoe turned into a home
        shadowE(ctx, 72, 9400 + k);
        R(ctx, 44, -76, 12, 78, 3, '#9C1E2E', 9401 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.bezierCurveTo(-74, -30, -60, -44, -30, -46); ctx.lineTo(-6, -46); ctx.bezierCurveTo(14, -60, 30, -110, 60, -110); ctx.bezierCurveTo(70, -110, 70, -90, 64, -76); ctx.lineTo(44, -76); ctx.bezierCurveTo(30, -60, 20, -30, 0, -14); ctx.lineTo(-40, 0); ctx.closePath(); fillStroke(ctx, '#E0263A'); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.4; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-60, -30); ctx.quadraticCurveTo(-40, -40, -20, -40); ctx.stroke(); ctx.restore();
        line(ctx, [[-30, -46], [-6, -46]], '#7A1424', 5, 9402);
        G.star(ctx, -18, -50, 8, { fill: '#FFD36E', lw: 2 });
        rwin(ctx, 34, -80, 8, lit, 9403); rwin(ctx, -46, -22, 7, lit, 9404);
        door(ctx, -12, 0, 18, 26, '#7A1424', 9405 + k);
        return { garland: [[-66, -34], [-30, -46], [10, -50], [50, -100]], sag: 4, top: 145 };
      },
      christmas(ctx, t, k, lit) { // a Christmas cottage: wreath, candles in the windows, presents and a little fir
        const g = cottageBody(ctx, k, lit, ['#8E2E3A', '#B8424E'], '#2F5A4A', 54, 9500);
        const [wx, wy] = P(0, 0.28, 44); wreath(ctx, wx, wy - 6, 9, 9510);
        for (const u of [-0.2, 0.2]) { const [x, y] = P(u, 0.28, 14); R(ctx, x - 2, y - 12, 4, 10, 1, '#FFFFFF', 9512, 1.5); if (lit) glow(ctx, x, y - 16, 10, '255,200,90', 0.8); E(ctx, x, y - 15, 2, 3.5, '#FFB347', 9513, 0); }
        const [px, py] = P(0.28, 0.5, 0); presents(ctx, [[px - 10, py, '#6FB6FF', '#FFFFFF'], [px + 12, py + 4, '#FFD36E', '#E0394F']], 9520);
        tree(ctx, ...P(-0.46, 0.2, 0), 0.7, 9530);
        return { garland: g, top: 130, smoke: P(-0.16, -0.12, 108) };
      },
      iceCream(ctx, t, k, lit) { // a snowy ice-cream cone: waffle cone, three scoops, snowflakes
        shadowE(ctx, 40, 9600 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-40, -86); ctx.lineTo(40, -86); ctx.lineTo(0, 4); ctx.closePath(); fillStroke(ctx, '#E0A85E'); ctx.clip();
        ctx.strokeStyle = 'rgba(120,70,20,0.5)'; ctx.lineWidth = 2.5; for (let q = -6; q < 6; q++) { ctx.beginPath(); ctx.moveTo(q * 14 - 50, -90); ctx.lineTo(q * 14 + 50, 10); ctx.stroke(); ctx.beginPath(); ctx.moveTo(q * 14 + 50, -90); ctx.lineTo(q * 14 - 50, 10); ctx.stroke(); }
        ctx.restore();
        E(ctx, -24, -104, 30, 26, '#FFB3D1', 9601);
        E(ctx, 24, -104, 30, 26, '#A9E0FF', 9602);
        E(ctx, 0, -138, 32, 28, '#FFFFFF', 9603);
        drip(ctx); function drip(c) { for (const [x, col] of [[-30, '#FFB3D1'], [-16, '#FFB3D1'], [30, '#A9E0FF'], [14, '#A9E0FF']]) R(c, x - 4, -86, 8, 10 + U.hash(x, 9604) * 10, 4, col, 9605 + x, 0); }
        E(ctx, 4, -170, 9, 9, '#D9263A', 9610); line(ctx, [[6, -178], [14, -190]], '#3E9E4E', 2.5, 9611);
        rwin(ctx, -24, -104, 7, lit, 9612); rwin(ctx, 24, -104, 7, lit, 9613); rwin(ctx, 0, -138, 7, lit, 9614);
        door(ctx, 0, -14, 16, 26, '#8A5A33', 9615 + k);
        for (let q = 0; q < 6; q++) { const x = -70 + U.hash(q, 9616) * 140, y = -20 - ((t * 30 + U.hash(q, 9617) * 200) % 200); ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-6, 0); ctx.lineTo(6, 0); ctx.stroke(); } ctx.restore(); }
        return { garland: [[-56, -100], [-20, -86], [20, -86], [56, -100]], sag: 4, top: 200 };
      },
      castle(ctx, t, k, lit) { return castleG(ctx, t, k, lit, '#8D96A8', '#A9B2C4', '#3F6EAE', '#C8463D', 9700); },
      castlePink(ctx, t, k, lit) { const d = castleG(ctx, t, k, lit, '#E87AAE', '#FF9CCB', '#B83A8A', '#FFFFFF', 9750); for (const [x, y] of [[-30, -150], [36, -170], [0, -120]]) heartPath(ctx, x, y, 7), fillStroke(ctx, '#FF3D8B', 2); return d; },
      castleTree(ctx, t, k, lit) { const d = castleG(ctx, t, k, lit, '#B8A68E', '#D2C2A8', '#2F7A5A', '#FFD36E', 9800); tree(ctx, ...P(0.1, 0.5, 0), 0.8, 9830); return d; },
      tikiHead(ctx, t, k, lit) { // a stone-head house: long nose, heavy brow, window eyes, a door for a mouth
        shadowE(ctx, 52, 9900 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(-48, -120); ctx.quadraticCurveTo(-48, -190, 0, -190); ctx.quadraticCurveTo(48, -190, 48, -120); ctx.lineTo(44, 0); ctx.closePath(); fillStroke(ctx, '#7C8FA8'); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#FFFFFF'; ctx.fillRect(-40, -180, 14, 170); ctx.restore();
        R(ctx, -44, -138, 88, 14, 6, '#64778F', 9901);
        for (const sd of [-1, 1]) { E(ctx, sd * 22, -116, 14, 10, '#5A6C84', 9902 + sd, 3); rwin(ctx, sd * 22, -116, 8, lit, 9904 + sd); }
        poly(ctx, [[-8, -122], [8, -122], [14, -66], [-14, -66]], '#6E829C', 9906, 3);
        for (const sd of [-1, 1]) E(ctx, sd * 6, -66, 4, 3, '#4A5A70', 9907 + sd, 0);
        door(ctx, 0, 0, 30, 40, '#4A3A30', 9909 + k);
        for (const sd of [-1, 1]) R(ctx, sd * 52 - 6, -130, 12, 40, 5, '#7C8FA8', 9910 + sd);
        return { garland: [[-46, -150], [0, -160], [46, -150]], sag: 4, top: 215 };
      },
      bowRed(ctx, t, k, lit, col = '#E0263A') { // a cottage tied up like a present, with a giant bow on the roof
        const g = cottageBody(ctx, k, lit, ['#FFFFFF', '#F2F6FC'], '#C9D3E6', 52, 10000);
        line(ctx, [P(0, 0.28, 0), P(0, 0.28, 52)], col, 7, 10020); line(ctx, [P(0.34, 0, 0), P(0.34, 0, 52)], col, 7, 10021);
        const [bx, by] = P(0, 0, 100), fl = Math.sin(t * 3) * 0.06;
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(bx, by); ctx.rotate(sd * (0.35 + fl)); E(ctx, sd * 28, -6, 30, 18, col, 10022 + sd); E(ctx, sd * 26, -6, 14, 8, G.tint(col, -0.3), 10024 + sd, 0); ctx.restore(); }
        for (const sd of [-1, 1]) poly(ctx, [[bx, by], [bx + sd * 18, by + 40], [bx + sd * 6, by + 34], [bx + sd * 2, by + 44]], col, 10026 + sd, 3);
        E(ctx, bx, by - 4, 12, 12, G.tint(col, 0.2), 10028);
        return { garland: g, top: 155 };
      },
      bowPink(ctx, t, k, lit) { return this.bowRed(ctx, t, k, lit, '#FF5AA8'); },
      sushi(ctx, t, k, lit) { // a sushi roll: nori wrap, rice ring, salmon and avocado inside, chopsticks
        shadowE(ctx, 62, 10100 + k);
        cyl(ctx, 0, 0, 60, 74, '#22302A', 10101 + k);
        E(ctx, 0, -74, 54, 27, '#FFFDF6', 10102, 3);
        for (let q = 0; q < 14; q++) { const a = U.hash(q, 10103) * Math.PI * 2, r = 30 + U.hash(q, 10104) * 18; E(ctx, Math.cos(a) * r, -74 + Math.sin(a) * r * 0.5, 4, 2.5, '#F0EBDD', 10105 + q, 0); }
        E(ctx, -8, -74, 18, 10, '#FF8A5C', 10120, 2.5); E(ctx, 12, -70, 10, 6, '#7CBF4A', 10121, 2.5); E(ctx, 6, -80, 8, 5, '#FFD36E', 10122, 2);
        line(ctx, [[-40, -100], [40, -150]], '#C9853F', 5, 10123); line(ctx, [[-30, -96], [46, -140]], '#B8752E', 5, 10124);
        rwin(ctx, -30, -30, 9, lit, 10125); rwin(ctx, 32, -32, 9, lit, 10126);
        door(ctx, 0, 24, 22, 32, '#4A6A3A', 10127 + k);
        return { garland: arcG(9, 0, -36, 60, 30, 0.1, Math.PI - 0.1), sag: 2, top: 160 };
      },
      cup(ctx, t, k, lit, col = '#F4F0E6', pattern) { // a big coffee cup with a handle, coffee on top, steam
        shadowE(ctx, 60, 10200 + k);
        ctx.save(); ctx.lineWidth = 16; ctx.strokeStyle = INK; ctx.beginPath(); ctx.arc(54, -56, 26, -1.2, 1.2); ctx.stroke(); ctx.lineWidth = 10; ctx.strokeStyle = col; ctx.stroke(); ctx.restore();
        cyl(ctx, 0, 0, 56, 100, col, 10201 + k);
        if (pattern) pattern();
        E(ctx, 0, -100, 48, 22, '#6B3A22', 10202, 2);
        ctx.save(); ctx.globalAlpha = 0.8; heartPath(ctx, 0, -100, 10); ctx.fillStyle = '#F2D2A8'; ctx.fill(); ctx.restore();
        rwin(ctx, -28, -50, 9, lit, 10203); rwin(ctx, 26, -54, 9, lit, 10204);
        door(ctx, 0, 24, 22, 32, '#8A5A33', 10205 + k);
        return { garland: arcG(9, 0, -100, 56, 28, 0.1, Math.PI - 0.1), sag: 2, top: 160, smoke: [0, -110] };
      },
      cupNY(ctx, t, k, lit) {
        return this.cup(ctx, t, k, lit, '#D9263A', () => { ctx.save(); ctx.fillStyle = '#FFFFFF'; for (const [x, y] of [[-34, -80], [10, -84], [36, -24], [-12, -20], [-40, -40]]) { ctx.save(); ctx.translate(x, y); for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.fillRect(-6, -1.2, 12, 2.4); } ctx.restore(); } ctx.restore(); });
      },
      cat(ctx, t, k, lit) { return catG(ctx, t, k, lit, '#F4F0E6', '#FFFFFF', null, 10300); },
      catGrey(ctx, t, k, lit) { return catG(ctx, t, k, lit, '#8D97A8', '#E9EEF3', '#6E7888', 10350); },
      catGinger(ctx, t, k, lit) { return catG(ctx, t, k, lit, '#E8923F', '#FFF1DE', '#C86A1E', 10400); },
      strawberry(ctx, t, k, lit) { // a strawberry: red berry, golden seeds, a crown of green leaves
        shadowE(ctx, 58, 10500 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, 4); ctx.bezierCurveTo(-70, -10, -70, -110, -30, -120); ctx.quadraticCurveTo(0, -128, 30, -120); ctx.bezierCurveTo(70, -110, 70, -10, 0, 4); fillStroke(ctx, '#E0263A'); ctx.restore();
        for (let q = 0; q < 26; q++) { const x = -50 + U.hash(q, 10501) * 100, y = -110 + U.hash(q, 10502) * 100; if (Math.abs(x) > 54 - Math.max(0, y + 60) * 0.5) continue; poly(ctx, [[x, y - 3], [x + 2, y + 2], [x - 2, y + 2]], '#FFE07A', 10503 + q, 0); }
        for (let q = 0; q < 6; q++) { const a = Math.PI + (q + 0.5) / 6 * Math.PI; poly(ctx, [[0, -124], [Math.cos(a) * 44, -124 + Math.sin(a) * 14 + 14], [Math.cos(a + 0.25) * 24, -124 + Math.sin(a + 0.25) * 8]], '#3E9E4E', 10530 + q, 3); }
        line(ctx, [[0, -126], [4, -146]], '#2F7A3E', 5, 10537);
        rwin(ctx, -24, -70, 9, lit, 10538); rwin(ctx, 26, -74, 9, lit, 10539);
        door(ctx, 0, -2, 20, 30, '#8E1E2E', 10540 + k);
        return { garland: [[-56, -90], [0, -104], [56, -90]], sag: 4, top: 160 };
      },
      panda(ctx, t, k, lit) { // a panda: round white head, black ears and eye patches with window eyes, bamboo
        shadowE(ctx, 64, 10600 + k);
        R(ctx, -52, -60, 104, 62, 26, '#2A2A32', 10601 + k);
        E(ctx, 0, -104, 62, 54, '#FFFFFF', 10602 + k);
        for (const sd of [-1, 1]) E(ctx, sd * 50, -148, 18, 18, '#2A2A32', 10603 + sd);
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 22, -108); ctx.rotate(sd * -0.4); E(ctx, 0, 0, 15, 20, '#2A2A32', 10605 + sd, 3); ctx.restore(); eye(ctx, sd * 22, -110, 7, lit, 10607 + sd); }
        E(ctx, 0, -88, 8, 6, '#2A2A32', 10609, 0);
        ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(0, -80, 8, 0.3, Math.PI - 0.3); ctx.stroke(); ctx.restore();
        door(ctx, 0, 0, 22, 32, '#7CBF4A', 10610 + k);
        const [bx, by] = [62, 2];
        for (const dx of [0, 10]) { R(ctx, bx + dx - 4, by - 110 + dx * 2, 8, 110 - dx * 2, 3, '#7CBF4A', 10611 + dx, 2.5); for (let y = -90; y < 0; y += 26) line(ctx, [[bx + dx - 4, by + y + dx], [bx + dx + 4, by + y + dx]], '#4A8A2A', 2, 10612); }
        E(ctx, 70, -106, 12, 5, '#5FBF4A', 10620, 2);
        return { garland: [[-52, -54], [52, -54]], sag: 6, top: 175 };
      },
      treehouse(ctx, t, k, lit, ny) { // a treehouse with fairy lights: trunk, platform, hut, ladder
        shadowE(ctx, 64, 10700 + k);
        R(ctx, -14, -110, 28, 112, 6, '#7A5232', 10701 + k);
        line(ctx, [[0, -60], [-50, -96]], '#7A5232', 9, 10702); line(ctx, [[0, -80], [48, -112]], '#7A5232', 9, 10703);
        for (const [x, y, r] of [[-50, -150, 40], [44, -160, 42], [0, -196, 46], [-30, -200, 30], [36, -206, 30]]) E(ctx, x, y, r, r * 0.85, ny ? '#2A6E52' : '#3E9E4E', 10704 + x, 4);
        if (ny) for (const [x, y] of [[-50, -180], [44, -190], [0, -232]]) E(ctx, x, y, 22, 8, '#FFFFFF', 10710 + x, 0);
        R(ctx, -56, -110, 112, 10, 2, '#8A5A33', 10715);
        R(ctx, -40, -160, 80, 50, 4, '#C9853F', 10716 + k);
        poly(ctx, [[-50, -158], [50, -158], [0, -192]], '#A8382E', 10717, 4);
        rwin(ctx, -18, -136, 9, lit, 10718); rwin(ctx, 18, -136, 9, lit, 10719);
        line(ctx, [[-30, 0], [-30, -106]], '#C9853F', 3, 10720); line(ctx, [[-18, 0], [-18, -106]], '#C9853F', 3, 10721);
        for (let y = -10; y > -106; y -= 14) line(ctx, [[-30, y], [-18, y]], '#C9853F', 3, 10722 + y);
        return { garland: [[-56, -108], [-20, -100], [20, -100], [56, -108]], sag: 6, top: 250 };
      },
      treehouseNY(ctx, t, k, lit) { const d = this.treehouse(ctx, t, k, lit, true); garland(ctx, [[-80, -160], [0, -150], [80, -170]], 10790, 8, 14); return d; },
      owl(ctx, t, k, lit) { return owlG(ctx, t, k, lit, '#58CC02', '#D7FFB8', 10800, false); },
      owlTree(ctx, t, k, lit) { return owlG(ctx, t, k, lit, '#9C6B44', '#F2DCC0', 10850, true); },
      cosy(ctx, t, k, lit) { // a cosy cottage wrapped in fairy lights, with a lantern and a bench
        const g = cottageBody(ctx, k, lit, ['#C9853F', '#E0A060'], '#4E3256', 52, 10900);
        garland(ctx, [P(-0.34, 0.28, 40), P(0.34, 0.28, 40), P(0.34, -0.28, 40)], 10920, 5, 14);
        garland(ctx, [P(-0.34, 0.28, 8), P(-0.34, 0.28, 52)], 10921, 2, 12);
        const [lx, ly] = P(0.48, 0.34, 0);
        line(ctx, [[lx, ly], [lx, ly - 44]], '#2A2D40', 3, 10922); if (lit) glow(ctx, lx, ly - 48, 24, '255,210,120', 0.7);
        R(ctx, lx - 6, ly - 56, 12, 14, 3, '#FFE7A8', 10923, 2.5);
        const [bx, by] = P(-0.1, 0.58, 0); R(ctx, bx - 22, by - 12, 44, 6, 2, '#8A5A33', 10924, 2.5); line(ctx, [[bx - 18, by - 6], [bx - 18, by]], INK, 2, 10925); line(ctx, [[bx + 18, by - 6], [bx + 18, by]], INK, 2, 10926);
        return { garland: g, top: 130, smoke: P(-0.16, -0.12, 106) };
      },
      bigCottage(ctx, t, k, lit) { // a huge cottage: two wings, three floors, chimneys, a porch
        ctx.save(); ctx.scale(1.2, 1.2);
        const U0 = -0.4, U1 = 0.4, V0 = -0.32, V1 = 0.32, h = 110;
        box(ctx, U0, U1, V0, V1, 0, h, '#B97A4A', '#D9965F', null, 11000 + k, { color: 'rgba(80,40,10,0.25)', gap: 7, angle: 0.47 });
        for (const z of [10, 44, 78]) { for (const [a, b] of [[-0.34, -0.22], [-0.12, 0.0], [0.12, 0.24]]) winL(ctx, a, b, z, z + 22, V1, lit, 11001 + z + a * 10); winR(ctx, 0.24, 0.1, z, z + 22, U1, lit, 11002 + z); winR(ctx, -0.06, -0.2, z, z + 22, U1, lit, 11003 + z); }
        door(ctx, ...P(0.3, V1, 0), 16, 32, '#5A3A28', 11004 + k);
        poly(ctx, quad(P(0.2, V1 + 0.12, 36), P(0.4, V1 + 0.12, 36), P(0.4, V1, 40), P(0.2, V1, 40)), '#6B4430', 11005, 3);
        const g = gable(ctx, U0, U1, V0, V1, h, 56, '#3E4A6E', '#D9965F', 11006 + k);
        for (const u of [-0.22, 0.22]) R(ctx, P(u, -0.14, 0)[0] - 7, P(u, -0.14, h + 72)[1], 14, 30, 2, '#8E4A3A', 11010 + u * 10);
        ctx.restore();
        return { garland: g.map(([x, y]) => [x * 1.2, y * 1.2]), top: 230, smoke: [P(-0.22, -0.14, 0)[0] * 1.2, P(-0.22, -0.14, 182)[1] * 1.2] };
      },
      santa(ctx, t, k, lit) { // Santa's very big house: red walls, white trim, a sleigh on the roof, presents at the door
        ctx.save(); ctx.scale(1.2, 1.2);
        const U0 = -0.4, U1 = 0.4, V0 = -0.32, V1 = 0.32, h = 96;
        box(ctx, U0, U1, V0, V1, 0, h, '#B8262E', '#D9363E', null, 11100 + k, { color: 'rgba(0,0,0,0.12)', gap: 8 });
        for (const z of [12, 56]) { for (const [a, b] of [[-0.34, -0.2], [0.2, 0.34]]) winL(ctx, a, b, z, z + 26, V1, lit, 11101 + z + a * 10); winR(ctx, 0.22, 0.06, z, z + 26, U1, lit, 11102 + z); winR(ctx, -0.06, -0.22, z, z + 26, U1, lit, 11103 + z); }
        door(ctx, ...P(0, V1, 0), 22, 40, '#2F7A5A', 11104 + k);
        const [wx, wy] = P(0, V1, 52); wreath(ctx, wx, wy - 8, 10, 11105);
        poly(ctx, quad(P(-0.16, V1, 74), P(0.16, V1, 74), P(0.16, V1, 92), P(-0.16, V1, 92)), '#FFFFFF', 11106, 3);
        G.decor(() => { const [x, y] = P(0, V1, 82); ctx.save(); ctx.translate(x, y); ctx.transform(1, -0.5, 0, 1, 0, 0); G.text(ctx, 'Санта', 0, 5, { size: 14, fam: FONT, color: '#B8262E', align: 'center', boil: 0 }); ctx.restore(); });
        const g = gable(ctx, U0, U1, V0, V1, h, 58, '#2F5A4A', '#D9363E', 11107 + k);
        const [sx, sy] = P(0.05, -0.05, h + 50);
        R(ctx, sx - 30, sy - 20, 54, 20, 8, '#C8463D', 11110); line(ctx, [[sx - 34, sy + 2], [sx + 30, sy + 2], [sx + 38, sy - 8]], '#FFD36E', 3, 11111);
        presents(ctx, [[sx - 16, sy - 20, '#7CE38B', '#E0394F'], [sx + 4, sy - 20, '#6FB6FF', '#FFFFFF']], 11112);
        const [px, py] = P(0.2, V1 + 0.2, 0); presents(ctx, [[px - 14, py, '#FFD36E', '#E0394F'], [px + 10, py + 4, '#7CE38B', '#FFFFFF'], [px - 2, py - 16, '#FF8AD8', '#FFFFFF']], 11120);
        R(ctx, P(-0.24, -0.14, 0)[0] - 8, P(-0.24, -0.14, h + 70)[1], 16, 32, 2, '#8E4A3A', 11130);
        ctx.restore();
        return { garland: g.map(([x, y]) => [x * 1.2, y * 1.2]), top: 220, smoke: [P(-0.24, -0.14, 0)[0] * 1.2, P(-0.24, -0.14, 170)[1] * 1.2] };
      },
      shark(ctx, t, k, lit) { // a plush shark: blue-grey body, white belly, a fin on top, soft felt teeth around the door
        shadowE(ctx, 74, 11200 + k);
        const sw = Math.sin(t * 3) * 0.12;
        ctx.save(); ctx.translate(-66, -40); ctx.rotate(sw); poly(ctx, [[0, 0], [-34, -36], [-26, 0], [-34, 30]], '#6C8FB8', 11201, 4); ctx.restore();
        E(ctx, 0, -48, 78, 50, '#7EA3CC', 11202 + k);
        poly(ctx, [[-10, -94], [24, -98], [-2, -140]], '#6C8FB8', 11203, 4);
        ctx.save(); ctx.beginPath(); ctx.ellipse(0, -48, 78, 50, 0, 0.15, Math.PI - 0.15); ctx.lineTo(-70, -30); ctx.quadraticCurveTo(0, -14, 70, -30); ctx.closePath(); ctx.fillStyle = '#F4FAFF'; ctx.fill(); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.ellipse(0, -48, 78, 50, 0, 0, Math.PI * 2); ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.restore();
        for (const sd of [-1, 1]) { ctx.save(); ctx.translate(sd * 40, -20); ctx.rotate(sd * 0.6); E(ctx, 0, 0, 10, 20, '#6C8FB8', 11204 + sd, 3); ctx.restore(); }
        eye(ctx, 40, -66, 8, lit, 11206);
        for (const sd of [-1, 1]) line(ctx, [[54 + sd * 4, -50], [58 + sd * 4, -40]], '#4E6A90', 2, 11207 + sd);
        door(ctx, 0, -6, 26, 30, '#C8463D', 11209 + k);
        for (let q = 0; q < 5; q++) poly(ctx, [[-13 + q * 6.5, -30], [-6.5 + q * 6.5, -30], [-9.75 + q * 6.5, -24]], '#FFFFFF', 11210 + q, 1.5);
        rwin(ctx, -36, -54, 7, lit, 11216);
        return { garland: arcG(9, 0, -48, 76, 46, Math.PI * 1.1, Math.PI * 1.9), sag: 2, top: 165 };
      },
      burj(ctx, t, k, lit) { // a 1000-storey needle: stepped glass tiers tapering into a spire
        shadowE(ctx, 56, 11300 + k);
        const tiers = [[0, 200, 0.3], [200, 360, 0.22], [360, 480, 0.15], [480, 560, 0.09]];
        let topZ = 0;
        tiers.forEach(([z0, z1, a], q) => {
          box(ctx, -a, a, -a, a, z0, z1, q % 2 ? '#7E9CC4' : '#6E8CB4', q % 2 ? '#A8C4E8' : '#98B6DE', '#E9F2FF', 11301 + q * 3);
          for (let z = z0 + 10; z < z1 - 6; z += 12) { const on = lit && U.hash(z, q, 11310) > 0.3; line(ctx, [P(-a + 0.02, a, z), P(a - 0.02, a, z)], on ? '#FFE08A' : '#4E6A90', 2.5, 11311 + z); line(ctx, [P(a, a - 0.02, z), P(a, -a + 0.02, z)], on ? '#FFE9A8' : '#5E7AA0', 2.5, 11312 + z); }
          topZ = z1;
        });
        const [sx, sy] = P(0, 0, topZ);
        poly(ctx, [[sx - 5, sy], [sx + 5, sy], [sx, sy - 110]], '#C9D3E6', 11330, 3);
        if (lit) glow(ctx, sx, sy - 114, 26, '255,80,80', 0.8);
        E(ctx, sx, sy - 112, 4, 4, '#FF5A5A', 11331, 0);
        door(ctx, ...P(0, 0.3, 0), 18, 28, '#3A4258', 11332 + k);
        ctx.save(); const [lx, ly] = P(0, 0.22, 300); ctx.translate(lx, ly); ctx.transform(1, -0.5, 0, 1, 0, 0); label(ctx, '1000', 0, 0, 22); ctx.restore();
        return { garland: [P(-0.3, 0.3, 30), P(0.3, 0.3, 30), P(0.3, -0.3, 30)], sag: 3, top: topZ + 160 };
      },
      sky777(ctx, t, k, lit) { return towerG(ctx, t, k, lit, 440, 0.26, '#3A5A8A', '#5478B0', 11400, ([x, y]) => { R(ctx, x - 30, y - 34, 60, 30, 6, '#1A1D44', 11410, 3); label(ctx, '777', x, y - 11, 26, '#FFD36E'); }); },
      sky1000(ctx, t, k, lit) { return towerG(ctx, t, k, lit, 500, 0.22, '#7A5AA8', '#9A7AC8', 11500, ([x, y]) => { line(ctx, [[x, y], [x, y - 60]], '#C9D3E6', 3, 11510); E(ctx, x, y - 62, 5, 5, '#FF5A5A', 11511, 2); R(ctx, x - 34, y - 34, 68, 28, 6, '#1A1D44', 11512, 3); label(ctx, '1000', x, y - 12, 24, '#7CE38B'); }); },
      fireplaceTower(ctx, t, k, lit) { // a 600-storey brick fireplace: a fire at its foot, stockings, a chimney at the top
        const hgt = 400, a = 0.22;
        box(ctx, -a, a, -a, a, 0, hgt, '#A8442E', '#C25A3E', '#D9D2C6', 11600 + k, { color: 'rgba(255,230,200,0.25)', gap: 8, angle: 0 });
        for (let z = 60; z < hgt - 20; z += 30) { winL(ctx, -0.12, 0.12, z, z + 14, a, lit && U.hash(z, 11601) > 0.3, 11602 + z, false); winR(ctx, 0.12, -0.12, z, z + 14, a, lit && U.hash(z, 11603) > 0.3, 11604 + z, false); }
        poly(ctx, quad(P(-0.32, a + 0.04, 42), P(0.32, a + 0.04, 42), P(0.32, a + 0.04, 52), P(-0.32, a + 0.04, 52)), '#E9E2D6', 11605, 3);
        const [fx, fy] = P(0, a, 0);
        ctx.save(); ctx.beginPath(); ctx.moveTo(fx - 22, fy + 10); ctx.lineTo(fx - 22, fy - 20); ctx.arc(fx, fy - 20, 22, Math.PI, 0); ctx.lineTo(fx + 22, fy - 10); ctx.closePath(); fillStroke(ctx, '#1A1418', 3); ctx.restore();
        const fl = 1 + 0.15 * Math.sin(t * 14);
        glow(ctx, fx, fy - 14, 50, '255,150,60', 0.7);
        for (const [dx, s, c] of [[-8, 1, '#FF7A2E'], [6, 0.8, '#FF7A2E'], [0, 0.6, '#FFD36E']]) poly(ctx, [[fx + dx - 9 * s, fy], [fx + dx + 9 * s, fy], [fx + dx, fy - 30 * s * fl]], c, 11606 + dx, 0);
        for (const dx of [-26, 26]) { R(ctx, fx + dx - 5, fy - 40, 10, 16, 3, '#E0394F', 11607 + dx, 2); R(ctx, fx + dx - 6, fy - 44, 12, 5, 2, '#FFFFFF', 11608 + dx, 1.5); }
        const [cx, cy] = P(0, 0, hgt); R(ctx, cx - 10, cy - 30, 20, 32, 2, '#8E3A2E', 11609);
        ctx.save(); const [lx, ly] = P(0, a, hgt - 40); ctx.translate(lx, ly); ctx.transform(1, -0.5, 0, 1, 0, 0); label(ctx, '600', 0, 0, 22); ctx.restore();
        return { garland: [P(-0.32, a + 0.04, 54), P(0.32, a + 0.04, 54)], sag: 4, top: hgt + 90, smoke: [cx, cy - 30] };
      },
      upside(ctx, t, k, lit, bw) { // an upside-down house balanced on the tip of its roof
        shadowE(ctx, 40, 11700 + k);
        const cL = bw ? '#F4F4F4' : '#6FB6FF', cR = bw ? '#FFFFFF' : '#9FD0FF', roof = bw ? '#1A1A1E' : '#E07A5F';
        const wob = Math.sin(t * 2) * 0.03;
        ctx.save(); ctx.rotate(wob);
        poly(ctx, [[0, 0], [-60, -50], [60, -50]], roof, 11701 + k, 4);
        poly(ctx, [[0, 0], [60, -50], [70, -44]], G.tint(roof, -0.25), 11702 + k, 3);
        R(ctx, -52, -140, 104, 90, 4, cL, 11703 + k, 4);
        poly(ctx, [[52, -140], [70, -150], [70, -60], [52, -50]], cR, 11704, 4);
        win(ctx, quad([-38, -82], [-14, -82], [-14, -60], [-38, -60]), lit, 11705, true);
        win(ctx, quad([14, -82], [38, -82], [38, -60], [14, -60]), lit, 11706, true);
        R(ctx, -10, -140, 20, 36, 4, bw ? '#1A1A1E' : '#5A3A28', 11707, 3);
        R(ctx, -30, -160, 14, 22, 2, bw ? '#1A1A1E' : '#8E4A3A', 11708, 3);
        if (bw) { R(ctx, -52, -124, 104, 6, 0, '#1A1A1E', 11709, 0); }
        ctx.restore();
        for (let q = 0; q < 3; q++) { const ph = (t * 0.6 + q / 3) % 1; E(ctx, -23 + ph * 10, -138 + ph * 60, 8 + ph * 6, 6 + ph * 4, `rgba(240,240,250,${0.8 * (1 - ph)})`, 11710 + q, 0); }
        return { garland: [[-52, -140], [52, -140]], sag: -6, top: 185 };
      },
      upsideBW(ctx, t, k, lit) { return this.upside(ctx, t, k, lit, true); },
      waterDrop(ctx, t, k, lit) { // a house made of water: a big glassy drop, bubbles and a little fish swimming inside
        shadowE(ctx, 56, 11800 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, -170); ctx.bezierCurveTo(20, -120, 60, -90, 60, -50); ctx.bezierCurveTo(60, -10, 30, 4, 0, 4); ctx.bezierCurveTo(-30, 4, -60, -10, -60, -50); ctx.bezierCurveTo(-60, -90, -20, -120, 0, -170); ctx.closePath();
        const g = ctx.createLinearGradient(0, -170, 0, 4); g.addColorStop(0, '#9FE0FF'); g.addColorStop(1, '#2E8ED8'); ctx.fillStyle = g; ctx.globalAlpha = 0.9; ctx.fill(); ctx.globalAlpha = 1; ctx.lineWidth = 4; ctx.strokeStyle = INK; ctx.stroke(); ctx.clip();
        for (let q = 0; q < 8; q++) { const ph = (t * 0.5 + q / 8) % 1; E(ctx, -40 + U.hash(q, 11801) * 80, -10 - ph * 140, 3 + U.hash(q, 11802) * 4, 3 + U.hash(q, 11802) * 4, 'rgba(255,255,255,0.6)', 11803 + q, 0); }
        const fx = Math.sin(t * 1.5) * 26; ctx.save(); ctx.translate(fx, -40); ctx.scale(Math.cos(t * 1.5) > 0 ? 1 : -1, 1); E(ctx, 0, 0, 12, 7, '#FF8A3D', 11812, 2); poly(ctx, [[-10, 0], [-20, -7], [-20, 7]], '#FF8A3D', 11813, 2); ctx.restore();
        ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, -50, 44, Math.PI * 1.1, Math.PI * 1.4); ctx.stroke(); ctx.restore();
        rwin(ctx, -24, -70, 8, lit, 11814); rwin(ctx, 22, -76, 8, lit, 11815);
        door(ctx, 0, 2, 22, 30, '#1E5E9E', 11816 + k);
        return { garland: [[-58, -50], [0, -34], [58, -50]], sag: 4, top: 195 };
      },
      shaka(ctx, t, k, lit) { // a hand doing the "hang loose" sign: thumb and little finger out, three fingers folded
        shadowE(ctx, 60, 11900 + k);
        const skin = '#6B4430', sk2 = '#5A3826';
        const wv = Math.sin(t * 5) * 0.08;
        ctx.save(); ctx.rotate(wv);
        R(ctx, -44, -110, 88, 112, 30, skin, 11901 + k, 4);
        ctx.save(); ctx.translate(-40, -74); ctx.rotate(-0.9); R(ctx, -14, -70, 28, 76, 14, skin, 11902, 4); ctx.restore();
        ctx.save(); ctx.translate(36, -100); ctx.rotate(0.6); R(ctx, -11, -66, 22, 72, 11, skin, 11903, 4); ctx.restore();
        for (let q = 0; q < 3; q++) R(ctx, -36 + q * 22, -128, 22, 34, 11, sk2, 11904 + q, 3);
        rwin(ctx, -16, -64, 8, lit, 11908); rwin(ctx, 18, -64, 8, lit, 11909);
        door(ctx, 0, 0, 22, 30, '#FFD36E', 11910 + k);
        ctx.restore();
        return { garland: [[-44, -90], [44, -90]], sag: 6, top: 195 };
      },
      gingerXmas(ctx, t, k, lit) { const d = H.D.gingerBrown(ctx, t, k, lit); const [wx, wy] = P(0, 0.28, 44); wreath(ctx, wx, wy - 4, 8, 12000); tree(ctx, ...P(-0.46, 0.18, 0), 0.65, 12010); return { garland: [P(-0.4, 0.36, 50), P(0.4, 0.36, 50), P(0.4, -0.36, 50)], sag: 4, top: d.top }; },
      whiteHouse(ctx, t, k, lit) { // the president's house: a wide white mansion, a portico with columns, a flag on the roof
        const U0 = -0.44, U1 = 0.44, V0 = -0.3, V1 = 0.3, h = 64;
        box(ctx, U0, U1, V0, V1, 0, h, '#E9EEF3', '#FFFFFF', '#F4FAFF', 12100 + k);
        for (const z of [10, 38]) for (const a of [-0.38, -0.26, 0.18, 0.3]) winL(ctx, a, a + 0.08, z, z + 18, V1, lit, 12101 + z + a * 10, true);
        for (const z of [10, 38]) for (const a of [0.2, 0.04, -0.12]) winR(ctx, a, a - 0.1, z, z + 18, U1, lit, 12102 + z + a * 10);
        poly(ctx, quad(P(-0.16, V1, h - 6), P(0.16, V1, h - 6), P(0.16, V1 + 0.14, h - 6), P(-0.16, V1 + 0.14, h - 6)), '#F4FAFF', 12103, 3);
        for (let q = 0; q < 4; q++) { const [x, y] = P(-0.14 + q * 0.093, V1 + 0.14, 0); R(ctx, x - 3.5, y - h + 6, 7, h - 6, 2, '#FFFFFF', 12104 + q, 2.5); }
        poly(ctx, [P(-0.18, V1 + 0.14, h - 6), P(0.18, V1 + 0.14, h - 6), P(0, V1 + 0.14, h + 18)], '#FFFFFF', 12110, 4);
        door(ctx, ...P(0, V1, 0), 16, 30, '#3A4E7A', 12111 + k);
        const [fx, fy] = P(0, 0, h); line(ctx, [[fx, fy], [fx, fy - 46]], INK, 3, 12112);
        const fl = Math.sin(t * 6) * 3;
        for (let q = 0; q < 4; q++) poly(ctx, [[fx, fy - 46 + q * 5], [fx + 26, fy - 44 + q * 5 + fl], [fx + 26, fy - 39 + q * 5 + fl], [fx, fy - 41 + q * 5]], q % 2 ? '#FFFFFF' : '#C8463D', 12113 + q, 1);
        R(ctx, fx, fy - 46, 10, 10, 0, '#3A4E7A', 12118, 1);
        return { garland: [P(U0, V1, h), P(U1, V1, h), P(U1, V0, h)], sag: 4, top: 140 };
      },
      khinkali(ctx, t, k, lit) { // a khinkali dumpling: a round doughy base, pleats gathered into a knob on top
        shadowE(ctx, 66, 12200 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-66, -20); ctx.bezierCurveTo(-70, -80, -20, -110, -10, -132); ctx.lineTo(10, -132); ctx.bezierCurveTo(20, -110, 70, -80, 66, -20); ctx.bezierCurveTo(60, 6, -60, 6, -66, -20); fillStroke(ctx, '#F7EBD3'); ctx.clip();
        ctx.strokeStyle = 'rgba(160,130,90,0.55)'; ctx.lineWidth = 3; for (let q = -5; q <= 5; q++) { ctx.beginPath(); ctx.moveTo(q * 3, -130); ctx.quadraticCurveTo(q * 10, -70, q * 13, 0); ctx.stroke(); }
        ctx.restore();
        R(ctx, -12, -150, 24, 22, 8, '#EEDDBE', 12201, 3);
        rwin(ctx, -32, -44, 9, lit, 12202); rwin(ctx, 32, -44, 9, lit, 12203);
        door(ctx, 0, 0, 22, 32, '#B8752E', 12204 + k);
        if (lit) for (let s = 0; s < 3; s++) { const ph = (t * 0.7 + s / 3) % 1; E(ctx, ph * 12, -160 - ph * 60, 7 + ph * 8, 5 + ph * 6, `rgba(240,240,250,${0.8 * (1 - ph)})`, 12205 + s, 0); }
        return { garland: [[-64, -30], [-30, -10], [30, -10], [64, -30]], sag: 3, top: 180 };
      },
      japan(ctx, t, k, lit) { // a Japanese house: dark wood, paper screens, two curved roofs, a red gate and a paper lantern
        const U0 = -0.32, U1 = 0.32, V0 = -0.28, V1 = 0.28, h = 40;
        box(ctx, U0, U1, V0, V1, 0, h, '#5A3A28', '#6E4A34', null, 12300 + k);
        for (const [a, b] of [[-0.28, -0.1], [-0.06, 0.12], [0.16, 0.28]]) { win(ctx, quad(P(a, V1, 6), P(b, V1, 6), P(b, V1, 34), P(a, V1, 34)), lit, 12301 + a * 10, false, '#FFF1C2'); line(ctx, [P((a + b) / 2, V1, 6), P((a + b) / 2, V1, 34)], '#5A3A28', 2, 12302); }
        winR(ctx, 0.2, -0.2, 6, 34, U1, lit, 12303, true, '#FFF1C2');
        const roof = (z, e, rh, sd) => {
          poly(ctx, quad(P(U0 - e, V1 + e, z), P(U1 + e, V1 + e, z), P(U1 + e * 0.3, 0, z + rh), P(U0 - e * 0.3, 0, z + rh)), '#3A3A48', sd, 4);
          poly(ctx, [P(U1 + e, V1 + e, z), P(U1 + e, V0 - e, z), P(U1 + e * 0.3, 0, z + rh)], '#2A2A36', sd + 1, 4);
          for (const p of [P(U0 - e, V1 + e, z), P(U1 + e, V1 + e, z), P(U1 + e, V0 - e, z)]) poly(ctx, [[p[0] - 4, p[1]], [p[0] + 4, p[1]], [p[0] + (p[0] > 0 ? 10 : -10), p[1] - 10]], '#3A3A48', sd + 2, 2);
        };
        roof(h, 0.12, 22, 12310);
        box(ctx, U0 + 0.1, U1 - 0.1, V0 + 0.08, V1 - 0.08, h + 18, h + 44, '#5A3A28', '#6E4A34', null, 12320);
        winL(ctx, -0.1, 0.1, h + 24, h + 40, V1 - 0.08, lit, 12321, false, '#FFF1C2');
        const rr = (z) => { const e = 0.08, A = U0 + 0.1, B = U1 - 0.1, C0 = V0 + 0.08, C1 = V1 - 0.08; poly(ctx, quad(P(A - e, C1 + e, z), P(B + e, C1 + e, z), P(B, 0, z + 22), P(A, 0, z + 22)), '#3A3A48', 12330, 4); poly(ctx, [P(B + e, C1 + e, z), P(B + e, C0 - e, z), P(B, 0, z + 22)], '#2A2A36', 12331, 4); };
        rr(h + 44);
        const [gx, gy] = P(0.05, 0.58, 0);
        R(ctx, gx - 30, gy - 56, 6, 56, 1, '#D9263A', 12340, 2.5); R(ctx, gx + 24, gy - 56, 6, 56, 1, '#D9263A', 12341, 2.5);
        R(ctx, gx - 38, gy - 64, 76, 8, 3, '#D9263A', 12342, 2.5); R(ctx, gx - 32, gy - 50, 64, 5, 1, '#D9263A', 12343, 2);
        const [lx, ly] = P(0.44, 0.2, 0); line(ctx, [[lx, ly], [lx, ly - 30]], '#2A2D40', 2.5, 12344);
        if (lit) glow(ctx, lx, ly - 40, 22, '255,150,90', 0.7);
        E(ctx, lx, ly - 40, 9, 12, '#FF6A3D', 12345, 2.5);
        for (let q = 0; q < 4; q++) { const ph = (t * 0.4 + q / 4) % 1; E(ctx, -70 + q * 40 + 10 * Math.sin(t + q), -170 + ph * 170, 3, 2, `rgba(255,180,210,${1 - ph})`, 12350 + q, 0); }
        return { garland: [P(U0 - 0.12, V1 + 0.12, h), P(U1 + 0.12, V1 + 0.12, h), P(U1 + 0.12, V0 - 0.12, h)], sag: 3, top: 150 };
      },
      dedMoroz(ctx, t, k, lit) { // Grandfather Frost: a long red coat with white fur, a huge white beard, a staff with a star
        shadowE(ctx, 62, 12400 + k);
        line(ctx, [[60, 2], [64, -170]], '#C9D3E6', 5, 12401); if (lit) glow(ctx, 64, -178, 26, '160,210,255', 0.7); G.star(ctx, 64, -178, 12, { fill: '#BFE3FF', lw: 2.5 });
        poly(ctx, [[-60, 2], [60, 2], [36, -120], [-36, -120]], '#C8263A', 12402 + k, 4);
        R(ctx, -64, -12, 128, 16, 8, '#FFFFFF', 12403, 3);
        line(ctx, [[0, -10], [0, -116]], '#FFFFFF', 10, 12404);
        for (const [x, y] of [[-30, -46], [30, -46]]) rwin(ctx, x, y, 8, lit, 12405 + x);
        E(ctx, 0, -138, 28, 26, '#F6D2B6', 12406);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-28, -138); ctx.quadraticCurveTo(-30, -84, 0, -70); ctx.quadraticCurveTo(30, -84, 28, -138); ctx.quadraticCurveTo(0, -120, -28, -138); fillStroke(ctx, '#FFFFFF', 3); ctx.restore();
        E(ctx, 0, -134, 7, 6, '#FF9C9C', 12407, 2);
        for (const sd of [-1, 1]) E(ctx, sd * 12, -148, 4, 4, INK, 12408 + sd, 0);
        poly(ctx, [[-30, -156], [30, -156], [8, -196], [-8, -196]], '#C8263A', 12410, 4);
        R(ctx, -34, -162, 68, 14, 7, '#FFFFFF', 12411, 3); E(ctx, 0, -198, 8, 8, '#FFFFFF', 12412, 2.5);
        door(ctx, 0, 2, 20, 28, '#7A1424', 12413 + k);
        return { garland: [[-56, -16], [56, -16]], sag: 6, top: 220 };
      },
      snegurochka(ctx, t, k, lit) { // the Snow Maiden: a long light-blue coat with white fur, a kokoshnik and a long braid
        shadowE(ctx, 60, 12500 + k);
        poly(ctx, [[-56, 2], [56, 2], [30, -118], [-30, -118]], '#6FB6FF', 12501 + k, 4);
        R(ctx, -60, -12, 120, 16, 8, '#FFFFFF', 12502, 3);
        line(ctx, [[0, -10], [0, -114]], '#FFFFFF', 8, 12503);
        for (let q = 0; q < 5; q++) { const x = -40 + q * 20, y = -40 - (q % 2) * 30; ctx.save(); ctx.translate(x, y); ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; for (let a = 0; a < 3; a++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(-5, 0); ctx.lineTo(5, 0); ctx.stroke(); } ctx.restore(); }
        rwin(ctx, -24, -60, 7, lit, 12504); rwin(ctx, 24, -60, 7, lit, 12505);
        const sw = Math.sin(t * 3) * 3;
        ctx.save(); ctx.lineWidth = 9; ctx.strokeStyle = '#E8C27A'; ctx.beginPath(); ctx.moveTo(22, -136); ctx.quadraticCurveTo(40 + sw, -100, 32 + sw, -60); ctx.stroke(); ctx.restore();
        E(ctx, 32 + sw, -56, 6, 6, '#6FB6FF', 12506, 2);
        E(ctx, 0, -136, 24, 24, '#F6D2B6', 12507);
        ctx.save(); ctx.beginPath(); ctx.arc(0, -138, 25, Math.PI, 0); ctx.lineTo(25, -146); ctx.quadraticCurveTo(0, -136, -25, -146); ctx.closePath(); ctx.fillStyle = '#E8C27A'; ctx.fill(); ctx.restore();
        for (const sd of [-1, 1]) E(ctx, sd * 9, -132, 3.5, 3.5, INK, 12508 + sd, 0);
        for (const sd of [-1, 1]) E(ctx, sd * 14, -124, 5, 3, 'rgba(255,130,150,0.6)', 12510 + sd, 0);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-30, -150); ctx.quadraticCurveTo(-28, -196, 0, -200); ctx.quadraticCurveTo(28, -196, 30, -150); ctx.closePath(); fillStroke(ctx, '#3F8EE0', 3.5); ctx.restore();
        for (let q = 0; q < 5; q++) E(ctx, -18 + q * 9, -166 - (q === 2 ? 12 : q % 2 ? 6 : 0), 3, 3, '#FFFFFF', 12512 + q, 0);
        R(ctx, -32, -154, 64, 8, 4, '#FFFFFF', 12518, 2.5);
        door(ctx, 0, 2, 18, 26, '#2C6AB0', 12519 + k);
        return { garland: [[-52, -16], [52, -16]], sag: 6, top: 225 };
      },
      bubble(ctx, t, k, lit) { // a little cottage floating inside a soap bubble
        const fy = -60 + Math.sin(t * 2) * 6;
        shadowE(ctx, 50, 12600 + k);
        ctx.save(); ctx.translate(0, fy + 34); ctx.scale(0.62, 0.62); cottageBody(ctx, k, lit, ['#B07AE0', '#C9A0F0'], '#5B3A8E', 46, 12610); ctx.restore();
        ctx.save(); const g = ctx.createRadialGradient(-20, fy - 30, 10, 0, fy, 80); g.addColorStop(0, 'rgba(255,255,255,0.15)'); g.addColorStop(0.8, 'rgba(160,220,255,0.18)'); g.addColorStop(1, 'rgba(255,160,230,0.4)');
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, fy, 80, 0, Math.PI * 2); ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = 'rgba(200,230,255,0.9)'; ctx.stroke();
        ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(0, fy, 64, Math.PI * 1.15, Math.PI * 1.45); ctx.stroke(); ctx.restore();
        for (let q = 0; q < 5; q++) { const ph = (t * 0.5 + q / 5) % 1; ctx.save(); ctx.strokeStyle = `rgba(200,230,255,${1 - ph})`; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(-80 + q * 40, fy + 40 - ph * 120, 5 + q % 3 * 3, 0, Math.PI * 2); ctx.stroke(); ctx.restore(); }
        return { garland: null, top: 170 };
      },
      oak(ctx, t, k, lit) { // a house inside a big tree: a fat trunk with a door and windows, a round leafy crown
        shadowE(ctx, 70, 12700 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-50, 2); ctx.quadraticCurveTo(-30, -30, -34, -100); ctx.lineTo(34, -100); ctx.quadraticCurveTo(30, -30, 50, 2); ctx.closePath(); fillStroke(ctx, '#7A5232'); ctx.restore();
        ctx.save(); ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 2; for (const x of [-20, -4, 14]) { ctx.beginPath(); ctx.moveTo(x, -10); ctx.quadraticCurveTo(x + 6, -50, x, -96); ctx.stroke(); } ctx.restore();
        for (const [x, y, r] of [[-56, -120, 42], [56, -126, 44], [0, -150, 54], [-30, -176, 36], [34, -180, 38], [0, -200, 30]]) E(ctx, x, y, r, r * 0.85, '#3E9E4E', 12701 + x + y, 4);
        for (const [x, y] of [[-44, -140], [40, -150], [-10, -176], [20, -130]]) E(ctx, x, y, 14, 6, '#FFFFFF', 12720 + x, 0);
        rwin(ctx, -16, -66, 9, lit, 12730); rwin(ctx, 18, -76, 8, lit, 12731);
        door(ctx, 0, 2, 22, 34, '#4A2E1E', 12732 + k);
        E(ctx, 40, -100, 10, 10, '#E0394F', 12733, 2.5);
        return { garland: [[-90, -120], [-40, -100], [40, -104], [90, -124]], sag: 6, top: 240 };
      },
      sail(ctx, t, k, lit) { // a sail-shaped seaside hotel with a round helipad on top
        shadowE(ctx, 60, 12800 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(-44, 2); ctx.lineTo(-44, -300); ctx.quadraticCurveTo(70, -220, 54, 2); ctx.closePath(); fillStroke(ctx, '#F4FAFF'); ctx.clip();
        ctx.strokeStyle = 'rgba(120,150,200,0.5)'; ctx.lineWidth = 2; for (let y = -280; y < 0; y += 22) { ctx.beginPath(); ctx.moveTo(-44, y); ctx.quadraticCurveTo(10, y + 6, 70, y + 26); ctx.stroke(); }
        for (let y = -270; y < -10; y += 22) for (let x = -34; x < 40; x += 16) if (U.hash(x, y, 12801) > 0.45) { ctx.fillStyle = lit ? '#FFD36E' : '#7E8FB8'; ctx.fillRect(x, y + (x + 34) * 0.25, 8, 8); }
        ctx.restore();
        R(ctx, -52, -310, 10, 314, 3, '#C9D3E6', 12802);
        const [hx, hy] = [-14, -300]; ctx.save(); ctx.beginPath(); ctx.ellipse(hx + 26, hy + 10, 30, 10, 0, 0, Math.PI * 2); fillStroke(ctx, '#3F6EAE', 3); ctx.restore();
        label(ctx, 'H', hx + 26, hy + 16, 16, '#FFFFFF');
        door(ctx, 0, 2, 26, 34, '#3F6EAE', 12803 + k);
        return { garland: [[-44, -40], [0, -30], [54, -10]], sag: 4, top: 350 };
      },
      avocado(ctx, t, k, lit) { // half an avocado standing up: dark green skin, pale green flesh, the stone for a round door
        shadowE(ctx, 56, 12900 + k);
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, -170); ctx.bezierCurveTo(40, -170, 44, -110, 60, -70); ctx.bezierCurveTo(78, -20, 40, 6, 0, 6); ctx.bezierCurveTo(-40, 6, -78, -20, -60, -70); ctx.bezierCurveTo(-44, -110, -40, -170, 0, -170); fillStroke(ctx, '#3A5A2A'); ctx.restore();
        ctx.save(); ctx.beginPath(); ctx.moveTo(0, -158); ctx.bezierCurveTo(32, -158, 34, -106, 48, -70); ctx.bezierCurveTo(62, -28, 32, -6, 0, -6); ctx.bezierCurveTo(-32, -6, -62, -28, -48, -70); ctx.bezierCurveTo(-34, -106, -32, -158, 0, -158); ctx.fillStyle = '#D9E87A'; ctx.fill(); ctx.restore();
        E(ctx, 0, -50, 30, 32, '#8A5A33', 12901 + k);
        ctx.save(); ctx.globalAlpha = 0.4; E(ctx, -10, -62, 9, 7, '#FFFFFF', 12902, 0); ctx.restore();
        door(ctx, 0, -20, 20, 30, lit ? '#FFD36E' : '#5A3A20', 12903 + k);
        rwin(ctx, -18, -112, 8, lit, 12904); rwin(ctx, 18, -112, 8, lit, 12905);
        return { garland: [[-56, -80], [-30, -130], [0, -150], [30, -130], [56, -80]], sag: 3, top: 195 };
      },
      car(ctx, t, k, lit) { // a car-house: rounded red body, big windows, a tree tied to the roof
        shadowE(ctx, 74, 13000 + k);
        for (const x of [-42, 42]) { E(ctx, x, -14, 18, 18, '#2A2320', 13001 + x); E(ctx, x, -14, 8, 8, '#BFC8D6', 13002 + x, 2); }
        ctx.save(); ctx.beginPath(); ctx.moveTo(-76, -18); ctx.lineTo(-76, -50); ctx.quadraticCurveTo(-74, -60, -56, -62); ctx.lineTo(-40, -96); ctx.quadraticCurveTo(-34, -104, -20, -104); ctx.lineTo(30, -104); ctx.quadraticCurveTo(42, -104, 50, -94); ctx.lineTo(64, -64); ctx.quadraticCurveTo(80, -60, 80, -44); ctx.lineTo(80, -18); ctx.closePath(); fillStroke(ctx, '#E0394F'); ctx.restore();
        win(ctx, [[-50, -64], [-36, -94], [-6, -94], [-6, -64]], lit, 13003, false);
        win(ctx, [[2, -64], [2, -94], [30, -94], [50, -64]], lit, 13004, false);
        R(ctx, -76, -40, 156, 6, 3, '#FFFFFF', 13005, 0);
        for (const x of [76, -72]) { if (lit && x > 0) glow(ctx, x + 6, -44, 24, '255,240,180', 0.7); E(ctx, x, -44, 5, 6, x > 0 ? '#FFF4C2' : '#FF4B4B', 13006 + x, 2); }
        line(ctx, [[-30, -106], [26, -106]], '#2A2D40', 3, 13008);
        ctx.save(); ctx.translate(-4, -108); ctx.rotate(-Math.PI / 2 + 0.1); tree(ctx, 0, 0, 0.42, 13009); ctx.restore();
        door(ctx, -20, -20, 14, 40, '#B8262E', 13010 + k);
        return { garland: [[-76, -50], [-40, -100], [40, -100], [78, -50]], sag: 3, top: 140 };
      },
      ordinary(ctx, t, k, lit) { return H.D.plain(ctx, t, k, lit, 4242); },
    };
  };
})();
