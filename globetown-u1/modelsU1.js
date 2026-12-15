// UNDERWATER CITY, SERIES 1 HOUSES — the orders from the comments under cloud series 9.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModelsU1(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, tower, crowns, group, shape3, heart, spin, canvasTex, cat } = K;
  const flag = B._flag, wrap = B._wrap, recolor = B._recolor, dog = B._dog;
  const PI = Math.PI;
  const tube = (p, pts, r, c, o = {}) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 48, r, 8), new THREE.MeshStandardMaterial({ color: c, roughness: 0.5, emissive: o.glow ? c : 0x000000, emissiveIntensity: o.glow || 0 })); m.castShadow = true; p.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);
  // a little girl figure (not a portrait): legs, a dress or a top, arms, a round head, long hair
  const girl = (p, x, z, o = {}) => { const f = group(); f.position.set(x, 0, z); f.rotation.y = o.ry || 0; f.scale.setScalar(o.s || 1); p.add(f);
    const top = o.top ?? 0xF4E6CC, low = o.low ?? top, skin = 0xF2CBA8, hair = o.hair ?? 0x2A1A14;
    for (const sd of [-1, 1]) { cap(f, 0.11, 0.55, low, sd * 0.14, 0.4, 0); sph(f, 0.12, 0xFFFFFF, sd * 0.14, 0.06, 0.05, { s: [1, 0.6, 1.4], seg: 8 }); }
    cone(f, 0.42, 0.8, low, 0, 1.0, 0, { seg: 16 }); cap(f, 0.24, 0.45, top, 0, 1.35, 0);
    cap(f, 0.08, 0.5, top, -0.32, 1.2, 0, { rz: 0.35 }); // the left arm down
    const ra = group(); ra.position.set(0.28, 1.5, 0); f.add(ra); cap(ra, 0.08, 0.55, top, 0.3, 0.05, 0, { rz: o.reach ? -1.15 : -0.35 }); sph(ra, 0.09, skin, o.reach ? 0.6 : 0.42, o.reach ? 0.18 : -0.2, 0, { seg: 8 });
    sph(f, 0.3, skin, 0, 1.98, 0.02, { seg: 16 }); for (const sd of [-1, 1]) sph(f, 0.04, 0x1A1A22, sd * 0.1, 2.0, 0.29, { seg: 6 });
    sph(f, 0.33, hair, 0, 2.06, -0.06, { s: [1.05, 1, 1], seg: 16 }); box(f, 0.62, 0.95, 0.18, hair, 0, 1.55, -0.2, { r: 0.08 }); // long hair down the back
    if (o.bow) { sph(f, 0.1, o.bow, 0.22, 2.3, 0, { seg: 8 }); }
    return f; };

  // ======================= the first house: a promise kept =======================
  B.swimOleander = () => { const g = group(); // for @s.s.swim7: a cream house with a big oleander bush in pink bloom, and a girl in cream reaching to the flowers
    const h = cottage(0xF6E8CE, 0xC8946A, { door: 0x8A6A4A }); h.g.position.set(-0.9, 0, -0.5); h.g.scale.setScalar(0.92); g.add(h.g);
    box(g, 5.4, 0.08, 5.4, 0xEADFC8, 0, 0.04, 0); // a cream stone yard
    // the oleander: a tall rounded bush of long leaves, covered in pink flowers
    const bx = 1.75, bz = 0.9; const lf = 0x3A7A3A, lf2 = 0x4E9A48;
    for (const [x, y, z, r] of [[0, 0.9, 0, 0.95], [-0.5, 1.6, -0.2, 0.8], [0.5, 1.7, 0.1, 0.8], [0, 2.4, -0.1, 0.75], [-0.3, 3.0, 0.1, 0.55], [0.35, 2.9, -0.25, 0.55], [0.6, 1.0, 0.5, 0.6]]) sph(g, r, (x > 0 ? lf2 : lf), bx + x, y, bz + z, { seg: 12, flat: true });
    let s = 7; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (let q = 0; q < 70; q++) { const a = r() * PI * 2, y = 0.6 + r() * 2.8, rr = (y < 2.2 ? 1.05 : 0.75) - Math.max(0, y - 2.6) * 0.5; const x = bx + Math.cos(a) * rr, z = bz + Math.sin(a) * rr * 0.9;
      const c = q % 3 ? 0xFF6FA8 : 0xFF9AC8; sph(g, 0.15, c, x, y, z, { seg: 8, glow: 0.1 }); if (q % 4 === 0) sph(g, 0.06, 0xFFF0A0, x, y, z + 0.1, { seg: 6 }); }
    for (let q = 0; q < 6; q++) sph(g, 0.1, 0xFF8AB8, bx - 1.2 + q * 0.4, 0.1, bz + 1.4 + (q % 2) * 0.2, { seg: 6 }); // petals fallen on the yard
    girl(g, 0.55, 1.9, { top: 0xF8ECD6, low: 0xF0E2C8, hair: 0x2A1A14, reach: true, s: 1.05, ry: -0.35 });
    return { g, top: 4.6 }; };

  B.avatarHouse = () => { const g = group(); // for @s.s.swim7: a house from the world of «Avatar» — a giant home-tree with glowing blue and purple lights, glowing plants, a floating rock with vines, and a tall blue na'vi with a long braid
    const bark = 0x5A4A42, leaf = 0x2E8A5A, cy = 0x5FE8FF, pu = 0xC87AFF;
    box(g, 5.4, 0.08, 5.4, 0x2A5A4A, 0, 0.04, 0);
    // the home-tree: a thick trunk on arching roots, a wide canopy dotted with glowing lights, glowing vines hanging down
    cyl(g, 0.95, 1.35, 5.2, bark, -0.6, 2.6, -0.6, { seg: 12, flat: true });
    for (let q = 0; q < 6; q++) { const a = q / 6 * PI * 2 + 0.3; tor(g, 0.9, 0.22, bark, -0.6 + Math.cos(a) * 1.3, 0.2, -0.6 + Math.sin(a) * 1.3, { arc: PI, ry: -a + PI / 2, seg: 8 }); }
    for (const [x, y, z, r] of [[-0.6, 6.0, -0.6, 2.2], [-2.0, 5.5, -0.2, 1.4], [0.9, 5.6, -0.9, 1.5], [-0.4, 6.9, -1.0, 1.5], [-0.8, 5.3, 0.9, 1.2]]) sph(g, r, leaf, x, y, z, { s: [1, 0.55, 1], seg: 14, flat: true });
    let sd = 11; const r = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
    for (let q = 0; q < 46; q++) { const a = r() * PI * 2, rr = 1.2 + r() * 1.7; sph(g, 0.09 + r() * 0.06, q % 3 ? cy : pu, -0.6 + Math.cos(a) * rr, 4.9 + r() * 1.6, -0.6 + Math.sin(a) * rr, { seg: 6, glow: 2.2 }); }
    for (let q = 0; q < 9; q++) { const a = q / 9 * PI * 2, rr = 1.9 + (q % 2) * 0.5, l = 1.2 + (q % 3) * 0.6; cyl(g, 0.03, 0.03, l, cy, -0.6 + Math.cos(a) * rr, 5.0 - l / 2, -0.6 + Math.sin(a) * rr, { glow: 1.6, seg: 4 }); }
    door(g, -0.6, 0.0, 0.72, 0.7, 1.3, 0x3A2A22); for (const [x, y] of [[-1.2, 2.6], [0.0, 3.4], [-0.9, 4.0]]) { sph(g, 0.22, 0xFFC860, x, y, 0.58, { s: [1, 1.2, 0.3], seg: 8, glow: 1.2 }); }
    // glowing plants: spiral orange plants, purple glowing ferns, blue mushrooms
    for (const [x, z] of [[1.7, -1.6], [2.2, 0.6]]) { for (let k = 0; k < 6; k++) tor(g, 0.32 - k * 0.04, 0.06, 0xFF8A2A, x, 0.3 + k * 0.32, z, { rx: PI / 2, rz: k, arc: PI * 1.5, glow: 0.6 }); }
    for (const [x, z, c] of [[-2.3, 1.8, pu], [2.3, 2.2, cy], [-2.2, -2.2, cy], [0.8, 2.3, pu]]) for (let k = 0; k < 5; k++) { const a = k / 5 * PI * 2; box(g, 0.12, 0.8, 0.04, c, x + Math.cos(a) * 0.18, 0.4, z + Math.sin(a) * 0.18, { ry: -a, rz: 0.35, glow: 1.4 }); }
    for (const [x, z] of [[1.3, 1.6], [-1.6, 2.3]]) { cyl(g, 0.06, 0.08, 0.4, 0xBFEFFF, x, 0.2, z); sph(g, 0.24, cy, x, 0.42, z, { half: true, seg: 10, glow: 1.6 }); }
    // a floating rock with vines (a little «flying mountain»)
    const fl = group(); fl.position.set(1.8, 7.6, -1.6); g.add(fl); sph(fl, 0.75, 0x7A7468, 0, 0, 0, { s: [1, 1.3, 0.9], seg: 8, flat: true, rz: PI }); sph(fl, 0.6, leaf, 0, 0.55, 0, { s: [1.2, 0.4, 1], seg: 8 });
    for (const x of [-0.3, 0.2, 0.45]) cyl(fl, 0.025, 0.025, 1.6, 0x4EAA48, x, -1.4, 0.2, { seg: 4 });
    // the na'vi: tall and slim, blue skin with lighter stripes, yellow eyes, pointed ears, a long black braid, a tail
    const n = group(); n.position.set(1.25, 0, 1.55); n.rotation.y = -0.35; n.scale.setScalar(1.25); g.add(n); const bl = 0x3A86D8, bl2 = 0x7AC0F2;
    for (const x of [-0.15, 0.15]) cap(n, 0.1, 1.0, bl, x, 0.65, 0);
    box(n, 0.42, 0.22, 0.26, 0x8A5A34, 0, 1.25, 0); cap(n, 0.2, 0.75, bl, 0, 1.75, 0); for (const y of [1.6, 1.85, 2.05]) box(n, 0.32, 0.03, 0.02, bl2, 0, y, 0.2);
    for (const sx of [-1, 1]) cap(n, 0.07, 0.85, bl, sx * 0.32, 1.65, 0, { rz: sx * 0.2 });
    cyl(n, 0.07, 0.08, 0.2, bl, 0, 2.35, 0); sph(n, 0.24, bl, 0, 2.6, 0.02, { s: [0.9, 1.15, 1], seg: 14 });
    for (const sx of [-1, 1]) { sph(n, 0.06, 0xFFD32A, sx * 0.09, 2.64, 0.21, { seg: 8, glow: 0.4 }); cone(n, 0.06, 0.25, bl, sx * 0.24, 2.72, -0.02, { rz: -sx * 0.9, seg: 6 }); }
    for (let q = 0; q < 8; q++) { const y = 1.5 + (2.75 - 1.5) * (1 - q / 7); sph(n, 0.08, 0x1A1418, 0.0, y + (q === 7 ? 0 : 0), -0.24 - (q === 0 ? 0 : 0), { seg: 6 }); }
    sph(n, 0.25, 0x1A1418, 0, 2.72, -0.05, { s: [1, 1, 1], seg: 12 });
    tube(n, [V(0, 1.2, -0.15), V(0, 0.8, -0.5), V(0.15, 0.4, -0.75), V(0.3, 0.3, -1.0)], 0.04, bl);
    plate(g, 'Аватар', -0.6, 1.75, 0.86, 1.4, 0.45, '#0B2B5A', '#5FE8FF');
    return { g, top: 8.4 }; };

  // ======================= the orders =======================
  B.cats15 = () => { const g = group(); // for @mistermarim1: a cat house with fifteen cats, and a whole cat army marching in front of it
    const h = cottage(0xFFE2BC, 0xE8863A, { door: 0x8A5A34 }); h.g.position.set(0, 0, -1.2); h.g.scale.setScalar(0.85); g.add(h.g);
    for (const sd of [-1, 1]) cone(g, 0.45, 0.8, 0xE8863A, sd * 1.1, 4.0, -1.2, { seg: 4, rz: -sd * 0.3 }); // the roof has cat ears
    const C = [[0xFF9A3A, 0xFFE6C8], [0x6A6E78, 0xDDE0E6], [0xFFFFFF, 0xFFE6EE], [0x2A2A30, 0xFFFFFF], [0xC8A070, 0xFFF0D8]];
    // seven cats on the house: the roof ridge, the window sills, the doorstep
    for (const [x, y, z, s] of [[-1.1, 3.95, -1.2, 0.13], [0, 4.25, -1.2, 0.14], [1.1, 3.95, -1.2, 0.13], [-1.5, 0.0, 0.25, 0.16], [1.5, 0.0, 0.25, 0.16], [-0.95, 1.95, 0.2, 0.1], [0.95, 1.95, 0.2, 0.1]]) {
      const c = C[Math.round(x * 3 + y) & 3]; const m = cat(c[0], c[1], s); m.g.position.set(x, y, z); g.add(m.g); }
    // the cat army: eight cats in two rows with green helmets, a drummer, a flag
    for (let q = 0; q < 8; q++) { const x = -1.8 + (q % 4) * 1.2, z = 1.3 + Math.floor(q / 4) * 1.0; const c = C[q % 5]; const m = cat(c[0], c[1], 0.17); m.g.position.set(x, 0, z); g.add(m.g);
      sph(g, 0.3, 0x4A6A3A, x, 0.17 * 6.0, z + 0.05, { half: true, seg: 12 }); box(g, 0.7, 0.04, 0.3, 0x4A6A3A, x, 0.17 * 6.0, z + 0.25); }
    cyl(g, 0.04, 0.04, 2.4, 0x8A5A34, 2.4, 1.2, 1.2); plate(g, 'Кошачья армия', 2.4 - 0.95, 2.1, 1.22, 1.8, 0.55, '#C8202E', '#FFFFFF');
    plate(g, '15 котов', 0, 2.7, 0.3, 1.5, 0.45, '#1A1D44', '#FFD36E');
    return { g, top: 4.6 }; };

  B.moonAisulu = () => { const g = group(); // for @arietsokubasev: a golden Moon house, and his little sister Айсулу standing next to it
    box(g, 4.6, 0.3, 3.0, 0x2A3A6A, 0, 0.15, -0.3, { r: 0.1 });
    const mg = group(); mg.position.set(-0.4, 2.65, -0.4); g.add(mg);
    tor(mg, 2.1, 0.75, 0xFFC83A, 0, 0, 0, { arc: PI * 1.25, rz: PI * 0.62, metal: 0.5, rough: 0.3, glow: 0.25 });
    for (const [a, rr] of [[1.3, 0.3], [1.9, 0.26], [2.6, 0.22]]) { const x = Math.cos(a + PI * 0.62) * 2.1, y = Math.sin(a + PI * 0.62) * 2.1; win(mg, x, y, 0.76, rr * 2, rr * 2); }
    door(g, -1.5, 0.3, 0.38, 0.7, 1.1, 0x6A3A1A);
    // stars and a little star on a string
    for (const [x, y, z, s] of [[1.6, 4.4, -0.4, 0.35], [2.0, 3.0, -0.6, 0.25], [-2.2, 4.6, -0.6, 0.28]]) { const st = group(); st.position.set(x, y, z); g.add(st); shape3(st, (() => { const sh = new THREE.Shape(); for (let q = 0; q < 10; q++) { const a = PI / 2 + q * PI / 5, rr = q % 2 ? 0.45 : 1; const xx = Math.cos(a) * rr, yy = Math.sin(a) * rr; q ? sh.lineTo(xx, yy) : sh.moveTo(xx, yy); } sh.closePath(); return sh; })(), 0.3, 0xFFE38A, 0, 0, 0, { glow: 1.2 }).scale.setScalar(s); spin(st, 0.6); }
    girl(g, 1.55, 1.4, { top: 0xFF8AC0, low: 0xFF6FA8, hair: 0x2A1A14, bow: 0xFFFFFF, s: 0.95, ry: -0.3 });
    cyl(g, 0.04, 0.04, 1.6, 0x8A5A34, 2.25, 0.8, 1.8); plate(g, 'Айсулу', 2.25, 1.6, 1.82, 1.3, 0.45, '#FFFFFF', '#C8207A');
    return { g, top: 5.6 }; };

  B.mickeyHouse = () => { const g = group(); // for @maargoo_13: a house like a famous cartoon mouse — a round black head with big round ears, red shorts with two yellow buttons for the ground floor
    cyl(g, 2.2, 2.3, 1.6, 0xE0202E, 0, 0.8, 0, { seg: 32 }); for (const sd of [-1, 1]) cap(g, 0.22, 0.35, 0xFFD32A, sd * 0.8, 1.0, 2.2, { rx: PI / 2 });
    door(g, 0, 0.0, 2.25, 0.7, 1.15, 0xFFD32A);
    sph(g, 2.0, 0x1A1A22, 0, 3.45, 0, { seg: 32 }); for (const sd of [-1, 1]) sph(g, 1.05, 0x1A1A22, sd * 1.75, 5.35, -0.2, { s: [1, 1, 0.4], seg: 24 });
    sph(g, 1.45, 0xF6D2A8, 0, 3.15, 0.85, { s: [1.05, 0.95, 0.7], seg: 24 });
    for (const sd of [-1, 1]) { sph(g, 0.34, 0xFFFFFF, sd * 0.42, 3.75, 1.8, { s: [0.7, 1.2, 0.5], seg: 12 }); sph(g, 0.16, 0x1A1A22, sd * 0.4, 3.65, 1.97, { s: [0.7, 1.2, 0.5], seg: 10 }); }
    sph(g, 0.3, 0x1A1A22, 0, 3.15, 1.95, { s: [1.2, 0.85, 0.8], seg: 12 }); tor(g, 0.55, 0.07, 0x5A1A1A, 0, 2.75, 1.75, { arc: PI, rz: PI });
    for (const sd of [-1, 1]) { sph(g, 0.55, 0xFFFFFF, sd * 2.45, 1.6, 0.5, { seg: 14 }); cyl(g, 0.42, 0.5, 0.3, 0xFFFFFF, sd * 2.45, 1.0, 0.5); } // white gloves
    for (let q = 0; q < 8; q++) { const a = q / 8 * PI * 2; win(g, Math.sin(a) * 2.21, 0.95, Math.cos(a) * 2.21, 0.4, 0.4, a); }
    return { g, top: 6.6 }; };

  B.vecnaHouse = () => { const g = group(); // for @dioxxa_xm: the cursed house from a spooky TV series — a dark crooked Victorian house, red glowing windows, creeping red vines, an old grandfather clock, red lightning
    const w = 0x3A3040, rf = 0x231C2A, rd = 0xFF2A2A;
    box(g, 5.2, 0.2, 4.8, 0x2A2A2A, 0, 0.1, 0);
    box(g, 3.4, 2.4, 2.6, w, -0.4, 1.4, -0.6, { flat: true }); box(g, 3.0, 1.8, 2.3, w, -0.4, 3.5, -0.6, { flat: true, rz: 0.03 });
    const s1 = new THREE.Shape(); s1.moveTo(-1.8, 0); s1.lineTo(1.8, 0); s1.lineTo(0, 1.6); s1.closePath(); shape3(g, s1, 2.6, rf, -0.4, 4.4, -1.9);
    cyl(g, 0.75, 0.75, 4.6, w, 1.6, 2.5, -0.3, { seg: 8, flat: true }); cone(g, 1.0, 2.2, rf, 1.6, 5.9, -0.3, { seg: 8 });
    box(g, 3.8, 0.15, 1.2, rf, -0.4, 2.65, 1.2); for (const x of [-2.1, -0.4, 1.3]) cyl(g, 0.08, 0.08, 2.4, 0x5A4A5A, x, 1.4, 1.7);
    for (const [x, y] of [[-1.3, 1.6], [0.5, 1.6], [-1.3, 3.5], [0.5, 3.5], [-0.4, 5.0]]) box(g, 0.55, 0.75, 0.05, rd, x, y, 0.72, { glow: 1.6 });
    for (const y of [2.0, 3.6]) box(g, 0.4, 0.6, 0.05, rd, 1.6, y, 0.45, { glow: 1.6 });
    door(g, -0.4, 0.2, 0.72, 0.7, 1.2, 0x1A1418);
    // the vines creep up the walls
    const vine = 0x8A1A22; tube(g, [V(-2.4, 0.2, 0.9), V(-2.2, 1.6, 0.8), V(-2.1, 3.0, 0.75), V(-1.7, 4.3, 0.8), V(-0.9, 5.0, 0.4)], 0.09, vine, { glow: 0.3 });
    tube(g, [V(2.5, 0.2, 1.0), V(2.3, 1.4, 0.5), V(2.0, 2.9, 0.4), V(1.9, 4.2, 0.3)], 0.08, vine, { glow: 0.3 }); tube(g, [V(-0.2, 0.2, 2.1), V(-0.9, 0.3, 1.5), V(-1.5, 1.0, 0.8), V(-1.8, 2.4, 0.8)], 0.07, vine, { glow: 0.3 });
    // the grandfather clock in the yard
    box(g, 0.7, 2.4, 0.5, 0x5A3418, 2.0, 1.4, 1.7); cyl(g, 0.26, 0.26, 0.05, 0xFFF0C0, 2.0, 2.2, 1.96, { rx: PI / 2, glow: 0.6 }); box(g, 0.03, 0.2, 0.02, 0x111111, 2.0, 2.27, 1.99); cone(g, 0.45, 0.4, 0x5A3418, 2.0, 2.8, 1.7, { seg: 4, ry: PI / 4 });
    // red lightning over the roof
    const bolt = (x, z, ry) => { const p = group(); p.position.set(x, 6.4, z); p.rotation.y = ry; g.add(p); let y = 0, xx = 0; for (let q = 0; q < 4; q++) { const dx = (q % 2 ? 0.35 : -0.35), l = 0.7; box(p, 0.08, l, 0.08, rd, xx + dx / 2, y + l / 2, 0, { rz: -dx * 1.3, glow: 2.2 }); xx += dx; y += l * 0.92; } };
    bolt(-2.0, -0.6, 0); bolt(2.4, -0.8, 0.6);
    plate(g, 'Векна', -0.4, 2.15, 1.82, 1.4, 0.45, '#2A0A0E', '#FF4040');
    return { g, top: 7.2 }; };

  B.tower1e5 = () => { const m = tower(0xDDE8FF, 20, null, crowns.star(0xFFD36E), 4.0); const g = m.g; // for @umario301: a giant tower with the number he asked for on a big sign
    box(g, 7.4, 1.4, 0.2, 0x1A1D44, 0, 14.2, 2.15); plate(g, '100000°00000000000000', 0, 14.2, 2.26, 7.1, 1.15, '#1A1D44', '#FFD36E');
    for (const sd of [-1, 1]) box(g, 0.2, 2.0, 0.2, 0xB0B4C0, sd * 3.2, 13.3, 2.05);
    bulbs(g, Array.from({ length: 22 }, (_, q) => [-3.6 + q * 0.343, 14.98, 2.3]), 0.08);
    return { g, top: m.top }; };

  B.dachshund = () => { const g = group(); // for @asylzatkamchybekovna: a long dachshund house — a long brown body with round windows and a door in its side, short legs, floppy ears, a red collar
    const c = 0x8A4A22, c2 = 0xB86A3A; const d = group(); d.scale.setScalar(0.92); g.add(d);
    cap(d, 1.3, 3.0, c, -0.3, 2.0, 0, { rz: PI / 2 }); sph(d, 1.0, c2, -0.3, 1.55, 0.45, { s: [2.0, 0.6, 0.7], seg: 16 });
    for (const x of [-1.9, -1.2, 0.7, 1.4]) { cyl(d, 0.32, 0.36, 1.1, c, x, 0.55, 0.45); sph(d, 0.38, c, x, 0.1, 0.65, { s: [1, 0.5, 1.3], seg: 10 }); }
    const hx = 2.5; sph(d, 1.05, c, hx, 3.1, 0, { seg: 20 }); cap(d, 0.5, 0.9, c2, hx + 1.05, 2.8, 0, { rz: PI / 2 }); sph(d, 0.22, 0x1A1A22, hx + 1.85, 2.85, 0, { seg: 10 });
    for (const sd of [-1, 1]) { sph(d, 0.55, 0x5A2A12, hx - 0.1, 2.7, sd * 0.95, { s: [0.6, 1.4, 0.3], seg: 12 }); sph(d, 0.15, 0x1A1A22, hx + 0.6, 3.4, sd * 0.55, { seg: 8 }); sph(d, 0.05, 0xFFFFFF, hx + 0.68, 3.45, sd * 0.6, { seg: 6 }); }
    tor(d, 0.95, 0.13, 0xD8263D, hx - 0.35, 2.4, 0, { ry: PI / 2, rx: 0.3 }); sph(d, 0.16, 0xFFD36E, hx - 0.1, 1.8, 0.3, { seg: 8 });
    cap(d, 0.18, 1.0, c, -2.4, 2.9, 0, { rz: 0.9 });
    door(d, -0.2, 0.75, 1.27, 0.6, 1.0, 0x5A2A12, 0, -0.1); for (const x of [-1.5, 1.1]) win(d, x, 2.3, 1.22, 0.45, 0.45);
    sph(d, 0.42, 0xFFFFFF, 0.9, 0.2, 1.7, { s: [1.3, 0.35, 0.8], seg: 10 }); // a bone
    return { g, top: 4.4 }; };

  B.ronaldoHouse = () => { const g = group(); // for @muha.mmedali9782: a football star's house in Portugal's colours, and the star himself in front of it — red shirt number 7, his famous jump celebration with arms out
    const h = B.cr7House(); h.g.scale.setScalar(0.86); h.g.position.set(-0.5, 0, -0.9); g.add(h.g);
    const ped = group(); ped.position.set(1.4, 0, 1.6); g.add(ped); cyl(ped, 0.75, 0.85, 0.4, 0xFFC83A, 0, 0.2, 0, { metal: 0.5, rough: 0.3 });
    plate(ped, 'РОНАЛДУ 7', 0, 0.2, 0.86, 1.3, 0.3, '#0A7A3A', '#FFE900');
    const p = group(); p.position.set(0, 0.4, 0); p.scale.setScalar(1.45); ped.add(p); const sk = 0xE8B890, red = 0xD8263D, grn = 0x0A7A3A;
    for (const sx of [-1, 1]) { cap(p, 0.09, 0.45, sk, sx * 0.13, 0.62, 0, { rz: sx * 0.12 }); cyl(p, 0.1, 0.09, 0.3, 0xFFFFFF, sx * 0.15, 0.3, 0, { rz: sx * 0.12 }); box(p, 0.16, 0.1, 0.3, 0x1A1A22, sx * 0.17, 0.08, 0.06); }
    box(p, 0.46, 0.28, 0.26, grn, 0, 0.98, 0, { r: 0.05 }); box(p, 0.5, 0.62, 0.28, red, 0, 1.42, 0, { r: 0.08 });
    plate(p, '7', 0, 1.45, 0.15, 0.26, 0.26, '#D8263D', '#FFFFFF', 'bold 60px Inter');
    for (const sx of [-1, 1]) { cap(p, 0.075, 0.55, red, sx * 0.48, 1.42, 0.05, { rz: sx * 1.05 }); sph(p, 0.08, sk, sx * 0.78, 1.25, 0.08, { seg: 8 }); } // arms out and down: the celebration
    cyl(p, 0.07, 0.08, 0.12, sk, 0, 1.78, 0); sph(p, 0.2, sk, 0, 1.98, 0.01, { s: [0.9, 1.1, 1], seg: 14 }); sph(p, 0.21, 0x1A1410, 0, 2.08, -0.03, { half: true, seg: 14 });
    for (const sx of [-1, 1]) sph(p, 0.03, 0x1A1A22, sx * 0.07, 2.0, 0.18, { seg: 6 });
    const b = B.soccerBall(); b.g.scale.setScalar(0.14); b.g.position.set(0.55, 0.4, 0.55); ped.add(b.g);
    return { g, top: 5.2 }; };
  B.pineapple = () => { const g = group(); // for @sar_dor06092016: a pineapple house from the bottom of the sea, and a cheerful yellow sponge on the doorstep
    const skin = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#F0A030'; c.fillRect(0, 0, w, h); c.strokeStyle = '#B86A1A'; c.lineWidth = 6; for (let q = -8; q < 16; q++) { c.beginPath(); c.moveTo(q * 32, 0); c.lineTo(q * 32 + 256, h); c.stroke(); c.beginPath(); c.moveTo(q * 32, h); c.lineTo(q * 32 + 256, 0); c.stroke(); }
      c.fillStyle = '#7A4A10'; for (let x = 0; x < 8; x++) for (let y = 0; y < 8; y++) { c.beginPath(); c.arc(x * 32 + 16, y * 32 + (x % 2) * 16, 3, 0, 7); c.fill(); } });
    skin.wrapS = skin.wrapT = THREE.RepeatWrapping; skin.repeat.set(2, 1.5);
    sph(g, 1.9, 0xFFFFFF, 0, 2.5, -0.3, { s: [1, 1.32, 1], seg: 32, map: skin });
    for (let q = 0; q < 10; q++) { const a = q / 10 * PI * 2, l = 1.6 + (q % 2) * 0.6; box(g, 0.45, l, 0.08, q % 2 ? 0x2E8A3A : 0x4EAA48, Math.cos(a) * 0.35, 4.85 + l / 2 - 0.2, -0.3 + Math.sin(a) * 0.35, { ry: -a, rz: 0.35 * (q % 2 ? 1 : 0.6), rx: 0 }).rotation.order = 'YZX'; }
    door(g, 0, 0.35, 1.55, 0.8, 1.25, 0x5A7A9A); for (const [x, y] of [[-0.95, 2.8], [0.95, 3.4]]) { cyl(g, 0.38, 0.38, 0.12, 0x9AA8B8, x, y, 1.45, { rx: PI / 2 }); cyl(g, 0.28, 0.28, 0.13, 0x7ADFFF, x, y, 1.47, { rx: PI / 2, glow: 0.5 }); }
    cyl(g, 0.25, 0.3, 0.6, 0x9AA8B8, 1.1, 5.0, -0.6); // a chimney pipe
    // the sponge: yellow and square, holes, a white shirt, brown shorts, big eyes, a wide smile
    const s = group(); s.position.set(1.9, 0, 1.6); s.rotation.y = -0.4; g.add(s);
    box(s, 0.95, 1.05, 0.35, 0xFFE23A, 0, 1.25, 0); for (const [x, y] of [[-0.3, 1.55], [0.28, 1.0], [-0.2, 0.95], [0.32, 1.6]]) sph(s, 0.07, 0xC8B020, x, y, 0.18, { s: [1, 1, 0.3], seg: 6 });
    box(s, 0.97, 0.2, 0.37, 0xFFFFFF, 0, 0.65, 0); box(s, 0.97, 0.22, 0.37, 0x8A5A2A, 0, 0.48, 0); for (const sd of [-1, 1]) { cyl(s, 0.05, 0.05, 0.4, 0xFFE23A, sd * 0.22, 0.2, 0); box(s, 0.18, 0.1, 0.26, 0x1A1A22, sd * 0.22, 0.03, 0.05); }
    for (const sd of [-1, 1]) { sph(s, 0.17, 0xFFFFFF, sd * 0.2, 1.45, 0.18, { seg: 10 }); sph(s, 0.08, 0x3A7AD8, sd * 0.2, 1.45, 0.32, { seg: 8 }); }
    tor(s, 0.25, 0.04, 0x8A2A1A, 0, 1.18, 0.18, { arc: PI, rz: PI }); box(s, 0.12, 0.1, 0.02, 0xFFFFFF, -0.07, 1.06, 0.19); box(s, 0.12, 0.1, 0.02, 0xFFFFFF, 0.07, 1.06, 0.19);
    box(s, 0.08, 0.2, 0.03, 0xE0202E, 0, 0.7, 0.19);
    return { g, top: 6.8 }; };

  B.gingerSanta = () => { const g = group(); // for @ksusha11462: a gingerbread house, with Ded Moroz and his reindeer in front of it
    const h = B.edibleHouse(); h.g.scale.setScalar(0.78); h.g.position.set(0, 0, -0.7); g.add(h.g);
    const dm = B.dedMoroz(); dm.g.scale.setScalar(0.36); dm.g.position.set(-1.7, 0, 1.6); dm.g.rotation.y = 0.35; g.add(dm.g);
    const rd = B.reindeer(); rd.g.scale.setScalar(0.42); rd.g.position.set(1.7, 0, 1.5); rd.g.rotation.y = -0.5; g.add(rd.g);
    for (let q = 0; q < 14; q++) sph(g, 0.22, 0xFFFFFF, -2.4 + q * 0.37, 0.08, 2.5 + (q % 2) * 0.15, { s: [1, 0.35, 1], seg: 8 }); // a snowy edge
    return { g, top: Math.max(h.top * 0.78, 5) }; };
}
