// UNDERWATER CITY, SERIES 3 HOUSES — the queue from series 2 and the first new orders from the comments.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU3(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, group, spin, canvasTex } = K;
  const wrap = B._wrap, recolor = B._recolor, castle = B._castle, starSolid = B._starSolid;
  const PI = Math.PI;
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 10), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0, transparent: !!o.transparent, opacity: o.transparent || 1 })); m.castShadow = true; p.add(m); return m; };
  let sd = 11; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  const eyes = (p, x, y, z, s = 1, gap = 0.45) => { for (const k of [-1, 1]) { sph(p, 0.22 * s, 0xFFFFFF, x + k * gap * s, y, z, { seg: 12 }); sph(p, 0.12 * s, 0x1A1A22, x + k * gap * s, y, z + 0.14 * s, { seg: 10 }); } };
  const flowers = (p, pts) => pts.forEach(([x, z], q) => { cyl(p, 0.04, 0.04, 0.5, 0x3EA84A, x, 0.25, z); sph(p, 0.2, [0xFF6F8A, 0xFFD36E, 0xB48AF2, 0xFFFFFF, 0xFF9A4A][q % 5], x, 0.55, z, { seg: 10 }); });

  // ======================= the first house =======================
  B.shellFirst = () => { const m = wrap(B.shell(), 1.25); const g = m.g; // for @alisamazalevskaia: a big scallop-shell house with a pearl, sea flowers and a path of small shells
    flowers(g, [[-2.2, 1.6], [2.2, 1.7], [-1.8, 2.3], [1.7, 2.4]]); for (let q = 0; q < 6; q++) sph(g, 0.18, q % 2 ? 0xFFD6E0 : 0xFFF1E6, (q - 2.5) * 0.35, 0.08, 1.6 + q * 0.15, { s: [1, 0.4, 1], seg: 10 });
    return { g, top: m.top }; };

  // ======================= the queue from series 2 =======================
  B.villaBalcony = () => { const m = wrap(B.villaPool2(), 1.12); const g = m.g; // for @nusrsslt: the biggest villa — a balcony, benches and a pool
    for (const x of [-2.4, 2.4]) { box(g, 1.3, 0.12, 0.4, 0x8A5A34, x, 0.45, 2.6); for (const k of [-0.5, 0.5]) box(g, 0.1, 0.45, 0.35, 0x3A3E48, x + k, 0.22, 2.6); box(g, 1.3, 0.4, 0.08, 0x8A5A34, x, 0.75, 2.42); }
    return m; };
  B.catWhite = () => { const m = K.cat(0xFFFFFF, 0xFFD6E4, 1.0, 0xD8D8E0); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0xE07A9A, 0, -0.3); tor(m.g, 0.9, 0.12, 0xFF6FA8, 0, 3.3, 0.5, { rx: PI / 2.4 }); return m; }; // for @samira_0123456789
  B.catGrey = () => { const m = K.cat(0x9AA0AA, 0xE8E8EC, 1.0, 0x6A6E78); door(m.g, 0, 0.1, 1.45, 0.6, 1.0, 0x5A6070, 0, -0.3); return m; }; // for @ver0nika_son: a grey cat house

  B.conchHouse = () => { const g = group(); // for @vazira1482: a house made from a big spiral sea shell — cream and coral whorls going up to a point, a pink lip round the door
    for (let q = 0; q < 7; q++) { const r = 2.3 - q * 0.3, y = 0.6 + q * 0.75; tor(g, r, 0.42 - q * 0.04, q % 2 ? 0xFFE6D0 : 0xFFC8A8, 0, y, 0, { rx: PI / 2, rz: q * 0.5, s: [1, 1, 1.1] }); }
    cone(g, 2.2, 6.0, 0xFFF1E6, 0, 3.3, 0, { seg: 28 }); cyl(g, 2.3, 2.4, 0.5, 0xFFE6D0, 0, 0.25, 0, { seg: 28 });
    tor(g, 0.75, 0.2, 0xFF8AA8, 0, 1.0, 2.25, { s: [1, 1.3, 1] }); door(g, 0, 0.3, 2.3, 0.75, 1.2, 0xE07A9A);
    for (const [x, y, ry] of [[-1.2, 2.4, -0.5], [1.2, 2.4, 0.5], [0, 3.8, 0]]) win(g, x, y, Math.sqrt(Math.max(0.1, (2.2 - (y - 0.3) * 0.36) ** 2 - x * x)) + 0.02, 0.35, 0.35, ry);
    sph(g, 0.3, 0xFFFFFF, 1.6, 0.3, 1.9, { glow: 0.6, seg: 12 }); return { g, top: 6.6 }; };

  B.oceanMonument = () => { const g = group(); // for @and_rey6267: the blocky underwater temple from the block game — prismarine steps, glowing sea lanterns, a gold block inside, guardians swimming round
    const pr = 0x3E9A8A, prD = 0x2A6A6A, lan = 0xDFF8FF;
    box(g, 5.4, 0.8, 5.4, prD, 0, 0.4, 0); box(g, 4.4, 1.6, 4.4, pr, 0, 1.6, 0); box(g, 3.2, 1.4, 3.2, prD, 0, 3.1, 0); box(g, 2.0, 1.2, 2.0, pr, 0, 4.4, 0);
    for (const [x, z] of [[-2.0, -2.0], [2.0, -2.0], [-2.0, 2.0], [2.0, 2.0]]) { box(g, 0.9, 3.0, 0.9, prD, x, 1.5, z); box(g, 0.6, 0.6, 0.6, lan, x, 3.3, z, { glow: 2 }); }
    for (const x of [-1, 0, 1]) box(g, 0.5, 0.5, 0.1, lan, x * 1.2, 2.0, 2.22, { glow: 2 }); box(g, 0.6, 0.6, 0.6, lan, 0, 5.3, 0, { glow: 2.4 });
    box(g, 1.0, 1.4, 0.12, 0x12302E, 0, 1.2, 2.22); box(g, 0.5, 0.5, 0.5, 0xFFD32A, 0, 1.0, 2.0, { metal: 0.6, glow: 0.3 });
    const guardian = (x, y, z, ry, s) => { const q = group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); g.add(q);
      box(q, 1.2, 1.0, 1.0, 0x7AB8A0, 0, 0, 0); box(q, 0.55, 0.55, 0.1, 0xFFFFFF, 0, 0.05, 0.52); box(q, 0.25, 0.3, 0.1, 0xE0702A, 0, 0.05, 0.58);
      for (const [a, b, c] of [[0, 0.65, 0], [0.7, 0, 0], [-0.7, 0, 0], [0, -0.6, 0], [0.5, 0.5, 0.4], [-0.5, 0.5, 0.4]]) cone(q, 0.1, 0.35, 0xE0702A, a, b, c, { seg: 4, rz: Math.atan2(-a, b || 0.001) });
      box(q, 0.4, 0.4, 0.8, 0x7AB8A0, 0, 0, -0.85); box(q, 0.2, 0.6, 0.4, 0xE0702A, 0, 0, -1.35); };
    guardian(-2.9, 3.6, 1.4, 0.6, 0.8); guardian(2.8, 2.6, 1.8, -0.5, 0.7); guardian(1.2, 6.4, -0.5, 2.6, 0.6);
    return { g, top: 6.8 }; };

  B.furSeal = () => { const g = group(); // for @margomacaroni: a «морской котик» house — a shiny brown fur seal sitting up, a door in its belly, flippers, whiskers and a ball on its nose
    const br = 0x7A5A44;
    sph(g, 2.0, br, 0, 1.8, 0, { s: [1, 1.0, 0.95], rough: 0.35 }); sph(g, 1.3, br, 0, 3.9, 0.4, { s: [1, 1, 1], rough: 0.35 }); sph(g, 1.2, 0xB89878, 0, 1.6, 1.1, { s: [1, 1.2, 0.5] });
    sph(g, 0.5, 0x9A7A64, 0, 3.6, 1.55, { s: [1, 0.7, 0.8] }); sph(g, 0.16, 0x1A1A22, 0, 3.8, 2.0, { seg: 10 }); eyes(g, 0, 4.3, 1.5, 1.3, 0.38);
    for (const k of [-1, 1]) { for (const a of [-0.2, 0.1]) box(g, 0.7, 0.03, 0.03, 0xFFFFFF, k * 0.6, 3.6 + a, 1.65, { rz: k * a }); box(g, 0.5, 0.15, 1.2, br, k * 1.9, 1.3, 0.8, { r: 0.07, ry: k * 0.4, rz: k * 0.5 }); box(g, 1.2, 0.15, 0.6, br, k * 0.8, 0.1, -1.6, { r: 0.07 }); }
    door(g, 0, 0.2, 1.65, 0.7, 1.1, 0x5A3A28); win(g, -0.65, 2.1, 1.55, 0.3, 0.3, -0.4); win(g, 0.65, 2.1, 1.55, 0.3, 0.3, 0.4);
    sph(g, 0.6, 0xFF5A6E, 0, 5.6, 1.5, { seg: 16 }); tor(g, 0.6, 0.1, 0xFFD36E, 0, 5.6, 1.5, { rx: 0.4 });
    return { g, top: 6.4 }; };

  const jelly = (c, c2) => () => { const g = group(); // a jellyfish house: a glowing bell for a roof, a round room under it with a door, long wavy tentacles down to the sand
    cyl(g, 1.5, 1.6, 2.4, 0xFFF4FA, 0, 1.2, 0, { seg: 24 }); door(g, 0, 0, 1.58, 0.7, 1.2, c2); for (const a of [-0.8, 0.8]) win(g, Math.sin(a) * 1.55, 1.6, Math.cos(a) * 1.55, 0.35, 0.35, a);
    sph(g, 2.6, c, 0, 2.4, 0, { half: true, s: [1, 0.85, 1], seg: 32, transparent: 0.85, glow: 0.5 }); tor(g, 2.55, 0.18, c2, 0, 2.45, 0, { rx: PI / 2, glow: 0.4 });
    for (let q = 0; q < 6; q++) sph(g, 0.25, 0xFFFFFF, Math.cos(q) * 1.4, 3.6 + (q % 2) * 0.5, Math.sin(q) * 1.4, { glow: 0.8, seg: 8 });
    for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2 + 0.3, r = 2.2; const x = Math.cos(a) * r, z = Math.sin(a) * r; if (z > 1.2 && Math.abs(x) < 1.0) continue;
      tube(g, [V(x, 2.4, z), V(x * 1.1 + 0.3, 1.6, z * 1.1), V(x * 1.0 - 0.3, 0.8, z * 1.0), V(x * 1.15, 0.1, z * 1.15)], 0.1, c, { glow: 0.5, transparent: 0.85 }); }
    return { g, top: 5.0 }; };
  B.jellyBlue = jelly(0x8AB8FF, 0x5A6AD8); // for @maram219915
  B.jellyPink = jelly(0xFF8AD8, 0xD84A9A); // for @kirka_p200 (she asked twice)

  B.cozyMushroom = () => { const g = group(); // for @vizaeva.n (she asked twice): a cosy brown mushroom house — a round cream stem with a round door and windows, a wide cap, a lantern, a little fence and flowers
    cyl(g, 1.5, 1.7, 2.8, 0xFFF1DA, 0, 1.4, 0, { seg: 28 }); door(g, 0, 0, 1.62, 0.75, 1.3, 0x8A5A34); for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 1.6, 1.7, Math.cos(a) * 1.6, 0.4, 0.4, a);
    sph(g, 2.8, 0xA0623A, 0, 2.6, 0, { half: true, s: [1, 0.6, 1], seg: 32 }); cyl(g, 2.8, 2.6, 0.2, 0xF4E2C8, 0, 2.6, 0, { seg: 32 });
    for (let q = 0; q < 7; q++) { const a = q * 0.9; sph(g, 0.3, 0xFFF1DA, Math.cos(a) * 1.6, 3.6 + (q % 2) * 0.3, Math.sin(a) * 1.6, { s: [1, 0.4, 1], seg: 10 }); }
    cyl(g, 0.15, 0.2, 0.6, 0xFFF1DA, 0.6, 4.3, 0); win(g, 0.6, 4.7, 0.16, 0.2, 0.25);
    cyl(g, 0.05, 0.05, 1.4, 0x3A3E48, 1.4, 0.7, 2.1); sph(g, 0.22, 0xFFE3A0, 1.4, 1.5, 2.1, { glow: 2, seg: 10 });
    for (let q = 0; q < 7; q++) box(g, 0.1, 0.5, 0.1, 0xFFFFFF, -2.4 + q * 0.4, 0.25, 2.4); box(g, 2.6, 0.08, 0.06, 0xFFFFFF, -1.2, 0.4, 2.4);
    flowers(g, [[-2.0, 1.8], [-1.4, 2.0], [2.2, 1.0], [2.0, -1.2], [-2.2, -0.8]]);
    return { g, top: 4.8 }; };

  B.mosasaurus = () => { const g = group(); // for @shaiakhmetov845: a mosasaurus — a huge sea lizard swimming in a curve over its rock house, long jaws full of teeth, four flippers, a tail fin
    const sk = 0x4A6A8A, bel = 0xD8E4E8;
    sph(g, 2.0, 0x7A8A8E, 0, 0.6, 0, { s: [1.3, 0.8, 1.1], flat: true, seg: 10 }); door(g, 0, 0.2, 1.95, 0.7, 1.1, 0x3A3E48); win(g, -1.2, 1.0, 1.7, 0.35, 0.35, -0.5);
    const path = [V(-2.6, 3.4, -1.4), V(-1.2, 4.0, 0.0), V(0.6, 4.4, 0.6), V(2.2, 4.0, -0.3), V(2.6, 3.6, -1.6)];
    const cv = new THREE.CatmullRomCurve3(path); for (let q = 0; q <= 24; q++) { const u = q / 24, P = cv.getPoint(u), r = 0.75 * Math.sin(Math.min(1, u * 1.3 + 0.2) * PI) + 0.12; sph(g, r, sk, P.x, P.y, P.z, { seg: 14 }); sph(g, r * 0.8, bel, P.x, P.y - r * 0.35, P.z + 0.05, { seg: 12 }); }
    const hp = cv.getPoint(0); const H = group(); H.position.copy(hp); H.rotation.y = -0.7; g.add(H);
    box(H, 0.9, 0.5, 1.8, sk, 0, 0.25, -0.9, { r: 0.2 }); box(H, 0.8, 0.25, 1.6, bel, 0, -0.2, -0.8, { r: 0.1, rx: 0.15 });
    for (let q = 0; q < 6; q++) for (const k of [-1, 1]) cone(H, 0.06, 0.18, 0xFFFFFF, k * 0.36, 0.0, -0.4 - q * 0.25, { seg: 4, rx: PI });
    for (const k of [-1, 1]) { sph(H, 0.14, 0xFFD32A, k * 0.42, 0.4, -0.5, { seg: 8 }); sph(H, 0.07, 0x1A1A22, k * 0.48, 0.42, -0.52, { seg: 6 }); }
    for (const u of [0.3, 0.55]) { const P = cv.getPoint(u); for (const k of [-1, 1]) box(g, 1.2, 0.1, 0.5, sk, P.x + 0.2, P.y - 0.4, P.z + k * 0.7, { r: 0.04, ry: 0.6, rz: k * 0.3 }); }
    const tp = cv.getPoint(1); box(g, 0.1, 1.4, 0.8, sk, tp.x + 0.2, tp.y, tp.z - 0.3, { r: 0.04, ry: 0.4 });
    return { g, top: 5.4 }; };

  B.aquariumHouse = () => { const g = group(); // for @kseniiacherneva: an aquarium house — glass walls full of water with fish, weed and a treasure chest, a roof on top and a door at the side
    box(g, 4.6, 0.4, 3.6, 0x2A3A5A, 0, 0.2, 0); box(g, 4.4, 3.2, 3.4, 0x6FD8FF, 0, 2.0, 0, { transparent: 0.35, rough: 0.05 }); box(g, 4.6, 0.3, 3.6, 0x2A3A5A, 0, 3.75, 0);
    box(g, 4.2, 0.3, 3.2, 0xE8D29A, 0, 0.55, 0); for (let q = 0; q < 5; q++) tube(g, [V(-1.6 + q * 0.8, 0.6, -1), V(-1.4 + q * 0.8, 1.6, -0.9), V(-1.7 + q * 0.8, 2.6, -1.1)], 0.07, 0x3EA84A);
    box(g, 0.6, 0.4, 0.4, 0x8A5A2A, 1.3, 0.9, 0.6); sph(g, 0.1, 0xFFD32A, 1.3, 1.15, 0.8, { glow: 0.8, seg: 8 });
    const fish = (x, y, z, c) => { sph(g, 0.3, c, x, y, z, { s: [1.5, 1, 0.6], seg: 12 }); cone(g, 0.2, 0.35, c, x - 0.55, y, z, { rz: PI / 2, seg: 4 }); };
    fish(-0.9, 2.2, 0.6, 0xFF8A1E); fish(0.8, 2.8, -0.2, 0xFFD32A); fish(-0.2, 1.4, 0.9, 0x4AB8FF); fish(1.4, 2.0, 0.9, 0xFF5A8A);
    cone(g, 3.4, 1.4, 0x3A7AC8, 0, 4.6, 0, { seg: 4, ry: PI / 4 }); door(g, 2.31, 0.4, 0, 0.7, 1.2, 0xFFFFFF, PI / 2);
    for (let q = 0; q < 5; q++) sph(g, 0.1 + q * 0.03, 0xFFFFFF, -1.4 + Math.sin(q) * 0.2, 1.2 + q * 0.5, 0.2, { transparent: 0.5, seg: 8 });
    return { g, top: 5.4 }; };

  B.tower400 = () => K.tower(0x3A7AC8, 24, '400', (g, y) => { // for @_amirovv08: 400 floors with a seafood restaurant on the very top
    cyl(g, 2.8, 2.4, 1.6, 0xFFFFFF, 0, y + 0.8, 0, { seg: 28 }); for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2; win(g, Math.sin(a) * 2.62, y + 0.9, Math.cos(a) * 2.62, 0.5, 0.6, a); }
    cyl(g, 3.0, 3.0, 0.2, 0xE0394F, 0, y + 1.7, 0, { seg: 28 }); plate(g, 'Морепродукты', 0, y + 2.3, 1.2, 3.4, 0.6, '#E0394F', '#FFFFFF');
    const cr = group(); cr.position.set(0, y + 3.0, -0.2); g.add(cr); sph(cr, 0.8, 0xE0402A, 0, 0, 0, { s: [1.3, 0.6, 1] }); eyes(cr, 0, 0.6, 0.4, 0.8, 0.3);
    for (const k of [-1, 1]) { sph(cr, 0.35, 0xE0402A, k * 1.4, 0.4, 0.3, { s: [1, 0.7, 0.6] }); for (let l = 0; l < 3; l++) cap(cr, 0.07, 0.5, 0xE0402A, k * (0.9 + l * 0.15), -0.4, -0.4 + l * 0.35, { rz: k * 0.6 }); } });

  B.friesHouse = () => { const g = group(); // for @artuh.anna: a French fries house — a red carton with a smile, golden fries sticking out of the top, a door and windows in the carton
    const m = new THREE.Mesh(new THREE.CylinderGeometry(2.4, 1.8, 3.6, 4, 1), new THREE.MeshStandardMaterial({ color: 0xE0302A, roughness: 0.6 })); m.rotation.y = PI / 4; m.position.y = 1.8; m.castShadow = true; g.add(m);
    for (let q = 0; q < 26; q++) { const x = (rnd() - 0.5) * 2.6, z = (rnd() - 0.5) * 2.6; box(g, 0.32, 2.0 + rnd() * 1.4, 0.32, 0xFFD24A, x, 3.8 + rnd() * 0.4, z, { rz: (rnd() - 0.5) * 0.3, rx: (rnd() - 0.5) * 0.3 }); }
    door(g, 0, 0, 1.52, 0.8, 1.3, 0xFFD24A, 0, -0.14); for (const x of [-0.9, 0.9]) win(g, x, 2.0, 1.64, 0.4, 0.4); eyes(g, 0, 2.9, 1.82, 1.2, 0.5); tor(g, 0.4, 0.07, 0xFFFFFF, 0, 2.55, 1.82, { arc: PI, rz: PI });
    return { g, top: 6.0 }; };

  B.dioraHouse = () => { const m = cottage(0xE8D0F8, 0x8A5AD8, { door: 0xFFFFFF, flowers: 0xFF8AD8 }); const g = m.g; // for @dioxxa_xm: a lilac house with a big sign «Диёраа» on top
    for (const x of [-1.6, 1.6]) cyl(g, 0.08, 0.08, 1.4, 0xFFFFFF, x, m.top + 0.1, 0.6); plate(g, 'Диёраа', 0, m.top + 0.7, 0.66, 3.8, 1.0, '#FF6FB0', '#FFFFFF', 'bold 60px Caveat');
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-1.9 + q * 0.345, m.top + 1.28, 0.7]), 0.07); return { g, top: m.top + 1.6 }; };

  const shark = (p, x, y, z, ry, s) => { const q = group(); q.position.set(x, y, z); q.rotation.y = ry; q.scale.setScalar(s); p.add(q); // a friendly grey shark with a white belly and a big grin
    sph(q, 1.0, 0x6A7A8E, 0, 0, 0, { s: [2.4, 0.9, 0.9], seg: 20 }); sph(q, 0.85, 0xF0F4F6, 0.2, -0.3, 0, { s: [2.2, 0.6, 0.8], seg: 18 });
    cone(q, 0.5, 1.2, 0x6A7A8E, -0.2, 1.0, 0, { seg: 3, rz: -0.25, s: [1, 1, 0.3] }); cone(q, 0.5, 1.3, 0x6A7A8E, -2.6, 0.5, 0, { seg: 3, rz: 0.9, s: [1, 1, 0.3] }); cone(q, 0.4, 1.0, 0x6A7A8E, -2.5, -0.4, 0, { seg: 3, rz: 2.3, s: [1, 1, 0.3] });
    for (const k of [-1, 1]) { cone(q, 0.35, 0.9, 0x6A7A8E, 0.5, -0.6, k * 0.8, { seg: 3, rx: k * 2.0, s: [1, 1, 0.3] }); sph(q, 0.16, 0xFFFFFF, 1.5, 0.25, k * 0.6, { seg: 10 }); sph(q, 0.09, 0x1A1A22, 1.6, 0.27, k * 0.66, { seg: 8 }); }
    tor(q, 0.55, 0.07, 0x5A1A2A, 1.9, -0.25, 0, { arc: PI, rx: PI / 2, rz: PI / 2 }); for (let t = 0; t < 6; t++) cone(q, 0.06, 0.16, 0xFFFFFF, 1.75 + Math.cos(t / 5 * PI) * 0.02, -0.15, (t / 5 - 0.5) * 0.9, { seg: 4, rx: PI }); return q; };
  B._shark = shark;
  B.sharkHouse = () => { const m = cottage(0x6AB8E8, 0x2A4A8A, { door: 0xFFFFFF, flowers: 0xFFFFFF }); const g = m.g; // for @suliman0430: a sea-blue house with a big friendly shark swimming over its roof
    shark(g, 0, m.top + 1.1, 0.2, -0.3, 0.9); for (let q = 0; q < 5; q++) sph(g, 0.12 + q * 0.03, 0xFFFFFF, 2.3, m.top + 1.6 + q * 0.4, 0.4, { transparent: 0.5, seg: 8 }); return { g, top: m.top + 2.2 }; };

  B.pinkStar = () => { const g = group(); // for @velvetrose_2011: a pink starfish house standing on two legs — dots on it, a door, windows, little eyes and a smile
    const st = starSolid(g, 2.6, 1.0, 0xFF8AB8, 0, 2.6, -0.5); for (let q = 0; q < 14; q++) { const a = q * 2.4, r = 0.6 + (q % 4) * 0.45; sph(g, 0.12, 0xFFD6E8, Math.cos(a) * r, 2.6 + Math.sin(a) * r, 0.62, { seg: 8, s: [1, 1, 0.5] }); }
    door(g, 0, 0.6, 0.55, 0.6, 1.0, 0xC84A8A); for (const x of [-0.9, 0.9]) win(g, x, 2.5, 0.56, 0.3, 0.3); eyes(g, 0, 3.6, 0.6, 1.1, 0.35); tor(g, 0.3, 0.06, 0x8A1A4A, 0, 3.25, 0.62, { arc: PI, rz: PI });
    flowers(g, [[-1.8, 1.4], [1.8, 1.4], [-2.0, 0.4]]); return { g, top: 5.4 }; };

  B.glowSeal = () => { const g = group(); // for @lianarhideq: a big round aquarium with a glowing white seal swimming inside, bubbles rising, a glowing rim
    cyl(g, 2.6, 2.8, 0.6, 0x2A3A5A, 0, 0.3, 0, { seg: 32 }); cyl(g, 2.5, 2.5, 4.6, 0x6FD8FF, 0, 2.9, 0, { seg: 32, transparent: 0.3, rough: 0.05 }); tor(g, 2.5, 0.14, 0xBFF4FF, 0, 5.2, 0, { rx: PI / 2, glow: 1.5 });
    const s = group(); s.position.set(0, 2.8, 0.2); s.rotation.z = 0.3; g.add(s); const wm = { glow: 0.9, rough: 0.3 };
    sph(s, 0.9, 0xEAF8FF, 0, 0, 0, { s: [1.6, 0.9, 0.9], ...wm }); sph(s, 0.6, 0xEAF8FF, 1.3, 0.35, 0, { ...wm }); eyes(s, 1.5, 0.45, 0.5, 0.9, 0.25); sph(s, 0.08, 0x1A1A22, 1.9, 0.3, 0.3, { seg: 6 });
    for (const k of [-1, 1]) box(s, 0.7, 0.1, 0.35, 0xEAF8FF, 0.3, -0.6, k * 0.6, { r: 0.04, rz: -0.4, ...wm }); box(s, 0.5, 0.1, 0.9, 0xEAF8FF, -1.5, -0.1, 0, { r: 0.04, ...wm });
    for (let q = 0; q < 9; q++) sph(g, 0.1 + (q % 3) * 0.05, 0xFFFFFF, Math.sin(q * 2) * 1.2, 1.0 + q * 0.45, Math.cos(q * 2) * 0.8, { transparent: 0.5, seg: 8 });
    door(g, 0, 0, 2.78, 0.7, 0.5, 0x2A3A5A); return { g, top: 5.6 }; };

  B.castleAlice = () => castle(0xFFF6E8, 0x3A5AC8, 0xE0394F, 1.2); // for @alice.berlinetz: «замок»

  B.poolBalcony = () => { const g = group(); // for @saynovnaaa_0777: a modern two-storey house with a long glass balcony and a big pool in front with loungers
    box(g, 4.4, 2.0, 2.6, 0xF4F0E6, 0, 1.0, -1.1); box(g, 4.8, 1.8, 3.0, 0xFFFFFF, 0, 2.9, -1.1); box(g, 5.0, 0.15, 3.4, 0x3A3E48, 0, 3.85, -1.1);
    for (let q = 0; q < 4; q++) win(g, -1.65 + q * 1.1, 1.1, 0.21, 0.8, 1.2); for (let q = 0; q < 4; q++) win(g, -1.65 + q * 1.1, 2.9, 0.41, 0.8, 1.0);
    box(g, 4.8, 0.12, 1.2, 0xE8E2D6, 0, 2.05, 0.9); box(g, 4.8, 0.7, 0.05, 0xBFEFFF, 0, 2.45, 1.48, { transparent: 0.45 }); box(g, 4.8, 0.06, 0.08, 0x3A3E48, 0, 2.82, 1.48);
    box(g, 4.6, 0.25, 2.0, 0xE8E2D6, 0, 0.12, 1.4); box(g, 4.0, 0.08, 1.5, 0x3AC8E8, 0, 0.26, 1.5, { glow: 0.35 });
    for (const x of [-1.6, 1.6]) { box(g, 0.5, 0.12, 1.1, 0xFFFFFF, x, 0.35, 2.7, { rx: -0.15 }); } cyl(g, 0.08, 0.1, 2.4, 0x8A5A34, 2.4, 1.2, 2.4); for (let q = 0; q < 5; q++) box(g, 1.2, 0.05, 0.35, 0x3EA84A, 2.4 + Math.cos(q * 1.26) * 0.5, 2.4, 2.4 + Math.sin(q * 1.26) * 0.5, { ry: -q * 1.26, rz: -0.4 });
    return { g, top: 4.4 }; };


  // ======================= series 3, part 2: everyone from the long queue (the user asked to fit all of them in) =======================
  const { heart } = K;
  const figure = (p, x, z, o) => { const f = group(); f.position.set(x, 0, z); f.rotation.y = o.ry || 0; f.scale.setScalar(o.s || 1); p.add(f); // a simple standing person
    for (const k of [-1, 1]) cyl(f, 0.16, 0.16, 1.0, o.low, k * 0.22, 0.5, 0); box(f, 0.9, 1.1, 0.5, o.top, 0, 1.55, 0, { r: 0.1 });
    for (const k of [-1, 1]) cap(f, 0.13, 0.8, o.top, k * 0.6, 1.5, 0, { rz: k * (o.arms || 0.2) }); sph(f, 0.38, o.skin || 0xF2C8A0, 0, 2.45, 0, { seg: 16 }); return f; };
  const pretty = (wall, roof, fl) => () => { const m = cottage(wall, roof, { door: 0xFFFFFF, flowers: fl }); const g = m.g; // a pretty house: fairy lights along the roof, flowers, a little lamp
    bulbs(g, Array.from({ length: 14 }, (_, q) => [-2.2 + q * 0.34, m.top - 1.4, 1.75]), 0.07); flowers(g, [[-2.3, 2.2], [2.3, 2.2], [-1.6, 2.5], [1.6, 2.5]]);
    cyl(g, 0.05, 0.05, 1.4, 0x3A3E48, 2.4, 0.7, 1.4); sph(g, 0.2, 0xFFE3A0, 2.4, 1.5, 1.4, { glow: 2, seg: 10 }); return m; };
  B.prettyMint = pretty(0xBFF0DA, 0x2E9A7A, 0xFF8AD8); // for @adilet71209 («миня»)
  B.prettyPeach = pretty(0xFFD8C0, 0xE0607A, 0xFFFFFF); // for @sofikso («можно меня в каждой новой локации»)

  B.csHouse = () => { const g = group(); // for @daevbon_pol: a «КС2» house — a sandy concrete base with crates, a bombsite «A» painted on the wall, sandbags and a big orange «CS2» sign
    box(g, 4.4, 3.0, 3.4, 0xD8C49A, 0, 1.5, 0); box(g, 4.6, 0.3, 3.6, 0x8A7A5A, 0, 3.1, 0); for (const x of [-1.2, 1.2]) win(g, x, 2.0, 1.71, 0.6, 0.5);
    door(g, 0, 0, 1.71, 0.9, 1.4, 0x5A6070); plate(g, 'A', -1.6, 0.9, 1.72, 0.8, 0.8, '#D8C49A', '#E0302A', 'bold 80px Inter');
    for (const [x, z, s] of [[1.9, 2.3, 0.9], [2.6, 1.6, 0.8], [2.2, 2.0, 0.7]]) { box(g, s, s, s, 0xB88A4A, x, s / 2 + (s < 0.75 ? 0.85 : 0), z); }
    for (let q = 0; q < 5; q++) sph(g, 0.3, 0xC8B080, -2.4 + q * 0.5, 0.2, 2.3, { s: [1.3, 0.6, 0.8], seg: 10 });
    for (const x of [-1.2, 1.2]) cyl(g, 0.06, 0.06, 1.2, 0x3A3E48, x, 3.8, 0); plate(g, 'CS2', 0, 4.4, 0.05, 3.0, 1.0, '#F08A1E', '#1A1A22', 'bold 80px Inter');
    return { g, top: 5.0 }; };

  B.gojoHouse = () => { const g = group(); // for @dora615983: a sorcerer school house in deep navy with a curved roof, and the white-haired sorcerer in front — black blindfold, navy uniform, hands raised with a blue glow
    box(g, 4.0, 2.6, 3.0, 0x1F2A4A, 0, 1.3, -0.8); const rf = box(g, 4.8, 0.3, 3.8, 0x2A2A33, 0, 2.8, -0.8); cone(g, 2.6, 1.4, 0x2A2A33, 0, 3.6, -0.8, { seg: 4, ry: PI / 4 });
    for (const x of [-1.2, 1.2]) win(g, x, 1.6, 0.71, 0.6, 0.6); door(g, 0, 0, 0.71, 0.8, 1.4, 0x8A2A2A);
    const f = figure(g, 1.6, 1.8, { top: 0x1A1F3A, low: 0x1A1F3A, arms: 0.9, s: 1.25 });
    for (let q = 0; q < 9; q++) cone(f, 0.16, 0.55, 0xF4F6FA, Math.cos(q * 0.7) * 0.28, 2.8 + (q % 3) * 0.06, Math.sin(q * 0.7) * 0.25, { rz: Math.cos(q * 0.7) * 0.6, rx: Math.sin(q * 0.7) * 0.6, seg: 6 });
    box(f, 0.8, 0.16, 0.2, 0x111111, 0, 2.5, 0.3); for (const k of [-1, 1]) sph(f, 0.25, 0x6FD8FF, k * 1.05, 1.9, 0.2, { glow: 2.5, seg: 10 });
    return { g, top: 5.0 }; };

  B.dogWhite = () => { const m = B._dog(0xFFFFFF, 0xF4E8DA, 1.0); door(m.g, 0, 0.1, 1.55, 0.6, 1.0, 0x8A5A34, 0, -0.2); tor(m.g, 0.9, 0.12, 0xE0394F, 0, 2.9, 0.3, { rx: PI / 2.2 }); return m; }; // for @alisakachan0703: «дом собачка»

  B.seaGlobe = () => { const g = group(); // for @imo_gorodskoy: «дом в виде подводного мира» — a glass globe with a whole little sea inside: corals, weed, a sunken chest, fish, a tiny house
    cyl(g, 2.4, 2.7, 0.8, 0x2A3A5A, 0, 0.4, 0, { seg: 32 }); tor(g, 2.4, 0.15, 0xFFC83A, 0, 0.8, 0, { rx: PI / 2, metal: 0.5 }); door(g, 0, 0, 2.62, 0.6, 0.7, 0xFFC83A, 0, -0.1);
    sph(g, 2.6, 0x6FD8FF, 0, 3.0, 0, { seg: 32, transparent: 0.28, rough: 0.05 }); cyl(g, 2.2, 2.2, 0.3, 0xE8D29A, 0, 0.95, 0, { seg: 28 });
    for (const [x, z, c] of [[-1.2, 0.3, 0xFF6F8A], [1.0, -0.6, 0xFFB04A], [0.2, 1.0, 0xB48AF2]]) for (let k = 0; k < 3; k++) cyl(g, 0.12, 0.08, 0.9, c, x + Math.cos(k * 2) * 0.2, 1.5, z + Math.sin(k * 2) * 0.2, { rz: Math.cos(k * 2) * 0.4 });
    for (let q = 0; q < 4; q++) tube(g, [V(-0.5 + q * 0.4, 1.1, -1.2), V(-0.4 + q * 0.4, 2.2, -1.1), V(-0.6 + q * 0.4, 3.3, -1.2)], 0.06, 0x3EA84A);
    box(g, 0.8, 0.7, 0.7, 0xFFF1DA, 0.4, 1.45, -0.2); cone(g, 0.65, 0.5, 0xE0394F, 0.4, 2.05, -0.2, { seg: 4, ry: PI / 4 });
    for (const [x, y, z, c] of [[-0.8, 2.8, 0.6, 0xFF8A1E], [0.9, 3.6, 0.3, 0xFFD32A], [0, 4.2, -0.4, 0x4AB8FF]]) { sph(g, 0.22, c, x, y, z, { s: [1.5, 1, 0.6], seg: 10 }); cone(g, 0.15, 0.25, c, x - 0.4, y, z, { rz: PI / 2, seg: 4 }); }
    return { g, top: 5.8 }; };

  B.noodleHouse = () => { const g = group(); // for @regina53712: «дом Доширак» — a big instant-noodle tray: a red box with a yellow lid half peeled back, curly noodles and a fork sticking out
    box(g, 4.6, 2.4, 3.6, 0xE0302A, 0, 1.2, 0, { r: 0.2 }); box(g, 4.4, 0.2, 3.4, 0xFFF4D0, 0, 2.35, 0);
    for (let q = 0; q < 30; q++) tor(g, 0.22, 0.05, 0xF8D890, -1.8 + (q % 6) * 0.72, 2.45, -1.3 + Math.floor(q / 6) * 0.65, { rx: PI / 2 + (q % 3) * 0.3, ry: q });
    const lid = box(g, 4.7, 0.08, 2.0, 0xFFD24A, 0, 2.9, -1.4, { rx: -0.9 }); plate(g, 'Доширак', 0, 1.35, 1.82, 3.4, 0.9, '#E0302A', '#FFD24A', 'bold 64px Inter');
    door(g, -1.6, 0, 1.81, 0.7, 1.0, 0xFFD24A); win(g, 1.7, 0.6, 1.81, 0.4, 0.4); cyl(g, 0.06, 0.06, 2.6, 0xF4F4F4, 1.2, 3.4, 0.4, { rz: -0.3 });
    for (let q = 0; q < 3; q++) sph(g, 0.3 + q * 0.1, 0xFFFFFF, -1.0 + q * 0.4, 3.2 + q * 0.6, 0.6, { transparent: 0.4, seg: 10 });
    return { g, top: 4.8 }; };

  B.beeHive = () => { const g = group(); // for @e_d__m: «дом пчёлками» — a golden beehive house made of stacked rings, a round door, flowers round it and fat bees flying
    for (let q = 0; q < 6; q++) { const r = [2.2, 2.4, 2.35, 2.1, 1.7, 1.1][q]; tor(g, r - 0.35, 0.42, 0xF2B83A, 0, 0.45 + q * 0.75, 0, { rx: PI / 2 }); cyl(g, r - 0.35, r - 0.35, 0.8, 0xE8A82A, 0, 0.45 + q * 0.75, 0); }
    sph(g, 0.8, 0xF2B83A, 0, 4.6, 0, { seg: 16 }); cyl(g, 0.6, 0.6, 0.1, 0x5A3A18, 0, 1.2, 2.18, { rx: PI / 2 }); door(g, 0, 0.3, 2.2, 0.7, 1.0, 0x8A5A2A);
    for (const a of [-0.9, 0.9]) win(g, Math.sin(a) * 2.1, 2.6, Math.cos(a) * 2.1, 0.35, 0.35, a);
    const bee = (x, y, z, ry) => { const b = group(); b.position.set(x, y, z); b.rotation.y = ry; g.add(b);
      sph(b, 0.4, 0xFFD32A, 0, 0, 0, { s: [1.4, 1, 1], seg: 12 }); for (const k of [-0.2, 0.2]) cyl(b, 0.41, 0.41, 0.12, 0x1A1A22, k, 0, 0, { rz: PI / 2, seg: 14 });
      for (const k of [-1, 1]) sph(b, 0.3, 0xFFFFFF, 0, 0.35, k * 0.25, { s: [1, 0.3, 0.6], transparent: 0.7, seg: 10 }); eyes(b, 0.5, 0.1, 0.15, 0.6, 0.18); };
    bee(-2.2, 3.4, 1.4, 0.4); bee(2.4, 4.4, 0.8, -0.6); bee(1.4, 5.6, -1.0, 2.0); bee(-1.6, 5.2, -0.6, -2.4);
    flowers(g, [[-2.4, 2.2], [2.4, 2.2], [-2.6, 1.0], [2.6, 1.2]]); return { g, top: 6.2 }; };

  B.empressCastle = () => { const m = castle(0xFFF0F8, 0x8A3AB8, 0xFFC83A, 1.25); const g = m.g; // for @fatima20120910: «замок императрицы» — a lilac-and-gold castle with a big golden crown on the main tower
    const cr = group(); cr.position.set(0, m.top + 0.2, 0); g.add(cr); cyl(cr, 0.9, 0.8, 0.5, 0xFFC83A, 0, 0, 0, { metal: 0.6 });
    for (let q = 0; q < 6; q++) { const a = q / 6 * PI * 2; cone(cr, 0.2, 0.6, 0xFFC83A, Math.cos(a) * 0.8, 0.5, Math.sin(a) * 0.8, { metal: 0.6 }); sph(cr, 0.12, [0xE0394F, 0x3A8AD8, 0x3EA84A][q % 3], Math.cos(a) * 0.9, 0.1, Math.sin(a) * 0.9, { glow: 0.6, seg: 8 }); }
    return { g, top: m.top + 1.1 }; };

  B.crocHouse = () => { const g = group(); // for @davletovak95: a green crocodile house — a long bumpy body lying on the sand, a door in its side, a big toothy grin, little legs and a curling tail
    const gr = 0x3E8A3A, lt = 0xB8D88A;
    cap(g, 1.4, 3.0, gr, 0, 1.4, 0, { rz: PI / 2, s: [1, 1, 1] }); cap(g, 1.1, 2.6, lt, 0, 1.0, 0.45, { rz: PI / 2, s: [1, 0.7, 1] });
    for (let q = 0; q < 7; q++) cone(g, 0.22, 0.4, 0x2E6A2A, -2.2 + q * 0.7, 2.8, 0, { seg: 5 });
    box(g, 2.2, 0.6, 1.6, gr, 3.2, 1.2, 0, { r: 0.25 }); box(g, 2.1, 0.35, 1.5, gr, 3.15, 0.7, 0, { r: 0.15 });
    for (let q = 0; q < 6; q++) for (const k of [-1, 1]) cone(g, 0.08, 0.2, 0xFFFFFF, 2.4 + q * 0.32, 0.95, k * 0.7, { seg: 4, rx: PI });
    for (const k of [-1, 1]) { sph(g, 0.3, 0xFFFFFF, 2.5, 1.75, k * 0.5, { seg: 10 }); sph(g, 0.15, 0x1A1A22, 2.7, 1.8, k * 0.55, { seg: 8 }); }
    for (const [x, k] of [[-1.4, -1], [-1.4, 1], [1.3, -1], [1.3, 1]]) cap(g, 0.32, 0.5, gr, x, 0.35, k * 1.2);
    tube(g, [V(-2.9, 1.2, 0), V(-4.0, 0.6, 0.3), V(-4.4, 0.3, 1.4), V(-3.6, 0.3, 2.0)], 0.35, gr);
    door(g, 0, 0.2, 1.38, 0.7, 1.2, 0x8A5A34); for (const x of [-1.4, 1.4]) win(g, x, 1.6, 1.25, 0.35, 0.35);
    return { g, top: 3.6 }; };

  B.sharkBig = () => { const g = group(); // for @abdyganykochkorbekov: «дом в виде акулы» — the shark itself is the house: a door in its white belly, round windows along its side
    const q = B._shark(g, 0, 2.4, 0, 0, 1.6); door(g, 0.2, 0.75, 1.3, 0.7, 1.1, 0x2A3A5A); for (const x of [-2.0, 1.6]) win(g, x, 2.6, 1.32, 0.4, 0.4);
    for (const x of [-1.5, 1.2]) cyl(g, 0.2, 0.25, 0.9, 0x6A7A8E, x, 0.45, 0); return { g, top: 5.2 }; };

  B.lollipopHouse = () => { const g = group(); // for @zilolalovely: «дом Чупа-Чупс» — giant swirly lollipops on sticks round a round candy house with a striped roof
    cyl(g, 1.6, 1.7, 2.4, 0xFFF4FA, 0, 1.2, 0, { seg: 28 }); cone(g, 2.0, 1.4, 0xFF6FA8, 0, 3.1, 0, { seg: 28 }); door(g, 0, 0, 1.68, 0.7, 1.2, 0xFF6FA8); win(g, -1.0, 1.6, 1.32, 0.35, 0.35, -0.6); win(g, 1.0, 1.6, 1.32, 0.35, 0.35, 0.6);
    const pop = (x, z, h, c1, c2, r) => { cyl(g, 0.1, 0.1, h, 0xFFFFFF, x, h / 2, z); const b = group(); b.position.set(x, h + r * 0.8, z); g.add(b); sph(b, r, c1, 0, 0, 0, { seg: 24 });
      for (let k = 0; k < 4; k++) tor(b, r * 0.98, r * 0.12, c2, 0, 0, 0, { ry: k * PI / 4 }); };
    pop(0, -0.3, 4.6, 0xFF4A6A, 0xFFFFFF, 1.1); pop(-2.2, 1.5, 2.6, 0xFFD32A, 0xFF8A1E, 0.7); pop(2.2, 1.4, 3.0, 0x7CE38B, 0xFFFFFF, 0.75);
    return { g, top: 6.6 }; };

  const squid = (c, c2) => () => { const g = group(); // a squid-neighbour house from the bottom of the sea: a tall stone head with heavy brows, a long nose, a door in the mouth, round windows for eyes
    cyl(g, 1.6, 2.0, 5.6, c, 0, 2.8, 0, { seg: 8 }); cyl(g, 1.7, 1.7, 0.3, c2, 0, 5.7, 0, { seg: 8 });
    box(g, 3.0, 0.5, 0.6, c2, 0, 4.2, 1.6); cap(g, 0.4, 1.8, c2, 0, 3.0, 1.95, { rx: -0.25 }); for (const x of [-0.8, 0.8]) { cyl(g, 0.5, 0.5, 0.2, 0x3A3E48, x, 3.6, 1.85, { rx: PI / 2 }); win(g, x, 3.6, 1.97, 0.5, 0.5); }
    door(g, 0, 0, 1.95, 0.9, 1.6, 0x8A5A34); for (const x of [-1.5, 1.5]) box(g, 0.5, 1.3, 0.5, c2, x * 1.2, 0.65, 0.9);
    return { g, top: 6.0 }; };
  B.squidHouse = squid(0x4A6A8A, 0x3A5470); // for @milanaazzx
  B.squidHouse2 = squid(0x5A7A8E, 0x46627A); // for @da.riya2406 («скидбырд»)

  B.smileyHouse = () => { const g = group(); // for @tatyana_l_e: «дом смайлик» — a round yellow smiley face house, rosy cheeks, a door in the middle, a little green lawn
    sph(g, 2.5, 0xFFD32A, 0, 2.5, 0, { seg: 32 }); for (const k of [-1, 1]) { sph(g, 0.35, 0x3A2A1A, k * 0.85, 3.3, 2.25, { s: [0.8, 1.2, 0.5], seg: 12 }); sph(g, 0.4, 0xFF8A8A, k * 1.5, 2.4, 1.9, { s: [1, 0.6, 0.4], seg: 10 }); }
    tor(g, 1.2, 0.14, 0x3A2A1A, 0, 2.4, 2.1, { arc: PI, rz: PI }); door(g, 0, 0.0, 2.2, 0.7, 1.2, 0xE0702A, 0, -0.3); return { g, top: 5.2 }; };

  B.newYearHouse = () => { const m = cottage(0xFFF4E8, 0xC8302A, { door: 0x2E6A3A, flowers: 0xFFFFFF }); const g = m.g; // for @sofiek.diaries: a New Year house — a snowman, a decorated fir tree, garlands, and a cat sitting on the roof
    bulbs(g, Array.from({ length: 14 }, (_, q) => [-2.2 + q * 0.34, m.top - 1.4, 1.75]), 0.08);
    for (let q = 0; q < 3; q++) cone(g, 1.0 - q * 0.25, 1.2, 0x2E7A3A, 2.6, 1.0 + q * 0.75, 1.6); cone(g, 0.2, 0.3, 0xFFD32A, 2.6, 3.3, 1.6, { glow: 1 }); bulbs(g, [[2.3, 1.2, 2.2], [2.9, 1.6, 2.1], [2.5, 2.1, 1.9], [2.7, 2.6, 1.8]], 0.09);
    sph(g, 0.6, 0xFFFFFF, -2.6, 0.6, 2.0, { seg: 14 }); sph(g, 0.42, 0xFFFFFF, -2.6, 1.45, 2.0, { seg: 14 }); cone(g, 0.07, 0.35, 0xFF8A1E, -2.6, 1.45, 2.45, { rx: PI / 2 }); cyl(g, 0.3, 0.3, 0.35, 0x1A1A22, -2.6, 2.0, 2.0);
    const c = K.cat(0x9A9AA0, 0xF4F4F4, 0.32, 0x6A6E78); c.g.position.set(0.6, m.top - 0.6, 0.0); g.add(c.g); return { g, top: m.top + 1.6 }; };

  B.letterM = () => { const g = group(); // for @alisavolleyball2026: a house in the shape of a big letter «М» — pink walls, windows up both legs, a door in the middle
    const sh = new THREE.Shape([[-2.4, 0], [-1.3, 0], [-1.3, 3.4], [0, 1.6], [1.3, 3.4], [1.3, 0], [2.4, 0], [2.4, 5.4], [1.4, 5.4], [0, 3.4], [-1.4, 5.4], [-2.4, 5.4]].map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(sh, { depth: 2.0, bevelEnabled: true, bevelThickness: 0.1, bevelSize: 0.1, bevelSegments: 2 }); geo.translate(0, 0, -1.0);
    const mm = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({ color: 0xFF7AB8, roughness: 0.5 })); mm.castShadow = true; g.add(mm);
    for (const x of [-1.85, 1.85]) for (const y of [1.6, 2.9, 4.2]) win(g, x, y, 1.12, 0.45, 0.5); door(g, 0, 0, 1.11, 0.8, 1.2, 0xFFFFFF);
    return { g, top: 5.8 }; };

  B.towerInfinity = () => K.tower(0x5A3AB8, 28, '∞', (g, y) => { // for @arminetortynazakaz: «бесконечные этажи» — a tower so tall it goes up into the clouds of bubbles
    for (let q = 0; q < 4; q++) box(g, 3.4 - q * 0.6, 1.6, 3.4 - q * 0.6, 0x5A3AB8, 0, y + 0.8 + q * 1.6, 0); for (let q = 0; q < 10; q++) sph(g, 0.4 + rnd() * 0.5, 0xFFFFFF, (rnd() - 0.5) * 4, y + 4 + rnd() * 4, (rnd() - 0.5) * 4, { transparent: 0.45, seg: 10 }); });

  B.villaPalm = () => { const m = wrap(B.villaPool2(), 1.15); const g = m.g; // for @_missssmira_: a big house with a pool and a palm
    cyl(g, 0.12, 0.16, 3.6, 0x8A5A34, -2.6, 1.8, 2.6, { rz: 0.15 }); for (let q = 0; q < 6; q++) box(g, 1.6, 0.05, 0.45, 0x3EA84A, -2.3 + Math.cos(q * 1.05) * 0.7, 3.6, 2.6 + Math.sin(q * 1.05) * 0.7, { ry: -q * 1.05, rz: -0.45 }); return m; };

  B.heartHouse = () => { const g = group(); // for @dilwodjonyldosev: «дом из сердца» — a big red heart standing on a pink base, a door and windows, little hearts floating up
    cyl(g, 2.4, 2.6, 0.5, 0xFFC0D8, 0, 0.25, 0, { seg: 28 }); heart(g, 0, 3.0, -0.6, 2.6, 0xE0304A, 1.4);
    door(g, 0, 0.5, 0.86, 0.7, 1.1, 0xFFFFFF); for (const x of [-1.1, 1.1]) win(g, x, 3.3, 0.86, 0.4, 0.4);
    for (const [x, y, s] of [[2.2, 5.0, 0.4], [-2.0, 5.6, 0.3], [0.6, 6.2, 0.35]]) heart(g, x, y, 0, s, 0xFF6FA8, 0.2, { glow: 0.4 });
    return { g, top: 6.4 }; };

  B.cactusHouse = () => { const g = group(); // for @sa_miya0910: a cactus house — a tall green cactus with two arms in a terracotta pot, a pink flower on top, a door and windows
    cyl(g, 2.2, 1.8, 1.4, 0xC8683A, 0, 0.7, 0, { seg: 24 }); tor(g, 2.2, 0.2, 0xB85A2E, 0, 1.4, 0, { rx: PI / 2 });
    cap(g, 1.3, 3.4, 0x4AA84A, 0, 3.6, 0, { s: [1, 1, 1] }); for (const k of [-1, 1]) { cap(g, 0.5, 1.0, 0x4AA84A, k * 1.7, 3.6, 0, { rz: k * PI / 2 }); cap(g, 0.5, 1.0, 0x4AA84A, k * 2.2, 4.4, 0); }
    for (let q = 0; q < 16; q++) { const a = q * 0.8, y = 2.2 + (q % 8) * 0.55; box(g, 0.04, 0.25, 0.04, 0xFFF4D0, Math.cos(a) * 1.32, y, Math.sin(a) * 1.32, { rz: Math.cos(a) * 1.2, rx: -Math.sin(a) * 1.2 }); }
    for (let q = 0; q < 5; q++) sph(g, 0.3, 0xFF6FA8, Math.cos(q * 1.26) * 0.3, 6.3, Math.sin(q * 1.26) * 0.3, { s: [1, 0.5, 1], seg: 10 }); sph(g, 0.2, 0xFFD32A, 0, 6.45, 0, { seg: 10 });
    door(g, 0, 1.4, 1.28, 0.7, 1.1, 0x8A5A34); win(g, 0, 3.6, 1.3, 0.4, 0.4); return { g, top: 6.8 }; };

  B.thorHouse = () => { const g = group(); // for @harri_and_me: «дом Тора» — a stone hall with a golden roof, a red cape banner, a giant hammer stuck into the ground in front and glowing lightning bolts
    box(g, 4.2, 3.0, 3.2, 0x8A8E98, 0, 1.5, -0.6); cone(g, 3.2, 1.6, 0xFFC83A, 0, 3.8, -0.6, { seg: 4, ry: PI / 4, metal: 0.5 }); door(g, 0, 0, 1.01, 1.0, 1.6, 0x5A3A28);
    for (const x of [-1.4, 1.4]) win(g, x, 1.8, 1.01, 0.5, 0.7); box(g, 1.2, 2.0, 0.05, 0xC8202A, 0, 3.0, 1.02); plate(g, 'Тор', 0, 2.7, 1.04, 1.0, 0.5, '#C8202A', '#FFD36E');
    const h = group(); h.position.set(1.8, 0, 2.2); h.rotation.z = 0.15; g.add(h); box(h, 1.6, 1.0, 1.0, 0xA8AEB8, 0, 0.5, 0, { metal: 0.7, rough: 0.3 }); cyl(h, 0.13, 0.13, 1.8, 0x6A4A2A, 0, 1.9, 0); cyl(h, 0.16, 0.16, 0.3, 0x3A2A1A, 0, 2.9, 0);
    const bolt = (x, y, z, s) => { const p = [[0, 0], [0.4, -0.8], [0.1, -0.8], [0.5, -1.6], [-0.2, -0.6], [0.1, -0.6], [-0.2, 0]]; const sh = new THREE.Shape(p.map(([a, b]) => new THREE.Vector2(a * s, b * s)));
      const m = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: 0.1, bevelEnabled: false }), new THREE.MeshStandardMaterial({ color: 0xBFE8FF, emissive: 0x8AD8FF, emissiveIntensity: 2.5 })); m.position.set(x, y, z); g.add(m); };
    bolt(-2.2, 6.0, 0.5, 1.4); bolt(2.4, 6.4, 0.2, 1.1); bolt(0.4, 7.0, -0.4, 1.0); return { g, top: 7.0 }; };

  B.starOrange = () => recolor(B.pinkStar(), { 0xFF8AB8: 0xFF8A3A, 0xFFD6E8: 0xFFE0B8, 0xC84A8A: 0xB8502A }); // for @ksusha11462: «дом в виде морской звезды»

  B.krustyKrab = () => { const g = group(); // for @muha.mmedali9782: the crab burger restaurant from the bottom of the sea — a wooden lobster-trap building with round porthole windows, a big anchor, a crab sign on a pole
    box(g, 4.8, 2.4, 3.4, 0x9A6A3A, 0, 1.2, 0); for (let q = 0; q < 6; q++) box(g, 0.12, 2.4, 3.45, 0x6A4422, -2.2 + q * 0.88, 1.2, 0);
    const rf = new THREE.Mesh(new THREE.CylinderGeometry(1.8, 1.8, 4.9, 24, 1, false, 0, PI), new THREE.MeshStandardMaterial({ color: 0x9A6A3A, roughness: 0.8 })); rf.rotation.z = PI / 2; rf.position.y = 2.4; rf.scale.set(1, 1, 0.95); rf.castShadow = true; g.add(rf);
    for (let q = 0; q < 5; q++) tor(g, 1.82, 0.06, 0x6A4422, -2.2 + q * 1.1, 2.4, 0, { ry: PI / 2, arc: PI, rz: -PI / 2 + PI / 2 });
    for (const x of [-1.4, 1.4]) { cyl(g, 0.5, 0.5, 0.15, 0xB8BEC8, x, 1.5, 1.72, { rx: PI / 2, metal: 0.7 }); win(g, x, 1.5, 1.8, 0.55, 0.55); } door(g, 0, 0, 1.72, 0.9, 1.5, 0x4A6AB8);
    const an = group(); an.position.set(-2.6, 0, 2.0); g.add(an); cyl(an, 0.12, 0.12, 2.4, 0x6A6E78, 0, 1.2, 0, { metal: 0.6 }); tor(an, 0.6, 0.12, 0x6A6E78, 0, 0.6, 0, { arc: PI, rz: PI, metal: 0.6 }); box(an, 1.0, 0.15, 0.15, 0x6A6E78, 0, 2.2, 0);
    cyl(g, 0.08, 0.08, 4.8, 0x6A4422, 2.7, 2.4, 1.8); plate(g, 'Красти Краб', 2.7, 4.6, 1.85, 2.6, 0.7, '#E0402A', '#FFFFFF');
    const cr = group(); cr.position.set(2.7, 5.4, 1.8); g.add(cr); sph(cr, 0.5, 0xE0402A, 0, 0, 0, { s: [1.3, 0.6, 0.9] }); for (const k of [-1, 1]) sph(cr, 0.25, 0xE0402A, k * 0.8, 0.25, 0.1, { s: [1, 0.7, 0.6] });
    return { g, top: 6.0 }; };

  B.undergroundHouse = () => { const g = group(); // for @dzhh.rr: «дом под землёй» — a grassy hill with a round door and round windows dug into it, a chimney poking out of the grass, a mailbox and a path
    sph(g, 2.8, 0x6AB84A, 0, 0, 0, { half: true, s: [1, 0.85, 1], seg: 32 }); sph(g, 2.85, 0x8A6A44, 0, -0.05, 0, { half: true, s: [1, 0.3, 1], seg: 32 });
    cyl(g, 0.9, 0.9, 0.3, 0x5A3A18, 0, 1.0, 2.55, { rx: PI / 2 - 0.3 }); cyl(g, 0.75, 0.75, 0.32, 0x3EA84A, 0, 1.0, 2.6, { rx: PI / 2 - 0.3 }); sph(g, 0.08, 0xFFD36E, 0.4, 1.0, 2.78, { seg: 8 });
    for (const a of [-0.9, 0.9]) { cyl(g, 0.4, 0.4, 0.2, 0x5A3A18, Math.sin(a) * 2.4, 1.1, Math.cos(a) * 2.4, { rx: PI / 2, ry: a }); win(g, Math.sin(a) * 2.5, 1.1, Math.cos(a) * 2.5, 0.45, 0.45, a); }
    cyl(g, 0.25, 0.3, 1.2, 0x8A8E98, 1.0, 2.6, -0.6); for (let q = 0; q < 3; q++) sph(g, 0.25 + q * 0.1, 0xDDDDDD, 1.0 + q * 0.2, 3.5 + q * 0.5, -0.6, { transparent: 0.5, seg: 10 });
    for (let q = 0; q < 5; q++) box(g, 0.6, 0.06, 0.5, 0xC8C0B0, 0, 0.03, 2.9 + q * 0.0 + q * 0.1, { ry: q * 0.3 });
    box(g, 0.35, 0.3, 0.5, 0xE0394F, 2.4, 1.0, 2.2); cyl(g, 0.05, 0.05, 0.9, 0x6A4422, 2.4, 0.45, 2.2); flowers(g, [[-1.4, 2.6], [1.4, 2.7], [-2.2, 1.8]]);
    return { g, top: 3.8 }; };

  B.jellyPurple = jelly(0xB48AF2, 0x7A4AD8); // for @milswgger

  B.legoBrick = () => { const g = group(); // for @amirlan_toleubekov: «огромный кубик Лего 4×4» — a huge red toy brick with sixteen studs on top, a door and windows in the side
    box(g, 4.8, 3.0, 4.8, 0xE0302A, 0, 1.5, 0, { rough: 0.3 }); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) cyl(g, 0.42, 0.42, 0.45, 0xE0302A, -1.8 + i * 1.2, 3.22, -1.8 + j * 1.2, { rough: 0.3 });
    door(g, 0, 0, 2.41, 0.9, 1.5, 0xFFD32A); for (const x of [-1.5, 1.5]) win(g, x, 1.7, 2.41, 0.6, 0.6); return { g, top: 3.8 }; };

  B.fridgeHouse = () => { const g = group(); // for @qazaqair6840: «дом холодильник» — a tall white fridge house with two doors, silver handles, colourful magnets and a frosty top
    box(g, 3.2, 6.0, 2.8, 0xF4F6F8, 0, 3.0, 0, { r: 0.3, rough: 0.3 }); box(g, 3.0, 0.06, 0.05, 0xB8BEC8, 0, 4.0, 1.41);
    for (const y of [2.0, 5.0]) box(g, 0.12, 1.0, 0.18, 0xB8BEC8, 1.2, y, 1.48, { metal: 0.7 }); door(g, -0.4, 0, 1.41, 0.8, 1.4, 0x6FB6FF);
    for (const [x, y, c] of [[-0.8, 4.8, 0xFF5A6E], [0.2, 5.2, 0xFFD32A], [-0.2, 4.5, 0x7CE38B], [0.6, 2.6, 0xB48AF2]]) cyl(g, 0.2, 0.2, 0.08, c, x, y, 1.43, { rx: PI / 2 });
    win(g, -0.6, 2.6, 1.42, 0.5, 0.5); for (let q = 0; q < 6; q++) sph(g, 0.25, 0xEAF8FF, -1.2 + q * 0.5, 6.05, 0.2 + (q % 2) * 0.4, { s: [1, 0.4, 1], seg: 10 }); return { g, top: 6.4 }; };

  B.bookHouse = () => { const g = group(); // for @akjigitova_ailun: «дом книги» — a huge open book standing like a roof over a room, a stack of books beside it, letters on the pages
    box(g, 3.6, 2.4, 3.0, 0xFFF4DA, 0, 1.2, 0); door(g, 0, 0, 1.51, 0.8, 1.3, 0x3A5AC8); for (const x of [-1.1, 1.1]) win(g, x, 1.4, 1.51, 0.45, 0.45);
    for (const k of [-1, 1]) { const pg = box(g, 2.8, 0.25, 3.6, 0x3A5AC8, k * 1.2, 3.2, 0, { rz: k * 0.55 }); box(g, 2.6, 0.12, 3.4, 0xFFFFFF, k * 1.15, 3.35, 0, { rz: k * 0.55 }); }
    for (const [y, c, w] of [[0.25, 0xE0394F, 1.6], [0.75, 0x3EA84A, 1.4], [1.2, 0xFFD32A, 1.5]]) box(g, w, 0.45, 1.1, c, 2.8, y, 1.4, { ry: y });
    plate(g, 'Книги', 0, 2.1, 1.52, 1.6, 0.4, '#3A5AC8', '#FFFFFF'); return { g, top: 4.6 }; };

  B.robloxHouse = () => { const g = group(); // for @aygerim.14_21: «дом в виде Роблокса» — a blocky game house of grey studs and red roof, and the blocky yellow-headed avatar standing in front
    box(g, 4.0, 2.8, 3.0, 0xB8BEC8, 0, 1.4, -0.8); box(g, 4.2, 0.8, 3.2, 0xC8302A, 0, 3.2, -0.8); box(g, 3.2, 0.8, 2.4, 0xC8302A, 0, 4.0, -0.8);
    door(g, -0.6, 0, 0.71, 0.9, 1.5, 0x6A4422); win(g, 1.1, 1.6, 0.71, 0.7, 0.7);
    const f = group(); f.position.set(1.6, 0, 1.8); f.scale.setScalar(1.1); g.add(f);
    for (const k of [-1, 1]) box(f, 0.45, 1.1, 0.5, 0x3EA84A, k * 0.25, 0.55, 0); box(f, 1.0, 1.1, 0.55, 0x2A6AD8, 0, 1.65, 0); for (const k of [-1, 1]) box(f, 0.45, 1.1, 0.5, 0xFFD32A, k * 0.73, 1.65, 0);
    box(f, 0.7, 0.7, 0.7, 0xFFD32A, 0, 2.6, 0); eyes(f, 0, 2.7, 0.36, 0.5, 0.15); tor(f, 0.12, 0.03, 0x1A1A22, 0, 2.5, 0.36, { arc: PI, rz: PI });
    return { g, top: 4.8 }; };
}
