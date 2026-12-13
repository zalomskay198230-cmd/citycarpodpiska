// SERIES 4 HOUSES — the 27 orders left over from series 3, then the earliest new ones.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels4(THREE, K, B, live) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, face, cottage, tower, crowns, group, shape3, heart, cat, spin } = K;
  const flag = B._flag, flagPanel = B._flagPanel, lathe = B._lathe, flagTower = B._flagTower, wrap = B._wrap, flap = B._flap;
  const recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs, windowsLine = B._windowsLine;
  const PI = Math.PI;
  const gd = { metal: 0.3, rough: 0.35, glow: 0.18 };

  B._FLAGS.ua = (c, w, h) => { c.fillStyle = '#1F6FD8'; c.fillRect(0, 0, w, h / 2); c.fillStyle = '#FFD500'; c.fillRect(0, h / 2, w, h / 2); };

  // a standing figure as a house: a bell-shaped body with a door, a round head with a face, arms; hair and hats are added by each model
  function doll(o) { const g = group(); const f = group(); f.scale.setScalar(o.s || 1); g.add(f);
    lathe(f, o.body || [[0, 0], [2.0, 0], [1.9, 0.6], [1.55, 2.2], [1.1, 3.8], [0.9, 4.4], [0, 4.45]], o.dress, 0, 0, 0, { seg: 32 });
    if (o.belt) tor(f, 1.1, 0.12, o.belt, 0, 3.8, 0, { rx: PI / 2 });
    cyl(f, 0.22, 0.26, 0.4, o.skin, 0, 4.6, 0); sph(f, 1.0, o.skin, 0, 5.5, 0.05, { seg: 28 }); face(f, 0, 5.4, 0.98, 0.72);
    for (const sd of [-1, 1]) { cap(f, 0.22, 1.5, o.sleeve || o.dress, sd * 1.25, 3.4, 0.2, { rz: sd * 0.5 }); sph(f, 0.26, o.glove || o.skin, sd * 1.7, 2.6, 0.35, { seg: 10 }); }
    door(f, 0, 0, 1.92, 0.8, 1.25, o.door || 0x8A5A34, 0, -0.08); win(f, -0.85, 1.6, 1.55, 0.36, 0.36, -0.45); win(f, 0.85, 1.6, 1.55, 0.36, 0.36, 0.45);
    return { g, f, top: 7.0 * (o.s || 1) }; }
  // a dog sitting: body, chest, head with a muzzle and floppy ears, tail
  function dog(c, c2, s = 1) { const g = group(); const d = group(); d.scale.setScalar(s); g.add(d);
    sph(d, 1.7, c, 0, 1.7, -0.3, { s: [1, 1.1, 1.1], seg: 24 }); sph(d, 1.0, c2, 0, 1.9, 0.9, { s: [1, 1.2, 0.6], seg: 16 });
    for (const sd of [-1, 1]) { cap(d, 0.35, 1.1, c2, sd * 0.75, 0.7, 1.0); sph(d, 0.42, c2, sd * 0.75, 0.25, 1.35, { s: [1, 0.6, 1.2], seg: 10 }); }
    sph(d, 1.15, c2, 0, 3.75, 0.25, { seg: 24 }); sph(d, 0.6, c2, 0, 3.45, 1.2, { s: [1, 0.8, 1.1], seg: 14 }); sph(d, 0.2, 0x1A1A22, 0, 3.65, 1.85, { seg: 10 });
    for (const sd of [-1, 1]) { sph(d, 0.55, c, sd * 1.05, 4.0, 0.1, { s: [0.45, 1.1, 0.8], rz: sd * 0.5, seg: 12 }); sph(d, 0.14, 0x1A1A22, sd * 0.42, 4.05, 1.17, { seg: 10 }); sph(d, 0.05, 0xFFFFFF, sd * 0.42 + 0.04, 4.1, 1.29, { seg: 6 }); }
    sph(d, 0.55, c, 0.6, 4.25, 0.5, { s: [1, 0.7, 0.6], seg: 12 }); cap(d, 0.25, 1.2, c2, 1.5, 0.9, -1.4, { rz: -0.9 }); cyl(d, 0.12, 0.12, 0.25, 0xFF7A9A, 0, 3.15, 1.55, { rx: PI / 2 });
    tor(d, 0.95, 0.12, 0xD8263D, 0, 2.95, 0.3, { rx: PI / 2 - 0.2 });
    door(d, 0, 0.05, 1.45, 0.55, 0.95, 0x8A5A34); win(d, 0, 1.95, 1.5, 0.3, 0.3);
    return { g, d, top: 5.2 * s }; }

  // ======================= the first house =======================
  B.goldHouse = () => { const g = group(); // a golden house for @altynbekaisana_: a gold mansion with a crown roof, shining columns and sparkles
    box(g, 4.4, 3.4, 3.4, 0xFFC83A, 0, 1.7, 0, gd); box(g, 4.7, 0.3, 3.7, 0xFFE27A, 0, 3.55, 0, gd);
    for (const x of [-1.6, -0.55, 0.55, 1.6]) { cyl(g, 0.18, 0.2, 3.2, 0xFFF3C0, x, 1.6, 1.95, { seg: 12, ...gd }); }
    const s = new THREE.Shape(); s.moveTo(-2.4, 0); s.lineTo(2.4, 0); s.lineTo(0, 1.2); s.closePath(); shape3(g, s, 0.3, 0xFFE27A, 0, 3.7, 1.75, gd);
    box(g, 3.0, 1.6, 2.6, 0xFFC83A, 0, 4.5, -0.3, gd); for (let q = 0; q < 5; q++) cone(g, 0.32, 0.9, 0xFFE27A, -1.2 + q * 0.6, 5.7, 0.9, { seg: 8, ...gd });
    for (let q = 0; q < 5; q++) sph(g, 0.12, [0xFF3A5A, 0x3AA0E8, 0x3EC86A][q % 3], -1.2 + q * 0.6, 6.2, 0.9, { glow: 1.2, seg: 8 });
    sph(g, 0.8, 0xFFE27A, 0, 5.6, -0.3, { half: true, seg: 24, ...gd }); sph(g, 0.25, 0xFFFFFF, 0, 6.5, -0.3, { glow: 2.5, seg: 10 });
    door(g, 0, 0, 1.72, 0.9, 1.6, 0xFFF3C0); for (const x of [-1.6, 1.6]) for (const y of [1.2, 2.5]) win(g, x * 0.68, y, 1.72, 0.45, 0.6);
    win(g, -0.9, 4.5, 1.01, 0.4, 0.5); win(g, 0.9, 4.5, 1.01, 0.4, 0.5);
    const sw = group(); g.add(sw); for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: 0xFFE27A, emissiveIntensity: 2.4 })); m.position.set(Math.cos(a) * 3.1, 1 + (q % 4) * 1.3, Math.sin(a) * 3.1); sw.add(m); } spin(sw, 0.6);
    for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; cyl(g, 0.35, 0.4, 0.3, 0xFFC83A, Math.cos(a) * 2.9, 0.15, Math.sin(a) * 2.6, { ...gd }); }
    bulbs(g, Array.from({ length: 14 }, (_, q) => [-2.25 + q * 0.35, 3.45, 1.88]), 0.08);
    return { g, top: 6.9 }; };

  // ======================= the queue from series 3 =======================
  B.tower10000s = () => tower(0x8E6FD8, 36, '10000', crowns.star(0xFFD36E));
  B.minion = () => { const g = group(); const y = 0xFFD83A, bl = 0x2F5AA8; // a yellow minion in blue dungarees, one goggle, holding a banana
    lathe(g, [[0, 0], [1.6, 0], [1.75, 0.6], [1.75, 4.2], [1.5, 5.2], [0.9, 5.8], [0, 6.0]], y, 0, 0, 0, { seg: 32 });
    lathe(g, [[0, 0], [1.66, 0], [1.81, 0.6], [1.81, 2.0], [0, 2.0]], bl, 0, 0, 0, { seg: 32 }); box(g, 1.6, 1.2, 0.3, bl, 0, 2.5, 1.6);
    for (const sd of [-1, 1]) box(g, 0.2, 1.8, 0.1, bl, sd * 0.9, 3.0, 1.62, { rz: sd * 0.3 });
    cyl(g, 1.78, 1.78, 0.4, 0x2A2E40, 0, 4.4, 0, { seg: 32 }); cyl(g, 0.85, 0.85, 0.4, 0xC9CED8, 0, 4.4, 1.55, { rx: PI / 2, metal: 0.7 }); sph(g, 0.65, 0xFFFFFF, 0, 4.4, 1.62, { s: [1, 1, 0.4], seg: 18 }); sph(g, 0.32, 0x8A5A34, 0, 4.4, 1.85, { s: [1, 1, 0.4], seg: 12 }); sph(g, 0.15, 0x1A1A22, 0, 4.4, 1.95, { seg: 8 });
    tor(g, 0.45, 0.06, 0x2A2E40, 0, 3.4, 1.62, { arc: PI, rz: PI });
    for (let q = 0; q < 6; q++) cyl(g, 0.02, 0.02, 0.6, 0x1A1A22, -0.4 + q * 0.16, 6.2, 0, { rz: (q - 2.5) * 0.15 });
    for (const sd of [-1, 1]) cap(g, 0.25, 1.4, y, sd * 1.95, 2.9, 0.2, { rz: sd * 0.5 });
    const bn = group(); bn.position.set(2.35, 2.4, 0.6); bn.rotation.z = -0.5; g.add(bn); tor(bn, 0.8, 0.22, 0xFFE24A, 0, 0, 0, { arc: PI * 0.8, rz: 0.3 }); sph(bn, 0.12, 0x5A3A1A, 0.85, 0.55, 0, { seg: 6 });
    door(g, 0, 0, 1.75, 0.6, 1.0, 0x1A3A78); win(g, -0.9, 2.2, 1.58, 0.3, 0.3, -0.5);
    return { g, top: 6.6 }; };
  B.nyHouseUS = () => { const m = cottage(0xF4EAD8, 0x8A3A3A, { door: 0x2E8A4E }); const g = m.g; // an American house dressed for New Year: lights everywhere, a wreath, candy canes, an inflatable snowman
    bulbs(g, Array.from({ length: 24 }, (_, q) => { const t = q / 23; return [-2.1 + t * 4.2, 2.6 + 1.8 * (1 - Math.abs(t * 2 - 1)), 1.78]; }), 0.1);
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-1.75 + q * 0.32, 0.12, 1.75]), 0.09); bulbs(g, Array.from({ length: 10 }, (_, q) => [1.82, 0.3 + q * 0.25, 1.5]), 0.08); bulbs(g, Array.from({ length: 10 }, (_, q) => [-1.82, 0.3 + q * 0.25, 1.5]), 0.08);
    tor(g, 0.32, 0.12, 0x2E8A4E, 0, 1.15, 1.6); sph(g, 0.1, 0xD8263D, 0, 0.85, 1.7, { seg: 8 });
    for (const x of [-1.9, 1.9]) { const c = group(); c.position.set(x, 0, 2.3); g.add(c); cyl(c, 0.08, 0.08, 1.2, 0xFFFFFF, 0, 0.6, 0); tor(c, 0.22, 0.08, 0xD8263D, 0.22, 1.2, 0, { arc: PI }); }
    const sn = group(); sn.position.set(2.4, 0, 1.0); g.add(sn); sph(sn, 0.6, 0xFFFFFF, 0, 0.6, 0); sph(sn, 0.42, 0xFFFFFF, 0, 1.5, 0); cyl(sn, 0.3, 0.3, 0.4, 0x2A2E40, 0, 2.0, 0); cone(sn, 0.07, 0.3, 0xFF8A1E, 0, 1.5, 0.45, { rx: PI / 2 });
    const sb = group(); sb.position.set(-0.9, 4.15, -0.2); g.add(sb); for (let q = 0; q < 4; q++) cone(sb, 0.2, 0.5, 0xB8743A, q * 0.55, 0.1, 0, { rz: PI / 2 + 0.3, seg: 6 }); box(sb, 1.0, 0.4, 0.6, 0xD8263D, 2.2, 0, 0);
    m.top = 5.0; return m; };
  B.flagArmenia = () => { const m = cottage(0xFFEAD8, 0xC8663D, { flowers: 0xFF5A6E }); const g = m.g; // a cottage with a VERY tall flagpole and the flag of Armenia
    cyl(g, 0.12, 0.16, 26, 0xD8DCE6, 2.4, 13, -1.2, { metal: 0.6 }); sph(g, 0.25, 0xFFD36E, 2.4, 26.1, -1.2, { metal: 0.6, seg: 10 });
    flag(g, 'am', 2.4, 19.6, -1.2, 5.0, 3.2, 6.0); cyl(g, 0.5, 0.6, 0.4, 0xC9CED8, 2.4, 0.2, -1.2);
    m.top = 27; return m; };
  B.grinch = () => { const m = doll({ dress: 0x6AB84A, skin: 0x8AD05A, sleeve: 0x6AB84A, door: 0xD8263D, s: 1.05 }); const f = m.f; // the Grinch in a Santa hat with a sack of gifts
    for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; sph(f, 0.35, 0x5AA83A, Math.cos(a) * 1.5, 2.2 + Math.sin(q * 3) * 0.5, Math.sin(a) * 1.5, { seg: 8 }); }
    const h = group(); h.position.set(0.2, 6.2, -0.1); h.rotation.z = -0.5; f.add(h); cone(h, 0.9, 2.0, 0xD8263D, 0, 1.0, 0, { seg: 18 }); tor(h, 0.88, 0.22, 0xFFFFFF, 0, 0, 0, { rx: PI / 2 }); sph(h, 0.3, 0xFFFFFF, 0, 2.05, 0, { seg: 10 });
    for (const sd of [-1, 1]) { sph(f, 0.26, 0xFFE24A, sd * 0.38, 5.6, 0.92, { seg: 10 }); sph(f, 0.1, 0xD8263D, sd * 0.38, 5.6, 1.15, { seg: 6 }); }
    tor(f, 0.5, 0.06, 0x2A4A1A, 0, 5.05, 0.9, { arc: PI, rz: PI + 0.2 }); sph(f, 1.0, 0xC8A070, -2.1, 1.0, -0.3, { s: [1, 1.2, 1], seg: 14 }); box(f, 0.5, 0.5, 0.5, 0xD8263D, -2.1, 2.3, -0.3);
    m.top = 9.4; return m; };
  B.footballer = () => { const m = doll({ dress: 0xE8E8F0, skin: 0xF2C8A6, sleeve: 0xD8263D, body: [[0, 0], [1.6, 0], [1.6, 1.4], [1.7, 1.6], [1.75, 3.8], [1.2, 4.3], [0, 4.4]], door: 0x2A2E40 }); const f = m.f; // a footballer in a red kit, number 10, the ball at his feet
    lathe(f, [[0, 1.6], [1.72, 1.6], [1.8, 3.9], [1.25, 4.35], [0, 4.4]], 0xD8263D, 0, 0, 0, { seg: 32 }); plate(f, '10', 0, 3.0, 1.79, 1.0, 0.7, '#D8263D', '#FFFFFF');
    sph(f, 1.02, 0x3A2A1A, 0, 5.7, -0.05, { half: true, seg: 24 }); const b = B.soccerBall(); b.g.scale.setScalar(0.32); b.g.position.set(1.9, 0, 1.4); f.add(b.g);
    m.top = 7.0; return m; };
  B.towerMillionaire = () => flagTower(0xFFC83A, 40, '10000000', 'kz');
  B.shawarma100 = () => { const g = group(); // a shawarma of 100 floors: a lavash wrap stuffed with lettuce, tomato and meat; windows all the way up
    cyl(g, 1.6, 1.8, 19, 0xE8C88A, 0, 9.5, 0, { seg: 24 }); for (let q = 0; q < 12; q++) tor(g, 1.68 - q * 0.01, 0.06, 0xC8984A, 0, 1.4 + q * 1.5, 0, { rx: PI / 2 + 0.25 });
    lathe(g, [[0, 19], [1.62, 19], [1.7, 19.6], [0, 19.8]], 0x6AC84A, 0, 0, 0, { seg: 24 }); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; sph(g, 0.5, [0x6AC84A, 0xE8323A, 0xA0582A][q % 3], Math.cos(a) * 1.0, 19.9, Math.sin(a) * 1.0, { s: [1, 0.6, 1], seg: 10 }); }
    for (let y = 1.6; y < 18.5; y += 1.4) for (const a of [0.1, -0.6, 0.8]) win(g, Math.sin(a) * 1.72, y, Math.cos(a) * 1.72, 0.32, 0.42, a);
    plate(g, '100', 0, 17.8, 1.85, 1.3, 0.7, '#FFF3D6', '#A0582A'); box(g, 3.6, 0.3, 3.0, 0xFFFFFF, 0, 0.15, 0); door(g, 0, 0.3, 1.78, 0.7, 1.0, 0x8A5A34);
    return { g, top: 21 }; };
  B.tower1bn = () => tower(0xE8478A, 48, '1000000000', crowns.heart(0xFFFFFF));
  B.phoneBooth = () => { const g = group(); const r = 0xB8202E; // a red telephone box dressed with burgundy velvet baubles and fir branches
    box(g, 2.6, 5.2, 2.6, r, 0, 2.6, 0, { r: 0.12 }); box(g, 2.9, 0.4, 2.9, r, 0, 5.4, 0); sph(g, 1.25, r, 0, 5.6, 0, { half: true, seg: 20, s: [1, 0.45, 1] });
    for (let rr = 0; rr < 4; rr++) for (let c = 0; c < 3; c++) win(g, -0.7 + c * 0.7, 1.6 + rr * 0.8, 1.32, 0.5, 0.55);
    plate(g, 'TELEPHONE', 0, 4.9, 1.32, 2.1, 0.32, '#1A1A22', '#FFFFFF'); door(g, 0.95, 0.05, 1.33, 0.12, 1.1, 0xD8D8D8);
    for (let q = 0; q < 14; q++) { const t = q / 13; const x = -1.4 + t * 2.8; cone(g, 0.3, 0.7, 0x2E7A4A, x, 5.15 - Math.sin(t * PI) * 0.4, 1.45, { rz: PI / 2 + (q % 2 ? 0.4 : -0.4), seg: 6 }); }
    for (let q = 0; q < 7; q++) sph(g, 0.22, 0x7A1A2E, -1.3 + q * 0.43, 4.65 - Math.sin(q / 6 * PI) * 0.4, 1.55, { rough: 1, seg: 12 });
    for (const sd of [-1, 1]) for (let q = 0; q < 4; q++) sph(g, 0.2, 0x7A1A2E, sd * 1.45, 1.2 + q * 1.1, 1.0, { rough: 1, seg: 10 });
    return { g, top: 6.4 }; };
  B.skyscraperRU = () => { const m = flagTower(0x6FB6FF, 55, '', 'ru'); for (let q = 0; q < 3; q++) box(m.g, 4.2, 0.25, 4.2, 0xBFE3FF, 0, 14 + q * 14, 0, { glow: 0.6 }); return m; };
  B.titanic = () => { const g = group(); // the Titanic: a black hull, white decks, four buff funnels with black tops, portholes
    const s = new THREE.Shape(); s.moveTo(-2.4, 0); s.lineTo(1.8, 0); s.quadraticCurveTo(2.6, 0.2, 2.8, 1.6); s.lineTo(-2.6, 1.6); s.closePath();
    const h = shape3(g, s, 1.8, 0x1A1D28, 0, 0, -0.9); h.rotation.y = -PI / 2; h.position.set(0.9, 0.2, 0); box(g, 1.85, 0.25, 5.3, 0xD8263D, 0, 0.3, 0);
    box(g, 1.6, 0.9, 4.0, 0xFFFFFF, 0, 2.2, -0.1); box(g, 1.3, 0.7, 3.2, 0xFFFFFF, 0, 3.0, -0.2);
    for (let q = 0; q < 4; q++) { cyl(g, 0.24, 0.26, 1.6, 0xE8B870, 0, 4.1, -1.4 + q * 0.85, { seg: 12, rx: -0.12 }); cyl(g, 0.25, 0.25, 0.3, 0x1A1A22, 0, 4.95, -1.4 + q * 0.85 - 0.1, { seg: 12, rx: -0.12 }); }
    for (let q = 0; q < 12; q++) for (const sd of [-1, 1]) sph(g, 0.08, 0xFFE3A0, sd * 0.93, 1.2, -2.0 + q * 0.38, { glow: 1.5, seg: 6 });
    for (let q = 0; q < 8; q++) win(g, 0.81, 2.2, -1.7 + q * 0.45, 0.22, 0.3, PI / 2); door(g, 0, 1.75, 1.92, 0.4, 0.7, 0x8A5A34);
    cyl(g, 2.4, 2.5, 0.2, 0x6FB6FF, 0, 0.1, 0, { s: [1, 1, 1.4], transparent: 0.75 });
    g.rotation.y = PI / 2 + 0.35; const w = group(); w.add(g); return wrap({ g: w, top: 5.4 }, 1.35); };
  B.blackNeon = () => { const g = group(); // a black house of 4 floors with glowing neon edges
    box(g, 4.2, 6.0, 3.6, 0x1E2028, 0, 3.0, 0);
    for (let f = 1; f <= 4; f++) box(g, 4.3, 0.08, 3.7, f % 2 ? 0xFF3AD8 : 0x3AD8FF, 0, f * 1.5, 0, { glow: 2.4 });
    for (const x of [-2.1, 2.1]) for (const z of [-1.8, 1.8]) box(g, 0.08, 6.0, 0.08, 0x3AD8FF, x, 3.0, z, { glow: 2.4 });
    for (let f = 0; f < 4; f++) for (const x of [-1.3, 0, 1.3]) { if (f === 0 && x === 0) continue; win(g, x, 0.75 + f * 1.5, 1.81, 0.55, 0.65); }
    door(g, 0, 0, 1.81, 0.8, 1.2, 0x3A3E4A); plate(g, '4', 0, 5.6, 1.81, 0.6, 0.5, '#1E2028', '#FF3AD8');
    return { g, top: 6.2 }; };
  B.tower9991 = () => flagTower(0xD8263D, 40, '9991', 'kg');
  B.snegurochka = () => { const m = doll({ dress: 0x6FB6FF, skin: 0xFFE2CF, sleeve: 0x6FB6FF, glove: 0xFFFFFF, door: 0xFFFFFF, belt: 0xFFFFFF, s: 1.05 }); const f = m.f; // Snegurochka: a blue coat trimmed with white fur, a kokoshnik, a long blonde braid
    tor(f, 1.95, 0.2, 0xFFFFFF, 0, 0.15, 0, { rx: PI / 2 }); box(f, 0.3, 3.8, 0.1, 0xFFFFFF, 0, 2.0, 1.75, { rx: -0.25 });
    for (let q = 0; q < 14; q++) { const a = q * 2.1, y = 0.6 + (q % 7) * 0.5; sph(f, 0.08, 0xFFFFFF, Math.cos(a) * (1.9 - y * 0.18), y, Math.sin(a) * (1.9 - y * 0.18), { glow: 1, seg: 6 }); }
    const hair = 0xFFD86E; sph(f, 1.05, hair, 0, 5.65, -0.15, { seg: 24 }); for (let q = 0; q < 6; q++) sph(f, 0.28, hair, 0.5, 4.8 - q * 0.5, -0.9 - q * 0.05, { seg: 10 });
    const kk = group(); kk.position.set(0, 6.2, 0.1); f.add(kk); const ks = new THREE.Shape(); ks.moveTo(-1.0, 0); ks.quadraticCurveTo(-1.0, 1.4, 0, 1.6); ks.quadraticCurveTo(1.0, 1.4, 1.0, 0); ks.closePath(); shape3(kk, ks, 0.15, 0x3A6AD8, 0, 0, 0.6, { bevel: 0.04 });
    for (let q = 0; q < 9; q++) { const a = q / 8 * PI; sph(kk, 0.1, 0xFFFFFF, Math.cos(a) * 0.75, 0.15 + Math.sin(a) * 1.05, 0.8, { glow: 1.6, seg: 6 }); }
    m.top = 8.4; return m; };
  B.venom = () => { const g = group(); const bk = 0x15161E; // Venom: a glossy black blob with huge white eyes, a toothy grin and a long tongue
    sph(g, 2.3, bk, 0, 2.3, 0, { s: [1, 1.1, 0.95], seg: 28, rough: 0.2, metal: 0.3 });
    for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; cap(g, 0.35, 1.2, bk, Math.cos(a) * 2.1, 0.5, Math.sin(a) * 2.1, { rx: Math.sin(a) * 0.6, rz: -Math.cos(a) * 0.6, rough: 0.2 }); }
    for (const sd of [-1, 1]) { const e = sph(g, 0.8, 0xFFFFFF, sd * 0.9, 3.6, 1.6, { s: [0.9, 0.5, 0.3], rz: sd * 0.5, seg: 16 }); }
    box(g, 2.4, 0.9, 0.4, 0x7A1A22, 0, 2.3, 2.02, { r: 0.2 }); for (let q = 0; q < 9; q++) for (const sd of [-1, 1]) cone(g, 0.12, 0.35, 0xFFFFFF, -1.0 + q * 0.25, 2.3 + sd * 0.3, 2.2, { rz: sd > 0 ? PI : 0, seg: 6 });
    cap(g, 0.22, 1.2, 0xD8325A, 0.2, 1.5, 2.3, { rx: 0.9 });
    door(g, 0, 0, 2.1, 0.65, 1.0, 0x2A2E40); win(g, -1.5, 1.3, 1.8, 0.3, 0.3, -0.7); win(g, 1.5, 1.3, 1.8, 0.3, 0.3, 0.7);
    return { g, top: 5.0 }; };
  function palace(wall, domes) { const g = group(); // a palace: a long hall with arches, a big central dome, smaller domed towers
    box(g, 4.8, 2.6, 3.0, wall, 0, 1.3, 0); box(g, 2.2, 1.4, 2.2, wall, 0, 3.3, -0.2); for (let q = 0; q < 6; q++) win(g, -2.0 + q * 0.8, 1.3, 1.51, 0.4, 0.75);
    sph(g, 1.25, domes[0], 0, 4.0, -0.2, { half: true, seg: 24 }); cone(g, 0.25, 0.9, domes[0], 0, 5.6, -0.2, { seg: 10 }); sph(g, 0.14, 0xFFD36E, 0, 6.1, -0.2, { glow: 1.5, seg: 8 });
    for (const [x, z, k] of [[-2.2, 1.3, 1], [2.2, 1.3, 2], [-2.2, -1.3, 3], [2.2, -1.3, 4]]) { cyl(g, 0.5, 0.55, 3.6, wall, x, 1.8, z, { seg: 14 }); sph(g, 0.62, domes[k % domes.length], x, 3.6, z, { half: true, seg: 16 }); cone(g, 0.12, 0.6, 0xFFD36E, x, 4.4, z, { seg: 8 }); }
    door(g, 0, 0, 1.52, 0.9, 1.5, 0xFFD36E); bulbs(g, Array.from({ length: 14 }, (_, q) => [-2.25 + q * 0.35, 2.62, 1.55]), 0.08);
    return { g, top: 6.4 }; }
  B.palace = () => palace(0xFFF4E6, [0x3AA0E8, 0xFFC83A, 0x3AA0E8, 0xFFC83A, 0x3AA0E8]);
  B.rainbowPalace = () => palace(0xFFFFFF, [0xB48AF2, 0xFF6B6B, 0xFFB86B, 0x7CE38B, 0x6FB6FF]);
  B.eiffelBig = () => wrap(B.paris(), 1.7);
  B.starGold = () => { const m = wrap(B.starHouse(), 1.35); recolor(m, { 0xFFD23A: 0xFFC83A }); m.g.traverse((o) => { if (o.isMesh && o.material.color && o.material.color.getHex() === 0xFFC83A) { o.material = o.material.clone(); o.material.metalness = 0.3; o.material.roughness = 0.35; o.material.emissive.setHex(0xFFC83A); o.material.emissiveIntensity = 0.18; } }); return m; };
  B.tower1000a = () => tower(0x5AD8C0, 30, '1000', crowns.heart(0xFF6FA8));
  B.castleLilac = () => B._castle(0xF0E6FF, 0x6A4AC8, 0xB86AD8, 1.25);
  B.goldKG = () => { const m = cottage(0xFFC83A, 0xE8A020, { door: 0xFFF3C0 }); const g = m.g; // a golden house "10 500 69" with a yellow star and the flag of Kyrgyzstan
    g.traverse((o) => { if (o.isMesh && o.material.color && [0xFFC83A, 0xE8A020].includes(o.material.color.getHex())) { o.material = o.material.clone(); o.material.metalness = 0.3; o.material.roughness = 0.35; o.material.emissive.setHex(0xFFB020); o.material.emissiveIntensity = 0.15; } });
    plate(g, '10 500 69', 0, 2.25, 1.52, 2.2, 0.45, '#FFF3C0', '#B8741A'); const st = group(); st.position.set(0, 5.6, 0); g.add(st); starSolid(st, 0.8, 0.3, 0xFFE24A, 0, 0, 0, { glow: 1.0 }); spin(st, 0.8);
    flag(g, 'kg', 1.5, 3.2, -0.6, 1.8, 1.15, 3.2); m.top = 6.8; return m; };
  B.iphone = () => { const g = group(); // a smartphone with three cameras, standing on its edge; the screen side faces back, the windows are on the back glass
    box(g, 3.4, 6.6, 0.7, 0xC8D0E0, 0, 3.4, 0, { r: 0.5, metal: 0.6, rough: 0.25 }); box(g, 3.2, 6.4, 0.05, 0xE8EEF6, 0, 3.4, 0.36, { r: 0.4, metal: 0.4, rough: 0.15 });
    box(g, 1.5, 1.5, 0.15, 0xB0B8C8, -0.75, 5.75, 0.42, { r: 0.35 }); for (const [x, y] of [[-1.1, 6.1], [-1.1, 5.4], [-0.4, 5.75]]) { cyl(g, 0.3, 0.3, 0.18, 0x1A1D28, x, y, 0.5, { rx: PI / 2, seg: 16 }); cyl(g, 0.16, 0.16, 0.2, 0x3A5AC8, x, y, 0.52, { rx: PI / 2, seg: 12, glow: 0.4 }); }
    for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) win(g, -0.9 + c * 0.9, 1.4 + r * 0.95, 0.42, 0.42, 0.5);
    door(g, 0, 0.1, 0.42, 0.6, 0.85, 0x2A2E40); box(g, 2.4, 0.5, 1.6, 0x2A2E40, 0, 0.25, 0, { r: 0.2 });
    return { g, top: 7.0 }; };
  B.colosseum = () => { const g = group(); const st = 0xE8D2A8; // Rome: the Colosseum (one side standing taller), with the flag of Kazakhstan
    const ring = (y, h, n, r) => { for (let q = 0; q < n; q++) { const a = q / n * 6.28; box(g, 0.25, h, 0.4, st, Math.cos(a) * r, y + h / 2, Math.sin(a) * r, { ry: -a }); } tor(g, r, 0.18, st, 0, y + h, 0, { rx: PI / 2 }); };
    cyl(g, 2.5, 2.6, 0.3, st, 0, 0.15, 0, { seg: 32 }); ring(0.3, 1.2, 24, 2.4); ring(1.6, 1.1, 24, 2.35);
    for (let q = 0; q < 12; q++) { const a = PI * 1.1 + q / 11 * PI * 0.8; box(g, 0.3, 1.1, 0.42, st, Math.cos(a) * 2.3, 3.3, Math.sin(a) * 2.3, { ry: -a }); }
    cyl(g, 2.25, 2.25, 0.1, 0xD8C080, 0, 0.35, 0, { seg: 32 }); cyl(g, 2.0, 2.2, 1.2, 0xC8B088, 0, 0.9, 0, { seg: 32, s: [1, 1, 1] });
    for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28 + 0.15; win(g, Math.cos(a) * 2.42, 0.9, Math.sin(a) * 2.42, 0.25, 0.5, -a + PI / 2); }
    flag(g, 'kz', -1.5, 3.8, -1.5, 1.8, 1.15, 2.4); door(g, 0, 0.3, 2.42, 0.6, 0.85, 0x8A5A34);
    return { g, top: 6.4 }; };
  B.ginger3 = () => { const g = group(); const gb = 0xB8743A, ic = 0xFFFFFF; // a three-storey gingerbread house: icing on every edge, candy windows, gumdrops
    for (let f = 0; f < 3; f++) { const w = 4.0 - f * 0.5; box(g, w, 1.8, 3.2 - f * 0.3, gb, 0, 0.9 + f * 1.8, 0, { r: 0.1 }); box(g, w + 0.2, 0.16, 3.4 - f * 0.3, ic, 0, 1.8 + f * 1.8, 0); for (const x of [-w / 3, w / 3]) win(g, x, 0.95 + f * 1.8, 1.62 - f * 0.15, 0.45, 0.5); for (let q = 0; q < 5; q++) sph(g, 0.14, [0xFF5A6E, 0x7CE38B, 0xFFD36E][q % 3], -w / 2 + 0.3 + q * (w - 0.6) / 4, 1.95 + f * 1.8, 1.66 - f * 0.15, { seg: 8 }); }
    const s = new THREE.Shape(); s.moveTo(-1.6, 0); s.lineTo(1.6, 0); s.lineTo(0, 1.6); s.closePath(); shape3(g, s, 2.6, 0x8A4A1A, 0, 5.5, -1.3); for (let q = 0; q < 6; q++) sph(g, 0.2, ic, -1.4 + q * 0.56, 5.55 + 1.4 * (1 - Math.abs(q / 5 * 2 - 1)) * 0.85, 1.35, { seg: 8 });
    door(g, 0, 0, 1.62, 0.7, 1.1, 0xE84A5A); cyl(g, 0.1, 0.1, 1.6, 0xFFFFFF, 2.3, 0.8, 1.8); tor(g, 0.25, 0.1, 0xD8263D, 2.05, 1.6, 1.8, { arc: PI }); sph(g, 0.4, ic, 0, 7.3, 0, { seg: 10 });
    return { g, top: 7.6 }; };

  // ======================= new orders =======================
  B.cookie = () => { const g = group(); // a round chocolate-chip cookie on its edge, with a glass of milk
    const c = cyl(g, 2.5, 2.5, 0.9, 0xD8A060, 0, 2.7, 0, { rx: PI / 2, seg: 40 }); tor(g, 2.45, 0.2, 0xC08848, 0, 2.7, 0, {});
    for (let q = 0; q < 14; q++) { const a = q * 2.4, r = 0.5 + (q % 4) * 0.48; sph(g, 0.2, 0x4A2A1A, Math.cos(a) * r, 2.7 + Math.sin(a) * r, 0.45, { seg: 8, s: [1, 1, 0.6] }); }
    door(g, 0, 0.25, 0.47, 0.6, 0.95, 0x8A5A34); win(g, -1.1, 3.4, 0.47, 0.36, 0.36); win(g, 1.1, 3.4, 0.47, 0.36, 0.36); box(g, 3.4, 0.5, 1.6, 0xFFFFFF, 0, 0.25, 0, { r: 0.2 });
    cyl(g, 0.55, 0.5, 1.6, 0xFFFFFF, 2.4, 0.8, 1.2, { transparent: 0.85 }); return { g, top: 5.4 }; };
  B.kittenWhite = () => { const m = cat(0xFAFBFF, 0xFFFFFF, 0.72, null); tor(m.g, 0.85, 0.1, 0xFF8AC8, 0, 2.35, 0.2, { rx: PI / 2 - 0.15 }); sph(m.g, 0.16, 0xFFD36E, 0, 2.2, 1.05, { metal: 0.6, seg: 10 }); return m; };
  B.bmw = () => { const g = group(); const c = 0x3A72E0; // a blue sports saloon parked on a stand: a long bonnet, a twin grille, glowing headlights
    box(g, 2.6, 0.3, 5.0, 0xD8DCE6, 0, 0.15, 0); box(g, 2.3, 1.0, 4.6, c, 0, 0.95, 0, { r: 0.4, metal: 0.5, rough: 0.3 }); box(g, 2.0, 0.8, 2.4, c, 0, 1.75, -0.3, { r: 0.4, metal: 0.5, rough: 0.3 });
    box(g, 2.02, 0.55, 2.2, 0x1A2A40, 0, 1.8, -0.3, { r: 0.3, metal: 0.5, rough: 0.1 }); for (const sd of [-1, 1]) { box(g, 0.32, 0.3, 0.08, 0x1A1A22, sd * 0.2, 0.95, 2.31, { r: 0.08 }); box(g, 0.5, 0.2, 0.06, 0xEAF4FF, sd * 0.85, 1.05, 2.3, { glow: 2.4 }); box(g, 0.5, 0.18, 0.06, 0xFF3030, sd * 0.85, 1.05, -2.3, { glow: 2 }); }
    for (const [x, z] of [[-1.2, 1.5], [1.2, 1.5], [-1.2, -1.5], [1.2, -1.5]]) { cyl(g, 0.45, 0.45, 0.3, 0x1A1A22, x, 0.6, z, { rz: PI / 2 }); cyl(g, 0.25, 0.25, 0.32, 0xC9CED8, x, 0.6, z, { rz: PI / 2, metal: 0.8 }); }
    win(g, 1.03, 1.85, -0.3, 1.2, 0.4, PI / 2); win(g, -1.03, 1.85, -0.3, 1.2, 0.4, -PI / 2); door(g, 1.17, 0.5, 0.5, 0.7, 0.75, 0x1A2A50, PI / 2);
    g.rotation.y = 1.1; const w = group(); w.add(g); return wrap({ g: w, top: 2.6 }, 1.15); };
  B.tower10m = () => tower(0x3AC8A8, 44, '10000000', crowns.star(0xFFD36E));
  B.tower5000 = () => { const m = tower(0x3A7AE8, 32, '5000', crowns.heart(0x8A1A3A)); return m; };
  B.arenaKG = () => B.arena();
  B.hamster = () => { const g = group(); const c = 0xE8A85A, w = 0xFFF2E0; // a chubby hamster with full cheeks holding a sunflower seed
    sph(g, 2.2, c, 0, 2.0, 0, { s: [1.05, 0.95, 1], seg: 28 }); sph(g, 1.5, w, 0, 1.8, 1.0, { s: [1, 1, 0.6], seg: 20 });
    for (const sd of [-1, 1]) { sph(g, 0.75, w, sd * 1.15, 2.6, 1.35, { seg: 14 }); sph(g, 0.5, c, sd * 1.3, 4.0, 0.2, { seg: 12 }); sph(g, 0.3, 0xFFB3C6, sd * 1.3, 4.0, 0.42, { s: [1, 1, 0.4], seg: 10 }); sph(g, 0.22, 0x1A1A22, sd * 0.6, 3.3, 1.75, { seg: 10 }); sph(g, 0.07, 0xFFFFFF, sd * 0.6 + 0.06, 3.38, 1.93, { seg: 6 }); sph(g, 0.35, c, sd * 0.8, 0.3, 1.3, { s: [1, 0.5, 1.3], seg: 10 }); }
    sph(g, 0.15, 0xFF8AA8, 0, 2.95, 2.0, { seg: 8 }); sph(g, 0.4, 0x2A2A22, 0, 2.2, 2.25, { s: [0.6, 1, 0.4], seg: 10 }); box(g, 0.15, 0.3, 0.1, 0xFFFFFF, 0, 2.55, 2.0);
    door(g, 0, 0.05, 1.75, 0.6, 0.95, 0x8A5A34); win(g, -1.6, 1.5, 1.2, 0.32, 0.32, -0.8); win(g, 1.6, 1.5, 1.2, 0.32, 0.32, 0.8);
    return { g, top: 4.6 }; };
  B.chiikawa = () => { const g = group(); // a small round white creature with tiny round ears, pink cheeks, a happy face
    sph(g, 1.7, 0xFFFFFF, 0, 1.5, 0, { s: [1, 0.9, 0.95], seg: 24 }); sph(g, 1.9, 0xFFFFFF, 0, 3.9, 0.1, { s: [1.1, 0.95, 1], seg: 28 });
    for (const sd of [-1, 1]) { sph(g, 0.45, 0xFFFFFF, sd * 1.2, 5.6, 0.0, { seg: 12 }); sph(g, 0.24, 0xFFC0D0, sd * 1.2, 5.65, 0.3, { s: [1, 1, 0.4], seg: 10 }); sph(g, 0.34, 0xFFB0C8, sd * 1.05, 3.55, 1.7, { s: [1, 0.6, 0.3], seg: 10 }); sph(g, 0.18, 0x1A1A22, sd * 0.6, 4.0, 1.88, { seg: 10 }); sph(g, 0.06, 0xFFFFFF, sd * 0.6 + 0.05, 4.07, 2.03, { seg: 6 }); cap(g, 0.3, 0.6, 0xFFFFFF, sd * 1.6, 1.9, 0.5, { rz: sd * 0.9 }); }
    tor(g, 0.2, 0.04, 0x1A1A22, 0, 3.7, 1.93, { arc: PI, rz: PI });
    door(g, 0, 0.0, 1.6, 0.6, 0.95, 0xFFB0C8); win(g, -0.95, 1.6, 1.38, 0.3, 0.3, -0.6); win(g, 0.95, 1.6, 1.38, 0.3, 0.3, 0.6);
    return { g, top: 6.2 }; };
  B.jackRussell = () => { const m = dog(0xFFFFFF, 0xFFFFFF, 1.05); const d = m.d; // a Jack Russell terrier (white with tan patches) wound with garlands
    sph(d, 0.62, 0xB87A3A, -0.55, 4.05, 0.6, { s: [1, 1, 0.7], seg: 12 }); for (const sd of [-1, 1]) sph(d, 0.56, 0xB87A3A, sd * 1.05, 4.0, 0.1, { s: [0.47, 1.12, 0.82], rz: sd * 0.5, seg: 12 }); sph(d, 0.8, 0xB87A3A, 0.6, 2.2, -1.2, { s: [1, 1, 0.6], seg: 12 });
    bulbs(d, Array.from({ length: 22 }, (_, q) => { const a = q / 22 * 6.28 * 2, y = 0.8 + q * 0.1; return [Math.cos(a) * (1.75 - Math.abs(y - 1.7) * 0.25), y, Math.sin(a) * (1.8 - Math.abs(y - 1.7) * 0.25) - 0.3]; }), 0.1);
    return m; };
  B.pomni = () => { const m = doll({ dress: 0x3A5AD8, skin: 0xFFFFFF, sleeve: 0xD8263D, glove: 0xFFFFFF, door: 0xFFD36E, s: 1.0 }); const f = m.f; // Pomni the jester: a red-and-blue split suit, a two-horned jester hat with bells
    const half = new THREE.Mesh(new THREE.LatheGeometry([[0, 0], [2.02, 0], [1.92, 0.6], [1.57, 2.2], [1.12, 3.8], [0.92, 4.4], [0, 4.46]].map(([r, y]) => new THREE.Vector2(r, y)), 32, 0, PI), M(0xD8263D)); half.castShadow = true; f.add(half);
    tor(f, 0.5, 0.22, 0xFFD36E, 0, 4.5, 0, { rx: PI / 2 }); for (let q = 0; q < 6; q++) sph(f, 0.22, 0xFFD36E, 0, 0.6 + q * 0.6, 1.95 - q * 0.08, { seg: 8 });
    for (const [sd, c] of [[-1, 0xD8263D], [1, 0x3A5AD8]]) { const h = group(); h.position.set(sd * 0.5, 6.1, 0); h.rotation.z = -sd * 0.9; f.add(h); cone(h, 0.55, 1.8, c, 0, 0.8, 0, { seg: 14 }); sph(h, 0.25, 0xFFD36E, 0, 1.75, 0, { seg: 10, metal: 0.5 }); }
    sph(f, 1.02, 0xD8263D, 0, 5.75, -0.1, { half: true, seg: 22 });
    m.top = 8.2; return m; };
  B.towerKZ500 = () => flagTower(0x2FB8D8, 26, '500', 'kz');
  B.towerKG20 = () => flagTower(0xFF8A3A, 14, '20', 'kg');
  B.tower9000 = () => tower(0xB86AD8, 34, '9000', crowns.star(0xFFD36E));
  B.cosmetics = () => { const g = group(); // a house of make-up: a giant mascara tube, a lipstick and an open blush compact
    cyl(g, 1.0, 1.0, 6.5, 0x1A1A22, -1.0, 3.25, -0.5, { seg: 24, rough: 0.3 }); cyl(g, 1.02, 1.02, 1.8, 0xFF8AC8, -1.0, 0.9, -0.5, { seg: 24, metal: 0.5, rough: 0.3 }); plate(g, 'MASCARA', -1.0, 4.0, 0.52, 1.5, 0.35, '#1A1A22', '#FF8AC8');
    cyl(g, 0.75, 0.75, 3.2, 0xFFC83A, 1.5, 1.6, -0.9, { seg: 20, metal: 0.7, rough: 0.25 }); cyl(g, 0.55, 0.55, 1.6, 0xE8205A, 1.5, 4.0, -0.9, { seg: 20 }); sph(g, 0.55, 0xE8205A, 1.5, 4.8, -0.9, { seg: 16, s: [1, 0.9, 1] });
    const cp = group(); cp.position.set(1.0, 0, 1.5); g.add(cp); cyl(cp, 1.2, 1.2, 0.4, 0xFFD0E0, 0, 0.2, 0, { seg: 28 }); cyl(cp, 1.0, 1.0, 0.1, 0xFF7A9A, 0, 0.42, 0, { seg: 28 }); const lid = group(); lid.position.set(0, 0.4, -1.15); lid.rotation.x = -1.6; cp.add(lid); cyl(lid, 1.2, 1.2, 0.15, 0xFFD0E0, 0, 0, 1.15, { rx: 0, seg: 28 }); cyl(lid, 1.0, 1.0, 0.06, 0xDDF0FF, 0, 0.09, 1.15, { seg: 28, metal: 0.9, rough: 0.05 });
    for (let y = 1.4; y < 6; y += 1.2) win(g, -1.0, y, 0.52, 0.35, 0.45); door(g, -1.0, 0.0, 0.53, 0.6, 1.0, 0xFF8AC8); win(g, 1.5, 1.6, -0.13, 0.32, 0.4);
    return { g, top: 7.0 }; };
  B.dogUA = () => { const m = dog(0xD8A060, 0xF4E0C0, 1.0); const d = m.d; // a dog holding up the flag of Ukraine
    cap(d, 0.3, 1.2, 0xD8A060, 1.3, 2.9, 0.9, { rz: -0.6 }); flag(d, 'ua', 1.9, 2.6, 1.0, 1.9, 1.25, 3.0); m.top = 6.0; return m; };
  B.firGold = () => recolor(B.firGiant(), { 0x2E8A4E: 0xE0B030, 0xFFD36E: 0xFFFFFF });
  B.skyscraperPink = () => tower(0xFF9AC8, 28, '', crowns.heart(0xFFFFFF));
  B.flora = () => { const m = recolor(B.fairy(), { 0xFFB8E6: 0xFF8AC8, 0xE6B8FF: 0x9AE89A, 0xFFD0EE: 0xFFE0F0, 0xC9A0FF: 0x6AC86A, 0xBFE6FF: 0xC8FFD8, 0xFFC8F0: 0xFFD0F0, 0xFFD86E: 0xC87A3A }); return m; };
  B.miku = () => { const m = doll({ dress: 0x5A5E6A, skin: 0xFFE2CF, sleeve: 0x8A8E9A, door: 0x3AC8C0, belt: 0x3AC8C0, s: 1.0 }); const f = m.f; // a singer with long turquoise twin-tails, a grey outfit with a teal tie
    const hair = 0x3AC8C0; sph(f, 1.06, hair, 0, 5.65, -0.12, { seg: 24 }); sph(f, 0.6, hair, 0, 6.15, 0.55, { s: [1.4, 0.45, 0.5], seg: 14 });
    for (const sd of [-1, 1]) { box(f, 0.3, 0.3, 0.3, 0xFF3A6A, sd * 0.95, 6.0, -0.2); const t = cap(f, 0.42, 4.6, hair, sd * 1.55, 3.4, -0.4, { rz: sd * 0.12 }); }
    box(f, 0.3, 0.9, 0.08, 0x3AC8C0, 0, 4.0, 1.07, { rx: -0.2 }); cap(f, 0.08, 0.5, 0x2A2E40, -0.35, 5.0, 1.0, { rz: 1.2 });
    m.top = 7.2; return m; };
  B.giftPink = () => recolor(B.gift(), { 0x2FB8B0: 0xFF8AC8, 0x28A098: 0xE86AA8 });
  Object.assign(B, { _doll: doll, _dog: dog, _palace: palace });
  return B;
}
