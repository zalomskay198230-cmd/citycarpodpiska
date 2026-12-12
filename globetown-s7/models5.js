// SERIES 5 HOUSES — the queue left from series 4, then the new orders.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels5(THREE, K, B, live) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, face, cottage, tower, crowns, group, shape3, cat, spin } = K;
  const flag = B._flag, flagPanel = B._flagPanel, lathe = B._lathe, flagTower = B._flagTower, wrap = B._wrap, flap = B._flap;
  const recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs, doll = B._doll;
  const PI = Math.PI;
  const gd = { metal: 0.3, rough: 0.35, glow: 0.18 };

  B._FLAGS.cu = (c, w, h) => { for (let q = 0; q < 5; q++) { c.fillStyle = q % 2 ? '#FFFFFF' : '#1F4FA8'; c.fillRect(0, q * h / 5, w, h / 5 + 1); }
    c.fillStyle = '#D8263D'; c.beginPath(); c.moveTo(0, 0); c.lineTo(w * 0.43, h / 2); c.lineTo(0, h); c.fill();
    c.fillStyle = '#FFFFFF'; c.beginPath(); for (let q = 0; q < 10; q++) { const a = -PI / 2 + q * PI / 5, r = q % 2 ? 6 : 15; c.lineTo(w * 0.15 + Math.cos(a) * r, h / 2 + Math.sin(a) * r); } c.fill(); };

  const santaHat = (p, x, y, z, s = 1, rz = -0.4) => { const h = group(); h.position.set(x, y, z); h.rotation.z = rz; h.scale.setScalar(s); p.add(h);
    cone(h, 0.9, 2.0, 0xD8263D, 0, 1.0, 0, { seg: 18 }); tor(h, 0.88, 0.22, 0xFFFFFF, 0, 0, 0, { rx: PI / 2 }); sph(h, 0.3, 0xFFFFFF, 0, 2.05, 0, { seg: 10 }); return h; };
  // a tower with a sign of its own on the roof
  const signCrown = (text, bg, fg) => (g, y) => { const s = group(); s.position.y = y; g.add(s); for (const x of [-1.2, 1.2]) cyl(s, 0.08, 0.08, 1.4, 0xC9CED8, x, 0.7, 0); plate(s, text, 0, 2.0, 0, 3.4, 1.5, bg, fg); };

  // ======================= the first house =======================
  B.goldFirScene = () => { const g = group(); // for @67mariam6767: a golden fir hung with garlands and baubles; Ded Moroz beside it, a sleigh with reindeer, kittens round the tree
    const f = group(); f.scale.setScalar(1.05); g.add(f); cyl(f, 0.45, 0.55, 1.0, 0x7A4E2A, 0, 0.5, 0);
    for (let q = 0; q < 6; q++) { const r = 2.3 - q * 0.33, y = 1.0 + q * 1.45; cone(f, r, 2.2, 0xFFC83A, 0, y + 1.1, 0, { seg: 12, flat: true, metal: 0.3, rough: 0.35, glow: 0.2 });
      for (let k = 0; k < 7; k++) { const a = k / 7 * 6.28 + q * 0.8; sph(f, 0.16, [0xD8263D, 0xFFFFFF, 0x6FB6FF, 0xFF8AD8][(k + q) % 4], Math.cos(a) * r * 0.8, y + 0.4, Math.sin(a) * r * 0.8, { metal: 0.5, seg: 10 }); } }
    bulbs(f, Array.from({ length: 56 }, (_, q) => { const t = q / 56, a = t * 6.28 * 5, r = 2.2 * (1 - t * 0.85); return [Math.cos(a) * r, 1.2 + t * 9.2, Math.sin(a) * r]; }), 0.09);
    crowns.star(0xFFF1A0)(f, 9.8); door(f, 0, 0, 2.05, 0.55, 0.95, 0x8A5A34); win(f, -0.9, 2.3, 1.75, 0.3, 0.3, -0.5); win(f, 0.9, 2.3, 1.75, 0.3, 0.3, 0.5);
    // Ded Moroz to the left
    const dm = group(); dm.position.set(-2.9, 0, 1.4); dm.scale.setScalar(0.42); g.add(dm);
    lathe(dm, [[0, 0], [1.8, 0], [1.6, 2.0], [1.1, 3.8], [0, 3.9]], 0xC8202E, 0, 0, 0, { seg: 20 }); tor(dm, 1.78, 0.22, 0xFFFFFF, 0, 0.1, 0, { rx: PI / 2 });
    sph(dm, 0.9, 0xFFE2CF, 0, 4.6, 0, { seg: 16 }); sph(dm, 0.85, 0xFFFFFF, 0, 4.0, 0.45, { s: [1, 1.2, 0.7], seg: 14 }); sph(dm, 0.95, 0xC8202E, 0, 4.9, -0.05, { half: true, seg: 16 }); tor(dm, 0.92, 0.2, 0xFFFFFF, 0, 4.95, 0, { rx: PI / 2 });
    for (const sd of [-1, 1]) sph(dm, 0.12, 0x1A1A22, sd * 0.32, 4.75, 0.82, { seg: 8 }); cyl(dm, 0.1, 0.1, 5.2, 0xDDE8F6, 1.7, 2.6, 0.5, { metal: 0.5 }); sph(dm, 0.35, 0xBFE6FF, 1.7, 5.3, 0.5, { glow: 1.2, seg: 10 });
    // the sleigh and two reindeer to the right
    const sl = group(); sl.position.set(2.6, 0, 1.6); sl.rotation.y = -0.6; sl.scale.setScalar(0.55); g.add(sl);
    box(sl, 1.6, 0.9, 2.4, 0xD8263D, 0, 0.9, 0, { r: 0.3 }); box(sl, 1.6, 1.2, 0.5, 0xD8263D, 0, 1.4, -1.0, { r: 0.2 }); for (const x of [-0.7, 0.7]) tor(sl, 1.3, 0.08, 0xFFD36E, x, 0.45, 0, { arc: PI * 0.6, ry: PI / 2, rz: PI * 0.7, metal: 0.6 });
    box(sl, 1.0, 0.7, 0.9, 0x2E8A4E, 0, 1.6, 0.2); box(sl, 0.6, 0.6, 0.6, 0x6FB6FF, 0.3, 2.2, 0.2);
    for (const z of [2.6, 4.3]) { const r = group(); r.position.set(0, 0, z); sl.add(r); sph(r, 0.7, 0x9A6A3A, 0, 1.6, 0, { s: [0.8, 0.8, 1.3], seg: 12 }); for (const [x, zz] of [[-0.3, -0.5], [0.3, -0.5], [-0.3, 0.5], [0.3, 0.5]]) cyl(r, 0.09, 0.09, 1.2, 0x6A4A2A, x, 0.6, zz);
      sph(r, 0.4, 0x9A6A3A, 0, 2.4, 0.9, { seg: 10 }); sph(r, 0.1, z > 3 ? 0xFF2030 : 0x1A1A22, 0, 2.35, 1.3, { seg: 6, glow: z > 3 ? 1.5 : 0 });
      for (const sd of [-1, 1]) { cyl(r, 0.05, 0.05, 0.7, 0xE8D8B8, sd * 0.25, 2.95, 0.8, { rz: sd * 0.4 }); cyl(r, 0.04, 0.04, 0.4, 0xE8D8B8, sd * 0.4, 3.2, 0.8, { rz: -sd * 0.6 }); } }
    // kittens all round the tree
    const kc = [[0xFF9A3A, 0xFFE6C8], [0xFAFBFF, 0xFFFFFF], [0x5A5E6A, 0xD8DCE6], [0x2A2A30, 0xFFFFFF], [0xE8C890, 0xFFF4E0]];
    [[-1.6, 2.6, 0.3], [1.3, 2.7, -0.3], [-2.5, -1.3, 0.9], [2.5, -1.4, -0.9], [0, -2.7, PI]].forEach(([x, z, ry], q) => { const c = cat(kc[q][0], kc[q][1], 0.2, q === 0 ? 0xC86A1A : null); c.g.position.set(x, 0, z); c.g.rotation.y = ry; g.add(c.g); });
    for (const [x, z, c] of [[-1.0, 2.0, 0x6FB6FF], [1.0, 2.1, 0xFF8AD8], [0.2, 2.5, 0x7CE38B]]) { box(g, 0.6, 0.5, 0.6, c, x, 0.25, z); box(g, 0.64, 0.12, 0.64, 0xFFD36E, x, 0.4, z); }
    return { g, top: 12.8 }; };

  // ======================= the queue from series 4 =======================
  B.vikhorkov = () => { const m = cottage(0xDCE8F6, 0x3A5A9A, { flowers: 0xFF5A6E }); const g = m.g; // "the house of Igor Vikhorkov": a house with his name on a sign over the door
    const s = group(); s.position.set(0, 0, 2.2); g.add(s); for (const x of [-1.5, 1.5]) cyl(s, 0.07, 0.07, 3.6, 0x5A3A28, x, 1.8, 0); plate(s, 'Дом Игоря Вихорькова', 0, 3.1, 0.05, 3.4, 0.75, '#FFF6E0', '#3A2A1A', 'bold 40px Caveat');
    m.top = 5.0; return m; };
  B.prettyMint = () => { const m = cottage(0xC8F0E0, 0xFF8AA8, { flowers: 0xFFD36E, door: 0xFFFFFF }); const g = m.g; // a pretty mint house with a heart over the door and a little fence
    K.heart(g, 0, 3.35, 1.8, 0.28, 0xFF5A8A, 0.15, { glow: 0.6 }); for (let q = 0; q < 9; q++) box(g, 0.12, 0.55, 0.06, 0xFFFFFF, -2.2 + q * 0.55, 0.28, 2.4); box(g, 4.6, 0.08, 0.05, 0xFFFFFF, 0, 0.42, 2.4);
    return m; };
  B.mosqueNamed = () => { const m = B.mosque(0x3AA0E8, 0xFFFFFF, 2); plate(m.g, 'Космосбеков', 0, 0.75, 2.0, 2.6, 0.55, '#1F5AA8', '#FFFFFF'); return m; };
  B.pagoda = () => { const g = group(); const red = 0xC8302A, rf = 0x2A3A4A; // a Japanese temple: a five-storey pagoda with upturned roofs, a red torii gate in front
    box(g, 3.4, 0.4, 3.4, 0xD8D0C0, 0, 0.2, 0);
    for (let q = 0; q < 5; q++) { const w = 2.6 - q * 0.35, y = 0.4 + q * 1.6; box(g, w, 1.2, w, red, 0, y + 0.6, 0); const r = cyl(g, 0.3, (w + 1.2) * 0.72, 0.45, rf, 0, y + 1.42, 0, { seg: 4, ry: PI / 4 });
      for (const [x, z] of [[1, 1], [-1, 1], [1, -1], [-1, -1]]) cone(g, 0.1, 0.4, rf, x * (w / 2 + 0.55), y + 1.4, z * (w / 2 + 0.55), { rx: z * 0.7, rz: -x * 0.7, seg: 6 }); if (q > 0) for (const sd of [-1, 1]) win(g, sd * w * 0.25, y + 0.6, w / 2 + 0.02, 0.3, 0.4); }
    cyl(g, 0.06, 0.06, 2.2, 0xFFD36E, 0, 9.5, 0, { metal: 0.6 }); for (let q = 0; q < 5; q++) tor(g, 0.18, 0.04, 0xFFD36E, 0, 8.8 + q * 0.3, 0, { rx: PI / 2, metal: 0.6 });
    door(g, 0, 0.4, 1.31, 0.7, 1.0, 0x5A2A1A); const t = group(); t.position.set(0, 0, 2.3); g.add(t); for (const x of [-1.2, 1.2]) cyl(t, 0.12, 0.14, 2.2, red, x, 1.1, 0); box(t, 3.2, 0.2, 0.25, red, 0, 2.3, 0); box(t, 2.6, 0.14, 0.2, red, 0, 1.85, 0);
    for (const x of [-1.6, 1.6]) { sph(g, 0.5, 0xFFB8D8, x, 1.5, -1.6, { seg: 10 }); cyl(g, 0.07, 0.09, 1.2, 0x5A3A28, x, 0.6, -1.6); }
    return { g, top: 10.8 }; };
  B.khata = () => { const g = group(); // just a cosy hut: whitewashed walls, a thatched roof, blue shutters, a painted flower border, sunflowers
    box(g, 3.8, 2.3, 3.0, 0xFFFDF4, 0, 1.15, 0, { r: 0.2 }); box(g, 3.9, 0.3, 3.1, 0x3A6AC8, 0, 0.15, 0);
    cone(g, 3.0, 2.3, 0xD8A850, 0, 3.4, 0, { seg: 4, ry: PI / 4, s: [1.0, 1, 0.82], rough: 1 });
    for (const x of [-1.15, 1.15]) { win(g, x, 1.35, 1.52, 0.6, 0.6); for (const sd of [-1, 1]) box(g, 0.28, 0.7, 0.05, 0x3A6AC8, x + sd * 0.46, 1.35, 1.54); }
    for (let q = 0; q < 14; q++) sph(g, 0.08, [0xD8263D, 0xFFD36E, 0x3A6AC8][q % 3], -1.75 + q * 0.27, 2.05, 1.52, { seg: 6 });
    door(g, 0, 0.3, 1.52, 0.75, 1.3, 0x8A5A34); for (const x of [-2.3, 2.3]) { cyl(g, 0.05, 0.05, 1.6, 0x4A8A3A, x, 0.8, 1.6); cyl(g, 0.34, 0.34, 0.08, 0xFFC83A, x, 1.65, 1.68, { rx: PI / 2 - 0.3, seg: 14 }); cyl(g, 0.16, 0.16, 0.1, 0x5A3A1A, x, 1.65, 1.73, { rx: PI / 2 - 0.3, seg: 10 }); }
    bulbs(g, Array.from({ length: 11 }, (_, q) => [-1.75 + q * 0.35, 2.3, 1.62]), 0.08);
    return { g, top: 5.0 }; };

  // ======================= new orders =======================
  B.train = () => { const g = group(); const c = group(); c.rotation.y = PI / 2 + 0.45; g.add(c); // a little steam train: a green engine and two carriages on rails
    for (const x of [-0.55, 0.55]) box(c, 0.1, 0.1, 7.2, 0x8A8E9A, x, 0.05, 0, { metal: 0.6 }); for (let q = 0; q < 12; q++) box(c, 1.6, 0.06, 0.25, 0x6A4A2A, 0, 0.02, -3.3 + q * 0.6);
    const eng = group(); eng.position.z = 2.0; c.add(eng); cyl(eng, 0.62, 0.62, 2.0, 0x2E8A4E, 0, 1.15, 0.3, { rx: PI / 2 }); box(eng, 1.4, 1.6, 1.1, 0x2E8A4E, 0, 1.4, -0.9); box(eng, 1.5, 0.15, 1.3, 0x1A1A22, 0, 2.25, -0.9);
    cyl(eng, 0.18, 0.26, 0.9, 0x1A1A22, 0, 2.1, 0.9); cyl(eng, 0.64, 0.64, 0.1, 0xFFD36E, 0, 1.15, 1.32, { rx: PI / 2, metal: 0.6 }); sph(eng, 0.16, 0xFFF4C0, 0, 1.4, 1.37, { glow: 2.4, seg: 8 }); win(eng, 0.71, 1.75, -0.9, 0.4, 0.4, PI / 2); win(eng, -0.71, 1.75, -0.9, 0.4, 0.4, -PI / 2);
    cone(eng, 0.5, 0.5, 0x8A8E9A, 0, 0.35, 1.5, { rx: PI / 2 + 0.6, seg: 4 }); for (const z of [0.6, -0.2, -1.0]) for (const x of [-0.7, 0.7]) cyl(eng, 0.36, 0.36, 0.12, 0xD8263D, x, 0.4, z, { rz: PI / 2 });
    puffs(eng, [[0, 3.0, 1.0, 0.35], [0.2, 3.5, 0.8, 0.45], [-0.1, 4.1, 0.5, 0.55]], 0xFFFFFF);
    for (const [z, col] of [[-0.6, 0xD8263D], [-2.8, 0x3A6AC8]]) { const w = group(); w.position.z = z; c.add(w); box(w, 1.4, 1.3, 2.0, col, 0, 1.15, 0, { r: 0.12 }); box(w, 1.55, 0.14, 2.1, 0xFFFFFF, 0, 1.87, 0); for (const zz of [-0.5, 0.5]) for (const x of [-0.71, 0.71]) win(w, x, 1.3, zz, 0.35, 0.4, x > 0 ? PI / 2 : -PI / 2); for (const zz of [-0.6, 0.6]) for (const x of [-0.7, 0.7]) cyl(w, 0.26, 0.26, 0.1, 0x1A1A22, x, 0.32, zz, { rz: PI / 2 }); }
    door(c, 0, 0.5, -3.81, 0.5, 0.9, 0xFFFFFF, PI); return { g, top: 4.5 }; };
  B.wizardBoy = () => { const m = doll({ dress: 0x2A2A34, skin: 0xFFE2CF, sleeve: 0x2A2A34, door: 0x8A1A22, s: 1.0 }); const f = m.f; // a young wizard: a black robe, a red-and-gold scarf, round glasses, a scar, a wand with a glowing tip
    sph(f, 1.06, 0x2A1A14, 0, 5.7, -0.1, { seg: 22, s: [1, 0.95, 1] }); for (let q = 0; q < 5; q++) cone(f, 0.22, 0.6, 0x2A1A14, -0.6 + q * 0.3, 6.35, 0.6, { rx: 0.9, seg: 6 });
    for (const sd of [-1, 1]) tor(f, 0.24, 0.04, 0x1A1A22, sd * 0.42, 5.5, 0.97, {}); box(f, 0.22, 0.04, 0.04, 0x1A1A22, 0, 5.52, 0.98); box(f, 0.06, 0.3, 0.03, 0xD8463A, 0.35, 6.05, 0.92, { rz: 0.5 });
    for (let q = 0; q < 4; q++) tor(f, 0.62, 0.17, q % 2 ? 0xFFC83A : 0x8A1A22, 0, 4.5 + q * 0.14, 0, { rx: PI / 2 });
    for (let q = 0; q < 5; q++) box(f, 0.4, 0.25, 0.12, q % 2 ? 0xFFC83A : 0x8A1A22, 0.45, 4.2 - q * 0.25, 0.85);
    cyl(f, 0.05, 0.06, 1.4, 0x6A4A2A, 2.0, 3.1, 0.6, { rz: -0.6 }); sph(f, 0.14, 0xEAF4FF, 2.6, 3.55, 0.6, { glow: 3, seg: 8 });
    const sp = group(); sp.position.set(2.6, 3.55, 0.6); f.add(sp); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; sph(sp, 0.06, 0xFFF4C0, Math.cos(a) * 0.4, Math.sin(a) * 0.4, 0, { glow: 2.5, seg: 6 }); } spin(sp, 1.5, 'z');
    m.top = 7.4; return m; };
  B.tower3000 = () => flagTower(0x3AC8E8, 32, '3000', 'kg');
  B.flyingHouse = () => { const g = group(); // a flying house: a cottage on a little cloud, lifted by a bunch of balloons, bobbing up and down
    const fl = group(); g.add(fl); puffs(fl, [[0, 1.0, 0, 1.3], [-1.4, 1.0, 0.2, 1.0], [1.4, 1.0, 0.1, 1.05], [0, 0.9, 1.1, 0.9], [0, 0.9, -1.1, 0.9]], 0xFFFFFF);
    const h = cottage(0xFFE0B8, 0x5AA8E0, { flowers: 0xFF5A6E }); h.g.scale.setScalar(0.75); h.g.position.y = 1.8; fl.add(h.g);
    for (let q = 0; q < 12; q++) { const a = q * 2.4, r = 0.4 + (q % 3) * 0.45, y = 7.0 + (q % 4) * 0.55; cyl(fl, 0.012, 0.012, y - 4.6, 0xFFFFFF, Math.cos(a) * r * 0.4, (y + 4.6) / 2, Math.sin(a) * r * 0.4 - 0.4); sph(fl, 0.42, [0xFF5A6E, 0xFFD36E, 0x6FB6FF, 0x7CE38B, 0xFF8AD8, 0xB48AF2][q % 6], Math.cos(a) * r, y, Math.sin(a) * r - 0.4, { s: [1, 1.15, 1], seg: 14, rough: 0.4 }); }
    flap(fl, 'z', 0.05, 1.3, 0); return { g, top: 9.8 }; };
  B.turtleGiant = () => { const g = group(); // the biggest house: a giant turtle with a towering shell, its head held high and a beacon on top, so it can be seen from everywhere
    const sh = sph(g, 2.6, 0x4A8A4A, 0, 0.6, -0.3, { half: true, s: [1, 4.2, 1.05], seg: 32 }); tor(g, 2.58, 0.3, 0xC8B070, 0, 0.6, -0.3, { rx: PI / 2, s: [1, 1.05, 1] });
    for (let r = 0; r < 5; r++) for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28 + r * 0.5, y = 1.6 + r * 2.0, rr = 2.6 * Math.sqrt(Math.max(0.05, 1 - Math.pow((y - 0.6) / 10.9, 2))); cyl(g, 0.55, 0.62, 0.14, 0x2E6A3A, Math.cos(a) * rr, y, Math.sin(a) * rr * 1.05 - 0.3, { seg: 6, rx: Math.sin(a) * PI / 2, rz: -Math.cos(a) * PI / 2 }); }
    cap(g, 0.7, 4.5, 0x8AC86A, 0, 4.0, 2.3, { rx: -0.25 }); sph(g, 1.25, 0x8AC86A, 0, 7.0, 3.0, { s: [1, 0.9, 1.15], seg: 20 });
    for (const sd of [-1, 1]) { sph(g, 0.24, 0x1A1A22, sd * 0.6, 7.3, 4.05, { seg: 10 }); sph(g, 0.08, 0xFFFFFF, sd * 0.6 + 0.07, 7.38, 4.25, { seg: 6 }); } tor(g, 0.35, 0.05, 0x1A1A22, 0, 6.8, 4.25, { arc: PI, rz: PI });
    for (const [x, z] of [[2.3, 1.6], [-2.3, 1.6], [2.2, -2.2], [-2.2, -2.2]]) sph(g, 0.75, 0x8AC86A, x, 0.35, z, { s: [1.2, 0.5, 0.9], seg: 12 });
    cyl(g, 0.25, 0.35, 1.2, 0xFFFFFF, 0, 11.9, -0.3); const bc = sph(g, 0.55, 0xFFF4C0, 0, 12.9, -0.3, { glow: 3, seg: 14 }); const bm = group(); bm.position.set(0, 12.9, -0.3); g.add(bm); box(bm, 6.0, 0.12, 0.12, 0xFFF4C0, 0, 0, 0, { glow: 2, transparent: 0.6 }); spin(bm, 1.2);
    for (let y = 2.2; y < 10; y += 2.0) win(g, 0, y, 2.62 * Math.sqrt(Math.max(0.05, 1 - Math.pow((y - 0.6) / 10.9, 2))) * 1.05 - 0.3 + 0.03, 0.45, 0.55);
    door(g, 0, 0.6, 2.4, 0.7, 1.1, 0x5A3A1A); return { g, top: 13.8 }; };
  B.police = () => { const g = group(); // a police station: a blue-and-white building, the sign "ПОЛИЦИЯ", a flashing light, a patrol car at the door
    box(g, 4.4, 3.4, 3.2, 0xF2F4FA, 0, 1.7, 0); box(g, 4.5, 0.6, 3.3, 0x2F5AC8, 0, 3.6, 0); box(g, 4.5, 0.25, 3.3, 0x2F5AC8, 0, 0.6, 0); plate(g, 'ПОЛИЦИЯ', 0, 3.6, 1.66, 3.0, 0.5, '#2F5AC8', '#FFFFFF');
    for (const x of [-1.5, -0.5, 0.5, 1.5]) win(g, x, 2.5, 1.61, 0.5, 0.5); door(g, 0, 0, 1.61, 1.0, 1.6, 0x2F5AC8);
    const l = sph(g, 0.3, 0x3A7AFF, -0.5, 4.15, 0, { glow: 2.5, seg: 10 }); const l2 = sph(g, 0.3, 0xFF3030, 0.5, 4.15, 0, { glow: 2.5, seg: 10 }); live.pulse.push({ o: l, amp: 0.3, speed: 6, ph: 0 }); live.pulse.push({ o: l2, amp: 0.3, speed: 6, ph: PI });
    const c = group(); c.position.set(1.5, 0, 2.6); c.rotation.y = PI / 2; c.scale.setScalar(0.6); g.add(c); box(c, 3.6, 0.9, 1.7, 0xFFFFFF, 0, 0.75, 0, { r: 0.25 }); box(c, 1.9, 0.7, 1.6, 0xFFFFFF, -0.2, 1.5, 0, { r: 0.2 }); box(c, 3.62, 0.3, 1.72, 0x2F5AC8, 0, 0.75, 0);
    box(c, 0.5, 0.2, 0.3, 0x3A7AFF, -0.45, 1.95, 0, { glow: 2 }); box(c, 0.5, 0.2, 0.3, 0xFF3030, 0.05, 1.95, 0, { glow: 2 }); for (const [x, z] of [[-1.1, 0.85], [1.1, 0.85], [-1.1, -0.85], [1.1, -0.85]]) cyl(c, 0.38, 0.38, 0.25, 0x1A1A22, x, 0.38, z, { rx: PI / 2 });
    return { g, top: 5.0 }; };
  B.firBig = () => wrap(B.firGiant(), 1.55);
  B.goldCastleKZ = () => { const m = recolor(B._castle(0xFFE6A0, 0xFFC83A, 0xE8A020, 1.25), {}); m.g.traverse((o) => { if (o.isMesh && o.material.color && [0xFFE6A0, 0xFFC83A, 0xE8A020].includes(o.material.color.getHex())) { o.material = o.material.clone(); o.material.metalness = 0.3; o.material.roughness = 0.35; o.material.emissive.setHex(0xFFC040); o.material.emissiveIntensity = 0.15; } });
    flag(m.g, 'kz', 0, m.top - 0.2, 0, 2.2, 1.45, 3.0); m.top += 3.2; return m; };
  B.haunted = () => { const g = group(); const w = 0x4A3A5E, r = 0x2A2234, gw = 0x9AFF8A; // a giant cursed house: a crooked dark mansion, green-glowing windows, ghosts circling, bats, a dead tree
    box(g, 4.2, 4.2, 3.4, w, 0, 2.1, 0, { rz: 0.03 }); box(g, 2.6, 3.0, 2.6, w, -0.6, 5.6, -0.2, { rz: -0.06 }); box(g, 1.3, 3.0, 1.3, w, 1.4, 6.3, -0.5, { rz: 0.08 });
    cone(g, 3.4, 2.2, r, 0, 5.3, 0, { seg: 4, ry: PI / 4, s: [1, 1, 0.82] }); cone(g, 2.2, 2.6, r, -0.65, 8.4, -0.2, { seg: 4, ry: PI / 4 }); cone(g, 1.1, 3.0, r, 1.45, 9.3, -0.5, { seg: 4, ry: PI / 4, rz: 0.1 });
    const gm = M(gw, { glow: 1.6 }); for (const [x, y] of [[-1.3, 1.6], [1.3, 1.6], [-1.3, 3.1], [1.3, 3.1], [-1.1, 5.6], [-0.1, 5.6], [1.4, 6.7]]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.65, 0.08), gm); m.position.set(x, y, x > 1.2 && y > 6 ? 0.18 : y > 5 ? 1.12 : 1.72); g.add(m); }
    door(g, 0, 0, 1.72, 0.9, 1.6, 0x2A1A14); sph(g, 0.35, 0xFFE24A, 0, 7.5, 1.12, { glow: 1.4, seg: 10 });
    const gh = group(); gh.position.y = 4.5; g.add(gh); for (let q = 0; q < 3; q++) { const a = q / 3 * 6.28; const p = group(); p.position.set(Math.cos(a) * 3.3, q * 0.8, Math.sin(a) * 3.3); gh.add(p); sph(p, 0.5, 0xFFFFFF, 0, 0.3, 0, { seg: 14, transparent: 0.85 }); cone(p, 0.5, 0.9, 0xFFFFFF, 0, -0.35, 0, { rx: PI, seg: 14, transparent: 0.85 }); for (const sd of [-1, 1]) sph(p, 0.08, 0x1A1A22, sd * 0.17, 0.4, 0.45, { seg: 6 }); sph(p, 0.1, 0x1A1A22, 0, 0.15, 0.47, { seg: 6 }); } spin(gh, 0.7);
    for (let q = 0; q < 4; q++) { const b = group(); b.position.set(-2 + q * 1.4, 9 + (q % 2) * 0.8, 1.0); g.add(b); sph(b, 0.15, 0x1A1A22, 0, 0, 0, { seg: 8 }); for (const sd of [-1, 1]) cone(b, 0.18, 0.5, 0x1A1A22, sd * 0.3, 0, 0, { rz: sd * PI / 2, seg: 3 }); }
    const tr = group(); tr.position.set(-2.4, 0, 2.0); g.add(tr); cyl(tr, 0.12, 0.2, 2.4, 0x3A2A22, 0, 1.2, 0); cyl(tr, 0.06, 0.1, 1.0, 0x3A2A22, 0.35, 2.2, 0, { rz: -0.8 }); cyl(tr, 0.05, 0.08, 0.9, 0x3A2A22, -0.3, 2.0, 0, { rz: 0.9 });
    return { g, top: 11.0 }; };
  B.cubaHouse = () => { const g = group(); // Cuba: a turquoise Havana colonial house with arches and balconies, the Cuban flag, a pink retro car at the door
    box(g, 4.0, 4.4, 3.0, 0x3AC8C0, 0, 2.2, -0.2); box(g, 4.2, 0.35, 3.2, 0xFFF4E0, 0, 4.55, -0.2); box(g, 4.2, 0.25, 3.2, 0xFFF4E0, 0, 2.2, -0.2);
    for (const x of [-1.3, 0, 1.3]) { win(g, x, 3.3, 1.31, 0.6, 1.0); box(g, 0.9, 0.08, 0.4, 0xFFF4E0, x, 2.75, 1.5); for (let q = 0; q < 4; q++) cyl(g, 0.025, 0.025, 0.5, 0x1A1A22, x - 0.35 + q * 0.23, 3.0, 1.68); box(g, 0.9, 0.04, 0.04, 0x1A1A22, x, 3.25, 1.68); }
    for (const x of [-1.3, 1.3]) win(g, x, 1.1, 1.31, 0.6, 1.0); door(g, 0, 0, 1.31, 0.8, 1.6, 0xFFC83A); flag(g, 'cu', -1.6, 4.7, -0.5, 1.8, 1.15, 2.2);
    const c = group(); c.position.set(1.6, 0, 2.3); c.rotation.y = 0.3; c.scale.setScalar(0.55); g.add(c); box(c, 3.8, 0.8, 1.7, 0xFF8AB8, 0, 0.75, 0, { r: 0.35 }); box(c, 1.8, 0.65, 1.55, 0xFFFFFF, -0.3, 1.45, 0, { r: 0.25 }); box(c, 3.9, 0.16, 1.75, 0xE8EEF6, 0, 0.45, 0, { metal: 0.7 });
    for (const [x, z] of [[-1.2, 0.85], [1.2, 0.85], [-1.2, -0.85], [1.2, -0.85]]) cyl(c, 0.38, 0.38, 0.25, 0x1A1A22, x, 0.38, z, { rx: PI / 2 });
    for (const x of [-1.6, 1.6]) { cyl(g, 0.12, 0.16, 3.0, 0x8A6A4A, x * 1.45, 1.5, -1.6); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28; box(g, 1.2, 0.06, 0.3, 0x3EA84A, x * 1.45 + Math.cos(a) * 0.5, 3.0, -1.6 + Math.sin(a) * 0.5, { ry: -a, rz: -0.4 }); } }
    return { g, top: 6.0 }; };
  B.firDressed = () => { const m = B.firGiant(); const g = m.g; // a dressed-up fir: extra garlands, a ribbon spiral and a ring of presents underneath
    for (let q = 0; q < 40; q++) { const t = q / 40, a = -t * 6.28 * 4 + 1, r = 2.5 * (1 - t * 0.85); sph(g, 0.14, 0xFFD36E, Math.cos(a) * r, 1.8 + t * 10, Math.sin(a) * r, { metal: 0.4, seg: 6 }); }
    for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28 + 0.4; box(g, 0.7, 0.6, 0.7, [0xFF5A8A, 0x6FB6FF, 0xFFD36E, 0x7CE38B][q % 4], Math.cos(a) * 2.75, 0.3, Math.sin(a) * 2.75, { ry: a }); }
    return m; };
  B.stadiumMay = () => { const g = group(); // the biggest stadium in the world: a white oval bowl under a scalloped roof of sixteen arches
    cyl(g, 2.6, 2.75, 1.6, 0xF2F4FA, 0, 0.8, 0, { seg: 40, s: [1, 1, 0.85] }); cyl(g, 2.1, 2.1, 0.1, 0x4AA84A, 0, 1.0, 0, { seg: 40, s: [1, 1, 0.85] }); tor(g, 1.5, 0.06, 0xC8402A, 0, 1.07, 0, { rx: PI / 2, s: [1, 0.75, 1] });
    for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; const p = group(); p.position.set(Math.cos(a) * 2.55, 1.55, Math.sin(a) * 2.55 * 0.85); p.rotation.y = -a + PI / 2; g.add(p); tor(p, 0.55, 0.12, 0xFFFFFF, 0, 0, 0, { arc: PI }); }
    for (let q = 0; q < 24; q++) { const a = q / 24 * 6.28; win(g, Math.cos(a) * 2.68, 0.7, Math.sin(a) * 2.68 * 0.85, 0.22, 0.35, -a + PI / 2); }
    bulbs(g, Array.from({ length: 32 }, (_, q) => { const a = q / 32 * 6.28; return [Math.cos(a) * 2.62, 2.15, Math.sin(a) * 2.62 * 0.85]; }), 0.09);
    for (const x of [-1.6, 1.6]) { cyl(g, 0.06, 0.06, 3.4, 0xC9CED8, x, 2.6, -1.6); box(g, 0.8, 0.4, 0.15, 0xFFFFFF, x, 4.3, -1.6, { glow: 1.5 }); }
    door(g, 0, 0, 2.38, 0.6, 0.85, 0x3A6AC8); return { g, top: 5.2 }; };
  B.iceCreamUp = () => { const g = group(); // an upside-down ice cream: the strawberry scoop sits on the ground, the waffle cone points to the sky
    sph(g, 2.0, 0xFFA8C8, 0, 1.7, 0, { seg: 28, s: [1, 0.85, 1] }); for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; sph(g, 0.45, 0xFFA8C8, Math.cos(a) * 1.85, 0.35, Math.sin(a) * 1.85, { seg: 10 }); }
    cone(g, 1.75, 6.1, 0xE8B060, 0, 5.95, 0, { seg: 24 }); for (let q = 0; q < 6; q++) tor(g, 1.7 - q * 0.27, 0.05, 0xC88A3A, 0, 3.0 + q * 0.95, 0, { rx: PI / 2 });
    for (let q = 0; q < 18; q++) { const a = q * 2.3, y = 1.2 + (q % 5) * 0.4; box(g, 0.25, 0.08, 0.08, [0xFFFFFF, 0x6FB6FF, 0xFFD36E, 0x7CE38B][q % 4], Math.cos(a) * 1.95, y, Math.sin(a) * 1.95, { ry: a, rz: 0.7 }); }
    sph(g, 0.35, 0xD8263D, 0, 9.0, 0, { seg: 12 }); door(g, 0, 0.0, 1.8, 0.7, 1.05, 0xFF6FA0); win(g, -1.1, 1.9, 1.55, 0.36, 0.36, -0.6); win(g, 1.1, 1.9, 1.55, 0.36, 0.36, 0.6);
    for (let y = 3.6; y < 7; y += 1.3) win(g, 0, y, 1.6 * (9 - y) / 6.1 + 0.05, 0.3, 0.4);
    return { g, top: 9.5 }; };
  B.hotdog = () => { const g = group(); // a hot dog house: a long bun with a sausage, mustard zig-zag and ketchup
    const b = group(); b.rotation.y = 0.35; g.add(b);
    cap(b, 1.35, 3.2, 0xE8B070, 0, 1.3, 0, { rz: PI / 2 }); box(b, 5.6, 0.6, 1.6, 0xF4D8A8, 0, 2.1, 0, { r: 0.3 }); cap(b, 0.8, 4.4, 0xC8503A, 0, 2.35, 0, { rz: PI / 2 });
    for (let q = 0; q < 12; q++) box(b, 0.5, 0.1, 0.1, 0xFFD32A, -2.4 + q * 0.43, 3.15, q % 2 ? 0.15 : -0.15, { ry: q % 2 ? 0.8 : -0.8 }); for (let q = 0; q < 7; q++) sph(b, 0.12, 0xD8263D, -1.8 + q * 0.6, 3.12, 0.3, { seg: 8 });
    door(b, 0, 0.1, 1.38, 0.6, 1.0, 0x8A5A34); for (const x of [-1.6, 1.6]) win(b, x, 1.3, 1.3, 0.4, 0.4);
    return { g, top: 3.8 }; };
  B.belle = () => { const m = doll({ dress: 0xFFD03A, skin: 0xF8D8BC, sleeve: 0xFFD03A, glove: 0xFFE68A, door: 0xC8963A, s: 0.88, body: [[0, 0], [2.5, 0], [2.4, 0.5], [1.9, 2.0], [1.2, 3.6], [0.9, 4.4], [0, 4.45]] }); const f = m.f; // a fairy-tale princess in a golden ball gown, brown hair in a bun, and a rose under a glass dome
    for (let q = 0; q < 3; q++) tor(f, 2.35 - q * 0.55, 0.1, 0xFFE68A, 0, 0.6 + q * 1.0, 0, { rx: PI / 2 }); sph(f, 1.06, 0x6A3A1A, 0, 5.65, -0.15, { seg: 24 }); sph(f, 0.5, 0x6A3A1A, 0, 6.2, -0.75, { seg: 14 }); cap(f, 0.35, 2.0, 0x6A3A1A, 0, 4.3, -0.95);
    const r = group(); r.position.set(2.7, 0, 1.2); f.add(r); cyl(r, 0.45, 0.55, 0.9, 0xC8963A, 0, 0.45, 0); sph(r, 0.5, 0xDDF0FF, 0, 1.3, 0, { seg: 14, transparent: 0.45, s: [1, 1.4, 1] }); cyl(r, 0.03, 0.03, 0.6, 0x3A8A3A, 0, 1.2, 0); sph(r, 0.16, 0xE8203A, 0, 1.55, 0, { seg: 10, glow: 0.4 });
    m.top = 7.2 * 0.84; return m; };
  B.smiley = () => { const g = group(); // a big smiley face: a yellow ball grinning, on a little round porch
    cyl(g, 2.3, 2.4, 0.3, 0xFFFFFF, 0, 0.15, 0, { seg: 32 }); sph(g, 2.4, 0xFFD32A, 0, 2.7, 0, { seg: 32 });
    for (const sd of [-1, 1]) sph(g, 0.3, 0x3A2A1A, sd * 0.8, 3.4, 2.15, { s: [0.8, 1.3, 0.5], seg: 12 }); tor(g, 1.1, 0.14, 0x3A2A1A, 0, 2.75, 1.95, { arc: PI, rz: PI, rx: -0.45 });
    for (const sd of [-1, 1]) sph(g, 0.35, 0xFF9A7A, sd * 1.55, 2.6, 1.7, { s: [1, 0.6, 0.4], seg: 10 });
    door(g, 0, 0.3, 2.3, 0.7, 1.0, 0xE8A020, 0, -0.35); win(g, -1.75, 1.6, 1.45, 0.35, 0.35, -0.85); win(g, 1.75, 1.6, 1.45, 0.35, 0.35, 0.85);
    return { g, top: 5.4 }; };
  B.tower67m = () => tower(0xFF8A3A, 45, '67000000', signCrown('67', '#1A1D44', '#FFD36E'));
  B.waterHouse = () => { const g = group(); // a water house: a round blue house with a fountain on the roof, water drops rising and falling, a pool round it
    cyl(g, 2.5, 2.6, 0.3, 0x6FC8F0, 0, 0.15, 0, { seg: 32, transparent: 0.85 }); cyl(g, 1.9, 2.0, 3.2, 0xBFE6FF, 0, 1.6, 0, { seg: 28 }); sph(g, 1.95, 0x3A9AE8, 0, 3.2, 0, { half: true, seg: 28 });
    cyl(g, 0.15, 0.2, 1.2, 0xFFFFFF, 0, 5.4, 0); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; tor(g, 0.45, 0.06, 0x8AD8FF, Math.cos(a) * 0.45, 6.0, Math.sin(a) * 0.45, { arc: PI, ry: -a, glow: 0.4, transparent: 0.8 }); }
    const dr = group(); g.add(dr); for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; const d = sph(dr, 0.16, 0x5AB8FF, Math.cos(a) * 2.6, 3.0 + (q % 3) * 1.2, Math.sin(a) * 2.6, { seg: 10, glow: 0.3, s: [1, 1.4, 1] }); } spin(dr, 0.5);
    for (let y = 1.0; y < 3; y += 1.2) for (const a of [0.0, -0.8, 0.8]) win(g, Math.sin(a) * 2.0, y, Math.cos(a) * 2.0, 0.4, 0.5, a); door(g, 0, 0.3, 1.98, 0.7, 1.1, 0x3A6AC8);
    return { g, top: 7.0 }; };
  B.burjKG = () => { const m = B.burj(); flag(m.g, 'kg', 0.1, m.top - 0.6, 0, 2.6, 1.7, 3.4); m.top += 3.0; return m; };
  B.gojo = () => { const m = doll({ dress: 0x1E2240, skin: 0xFFE2CF, sleeve: 0x1E2240, door: 0x3A3E6A, s: 1.05, body: [[0, 0], [1.6, 0], [1.6, 2.4], [1.7, 3.8], [1.0, 4.4], [0, 4.45]] }); const f = m.f; // a sorcerer in a dark navy high-collared uniform, spiky white hair, a black blindfold over the eyes
    cyl(f, 0.75, 0.8, 0.9, 0x1E2240, 0, 4.6, 0, { seg: 20 }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; cone(f, 0.3, 1.0, 0xF4F6FF, Math.cos(a) * 0.65, 6.3, Math.sin(a) * 0.6 - 0.1, { rx: Math.sin(a) * 0.8, rz: -Math.cos(a) * 0.8, seg: 6 }); } sph(f, 1.06, 0xF4F6FF, 0, 5.75, -0.15, { half: true, seg: 22 });
    box(f, 2.1, 0.4, 0.2, 0x111116, 0, 5.55, 0.88, { r: 0.08 }); for (let q = 0; q < 3; q++) sph(f, 0.08, 0xFFD36E, 0, 1.2 + q * 0.9, 1.65, { seg: 6, metal: 0.6 });
    const o = sph(f, 0.32, 0x7A3AFF, 2.0, 3.0, 0.8, { glow: 2.2, seg: 14 }); live.pulse.push({ o, amp: 0.2, speed: 3, ph: 0 });
    m.top = 7.8; return m; };
  B.motorcycle = () => { const g = group(); const c = group(); c.rotation.y = 0.9; g.add(c); const bd = 0xD8263D; // a big red motorbike on a stand, glowing headlight
    box(c, 2.0, 0.3, 6.0, 0xC9CED8, 0, 0.15, 0);
    for (const z of [-1.8, 1.8]) { tor(c, 0.95, 0.3, 0x1A1A22, 0, 1.3, z, { ry: PI / 2 }); cyl(c, 0.6, 0.6, 0.2, 0xC9CED8, 0, 1.3, z, { rz: PI / 2, metal: 0.8 }); }
    box(c, 0.8, 0.9, 2.4, bd, 0, 2.0, 0, { r: 0.3, metal: 0.3, rough: 0.3 }); box(c, 0.9, 0.25, 1.4, 0x1A1A22, 0, 2.5, -0.7, { r: 0.1 }); box(c, 0.6, 0.8, 1.0, 0x8A8E9A, 0, 1.4, 0, { metal: 0.6 });
    cyl(c, 0.08, 0.08, 1.8, 0xC9CED8, 0, 2.0, 1.75, { rx: -0.35, metal: 0.8 }); box(c, 1.6, 0.08, 0.08, 0x1A1A22, 0, 2.9, 1.5); sph(c, 0.28, 0xFFF4C0, 0, 2.55, 1.95, { glow: 2.5, seg: 10 });
    cyl(c, 0.15, 0.2, 1.6, 0xC9CED8, 0.5, 1.0, -1.0, { rx: PI / 2, metal: 0.8 }); win(c, 0.41, 2.0, 0, 0.5, 0.35, PI / 2);
    return { g, top: 3.4 }; };
  B.diamondCandy = () => { const g = group(); // a diamond house with cotton-candy things all round: candyfloss trees, a candyfloss cloud
    const d = new THREE.Mesh(new THREE.OctahedronGeometry(2.4, 0), new THREE.MeshStandardMaterial({ color: 0xBFEFFF, metalness: 0.2, roughness: 0.05, emissive: 0x8AD8FF, emissiveIntensity: 0.35, flatShading: true, transparent: true, opacity: 0.9 })); d.scale.set(1, 1.3, 1); d.position.y = 3.2; d.castShadow = true; g.add(d);
    cyl(g, 1.4, 1.6, 0.4, 0xFFFFFF, 0, 0.2, 0, { seg: 8 }); door(g, 0, 0.4, 1.05, 0.6, 0.9, 0xFF8AC8, 0, -0.4); win(g, 0, 3.4, 1.4, 0.4, 0.5, 0);
    for (const [x, z, c] of [[-2.4, 1.6, 0xFFB8E0], [2.4, 1.5, 0xBFD8FF], [-2.3, -1.8, 0xD8B8FF], [2.3, -1.8, 0xFFB8E0]]) { cyl(g, 0.06, 0.06, 1.8, 0xFFFFFF, x, 0.9, z); puffs(g, [[x, 2.1, z, 0.6], [x + 0.35, 2.3, z, 0.45], [x - 0.3, 2.4, z, 0.45], [x, 2.6, z, 0.45]], c); }
    const cl = group(); cl.position.y = 7.3; g.add(cl); puffs(cl, [[0, 0, 0, 0.7], [0.7, 0, 0, 0.55], [-0.7, 0, 0, 0.55], [0, 0.4, 0, 0.5]], 0xFFC8E8); spin(cl, 0.4);
    return { g, top: 8.4 }; };
  B.kittenNY = () => { const m = cat(0xFF9A3A, 0xFFE6C8, 0.8, 0xC86A1A); const g = m.g; // a New-Year kitten: a ginger kitten in a Santa hat and a striped scarf, a bauble in its paws
    santaHat(g, 0.2, 5.75 * 0.8 + 0.2, 0.3, 0.7, -0.35); tor(g, 0.95, 0.22, 0xD8263D, 0, 2.95, 0.35, { rx: PI / 2 - 0.15 }); box(g, 0.4, 1.1, 0.12, 0x2E8A4E, 0.55, 2.4, 1.2, { rz: 0.15 });
    sph(g, 0.32, 0x6FB6FF, 0, 1.4, 1.55, { metal: 0.5, seg: 12 }); return m; };
  B.lego = () => { const g = group(); // a house made of toy bricks, studs on top of every brick
    const cols = [0xE8323A, 0x2F7AE8, 0xFFD32A, 0x3EB85A, 0xFFFFFF];
    for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const off = r % 2 ? 0.5 : 0; const x = -1.6 + c * 1.07 + off * 0.53 - (r % 2 ? 0.27 : 0); if (x > 1.9) continue; box(g, 1.05, 0.62, 3.2, cols[(r * 3 + c) % 5], x, 0.31 + r * 0.62, 0, { r: 0.04 }); }
    for (let x = -1.6; x <= 1.7; x += 0.53) for (const z of [-1.07, 0, 1.07]) cyl(g, 0.17, 0.17, 0.18, cols[Math.round((x + 2) * 3) % 5], x, 3.81, z * 0.95, { seg: 12 });
    for (let q = 0; q < 4; q++) { const w = 4.2 - q * 1.0; box(g, w, 0.62, 3.4, 0xE8323A, 0, 4.0 + q * 0.62, 0, { r: 0.04 }); for (let x = -w / 2 + 0.3; x < w / 2; x += 0.53) cyl(g, 0.17, 0.17, 0.18, 0xE8323A, x, 4.4 + q * 0.62, 1.3, { seg: 12 }); }
    door(g, 0, 0, 1.61, 0.8, 1.3, 0x3EB85A); win(g, -1.2, 2.2, 1.61, 0.6, 0.6); win(g, 1.2, 2.2, 1.61, 0.6, 0.6);
    const fig = group(); fig.position.set(2.4, 0, 1.6); g.add(fig); box(fig, 0.6, 0.6, 0.35, 0x2F7AE8, 0, 0.3, 0); box(fig, 0.7, 0.7, 0.4, 0xE8323A, 0, 0.95, 0); cyl(fig, 0.26, 0.26, 0.45, 0xFFD32A, 0, 1.55, 0, { seg: 14 }); face(fig, 0, 1.55, 0.27, 0.4);
    return { g, top: 6.8 }; };
  B.notreDame = () => { const g = group(); const st = 0xE8DCC0; // Notre-Dame: two square towers, a rose window, three portals, a slim spire behind
    box(g, 4.4, 4.2, 2.0, st, 0, 2.1, 1.0); for (const x of [-1.5, 1.5]) { box(g, 1.4, 3.0, 1.4, st, x, 5.7, 1.1); for (const sd of [-1, 1]) win(g, x + sd * 0.3, 5.9, 1.82, 0.2, 1.4); }
    box(g, 3.0, 2.6, 3.6, 0xD8CCB0, 0, 1.3, -1.6); cone(g, 2.2, 1.6, 0x6A7A8A, 0, 3.4, -1.6, { seg: 4, ry: PI / 4, s: [1, 1, 1.4] }); cyl(g, 0.08, 0.2, 4.0, 0x6A7A8A, 0, 5.8, -1.3, { seg: 8 });
    cyl(g, 0.85, 0.85, 0.1, 0x3A5AC8, 0, 3.0, 2.02, { rx: PI / 2, glow: 0.6, seg: 24 }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; box(g, 0.05, 1.6, 0.05, st, 0, 3.0, 2.08, { rz: a }); }
    for (const x of [-1.3, 0, 1.3]) door(g, x, 0, 2.01, x ? 0.6 : 0.8, x ? 1.2 : 1.5, 0x5A3A28);
    box(g, 4.4, 0.2, 0.3, st, 0, 4.25, 2.0); for (let q = 0; q < 11; q++) box(g, 0.12, 0.35, 0.12, st, -2.0 + q * 0.4, 4.5, 2.05);
    return { g, top: 8.0 }; };
  B.tower10mBMW = () => tower(0x2A3A5A, 42, '10000000', (g, y) => { const c = B.bmw(); c.g.position.y = y; c.g.scale.setScalar(0.9); g.add(c.g); });
  B.meccaTower = () => { const g = group(); // Mecca: the Kaaba on its white courtyard and the great clock tower behind it with a glowing green clock
    box(g, 5.2, 0.2, 5.2, 0xF8F4EC, 0, 0.1, 0); const k = B.kaaba(); k.g.scale.setScalar(0.75); k.g.position.set(-0.9, 0.2, 1.0); g.add(k.g);
    box(g, 2.4, 22, 2.4, 0xE8DCC8, 1.2, 11, -1.2); box(g, 3.0, 4, 3.0, 0xE8DCC8, 1.2, 2, -1.2); for (let y = 3; y < 19; y += 1.4) for (const x of [0.6, 1.8]) win(g, x, y, 0.01, 0.35, 0.6);
    box(g, 2.6, 3.0, 2.6, 0xE8DCC8, 1.2, 23.5, -1.2); cyl(g, 1.15, 1.15, 0.1, 0xFFFFFF, 1.2, 23.5, 0.11, { rx: PI / 2, glow: 0.9, seg: 28 }); tor(g, 1.15, 0.1, 0x3EC86A, 1.2, 23.5, 0.13, { glow: 1.2 });
    box(g, 0.08, 0.8, 0.05, 0x1A1A22, 1.2, 23.8, 0.18); box(g, 0.6, 0.08, 0.05, 0x1A1A22, 1.45, 23.5, 0.18);
    cyl(g, 0.9, 1.2, 2.5, 0x3EC86A, 1.2, 26.3, -1.2, { seg: 12, glow: 0.4 }); cyl(g, 0.1, 0.2, 3.0, 0xFFD36E, 1.2, 29.0, -1.2, { metal: 0.5, glow: 0.3 }); tor(g, 0.45, 0.08, 0xFFD36E, 1.2, 30.8, -1.2, { arc: PI * 1.4, rz: 1.1, glow: 0.8 });
    return { g, top: 31.5 }; };
  B.tower2000 = () => flagTower(0x8AD83A, 30, '2000', 'kg');
  B.santaHatHouse = () => { const g = group(); // a house shaped like a New Year hat: a red cone with a white fur brim, a pom-pom, windows in the fur
    cyl(g, 2.4, 2.5, 1.2, 0xFFFFFF, 0, 0.6, 0, { seg: 28, rough: 1 }); const h = group(); g.add(h); lathe(h, [[0, 1.1], [2.1, 1.1], [1.7, 3.2], [0.9, 5.3], [0.3, 6.4], [0, 6.5]], 0xD8263D, 0, 0, 0, { seg: 28 });
    h.rotation.z = -0.12; sph(g, 0.65, 0xFFFFFF, 0.8, 6.65, 0, { seg: 16, rough: 1 }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; sph(g, 0.22, 0xFFFFFF, Math.cos(a) * 2.45, 0.6 + (q % 2) * 0.3, Math.sin(a) * 2.45, { seg: 8, rough: 1 }); }
    door(g, 0, 0.0, 2.5, 0.7, 1.05, 0x8A5A34); for (const a of [-0.7, 0.7]) win(g, Math.sin(a) * 1.85, 2.4, Math.cos(a) * 1.85, 0.4, 0.45, a); win(g, 0, 3.8, 1.3, 0.35, 0.4);
    bulbs(g, Array.from({ length: 20 }, (_, q) => { const t = q / 20, a = t * 6.28 * 2.2, r = 2.0 * (1 - t * 0.75); return [Math.cos(a) * r - t * 0.3, 1.4 + t * 4.4, Math.sin(a) * r]; }), 0.09);
    return { g, top: 7.4 }; };
  B.homeAlone = () => { const g = group(); const br = 0xA83A2A; // a big red-brick family house, white trim, black shutters, lit with Christmas lights, wreaths on the windows
    box(g, 4.6, 4.2, 3.2, br, 0, 2.1, 0); const s = new THREE.Shape(); s.moveTo(-2.6, 0); s.lineTo(2.6, 0); s.lineTo(0, 1.6); s.closePath(); shape3(g, s, 3.6, 0x3A3E4A, 0, 4.2, -1.8);
    for (const y of [1.1, 2.9]) for (const x of [-1.6, -0.55, 0.55, 1.6]) { if (y < 2 && Math.abs(x) < 1) continue; win(g, x, y, 1.61, 0.5, 0.75); for (const sd of [-1, 1]) box(g, 0.18, 0.8, 0.05, 0x1A1A22, x + sd * 0.38, y, 1.63); tor(g, 0.16, 0.05, 0x2E8A4E, x, y + 0.05, 1.67); }
    box(g, 1.6, 0.15, 0.8, 0xFFFFFF, 0, 1.9, 1.95); for (const x of [-0.7, 0.7]) cyl(g, 0.08, 0.08, 1.8, 0xFFFFFF, x, 0.95, 2.3); door(g, 0, 0, 1.61, 0.8, 1.5, 0x1A1A22);
    box(g, 0.7, 1.4, 0.7, br, 1.5, 5.2, -0.5); bulbs(g, Array.from({ length: 30 }, (_, q) => { const t = q / 29; return [-2.55 + t * 5.1, 4.25 + 1.55 * (1 - Math.abs(t * 2 - 1)), 1.82]; }), 0.1);
    bulbs(g, Array.from({ length: 16 }, (_, q) => [-2.3 + q * 0.31, 4.15, 1.66]), 0.08); return { g, top: 6.4 }; };
  B.tower1T = () => tower(0x6A5AE8, 58, '1000000000000', crowns.star(0xFFD36E));
  B.tower100mGoldKG = () => flagTower(0xFFC83A, 46, '100000000', 'kg');
  B.pudding = () => { const g = group(); // a caramel pudding: a wobbly golden custard with caramel running down, on a plate, a cherry on top
    cyl(g, 2.8, 2.6, 0.25, 0xFFFFFF, 0, 0.12, 0, { seg: 36 }); cyl(g, 1.9, 2.3, 3.0, 0xFFD88A, 0, 1.75, 0, { seg: 32 }); cyl(g, 1.92, 1.92, 0.35, 0x9A4A14, 0, 3.3, 0, { seg: 32, rough: 0.2 });
    for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; cap(g, 0.16, 0.6 + (q % 3) * 0.4, 0x9A4A14, Math.cos(a) * 1.95, 2.9 - (q % 3) * 0.2, Math.sin(a) * 1.95, { rough: 0.2 }); }
    cyl(g, 2.5, 2.4, 0.12, 0x9A4A14, 0, 0.3, 0, { seg: 32, rough: 0.2 }); sph(g, 0.4, 0xD8203A, 0, 3.85, 0, { seg: 12, rough: 0.2 }); cyl(g, 0.03, 0.03, 0.6, 0x3A6A2A, 0.15, 4.4, 0, { rz: -0.3 });
    door(g, 0, 0.3, 2.13, 0.7, 1.1, 0x8A5A34, 0, -0.13); for (const a of [-0.8, 0.8]) win(g, Math.sin(a) * 2.05, 2.0, Math.cos(a) * 2.05, 0.4, 0.45, a);
    return { g, top: 4.8 }; };
  B.dedMoroz = () => { const m = doll({ dress: 0xC8202E, skin: 0xFFE2CF, sleeve: 0xC8202E, glove: 0xFFFFFF, door: 0xFFFFFF, belt: 0xFFD36E, s: 1.05 }); const f = m.f; // Ded Moroz: a long red fur coat, a white beard, a fur hat, a crystal staff, a bag of presents
    tor(f, 1.95, 0.22, 0xFFFFFF, 0, 0.15, 0, { rx: PI / 2 }); box(f, 0.3, 3.8, 0.1, 0xFFFFFF, 0, 2.0, 1.75, { rx: -0.25 }); sph(f, 0.85, 0xFFFFFF, 0, 4.95, 0.55, { s: [1, 1.3, 0.6], seg: 16 }); sph(f, 0.3, 0xFFFFFF, 0, 5.35, 0.95, { s: [1.4, 0.5, 0.5], seg: 10 });
    sph(f, 1.04, 0xC8202E, 0, 5.85, -0.05, { half: true, seg: 20 }); tor(f, 1.0, 0.24, 0xFFFFFF, 0, 5.9, 0, { rx: PI / 2 });
    cyl(f, 0.1, 0.1, 6.2, 0xDDE8F6, -2.1, 3.1, 0.4, { metal: 0.5 }); const st = new THREE.Mesh(new THREE.OctahedronGeometry(0.45), new THREE.MeshStandardMaterial({ color: 0xBFE6FF, emissive: 0x8AD8FF, emissiveIntensity: 1.6 })); st.position.set(-2.1, 6.5, 0.4); f.add(st); spin(st, 1.2);
    sph(f, 1.1, 0xC8963A, 2.2, 1.1, -0.3, { s: [1, 1.2, 1], seg: 14 }); box(f, 0.5, 0.5, 0.5, 0x3A8AE8, 2.2, 2.4, -0.3);
    m.top = 7.6; return m; };
  B.carShowroom = () => { const g = group(); // a car showroom: a glass box with shiny cars inside, a sign, flags along the front
    box(g, 4.8, 0.3, 3.6, 0xD8DCE6, 0, 0.15, 0); box(g, 4.6, 2.8, 3.4, 0xBFE6FF, 0, 1.7, 0, { transparent: 0.35 }); box(g, 4.8, 0.4, 3.6, 0x2A2E40, 0, 3.3, 0); plate(g, 'АВТОСАЛОН', 0, 3.3, 1.81, 3.4, 0.4, '#2A2E40', '#FFD36E');
    for (const [x, z, c, ry] of [[-1.2, 0.6, 0xE8323A, 0.6], [1.2, 0.6, 0x2F7AE8, -0.6], [0, -0.9, 0xFFD32A, 0]]) { const cg = group(); cg.position.set(x, 0.3, z); cg.rotation.y = ry; cg.scale.setScalar(0.45); g.add(cg); box(cg, 3.6, 0.8, 1.7, c, 0, 0.7, 0, { r: 0.3, metal: 0.4, rough: 0.25 }); box(cg, 1.8, 0.6, 1.55, 0x1A2A40, -0.2, 1.35, 0, { r: 0.2 }); for (const [wx, wz] of [[-1.1, 0.85], [1.1, 0.85], [-1.1, -0.85], [1.1, -0.85]]) cyl(cg, 0.36, 0.36, 0.25, 0x1A1A22, wx, 0.36, wz, { rx: PI / 2 }); }
    for (let q = 0; q < 6; q++) bulbs(g, [[-2.2 + q * 0.88, 3.1, 1.75]], 0.12);
    for (const x of [-2.6, 2.6]) { cyl(g, 0.05, 0.05, 3.0, 0xC9CED8, x, 1.5, 2.0); box(g, 0.05, 1.2, 0.5, x < 0 ? 0xE8323A : 0x2F7AE8, x, 2.4, 2.25); }
    door(g, 0, 0.3, 1.72, 1.0, 1.6, 0x8A8E9A); return { g, top: 4.0 }; };
  B.patrick = () => { const g = group(); // a rock house from under the sea: a brown dome rock with a little weathervane on top, sand round it
    cyl(g, 2.6, 2.7, 0.2, 0xF2DCA0, 0, 0.1, 0, { seg: 32 }); sph(g, 2.2, 0x9A5A3A, 0, 0.2, 0, { half: true, s: [1, 0.75, 1], seg: 28, rough: 1 });
    for (let q = 0; q < 6; q++) { const a = q * 1.7; sph(g, 0.22, 0x7A4A2A, Math.cos(a) * 1.3, 0.8 + (q % 2) * 0.5, Math.sin(a) * 1.3, { seg: 8, s: [1, 0.5, 1] }); }
    cyl(g, 0.05, 0.05, 1.3, 0x8A8E9A, 0, 2.2, 0, { metal: 0.5 }); const v = group(); v.position.y = 2.8; g.add(v); box(v, 0.9, 0.08, 0.08, 0x8A8E9A, 0, 0, 0); cone(v, 0.15, 0.3, 0x8A8E9A, 0.5, 0, 0, { rz: -PI / 2, seg: 4 }); box(v, 0.25, 0.25, 0.04, 0x8A8E9A, -0.45, 0, 0); spin(v, 1.0);
    sph(g, 0.3, 0xFF9AB8, 1.9, 0.3, 1.4, { seg: 10 }); const st = starSolid(g, 0.5, 0.2, 0xFF8AA8, -1.9, 0.45, 1.5, {}); st.rotation.x = -1.2;
    door(g, 0, 0.1, 1.85, 0.6, 0.85, 0x6A3A1A, 0, -0.4); return { g, top: 3.6 }; };
  Object.assign(B, { _santaHat: santaHat, _signCrown: signCrown });
  return B;
}
