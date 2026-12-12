// SERIES 6 HOUSES — the new orders from the comments under series 5.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels6(THREE, K, B, live) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, face, cottage, tower, crowns, group, shape3, heart, cat, spin } = K;
  const flag = B._flag, lathe = B._lathe, flagTower = B._flagTower, wrap = B._wrap, flap = B._flap;
  const recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs, doll = B._doll, dog = B._dog, castle = B._castle, santaHat = B._santaHat;
  const PI = Math.PI;
  const gd = { metal: 0.3, rough: 0.35, glow: 0.18 };

  B._FLAGS.br = (c, w, h) => { c.fillStyle = '#1FA84A'; c.fillRect(0, 0, w, h); c.fillStyle = '#FFD32A'; c.beginPath(); c.moveTo(w * 0.08, h / 2); c.lineTo(w / 2, h * 0.1); c.lineTo(w * 0.92, h / 2); c.lineTo(w / 2, h * 0.9); c.fill();
    c.fillStyle = '#1F3F98'; c.beginPath(); c.arc(w / 2, h / 2, h * 0.22, 0, 6.29); c.fill(); };

  // ======================= the first house =======================
  B.chickHero = () => { const g = group(); // for @sofikso, "a chick like last time": a big round chick in a straw nest with eggs, flowers and a ring of lights
    lathe(g, [[0, 0], [3.0, 0], [3.1, 0.5], [2.6, 1.0], [2.2, 0.7], [0, 0.7]], 0xC8A050, 0, 0, 0, { seg: 40, rough: 1 }); for (let q = 0; q < 30; q++) { const a = q / 30 * 6.28; cyl(g, 0.05, 0.05, 1.2, 0xB8903A, Math.cos(a) * 2.8, 0.6, Math.sin(a) * 2.8, { rz: PI / 2 + 0.3, ry: -a + (q % 2) * 0.6 }); }
    const c = B.chickFreckles(); c.g.scale.setScalar(1.25); c.g.position.y = 0.4; g.add(c.g);
    for (const [x, z, col] of [[-2.2, 1.4, 0xFFF4E0], [2.3, 1.2, 0xBFE6FF], [-2.0, -1.6, 0xFFE0EC]]) sph(g, 0.42, col, x, 0.9, z, { s: [0.85, 1.15, 0.85], seg: 14 });
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; sph(g, 0.17, [0xFF8AD8, 0xFFFFFF, 0x7CC8FF][q % 3], Math.cos(a) * 3.05, 0.95, Math.sin(a) * 3.05, { seg: 8, glow: 0.3 }); }
    bulbs(g, Array.from({ length: 24 }, (_, q) => { const a = q / 24 * 6.28; return [Math.cos(a) * 2.75, 1.15, Math.sin(a) * 2.75]; }), 0.1);
    const st = group(); st.position.set(0, 7.4, 0); g.add(st); for (let q = 0; q < 3; q++) { const h = group(); h.rotation.y = q * 2.1; st.add(h); K.heart(h, 1.1, 0, 0, 0.3, 0xFF6FA8, 0.15, { glow: 0.8 }); } spin(st, 1.0);
    return { g, top: 8.0 }; };

  // ======================= new orders =======================
  B.yorkie = () => { const m = dog(0x5A6070, 0xD8A860, 1.05); const d = m.d; // a Yorkshire terrier: steel-grey back, golden head, long silky fur, a pink bow on top
    for (let q = 0; q < 10; q++) { const a = PI * 0.15 + q / 9 * PI * 0.7; cap(d, 0.3, 1.4, 0x6A6E7A, Math.cos(a) * 1.5, 1.4, -0.3 - Math.sin(a) * 0.3 + 0.2, { rz: (Math.cos(a)) * 0.2 }); } sph(d, 1.65, 0x6A6E7A, 0, 2.0, -0.6, { s: [1, 0.9, 1], seg: 20 });
    for (const sd of [-1, 1]) cone(d, 0.35, 0.8, 0xD8A860, sd * 0.75, 4.75, 0.15, { rz: -sd * 0.3, seg: 6 }); for (const sd of [-1, 1]) sph(d, 0.45, 0xFF7AB8, sd * 0.35, 5.0, 0.35, { s: [1, 0.6, 0.4], seg: 10 }); sph(d, 0.18, 0xFF5A9A, 0, 5.0, 0.4, { seg: 8 });
    m.top = 5.8; return m; };
  B.boutique = () => { const g = group(); // the chicest fashion boutique: black-and-gold, big lit windows with mannequins, a striped awning, shopping bags
    box(g, 4.6, 4.6, 3.4, 0x1A1A22, 0, 2.3, 0); box(g, 4.7, 0.2, 3.5, 0xFFC83A, 0, 4.7, 0, gd); box(g, 4.7, 0.2, 3.5, 0xFFC83A, 0, 0.1, 0, gd); plate(g, 'BOUTIQUE', 0, 4.15, 1.72, 3.6, 0.6, '#1A1A22', '#FFC83A');
    for (const x of [-1.4, 1.4]) { box(g, 1.5, 2.2, 0.08, 0xFFF4D8, x, 1.6, 1.71, { glow: 0.8 }); const mq = group(); mq.position.set(x, 0.5, 1.45); g.add(mq); lathe(mq, [[0, 0], [0.45, 0], [0.3, 0.9], [0.22, 1.6], [0, 1.65]], x < 0 ? 0xE8205A : 0x8A3AE8, 0, 0, 0, { seg: 14 }); sph(mq, 0.18, 0xF2F2F2, 0, 1.85, 0, { seg: 10 }); }
    door(g, 0, 0.2, 1.71, 0.8, 1.6, 0xFFC83A); for (let q = 0; q < 8; q++) box(g, 0.6, 0.12, 0.8, q % 2 ? 0xFFFFFF : 0x1A1A22, -2.1 + q * 0.6, 3.2, 2.05, { rx: 0.4 });
    for (const [x, c] of [[-1.9, 0xFF8AB8], [-1.4, 0xFFC83A], [1.8, 0xFFFFFF]]) { box(g, 0.45, 0.55, 0.2, c, x, 0.3, 2.35); tor(g, 0.12, 0.03, 0x1A1A22, x, 0.62, 2.35, {}); }
    for (let q = 0; q < 3; q++) sph(g, 0.3, 0xFFF4C0, -1.4 + q * 1.4, 5.0, 0, { glow: 1.6, seg: 10 }); return { g, top: 5.6 }; };
  B.bernabeu = () => { const g = group(); // a big football stadium: a silver ribbon-wrapped bowl, a glowing roof ring, a green pitch inside
    cyl(g, 2.6, 2.7, 3.0, 0xC9CED8, 0, 1.5, 0, { seg: 40, s: [1, 1, 0.82], metal: 0.5, rough: 0.3 }); cyl(g, 2.15, 2.15, 0.1, 0x3EA84A, 0, 0.9, 0, { seg: 40, s: [1, 1, 0.82] });
    for (let q = 0; q < 10; q++) tor(g, 2.7, 0.04, 0xE8EEF6, 0, 0.3 + q * 0.29, 0, { rx: PI / 2, s: [1, 0.82, 1], metal: 0.6 }); tor(g, 2.4, 0.18, 0xFFFFFF, 0, 3.05, 0, { rx: PI / 2, s: [1, 0.82, 1], glow: 0.8 });
    for (let q = 0; q < 4; q++) { const a = q / 4 * 6.28 + 0.78; cyl(g, 0.12, 0.12, 4.6, 0xE8EEF6, Math.cos(a) * 2.6, 2.3, Math.sin(a) * 2.2); box(g, 0.9, 0.5, 0.2, 0xFFFFFF, Math.cos(a) * 2.6, 4.7, Math.sin(a) * 2.2, { glow: 1.8, ry: -a }); }
    for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; win(g, Math.cos(a) * 2.68, 1.2, Math.sin(a) * 2.68 * 0.82, 0.25, 0.4, -a + PI / 2); } door(g, 0, 0, 2.25, 0.8, 1.0, 0x2F5AC8); g.scale.setScalar(1.3); return { g, top: 6.8 }; };
  B.snowmanHouse = () => { const g = group(); // a snowman house: three snowballs, a carrot nose, a top hat, a scarf, buttons, stick arms
    sph(g, 2.2, 0xFFFFFF, 0, 2.0, 0, { seg: 26 }); sph(g, 1.55, 0xFFFFFF, 0, 4.7, 0, { seg: 24 }); sph(g, 1.1, 0xFFFFFF, 0, 6.75, 0, { seg: 22 });
    cyl(g, 0.75, 0.75, 1.3, 0x1A1A22, 0, 8.3, 0, { seg: 20 }); cyl(g, 1.15, 1.15, 0.1, 0x1A1A22, 0, 7.7, 0, { seg: 20 }); cyl(g, 0.77, 0.77, 0.25, 0xD8263D, 0, 7.95, 0, { seg: 20 });
    cone(g, 0.18, 0.9, 0xFF8A1E, 0, 6.75, 1.5, { rx: PI / 2 }); for (const sd of [-1, 1]) sph(g, 0.14, 0x1A1A22, sd * 0.4, 7.05, 0.98, { seg: 8 }); tor(g, 1.15, 0.22, 0x3A8AE8, 0, 5.9, 0, { rx: PI / 2 }); box(g, 0.4, 1.3, 0.15, 0x3A8AE8, 0.6, 5.1, 1.2, { rz: 0.15 });
    for (let q = 0; q < 3; q++) sph(g, 0.14, 0x1A1A22, 0, 4.2 + q * 0.55, 1.5 - q * 0.05, { seg: 8 }); for (const sd of [-1, 1]) cyl(g, 0.06, 0.08, 2.0, 0x6A4A2A, sd * 2.2, 5.3, 0, { rz: sd * 1.0 });
    door(g, 0, 0.2, 2.15, 0.7, 1.1, 0x6FB6FF, 0, -0.2); win(g, -1.3, 2.4, 1.75, 0.4, 0.4, -0.6); win(g, 1.3, 2.4, 1.75, 0.4, 0.4, 0.6); return { g, top: 9.2 }; };
  B.nutella = () => { const g = group(); // a giant jar of chocolate-hazelnut spread with a white lid and a hazelnut on top
    cyl(g, 2.0, 2.0, 4.5, 0x4A2414, 0, 2.25, 0, { seg: 32, rough: 0.35 }); cyl(g, 2.1, 2.1, 0.9, 0xFFFFFF, 0, 4.95, 0, { seg: 32 }); cyl(g, 2.02, 2.02, 1.5, 0xFFFFFF, 0, 2.6, 0, { seg: 32 });
    plate(g, 'nutella', 0, 2.6, 2.06, 2.8, 1.1, '#FFFFFF', '#1A1A22', 'bold 40px Inter'); plate(g, '', 0, 3.3, 2.07, 2.8, 0.12, '#D8263D', '#D8263D');
    sph(g, 0.55, 0xB8743A, 0, 5.8, 0, { s: [1, 1.1, 1], seg: 14 }); cone(g, 0.5, 0.35, 0x8A4A1A, 0, 6.4, 0, { seg: 14 }); cap(g, 0.15, 1.0, 0x4A2414, 1.4, 5.6, 0.6, { rz: 0.8 });
    door(g, 0, 0.0, 2.02, 0.7, 1.2, 0x8A5A34); for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 2.02, 1.4, Math.cos(a) * 2.02, 0.4, 0.5, a); return { g, top: 6.8 }; };
  B.tower5000kg = () => flagTower(0xFF6A8A, 32, '5000', 'kg');
  B.firRainbow = () => { const g = group(); const cols = [0xFF6B6B, 0xFFB86B, 0xFFE36B, 0x7CE38B, 0x6FB6FF, 0x9A7AE8, 0xD88AE8]; // a rainbow fir: seven tiers, one colour each, lights and a star
    cyl(g, 0.5, 0.65, 1.4, 0x7A4E2A, 0, 0.7, 0); for (let q = 0; q < 7; q++) { const r = 2.6 - q * 0.33, y = 1.4 + q * 1.4; cone(g, r, 2.2, cols[q], 0, y + 1.1, 0, { seg: 10, flat: true }); }
    bulbs(g, Array.from({ length: 44 }, (_, q) => { const t = q / 44, a = t * 6.28 * 5, r = 2.4 * (1 - t * 0.85); return [Math.cos(a) * r, 1.6 + t * 9.6, Math.sin(a) * r]; }), 0.09); crowns.star(0xFFFFFF)(g, 11.0); door(g, 0, 0, 0.7, 0.5, 0.95, 0x5A3A28);
    return { g, top: 14.0 }; };
  B.castleGlitter = () => { const m = castle(0xFFE0F4, 0xE86AB8, 0xB86AE8, 1.2); const g = m.g; // a glittering castle: sparkles twinkling all over it
    const sp = group(); g.add(sp); for (let q = 0; q < 40; q++) { const a = q * 2.4, r = 1.0 + (q % 5) * 0.5, y = 0.6 + (q * 0.37) % 7; const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: [0xFFD8F4, 0xFFF4C0, 0xD8E8FF][q % 3], emissiveIntensity: 2.6 })); s.position.set(Math.cos(a) * r, y, Math.sin(a) * r); sp.add(s); } spin(sp, 0.35);
    return m; };
  B.santaWorkshop = () => { const g = group(); // Santa's workshop in the mountains: snowy peaks behind, a log workshop with a red roof, a chimney, and the flag of Yakutia on the roof
    for (const [x, z, h, r] of [[-1.6, -1.6, 6.5, 2.0], [1.4, -1.8, 5.2, 1.7], [0, -2.2, 7.5, 1.9]]) { cone(g, r, h, 0x8A96A8, x, h / 2, z, { seg: 7, flat: true }); cone(g, r * 0.42, h * 0.42, 0xFFFFFF, x, h * 0.79, z, { seg: 7, flat: true }); }
    box(g, 3.6, 2.2, 2.4, 0x9A5A2A, 0, 1.1, 0.9); for (let q = 0; q < 6; q++) cyl(g, 0.13, 0.13, 3.7, 0x7A4420, 0, 0.2 + q * 0.38, 2.12, { rz: PI / 2 });
    const s = new THREE.Shape(); s.moveTo(-2.1, 0); s.lineTo(2.1, 0); s.lineTo(0, 1.4); s.closePath(); shape3(g, s, 2.8, 0xD8263D, 0, 2.2, -0.5); puffs(g, [[-0.9, 3.0, 0.9, 0.35], [0.9, 3.0, 0.9, 0.35], [0, 3.55, 0.9, 0.3]], 0xFFFFFF);
    box(g, 0.45, 1.2, 0.45, 0x8A8E9A, 1.1, 3.2, 0.4); flag(g, 'sakha', -0.6, 3.5, 0.9, 1.5, 1.0, 2.0);
    door(g, 0, 0, 2.15, 0.8, 1.3, 0x2E8A4E); win(g, -1.2, 1.2, 2.15, 0.55, 0.55); win(g, 1.2, 1.2, 2.15, 0.55, 0.55); plate(g, 'МАСТЕРСКАЯ', 0, 2.0, 2.16, 2.2, 0.32, '#FFF4E0', '#8A1A22');
    for (const [x, c] of [[-2.2, 0x6FB6FF], [2.2, 0xFFD36E], [-2.6, 0xFF5A8A]]) { box(g, 0.55, 0.55, 0.55, c, x, 0.28, 2.3); box(g, 0.58, 0.1, 0.58, 0xFFFFFF, x, 0.45, 2.3); }
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-1.75 + q * 0.32, 2.15, 2.25]), 0.08); return { g, top: 8.2 }; };
  B.pyramid = () => { const g = group(); // a pyramid: golden sandstone steps, a gleaming capstone, a door at the foot and a palm beside it
    for (let q = 0; q < 6; q++) { const w = 4.8 - q * 0.8; box(g, w, 0.9, w, q % 2 ? 0xE8C888 : 0xDCB874, 0, 0.45 + q * 0.9, 0); } cone(g, 0.6, 0.9, 0xFFD36E, 0, 5.85, 0, { seg: 4, ry: PI / 4, ...gd, glow: 0.6 });
    door(g, 0, 0.0, 2.42, 0.8, 1.2, 0x5A3A1A); for (const x of [-1.4, 1.4]) win(g, x, 1.35, 2.02, 0.35, 0.4); win(g, 0, 2.25, 1.62, 0.35, 0.4); win(g, 0, 3.15, 1.22, 0.3, 0.35);
    const p = group(); p.position.set(2.4, 0, 2.2); g.add(p); cyl(p, 0.1, 0.14, 2.4, 0x8A6A4A, 0, 1.2, 0, { rz: 0.1 }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; box(p, 1.0, 0.05, 0.25, 0x3EA84A, Math.cos(a) * 0.45, 2.35, Math.sin(a) * 0.45, { ry: -a, rz: -0.4 }); }
    return { g, top: 6.6 }; };
  B.hyenaNew = () => wrap(B.hyena(), 1.15);
  B.edibleHouse = () => { const g = group(); // an edible house: biscuit walls, a cake roof dripping with icing, candy windows, lollipops and a chocolate door
    box(g, 4.0, 2.6, 3.2, 0xE8B870, 0, 1.3, 0, { r: 0.2 }); for (let q = 0; q < 12; q++) sph(g, 0.08, 0xC8843A, -1.8 + (q % 6) * 0.7, 0.6 + Math.floor(q / 6) * 1.5, 1.61, { seg: 6 });
    lathe(g, [[0, 2.6], [2.7, 2.6], [2.65, 3.4], [2.2, 3.6], [0, 3.6]], 0xFF9AC8, 0, 0, 0, { seg: 32 }).scale.set(1, 1, 0.82); for (let q = 0; q < 14; q++) { const a = q / 14 * 6.28; cap(g, 0.16, 0.3 + (q % 3) * 0.2, 0xFFFFFF, Math.cos(a) * 2.55, 2.7, Math.sin(a) * 2.1); }
    cyl(g, 1.5, 1.6, 1.0, 0x6A3A1A, 0, 4.1, 0, { seg: 28 }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; sph(g, 0.2, [0xFF3A5A, 0x7CE38B, 0xFFD36E, 0x6FB6FF][q % 4], Math.cos(a) * 1.2, 4.65, Math.sin(a) * 1.2, { seg: 8 }); } sph(g, 0.4, 0xD8203A, 0, 4.9, 0, { seg: 12 });
    door(g, 0, 0, 1.62, 0.8, 1.3, 0x4A2414); for (const x of [-1.25, 1.25]) { box(g, 0.75, 0.75, 0.1, 0x6FD8FF, x, 1.55, 1.62, { glow: 0.6 }); tor(g, 0.42, 0.06, 0xFFFFFF, x, 1.55, 1.68, { s: [1, 1, 1] }); }
    for (const x of [-2.4, 2.4]) { cyl(g, 0.05, 0.05, 2.0, 0xFFFFFF, x, 1.0, 1.8); cyl(g, 0.5, 0.5, 0.15, x < 0 ? 0xFF6AB8 : 0x7CE38B, x, 2.2, 1.8, { rx: PI / 2, seg: 20 }); tor(g, 0.3, 0.06, 0xFFFFFF, x, 2.2, 1.9); }
    return { g, top: 5.4 }; };
  B.mosqueKG = () => { const m = B.mosque(0x3EB87A, 0xFFFFFF, 2); flag(m.g, 'kg', 2.0, 3.0, 1.0, 1.6, 1.05, 2.4); return m; };
  B.mjHouse = () => { const g = group(); // a house for the King of Pop: a black stage house with a white spotlit glove, a fedora on the roof, a dance floor of lit squares
    box(g, 4.4, 0.3, 3.6, 0x1A1A22, 0, 0.15, 0); for (let r = 0; r < 3; r++) for (let c = 0; c < 5; c++) box(g, 0.8, 0.06, 0.8, [0xFF5A8A, 0xFFD36E, 0x6FB6FF, 0x7CE38B][(r + c) % 4], -1.7 + c * 0.85, 0.33, 0.9 + r * 0.0 - (r - 1) * 0.85 * 0.5 + 0.4, { glow: 1.2 });
    box(g, 3.6, 3.2, 2.0, 0x2A2A34, 0, 1.9, -0.7); plate(g, 'KING OF POP', 0, 3.1, 0.31, 3.0, 0.5, '#1A1A22', '#FFFFFF');
    cyl(g, 1.3, 1.3, 0.1, 0x1A1A22, 0, 3.55, -0.7, { seg: 24 }); cyl(g, 0.85, 0.95, 0.9, 0x1A1A22, 0, 4.0, -0.7, { seg: 24 }); cyl(g, 0.96, 0.96, 0.15, 0xFFFFFF, 0, 3.7, -0.7, { seg: 24 });
    const gl = group(); gl.position.set(1.4, 0.4, 1.3); g.add(gl); sph(gl, 0.5, 0xFFFFFF, 0, 0.9, 0, { s: [1, 1.1, 0.5], seg: 14, glow: 0.5 }); for (let q = 0; q < 4; q++) cap(gl, 0.1, 0.45, 0xFFFFFF, -0.3 + q * 0.2, 1.55, 0, { glow: 0.5 }); cap(gl, 0.11, 0.3, 0xFFFFFF, 0.5, 1.0, 0, { rz: -0.9, glow: 0.5 });
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; sph(gl, 0.04, 0xFFFFFF, Math.cos(a) * 0.4, 0.9 + Math.sin(a) * 0.4, 0.26, { glow: 2, seg: 6 }); }
    for (const x of [-2.0, 2.0]) { cyl(g, 0.06, 0.06, 4.0, 0x8A8E9A, x, 2.0, 1.4); const s = cone(g, 0.3, 0.6, 0xFFFFFF, x, 4.0, 1.4, { glow: 2, rx: PI * 0.8 }); }
    door(g, -1.0, 0.3, 0.31, 0.7, 1.2, 0xC9CED8); win(g, 1.0, 1.7, 0.31, 0.5, 0.5); return { g, top: 5.2 }; };
  B.prettyLavender = () => { const m = cottage(0xE8DCFF, 0x9A6AE8, { flowers: 0xFF8AD8, door: 0xFFFFFF }); const g = m.g; // a pretty lavender house with heart windows and a flower arch
    for (const x of [-1.1, 1.1]) K.heart(g, x, 2.25, 1.55, 0.18, 0xFF6FA8, 0.1, { glow: 0.8 }); tor(g, 0.75, 0.12, 0x7CC87A, 0, 1.05, 1.9, { arc: PI });
    for (let q = 0; q < 9; q++) { const a = q / 8 * PI; sph(g, 0.13, [0xFF8AD8, 0xFFFFFF, 0xFFD36E][q % 3], Math.cos(a) * 0.75, 1.05 + Math.sin(a) * 0.75, 2.0, { seg: 8 }); } return m; };
  B.toothless = () => { const g = group(); const bk = 0x22242E; // a black dragon friend: sleek body, big ear-flaps, huge green eyes, wings half open, a red tail fin
    sph(g, 1.9, bk, 0, 1.9, -0.3, { s: [1, 0.95, 1.3], seg: 26 }); sph(g, 1.35, bk, 0, 4.1, 0.6, { s: [1.15, 0.95, 1.05], seg: 24 }); sph(g, 0.8, bk, 0, 3.75, 1.55, { s: [1.1, 0.75, 0.8], seg: 16 });
    for (const sd of [-1, 1]) { sph(g, 0.42, 0xB8F06A, sd * 0.62, 4.35, 1.45, { seg: 14, glow: 0.4 }); sph(g, 0.12, 0x1A1A22, sd * 0.62, 4.35, 1.85, { s: [0.5, 1.2, 0.5], seg: 8 }); cone(g, 0.3, 1.4, bk, sd * 1.0, 5.1, 0.2, { rz: -sd * 0.7, rx: -0.4, seg: 6 }); cone(g, 0.2, 0.9, bk, sd * 0.6, 5.3, -0.2, { rz: -sd * 0.4, rx: -0.6, seg: 6 }); }
    tor(g, 0.4, 0.05, 0x5A5E6A, 0, 3.55, 2.1, { arc: PI, rz: PI }); for (const sd of [-1, 1]) { const w = group(); w.position.set(sd * 1.6, 2.8, -0.6); w.rotation.z = sd * 0.5; g.add(w); const s = new THREE.Shape(); s.moveTo(0, 0); s.lineTo(sd * 2.6, 0.8); s.lineTo(sd * 2.2, -0.4); s.lineTo(sd * 1.4, -0.2); s.lineTo(sd * 0.9, -0.8); s.closePath(); shape3(w, s, 0.08, bk, 0, 0, 0); flap(w, 'z', 0.15, 2.2, sd * 0.5); }
    cap(g, 0.4, 2.8, bk, 0, 0.6, -2.6, { rx: PI / 2 - 0.2 }); box(g, 0.9, 0.08, 0.6, 0xD8263D, 0.4, 0.5, -4.1, { ry: 0.4 }); box(g, 0.9, 0.08, 0.6, bk, -0.4, 0.5, -4.1, { ry: -0.4 });
    for (const sd of [-1, 1]) sph(g, 0.55, bk, sd * 1.1, 0.4, 1.2, { s: [0.8, 0.6, 1.2], seg: 10 }); door(g, 0, 0.3, 2.0, 0.6, 0.95, 0x4A4E5A, 0, -0.3); return { g, top: 6.2 }; };
  B.mandarin = () => { const g = group(); // a giant mandarin with two leaves; one segment peeled open as the porch
    sph(g, 2.5, 0xFF8A1E, 0, 2.3, 0, { s: [1, 0.88, 1], seg: 32, rough: 0.6 }); for (let q = 0; q < 30; q++) { const a = q * 2.4, b = (q * 0.37) % 1.2; sph(g, 0.06, 0xE8741A, Math.cos(a) * 2.45 * Math.cos(b - 0.6), 2.3 + Math.sin(b - 0.6) * 2.1, Math.sin(a) * 2.45 * Math.cos(b - 0.6), { seg: 6 }); }
    cyl(g, 0.1, 0.12, 0.4, 0x5A7A2A, 0, 4.55, 0); for (const sd of [-1, 1]) sph(g, 0.65, 0x3EA84A, sd * 0.55, 4.7, 0, { s: [1, 0.15, 0.45], rz: sd * 0.4, seg: 12 });
    for (let q = 0; q < 3; q++) { const s = sph(g, 0.7, 0xFFB04A, -0.8 + q * 0.8, 0.5, 2.6, { s: [0.45, 0.6, 1], seg: 12, rough: 0.4 }); }
    door(g, 0, 0.5, 2.15, 0.7, 1.15, 0xFFE0A0, 0, -0.25); win(g, -1.5, 2.6, 1.85, 0.4, 0.45, -0.7); win(g, 1.5, 2.6, 1.85, 0.4, 0.45, 0.7); return { g, top: 5.4 }; };
  B.gingerMilana = () => { const m = B.ginger3(); const g = m.g; // a gingerbread house with gingerbread men by the door and a candy-cane fence
    for (const x of [-2.4, 2.4]) { const gm = B.gingerMan(); gm.g.scale.setScalar(0.28); gm.g.position.set(x, 0, 1.8); g.add(gm.g); }
    for (let q = 0; q < 6; q++) { cyl(g, 0.06, 0.06, 0.8, q % 2 ? 0xFFFFFF : 0xD8263D, -1.5 + q * 0.6, 0.4, 2.3); } return m; };
  B.whiteMansion = () => { const g = group(); // a big white mansion with columns and a dome, guarded: two guards at the gate, a fence, a guard booth
    box(g, 4.4, 3.2, 2.8, 0xFFFFFF, 0, 1.6, -0.6); box(g, 4.6, 0.3, 3.0, 0xE8E2D6, 0, 3.35, -0.6); for (const x of [-1.5, -0.5, 0.5, 1.5]) cyl(g, 0.16, 0.18, 3.0, 0xF4F0E8, x, 1.5, 0.95, { seg: 12 });
    const s = new THREE.Shape(); s.moveTo(-2.1, 0); s.lineTo(2.1, 0); s.lineTo(0, 0.9); s.closePath(); shape3(g, s, 0.3, 0xF4F0E8, 0, 3.5, 0.85); sph(g, 1.0, 0xE8EEF6, 0, 3.5, -0.8, { half: true, seg: 22 }); flag(g, 'kg', 0, 4.5, -0.8, 1.2, 0.8, 1.6);
    for (const x of [-1.5, -0.5, 0.5, 1.5]) for (const y of [1.0, 2.4]) if (!(y < 2 && Math.abs(x) < 1)) win(g, x, y, 0.81, 0.45, 0.7); door(g, 0, 0, 0.81, 0.9, 1.6, 0xC8A05A);
    for (let q = 0; q < 12; q++) box(g, 0.08, 0.8, 0.08, 0x1A1A22, -2.5 + q * 0.45, 0.4, 2.4); box(g, 5.2, 0.06, 0.06, 0x1A1A22, 0, 0.75, 2.4);
    for (const x of [-0.6, 0.6]) { const gu = group(); gu.position.set(x, 0, 2.0); gu.scale.setScalar(0.28); g.add(gu); cap(gu, 0.55, 1.4, 0x1A1A22, 0, 1.3, 0); sph(gu, 0.45, 0xF2C8A6, 0, 2.6, 0, { seg: 10 }); box(gu, 0.9, 0.1, 0.4, 0x1A1A22, 0, 2.8, 0.25, { glow: 0 }); box(gu, 0.6, 0.25, 0.1, 0x1A1A22, 0, 2.6, 0.42); }
    box(g, 0.8, 1.3, 0.8, 0xE8E2D6, 2.2, 0.65, 1.8); win(g, 2.2, 0.9, 2.21, 0.4, 0.4); return { g, top: 5.4 }; };
  B.villaFootball = () => { const g = group(); // a villa with its own football pitch: a white modern villa, a pool, a little pitch with goals at the side
    box(g, 2.8, 1.6, 2.2, 0xFFFFFF, -0.8, 0.8, -1.1); box(g, 2.0, 1.4, 1.8, 0xF4F0E8, -0.4, 2.3, -1.2); box(g, 3.0, 0.12, 2.4, 0x3A3E4A, -0.8, 1.66, -1.1); box(g, 2.2, 0.12, 2.0, 0x3A3E4A, -0.4, 3.06, -1.2);
    box(g, 2.4, 1.1, 0.06, 0xBFE6FF, -0.8, 0.8, 0.01, { glow: 0.5 }); box(g, 1.6, 0.9, 0.06, 0xBFE6FF, -0.4, 2.3, -0.29, { glow: 0.5 });
    box(g, 1.4, 0.1, 1.8, 0x3AC8E8, 1.8, 0.05, -1.2, { glow: 0.3 }); box(g, 5.0, 0.08, 2.4, 0x3EA84A, 0, 0.04, 1.4); box(g, 0.05, 0.1, 2.4, 0xFFFFFF, 0, 0.09, 1.4); tor(g, 0.4, 0.03, 0xFFFFFF, 0, 0.09, 1.4, { rx: PI / 2 });
    for (const sd of [-1, 1]) { const gl = group(); gl.position.set(sd * 2.4, 0, 1.4); g.add(gl); for (const z of [-0.5, 0.5]) cyl(gl, 0.04, 0.04, 0.7, 0xFFFFFF, 0, 0.35, z); cyl(gl, 0.04, 0.04, 1.0, 0xFFFFFF, 0, 0.7, 0, { rx: PI / 2 }); }
    const b = B.soccerBall(); b.g.scale.setScalar(0.08); b.g.position.set(0.7, 0.05, 1.6); g.add(b.g); return { g, top: 4.0 }; };
  B.firHouseB = () => { const m = B.firGiant(); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28; box(m.g, 0.6, 0.55, 0.6, [0xFF5A8A, 0x6FB6FF, 0xFFD36E][q % 3], Math.cos(a) * 2.7, 0.28, Math.sin(a) * 2.7); } return m; };
  B.snowmanGold = () => { const m = B.snowmanHouse(); m.g.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xFFFFFF && o.geometry.type === 'SphereGeometry' && o.geometry.parameters.radius > 1) { o.material = new THREE.MeshStandardMaterial({ color: 0xFFC83A, metalness: 0.3, roughness: 0.35, emissive: 0xFFB020, emissiveIntensity: 0.18 }); } }); return m; };
  B.cherry = () => { const g = group(); // a pair of cherries: two shiny red cherry houses on green stems with a leaf
    for (const [x, z] of [[-1.25, 0.2], [1.3, -0.2]]) { sph(g, 1.55, 0xD8102E, x, 1.55, z, { seg: 26, rough: 0.2 }); sph(g, 0.25, 0xFFFFFF, x - 0.5, 2.3, z + 1.15, { seg: 8, glow: 0.6, transparent: 0.7 }); }
    cyl(g, 0.08, 0.08, 3.4, 0x3E7A2A, -0.6, 4.4, 0, { rz: -0.4 }); cyl(g, 0.08, 0.08, 3.4, 0x3E7A2A, 0.6, 4.4, 0, { rz: 0.35 }); sph(g, 0.9, 0x3EA84A, 0.9, 6.0, 0, { s: [1, 0.2, 0.5], rz: 0.4, seg: 12 });
    door(g, -1.25, 0.1, 1.73, 0.55, 0.85, 0x8A1A22, 0, -0.3); win(g, 1.3, 1.8, 1.35, 0.4, 0.4); win(g, -1.25, 2.0, 1.5, 0.3, 0.3); return { g, top: 6.6 }; };
  B.cubaIsland = () => { const g = group(); // Cuba itself: a long green island in a turquoise sea, palms, a little white capitol dome, a pink classic car and a big Cuban flag
    cyl(g, 2.7, 2.8, 0.2, 0x3AC8E0, 0, 0.1, 0, { seg: 36, transparent: 0.85 }); const s = new THREE.Shape(); s.moveTo(-2.5, 0.4); s.quadraticCurveTo(-1.5, 1.1, 0, 0.7); s.quadraticCurveTo(1.6, 0.4, 2.5, -0.6); s.lineTo(2.2, -0.9); s.quadraticCurveTo(0.8, -0.2, -0.4, -0.2); s.quadraticCurveTo(-1.6, -0.3, -2.4, 0.0); s.closePath();
    const isl = shape3(g, s, 0.4, 0x6AC85A, 0, 0.2, 0); isl.rotation.x = -PI / 2; isl.position.set(0, 0.2, 0.3); isl.scale.set(1, 1.6, 1);
    box(g, 1.0, 0.6, 0.6, 0xFFFFFF, -0.4, 0.9, 0.0); sph(g, 0.35, 0xFFFFFF, -0.4, 1.25, 0, { half: true, seg: 14 }); cyl(g, 0.05, 0.05, 0.4, 0xFFFFFF, -0.4, 1.7, 0); win(g, -0.4, 0.85, 0.31, 0.3, 0.3);
    for (const [x, z] of [[-2.0, 0.0], [1.5, -0.9], [0.6, 0.3], [-1.2, -0.4]]) { cyl(g, 0.06, 0.09, 1.6, 0x8A6A4A, x, 1.4, z, { rz: 0.1 }); for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28; box(g, 0.8, 0.04, 0.2, 0x3EA84A, x + Math.cos(a) * 0.35, 2.2, z + Math.sin(a) * 0.35, { ry: -a, rz: -0.4 }); } }
    const c = group(); c.position.set(1.0, 0.6, 0.9); c.scale.setScalar(0.3); g.add(c); box(c, 3.8, 0.8, 1.7, 0xFF8AB8, 0, 0.75, 0, { r: 0.35 }); box(c, 1.8, 0.65, 1.55, 0xFFFFFF, -0.3, 1.45, 0, { r: 0.25 });
    flag(g, 'cu', 0.2, 0.6, -0.6, 2.6, 1.7, 3.6); return { g, top: 4.6 }; };
  B.heartBig = () => { const g = group(); // a heart house: a big red heart standing on a pink base, windows and a door, glowing softly
    cyl(g, 2.2, 2.3, 0.4, 0xFFB8D0, 0, 0.2, 0, { seg: 28 }); heart(g, 0, 3.0, 0, 2.6, 0xE8204A, 0.9, { glow: 0.25 });
    door(g, 0, 0.9, 0.47, 0.6, 0.95, 0xFFB8D0); for (const x of [-1.3, 1.3]) win(g, x, 3.6, 0.47, 0.45, 0.45); bulbs(g, Array.from({ length: 22 }, (_, q) => { const t = q / 22 * 6.28; return [Math.sin(t) * 2.4 * 1.0, 3.0 + (Math.cos(t) * 1.3 - Math.cos(2 * t) * 0.5 - 0.2) * 1.0, 0.5]; }), 0.09);
    return { g, top: 6.2 }; };
  B.kremlinFir = () => { const g = group(); const r = 0xC83A2A; // the Kremlin palace: a red palace with a green roof and a tower with a red star; a fir on the roof
    box(g, 4.6, 2.4, 2.6, 0xF2E6CC, 0, 1.2, 0); box(g, 4.7, 0.5, 2.7, 0x3E8A5A, 0, 2.65, 0); for (let q = 0; q < 8; q++) win(g, -2.0 + q * 0.57, 1.3, 1.31, 0.3, 0.7);
    box(g, 1.2, 4.0, 1.2, r, 1.9, 2.0, -0.6); cone(g, 0.9, 2.2, 0x3E8A5A, 1.9, 5.1, -0.6, { seg: 4, ry: PI / 4 }); const st = group(); st.position.set(1.9, 6.6, -0.6); g.add(st); starSolid(st, 0.4, 0.15, 0xE8203A, 0, 0, 0, { glow: 1.5 }); spin(st, 0.6);
    for (let q = 0; q < 10; q++) box(g, 0.25, 0.35, 0.2, r, -2.25 + q * 0.5, 0.2, 1.5); door(g, 0, 0, 1.31, 0.8, 1.3, 0xC8A05A);
    const f = group(); f.position.set(-0.7, 2.9, 0); g.add(f); for (let q = 0; q < 4; q++) cone(f, 1.0 - q * 0.2, 1.1, 0x2E8A4E, 0, 0.6 + q * 0.6, 0, { seg: 8, flat: true }); bulbs(f, Array.from({ length: 14 }, (_, q) => { const t = q / 14, a = t * 6.28 * 3; return [Math.cos(a) * (0.9 - t * 0.7), 0.4 + t * 2.4, Math.sin(a) * (0.9 - t * 0.7)]; }), 0.07); crowns.star(0xFFD36E)(f, 2.4);
    return { g, top: 7.4 }; };
  B.tower10000u = () => tower(0x5AC8D8, 36, '10000', crowns.star(0xFFD36E));
  B.fir500 = () => { const g = group(); // a fir 500 storeys tall: a towering stack of fir tiers with lit windows inside, a star on top
    cyl(g, 0.8, 1.0, 1.4, 0x7A4E2A, 0, 0.7, 0); for (let q = 0; q < 12; q++) { const r = 2.6 - q * 0.19, y = 1.4 + q * 2.4; cone(g, r, 3.2, 0x2E8A4E, 0, y + 1.6, 0, { seg: 10, flat: true }); cone(g, r * 0.5, 0.8, 0xFFFFFF, 0, y + 2.7, 0, { seg: 10 }); for (const a of [0.3, 2.4, 4.4]) win(g, Math.cos(a) * r * 0.55, y + 1.0, Math.sin(a) * r * 0.55, 0.3, 0.35, PI / 2 - a); }
    bulbs(g, Array.from({ length: 80 }, (_, q) => { const t = q / 80, a = t * 6.28 * 10, r = 2.4 * (1 - t * 0.8); return [Math.cos(a) * r, 1.8 + t * 28.5, Math.sin(a) * r]; }), 0.1);
    plate(g, '500', 0, 2.4, 2.1, 1.2, 0.6, '#1A1D44', '#FFD36E'); crowns.star(0xFFD36E)(g, 31.0); door(g, 0, 0, 1.01, 0.6, 1.0, 0x5A3A28); return { g, top: 34.0 }; };
  B.petronas = () => { const g = group(); const st = { metal: 0.6, rough: 0.25 }; // twin towers: two silver stepped towers joined by a sky bridge, spires on top
    for (const x of [-1.3, 1.3]) { for (let q = 0; q < 6; q++) { const r = 1.05 - q * 0.1; cyl(g, r, r, 6.0 - q * 0.5, 0xC9CED8, x, 3.0 + q * 5.6 - q * q * 0.15, 0, { seg: 8, ...st }); } cone(g, 0.18, 5.0, 0xE8EEF6, x, 33.0, 0, { seg: 8, ...st });
      for (let y = 1.2; y < 28; y += 1.2) for (const a of [0, 0.8, -0.8]) win(g, x + Math.sin(a) * 1.0, y, Math.cos(a) * 1.0, 0.25, 0.35, a); }
    box(g, 1.8, 0.6, 0.5, 0xC9CED8, 0, 13.5, 0, st); for (const sd of [-1, 1]) cyl(g, 0.06, 0.06, 2.4, 0xC9CED8, sd * 0.5, 12.3, 0, { rz: sd * 0.6, ...st });
    door(g, 0, 0, 0.8, 0.8, 1.2, 0x3A4258); box(g, 4.6, 0.4, 2.8, 0xE8E2D6, 0, 0.2, 0); return { g, top: 35.5 }; };
  B.nyHatFir = () => { const m = B.santaHatHouse(); const g = m.g; const f = group(); f.position.set(2.3, 0, 1.9); f.scale.setScalar(0.45); g.add(f); // a New Year hat house with a little fir beside it
    cyl(f, 0.25, 0.3, 0.8, 0x7A4E2A, 0, 0.4, 0); for (let q = 0; q < 3; q++) cone(f, 1.4 - q * 0.35, 1.6, 0x2E8A4E, 0, 1.4 + q * 1.0, 0, { seg: 8, flat: true }); bulbs(f, Array.from({ length: 12 }, (_, q) => { const t = q / 12, a = t * 6.28 * 2; return [Math.cos(a) * (1.2 - t), 0.9 + t * 3, Math.sin(a) * (1.2 - t)]; }), 0.15); crowns.star(0xFFD36E)(f, 3.6); return m; };
  B.burjSofia = () => B.burj();
  B.bauble = () => { const g = group(); // a Christmas-tree bauble house: a shiny ball with stripes and glitter, a gold cap and a hanging loop, on a little stand
    cyl(g, 1.4, 1.7, 0.4, 0xFFFFFF, 0, 0.2, 0, { seg: 24 }); sph(g, 2.4, 0x2F5AC8, 0, 2.8, 0, { seg: 32, metal: 0.4, rough: 0.2 }); for (const y of [2.0, 3.6]) tor(g, 2.3 - Math.abs(y - 2.8) * 0.2, 0.12, 0xFFD36E, 0, y, 0, { rx: PI / 2, metal: 0.5 });
    for (let q = 0; q < 24; q++) { const a = q * 2.4, b = ((q * 0.29) % 1.4) - 0.7; sph(g, 0.07, 0xFFFFFF, Math.cos(a) * 2.38 * Math.cos(b), 2.8 + Math.sin(b) * 2.38, Math.sin(a) * 2.38 * Math.cos(b), { glow: 2, seg: 6 }); }
    cyl(g, 0.6, 0.6, 0.6, 0xFFC83A, 0, 5.35, 0, { seg: 16, ...gd }); tor(g, 0.4, 0.08, 0xFFC83A, 0, 5.95, 0, { ...gd });
    door(g, 0, 0.4, 2.3, 0.6, 1.0, 0xFFD36E, 0, -0.35); for (const a of [-0.8, 0.8]) win(g, Math.sin(a) * 2.3, 2.9, Math.cos(a) * 2.3, 0.4, 0.45, a); return { g, top: 6.6 }; };
  B.candyCane = () => { const g = group(); // a giant candy cane with a big red bow, standing on a snowy base
    const t = K.canvasTex(64, 256, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#E0203D'; for (let q = -4; q < 12; q++) { c.beginPath(); c.moveTo(0, q * 32); c.lineTo(w, q * 32 + 40); c.lineTo(w, q * 32 + 56); c.lineTo(0, q * 32 + 16); c.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, 3);
    const mat = new THREE.MeshStandardMaterial({ map: t, roughness: 0.35 }); const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.75, 7.0, 24), mat); sh.position.y = 3.5; sh.castShadow = true; g.add(sh);
    const t2 = t.clone(); t2.repeat.set(6, 1); t2.needsUpdate = true; const hook = new THREE.Mesh(new THREE.TorusGeometry(1.4, 0.75, 16, 40, PI), new THREE.MeshStandardMaterial({ map: t2, roughness: 0.35 })); hook.position.set(-1.4, 7.0, 0); hook.castShadow = true; g.add(hook);
    for (const sd of [-1, 1]) sph(g, 0.6, 0xD8263D, sd * 0.6, 5.0, 0.8, { s: [1.2, 0.7, 0.4], rz: sd * 0.3, seg: 14 }); sph(g, 0.3, 0xD8263D, 0, 5.0, 0.85, { seg: 10 }); for (const sd of [-1, 1]) box(g, 0.3, 1.2, 0.08, 0xD8263D, sd * 0.3, 4.3, 0.85, { rz: sd * 0.35 });
    puffs(g, [[0, 0.3, 0, 1.2], [-1.0, 0.25, 0.4, 0.8], [1.0, 0.25, 0.3, 0.8]], 0xFFFFFF); door(g, 0, 0.6, 0.76, 0.6, 1.0, 0x2E8A4E); for (const y of [2.8, 3.8]) win(g, 0, y + 0.8, 0.77, 0.35, 0.4); return { g, top: 9.4 }; };
  B.r10House = () => { const g = group(); // a football star's house in Brazil's colours: yellow walls, green roof, a big number 10, a football on a stand, the flag of Brazil
    box(g, 4.0, 3.0, 3.0, 0xFFD32A, 0, 1.5, 0); const s = new THREE.Shape(); s.moveTo(-2.3, 0); s.lineTo(2.3, 0); s.lineTo(0, 1.5); s.closePath(); shape3(g, s, 3.4, 0x1FA84A, 0, 3.0, -1.7);
    plate(g, '10', 0, 3.7, 1.72, 1.0, 0.8, '#1FA84A', '#FFD32A'); door(g, 0, 0, 1.51, 0.8, 1.4, 0x1F3F98); for (const x of [-1.2, 1.2]) win(g, x, 1.7, 1.51, 0.6, 0.6); flag(g, 'br', 1.6, 3.4, -0.8, 1.8, 1.2, 2.6);
    const b = B.soccerBall(); b.g.scale.setScalar(0.22); b.g.position.set(-2.2, 0.8, 1.8); g.add(b.g); cyl(g, 0.3, 0.4, 0.8, 0x1FA84A, -2.2, 0.4, 1.8); spin(b.g, 1.2);
    bulbs(g, Array.from({ length: 14 }, (_, q) => { const t = q / 13; return [-2.2 + t * 4.4, 3.05 + 1.4 * (1 - Math.abs(t * 2 - 1)), 1.75]; }), 0.09); return { g, top: 5.4 }; };
  return B;
}
