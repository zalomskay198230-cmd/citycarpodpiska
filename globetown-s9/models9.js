// SERIES 9 HOUSES — the new orders from the comments under series 8 (the last series in the clouds).
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels9(THREE, K, B, live) {
  const { box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, cottage, tower, crowns, group, shape3, heart, spin, canvasTex, cane } = K;
  const flag = B._flag, wrap = B._wrap, recolor = B._recolor, starSolid = B._starSolid, puffs = B._puffs, dog = B._dog;
  const PI = Math.PI, UP = new THREE.Vector3(0, 1, 0);
  const fir = (p, x, z, s = 1, y = 0, c = 0x2E8A4E) => { cyl(p, 0.12 * s, 0.15 * s, 0.5 * s, 0x7A4E2A, x, y + 0.25 * s, z); for (let q = 0; q < 3; q++) cone(p, (0.9 - q * 0.22) * s, 0.9 * s, c, x, y + (0.8 + q * 0.5) * s, z, { seg: 8, flat: true }); };
  const palm = (p, x, z, h = 2.4) => { cyl(p, 0.1, 0.14, h, 0x8A6A4A, x, h / 2, z, { rz: 0.1 }); for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; box(p, 1.0, 0.05, 0.25, 0x3EA84A, x + Math.cos(a) * 0.45, h - 0.05, z + Math.sin(a) * 0.45, { ry: -a, rz: -0.4 }); } };
  const pool = (p, x, z, w, d, y = 0) => { box(p, w + 0.3, 0.14, d + 0.3, 0xFFFFFF, x, y + 0.07, z); box(p, w, 0.12, d, 0x3AC8E8, x, y + 0.1, z, { glow: 0.35 }); };
  const lounger = (p, x, z, c = 0xFFFFFF) => { box(p, 0.4, 0.08, 1.0, c, x, 0.22, z); box(p, 0.4, 0.06, 0.4, c, x, 0.36, z - 0.55, { rx: -0.6 }); };
  const spike = (p, x, y, z, dir, r, h, c) => { const m = cone(p, r, h, c, x, y, z, { seg: 6 }); m.quaternion.setFromUnitVectors(UP, dir.clone().normalize()); return m; };
  const tube = (p, pts, r, c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, r, 8), new THREE.MeshStandardMaterial({ color: c, roughness: 0.4 })); m.castShadow = true; p.add(m); return m; };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  // ======================= the first house =======================
  B.hogwarts = () => { const g = group(); // for @nusrsslt: a school of magic like in the Harry Potter books — a big grey stone castle on a rock by a lake, many towers with slate cone roofs, a great hall with tall glowing windows, a bridge, banners
    const st = 0x9A9EA8, st2 = 0x868A96, rf = 0x34405E, wn = 0xFFC860;
    // the rock and the lake
    sph(g, 4.6, 0x7A7468, 0, -1.6, -0.6, { s: [1.15, 0.55, 0.8], seg: 18, flat: true }); box(g, 8.6, 0.12, 1.8, 0x2A5A8A, 0, 0.06, 3.1, { glow: 0.15 });
    for (const [x, z] of [[-2.6, 3.3], [1.8, 2.9], [3.2, 3.5]]) { box(g, 0.5, 0.12, 0.22, 0x7A4E2A, x, 0.16, z); const lt = sph(g, 0.08, 0xFFE38A, x, 0.35, z, { seg: 6 }); lt.material.emissive.setHex(0xFFC040); lt.material.emissiveIntensity = 3; }
    const Y = 0.9; // the castle floor on top of the rock
    // the great hall
    box(g, 5.4, 2.6, 1.8, st, -0.4, Y + 1.3, 0.3, { flat: true }); const r1 = new THREE.Shape(); r1.moveTo(-0.95, 0); r1.lineTo(0.95, 0); r1.lineTo(0, 1.4); r1.closePath();
    const hr = shape3(g, r1, 5.4, rf, 0, 0, 0); hr.rotation.y = PI / 2; hr.position.set(-0.4 - 2.7, Y + 2.6, 0.3);
    for (let q = 0; q < 6; q++) { const x = -2.6 + q * 0.88; box(g, 0.32, 1.5, 0.05, wn, x, Y + 1.4, 1.22, { glow: 1.4 }); sph(g, 0.16, wn, x, Y + 2.15, 1.22, { s: [1, 1, 0.3], seg: 8, glow: 1.4 }); }
    // the back wing and keep
    box(g, 7.0, 2.2, 1.6, st2, 0, Y + 1.1, -1.6, { flat: true }); for (let q = 0; q < 13; q++) box(g, 0.32, 0.35, 1.7, st2, -3.3 + q * 0.55, Y + 2.37, -1.6);
    for (let q = 0; q < 8; q++) win(g, -3.0 + q * 0.85, Y + 1.2, -0.79, 0.24, 0.5);
    // towers: [x, z, radius, height, roof]
    const T = [[-3.6, 0.6, 0.75, 6.8], [3.0, 0.6, 0.7, 5.6], [-3.4, -1.7, 0.6, 8.6], [3.6, -1.6, 0.85, 7.4], [0.4, -1.8, 1.0, 11.0], [-1.6, -2.2, 0.5, 9.4], [2.0, -2.3, 0.55, 9.8], [1.9, 0.9, 0.45, 4.6]];
    for (const [x, z, r, h] of T) { cyl(g, r, r * 1.08, h, st, x, Y + h / 2, z, { seg: 14, flat: true }); cyl(g, r * 1.18, r * 1.18, 0.3, st2, x, Y + h - 0.1, z, { seg: 14 });
      cone(g, r * 1.3, r * 3.4, rf, x, Y + h + r * 1.7, z, { seg: 14 }); for (let y = 1.4; y < h - 0.6; y += 1.6) win(g, x, Y + y, z + r + 0.02, 0.2, 0.42); }
    // the clock on the big tower, a flag on the tallest roof, banners in house colours on the hall
    cyl(g, 0.42, 0.42, 0.06, 0xFFF4D8, 0.4, Y + 8.6, -0.78, { rx: PI / 2, seg: 20, glow: 0.6 }); box(g, 0.04, 0.3, 0.02, 0x1A1A22, 0.4, Y + 8.7, -0.74); box(g, 0.22, 0.04, 0.02, 0x1A1A22, 0.48, Y + 8.6, -0.74);
    const pf = group(); pf.position.set(0.4, Y + 11 + 3.4 + 0.2, -1.8); g.add(pf); cyl(pf, 0.03, 0.03, 1.2, 0x2A2E40, 0, 0.6, 0); box(pf, 0.8, 0.45, 0.03, 0xB8263D, 0.42, 0.95, 0); box(pf, 0.3, 0.1, 0.035, 0xFFD36E, 0.42, 0.95, 0);
    for (const [x, c, c2] of [[-2.4, 0xB8263D, 0xFFD36E], [-1.2, 0x2E7A4A, 0xC9CED8], [0.4, 0x2F4AA8, 0xC08A4A], [1.6, 0xE8C23A, 0x1A1A22]]) { box(g, 0.42, 0.9, 0.04, c, x, Y + 1.55, 1.25); box(g, 0.42, 0.1, 0.045, c2, x, Y + 1.35, 1.26); }
    // the wooden bridge to the lake shore, the door, lanterns, a few pines
    box(g, 0.9, 0.12, 2.2, 0x8A6A4A, -0.4, 0.55, 2.0, { rx: 0.42 }); for (const sd of [-1, 1]) box(g, 0.06, 0.3, 2.2, 0x6A4A2A, -0.4 + sd * 0.45, 0.72, 2.0, { rx: 0.42 });
    door(g, -0.4, Y, 1.22, 0.75, 1.3, 0x5A3A28); bulbs(g, Array.from({ length: 16 }, (_, q) => [-3.0 + q * 0.38, Y + 2.7, 1.25]), 0.07);
    for (const [x, z, s] of [[-4.4, 2.0, 0.9], [4.3, 2.2, 1.0], [4.5, 0.2, 0.8], [-4.6, -0.6, 0.8]]) fir(g, x, z, s, 0.2);
    plate(g, 'ХОГВАРТС', -0.4, Y + 3.0, 1.25, 2.6, 0.5, '#2A1E14', '#FFD36E', 'bold 40px Inter');
    return { g, top: Y + 11 + 4.2 }; };

  // ======================= new orders =======================
  B.ginger50 = () => { const g = group(); // a 50-storey gingerbread house: a tall gingerbread tower with white icing on every floor, candy windows, gumdrops, a snowy roof and candy-cane corners
    const gb = 0xB8743A, ic = 0xFFFFFF, h = 24, w = 3.4; box(g, w, h, w, gb, 0, h / 2 + 0.3, 0); box(g, w + 0.6, 0.3, w + 0.6, 0xE8E2D6, 0, 0.15, 0);
    const gd = [0xFF5A8A, 0x7CE38B, 0xFFD36E, 0x6FB6FF, 0xB48AF2];
    for (let k = 0; k < 12; k++) { const y = 2.2 + k * 2.0; box(g, w + 0.12, 0.14, w + 0.12, ic, 0, y, 0); for (let q = 0; q < 6; q++) sph(g, 0.1, ic, -w / 2 + 0.3 + q * 0.56, y - 0.12, w / 2 + 0.06, { seg: 6 });
      for (const x of [-0.8, 0.8]) { win(g, x, y + 0.9, w / 2 + 0.02, 0.5, 0.6); box(g, 0.66, 0.08, 0.05, ic, x, y + 1.25, w / 2 + 0.04); }
      for (const a of [PI / 2, -PI / 2]) { const sx = Math.sin(a) * (w / 2 + 0.02); win(g, sx, y + 0.9, 0, 0.5, 0.6, a); }
      sph(g, 0.22, gd[k % 5], -w / 2 - 0.05, y + 0.2, w / 2 + 0.05, { seg: 10 }); sph(g, 0.22, gd[(k + 2) % 5], w / 2 + 0.05, y + 0.2, w / 2 + 0.05, { seg: 10 }); }
    const r = new THREE.Shape(); r.moveTo(-w / 2 - 0.4, 0); r.lineTo(w / 2 + 0.4, 0); r.lineTo(0, 2.0); r.closePath(); shape3(g, r, w + 0.4, gb, 0, h + 0.3, -w / 2 - 0.2);
    const r2 = new THREE.Shape(); r2.moveTo(-w / 2 - 0.5, 0); r2.lineTo(w / 2 + 0.5, 0); r2.lineTo(0, 2.1); r2.lineTo(0, 1.8); r2.lineTo(w / 2 + 0.2, 0.15); r2.lineTo(-w / 2 - 0.2, 0.15); r2.lineTo(0, 1.8); r2.lineTo(0, 2.1); r2.closePath();
    for (const z of [w / 2 + 0.22, -w / 2 - 0.22]) shape3(g, r2, 0.1, ic, 0, h + 0.3, z - 0.05);
    for (const x of [-w / 2 - 0.3, w / 2 + 0.3]) cane(g, x, 0.3, w / 2 + 0.3, 1.4); box(g, 0.5, 1.2, 0.5, 0xE0394F, 0.9, h + 1.8, 0); box(g, 0.6, 0.15, 0.6, ic, 0.9, h + 2.45, 0);
    plate(g, '50', 0, 1.0, w / 2 + 0.03, 1.1, 0.6, '#5A3A1A', '#FFFFFF'); door(g, 0, 0.3, w / 2 + 0.02, 0.9, 1.4, 0xE0394F);
    return { g, top: h + 3.0 }; };

  B.hedgehog = () => { const g = group(); // a hedgehog house carrying a big red apple on its spines: a cosy brown body, a cream face with a black nose, a round door
    const bd = 0x8A6A4E, sp = 0x5A4232, fc = 0xF0D8B8; sph(g, 2.4, bd, 0, 1.7, -0.3, { s: [1, 0.8, 1.15], seg: 26 });
    for (let i = 0; i < 150; i++) { const u = (i + 0.5) / 150, th = Math.acos(1 - u * 1.25), ph = i * 2.39996; const d = V(Math.sin(th) * Math.cos(ph), Math.cos(th), Math.sin(th) * Math.sin(ph)); if (d.z > 0.55 && d.y < 0.75) continue;
      spike(g, d.x * 2.2, 1.7 + d.y * 1.76, -0.3 + d.z * 2.5, V(d.x, d.y * 0.9, d.z * 0.9 - 0.25), 0.3, 1.35, sp); }
    sph(g, 1.25, fc, 0, 1.3, 1.6, { s: [1, 0.9, 1.1], seg: 20 }); sph(g, 0.6, fc, 0, 1.15, 2.6, { s: [0.8, 0.7, 1.1], seg: 14 }); sph(g, 0.22, 0x1A1A22, 0, 1.25, 3.25, { seg: 10 });
    for (const sd of [-1, 1]) { sph(g, 0.16, 0x1A1A22, sd * 0.5, 1.75, 2.42, { seg: 10 }); sph(g, 0.05, 0xFFFFFF, sd * 0.5 + 0.05, 1.8, 2.55, { seg: 6 }); sph(g, 0.18, 0xFF9AAE, sd * 0.85, 1.3, 2.35, { s: [1, 0.6, 0.4], seg: 8 }); sph(g, 0.3, fc, sd * 0.9, 2.35, 1.6, { s: [1, 1, 0.5], seg: 10 }); }
    for (const [x, z] of [[-1.2, 1.4], [1.2, 1.4], [-1.3, -1.6], [1.3, -1.6]]) sph(g, 0.42, sp, x, 0.25, z, { s: [1, 0.6, 1.2], seg: 10 });
    const ap = group(); ap.position.set(0.1, 4.0, -0.6); g.add(ap); sph(ap, 1.05, 0xD8263D, 0, 0, 0, { s: [1, 0.92, 1], seg: 22, rough: 0.35 }); cyl(ap, 0.06, 0.07, 0.5, 0x6A4A2A, 0, 0.95, 0); sph(ap, 0.32, 0x3EA84A, 0.3, 1.0, 0, { s: [1, 0.25, 0.55], rz: -0.4, seg: 10 });
    door(g, -1.45, 0.05, 1.55, 0.6, 1.0, 0x6A4A2A, -0.6); win(g, 1.6, 1.9, 1.35, 0.36, 0.36, 0.7);
    return { g, top: 5.9 }; };

  B.greyDog = () => { const m = dog(0x9AA0AE, 0xC4C8D2, 1.15); // a grey dog house wearing a red collar with a tag that says «Карюся»
    plate(m.d, 'Карюся', 0, 2.55, 1.3, 1.5, 0.5, '#D8263D', '#FFFFFF', 'bold 40px Inter');
    for (const x of [1.55, 2.95]) cyl(m.g, 0.06, 0.06, 1.3, 0x8A5A34, x, 0.65, 2.3); plate(m.g, 'Карюся', 2.25, 1.05, 2.33, 1.7, 0.6, '#8A5A34', '#FFFFFF', 'bold 40px Inter'); const tg = sph(m.d, 0.16, 0xFFD36E, 0, 2.3, 1.24, { s: [1, 1, 0.3], seg: 10, metal: 0.6 });
    return m; };

  B.snowman60 = () => { const g = group(); // a 60-storey snowman: three stacked round white towers, windows all round, coal buttons, a carrot nose, a red scarf, a top hat with a holly sprig
    const parts = [[2.6, 13], [2.0, 10], [1.5, 7]]; let y = 0;
    for (const [r, h] of parts) { cyl(g, r, r * 1.05, h, 0xFFFFFF, 0, y + h / 2, 0, { seg: 26 }); sph(g, r, 0xFFFFFF, 0, y + h, 0, { s: [1, 0.25, 1], seg: 22 }); for (let k = 1.2; k < h - 0.4; k += 1.25) for (const a of [0.55, -0.55, 1.2, -1.2, 2.6, -2.6]) win(g, Math.sin(a) * r, y + k, Math.cos(a) * r, 0.28, 0.4, a); y += h; }
    for (let q = 0; q < 4; q++) sph(g, 0.28, 0x1A1A22, 0, 5 + q * 2.6, parts[q < 2 ? 0 : 1][0] + 0.05, { seg: 8 });
    cone(g, 0.38, 2.0, 0xFF8A1E, 0, y - 3.2, 2.4, { rx: PI / 2 }); for (const sd of [-1, 1]) sph(g, 0.24, 0x1A1A22, sd * 0.6, y - 1.9, 1.38, { seg: 8 });
    tor(g, 2.0, 0.4, 0xD8263D, 0, 23.2, 0, { rx: PI / 2 }); box(g, 0.6, 2.6, 0.2, 0xD8263D, 0.9, 21.7, 2.0, { rz: 0.15 });
    cyl(g, 1.75, 1.75, 0.22, 0x1A1A22, 0, y + 0.3, 0, { seg: 22 }); cyl(g, 1.1, 1.1, 2.0, 0x1A1A22, 0, y + 1.4, 0, { seg: 22 }); cyl(g, 1.12, 1.12, 0.32, 0xD8263D, 0, y + 0.6, 0, { seg: 22 });
    for (const sd of [-1, 1]) sph(g, 0.22, 0x2E8A4E, 0.9 + sd * 0.15, y + 0.85, 0.55, { s: [1, 0.4, 0.6], seg: 8 }); sph(g, 0.12, 0xE8203A, 0.9, y + 0.95, 0.7, { seg: 8 });
    for (const sd of [-1, 1]) cyl(g, 0.12, 0.16, 3.4, 0x6A4A2A, sd * 3.3, 17, 0, { rz: sd * 1.0 });
    plate(g, '60', 0, 2.2, 2.62, 1.1, 0.6, '#1A1D44', '#FFD36E'); door(g, 0, 0, 2.63, 0.9, 1.3, 0x3A8AE8); return { g, top: y + 3.2 }; };

  B.cottageMaltese = () => { const g = group(); // a three-storey grey-and-white cottage: a huge glass window, a pool, a parking place with a car, and a little cream maltipoo out for a walk
    const wh = 0xF6F6F4, gr = 0x7E838E; box(g, 3.4, 1.5, 2.6, wh, -0.6, 0.75, -1.0); box(g, 3.0, 1.4, 2.4, gr, -0.8, 2.2, -1.1); box(g, 2.4, 1.3, 2.2, wh, -0.9, 3.55, -1.2);
    for (const [y, w, x, z] of [[1.52, 3.6, -0.6, -1.0], [2.92, 3.2, -0.8, -1.1], [4.22, 2.6, -0.9, -1.2]]) box(g, w, 0.12, z === -1.0 ? 2.8 : 2.6, 0x3A3E4A, x, y, z);
    box(g, 1.8, 3.6, 0.06, 0xBFE6FF, -0.4, 2.0, 0.32, { glow: 0.7 }); for (const y of [1.0, 2.2, 3.3]) box(g, 1.85, 0.05, 0.08, gr, -0.4, y, 0.34); box(g, 0.06, 3.6, 0.08, gr, -0.4, 2.0, 0.34);
    win(g, -1.9, 0.8, 0.31, 0.5, 0.7); win(g, -2.0, 2.2, 0.11, 0.5, 0.6); door(g, 1.0, 0, 0.31, 0.7, 1.1, 0x3A3E4A);
    pool(g, 1.9, -1.2, 1.3, 2.4); lounger(g, 1.9, 0.6, 0xFFFFFF);
    box(g, 2.0, 0.04, 2.0, 0x6A6E78, -1.6, 0.03, 1.8); for (const x of [-2.5, -0.7]) box(g, 0.06, 0.04, 1.9, 0xFFFFFF, x, 0.06, 1.8); 
    const car = group(); car.position.set(-1.6, 0, 1.8); g.add(car); box(car, 1.0, 0.4, 1.6, 0x2F6AD8, 0, 0.35, 0, { r: 0.15 }); box(car, 0.85, 0.35, 0.9, 0xBFE6FF, 0, 0.7, -0.1, { r: 0.12 }); for (const x of [-0.5, 0.5]) for (const z of [-0.5, 0.5]) cyl(car, 0.17, 0.17, 0.12, 0x1A1A22, x, 0.17, z, { rz: PI / 2 });
    const mt = group(); mt.position.set(1.2, 0, 2.2); mt.rotation.y = -0.6; g.add(mt); const f = 0xF4DDBC; // the maltipoo: a fluffy cream puppy with a pink bow
    sph(mt, 0.32, f, 0, 0.34, 0, { s: [0.9, 0.8, 1.3], seg: 14 }); sph(mt, 0.24, f, 0, 0.62, 0.36, { seg: 14 }); for (const sd of [-1, 1]) { sph(mt, 0.12, f, sd * 0.2, 0.55, 0.32, { s: [0.6, 1.3, 0.6], seg: 8 }); sph(mt, 0.035, 0x1A1A22, sd * 0.09, 0.67, 0.56, { seg: 6 }); }
    sph(mt, 0.04, 0x1A1A22, 0, 0.6, 0.6, { seg: 6 }); for (const sd of [-1, 1]) sph(mt, 0.06, 0xFF8AB8, sd * 0.06, 0.86, 0.32, { s: [1.4, 0.8, 0.6], seg: 6 }); sph(mt, 0.12, f, 0, 0.55, -0.42, { seg: 8 });
    for (const [x, z] of [[-0.15, 0.25], [0.15, 0.25], [-0.15, -0.25], [0.15, -0.25]]) cyl(mt, 0.06, 0.06, 0.18, f, x, 0.09, z);
    fir(g, 2.6, -2.6, 0.8); return { g, top: 4.6 }; };

  B.firHouse = () => { const g = group(); // a fir-tree house: a big green fir with a door and lit windows in its branches, snow on every tier, baubles and a star on top
    cyl(g, 0.7, 0.8, 1.2, 0x7A4E2A, 0, 0.6, 0); for (let q = 0; q < 5; q++) { const r = 2.7 - q * 0.45, y = 1.0 + q * 1.55; cone(g, r, 2.4, 0x2E8A4E, 0, y + 1.2, 0, { seg: 14, flat: true }); cone(g, r * 0.5, 0.5, 0xFFFFFF, 0, y + 2.2, 0, { seg: 14 }); }
    for (const [x, y, a] of [[-0.9, 2.4, -0.4], [0.9, 2.4, 0.4], [0, 4.0, 0], [-0.6, 5.6, -0.3], [0.6, 5.6, 0.3]]) win(g, x, y, Math.cos(a) * (2.25 - (y - 1) * 0.29) + 0.02, 0.36, 0.42, a);
    const bc = [0xE8203A, 0xFFD36E, 0x6FB6FF, 0xFF8AD8]; for (let q = 0; q < 14; q++) { const t = q / 14, a = q * 2.3, r = 2.4 * (1 - t * 0.8); sph(g, 0.17, bc[q % 4], Math.cos(a) * r, 1.4 + t * 7, Math.sin(a) * r, { seg: 8, metal: 0.3 }); }
    const s = group(); s.position.set(0, 10.1, 0); g.add(s); starSolid(s, 0.7, 0.25, 0xFFD36E, 0, 0, 0, { glow: 1.4 }); spin(s, 0.6);
    door(g, 0, 0, 2.35, 0.8, 1.3, 0x8A5A34); return { g, top: 11.0 }; };

  B.pinkTower29 = () => tower(0xFFC6DE, 16, '29', crowns.heart(0xFF6FA8));

  B.optimusNeymar = () => { const g = group(); // a big red-and-blue truck robot standing guard, and next to him a footballer in a yellow number-10 shirt with a ball
    const R = group(); R.position.set(-0.7, 0, -0.4); g.add(R); const rd = 0xD8263D, bl = 0x2A4AB8, gr = 0xB8BEC8, dk = 0x3A3E4A;
    for (const sd of [-1, 1]) { box(R, 0.9, 3.2, 1.0, bl, sd * 0.75, 1.6, 0); box(R, 1.0, 0.5, 1.4, dk, sd * 0.75, 0.25, 0.15); box(R, 0.7, 0.5, 0.06, gr, sd * 0.75, 2.4, 0.53); cyl(R, 0.4, 0.4, 0.3, 0x1A1A22, sd * 1.25, 1.2, 0, { rz: PI / 2, seg: 14 }); }
    box(R, 2.1, 0.7, 1.1, gr, 0, 3.5, 0); box(R, 2.8, 2.2, 1.5, rd, 0, 4.9, 0); for (const sd of [-1, 1]) box(R, 1.1, 0.9, 0.06, 0x8ACBF0, sd * 0.62, 5.4, 0.76, { glow: 0.5 });
    for (let q = 0; q < 5; q++) box(R, 0.12, 0.6, 0.06, gr, -0.5 + q * 0.25, 4.2, 0.77); for (const sd of [-1, 1]) { box(R, 0.9, 0.9, 1.2, rd, sd * 1.8, 5.6, 0); cyl(R, 0.3, 0.3, 0.9, gr, sd * 1.8, 5.95, 0.2, { rx: PI / 2 });
      box(R, 0.6, 2.4, 0.7, bl, sd * 1.9, 4.0, 0); box(R, 0.7, 0.6, 0.8, gr, sd * 1.9, 2.6, 0); }
    box(R, 0.9, 0.9, 0.9, bl, 0, 6.5, 0); box(R, 0.6, 0.5, 0.06, gr, 0, 6.35, 0.46); for (const sd of [-1, 1]) { box(R, 0.15, 0.08, 0.04, 0x6FD8FF, sd * 0.18, 6.6, 0.48, { glow: 2 }); box(R, 0.1, 0.7, 0.1, bl, sd * 0.55, 6.9, 0); }
    box(R, 0.12, 0.4, 0.08, bl, 0, 7.05, 0.42); door(R, 0, 0, 0.3, 0.5, 1.3, 0x3A3E4A);
    const P = group(); P.position.set(1.9, 0, 1.2); P.rotation.y = -0.4; g.add(P); P.scale.setScalar(1.5); // the footballer
    for (const sd of [-1, 1]) { cyl(P, 0.09, 0.08, 0.6, 0xF4E0C8, sd * 0.13, 0.35, 0); box(P, 0.16, 0.1, 0.26, 0xFFFFFF, sd * 0.13, 0.05, 0.05); }
    box(P, 0.45, 0.3, 0.3, 0x2A4AB8, 0, 0.75, 0); box(P, 0.5, 0.6, 0.32, 0xFFD32A, 0, 1.2, 0); plate(P, '10', 0, 1.25, 0.17, 0.3, 0.22, '#FFD32A', '#2E8A4E', 'bold 40px Inter');
    for (const sd of [-1, 1]) cyl(P, 0.07, 0.06, 0.55, 0xC89A78, sd * 0.32, 1.15, 0, { rz: sd * 0.3 }); sph(P, 0.2, 0xC89A78, 0, 1.68, 0, { seg: 12 }); sph(P, 0.21, 0x2A1E14, 0, 1.78, -0.03, { s: [1, 0.6, 1], seg: 10 });
    const ball = B.soccerBall(); ball.g.scale.setScalar(0.05); ball.g.position.set(0.25, 0, 0.35); P.add(ball.g);
    return { g, top: 7.6 }; };

  B.tower1000d = () => tower(0x6FA8E8, 30, '1000', crowns.star(0xFFD36E));

  B.hulk = () => { const g = group(); // a huge green strongman standing on a rock: big shoulders, fists, black hair, torn purple shorts; the door is in the rock
    const gr = 0x4EA83A, dk = 0x479E35; box(g, 3.6, 1.0, 2.6, 0x8A8478, 0, 0.5, 0, { r: 0.3, flat: true });
    for (const sd of [-1, 1]) { cyl(g, 0.55, 0.45, 2.2, gr, sd * 0.75, 2.1, 0); sph(g, 0.52, gr, sd * 0.75, 1.0, 0.15, { s: [1, 0.6, 1.4], seg: 12 }); }
    box(g, 2.1, 1.1, 1.3, 0x6A3A9A, 0, 3.3, 0, { r: 0.25 }); for (const sd of [-1, 1]) box(g, 0.25, 0.4, 0.05, 0x6A3A9A, sd * 0.6, 2.7, 0.6, { rz: sd * 0.3 });
    sph(g, 1.45, gr, 0, 4.9, 0, { s: [1.25, 1, 0.85], seg: 20 }); for (const sd of [-1, 1]) { sph(g, 0.6, dk, sd * 0.55, 5.3, 0.9, { s: [1, 0.8, 0.5], seg: 12 }); sph(g, 0.85, gr, sd * 1.75, 5.7, 0, { seg: 14 });
      cyl(g, 0.5, 0.42, 1.8, gr, sd * 2.05, 4.6, 0.1, { rz: sd * 0.25 }); sph(g, 0.6, dk, sd * 2.25, 3.5, 0.25, { seg: 12 }); }
    sph(g, 0.8, gr, 0, 6.65, 0.1, { s: [1, 1.05, 0.95], seg: 18 }); sph(g, 0.82, 0x1A1A22, 0, 6.95, -0.08, { s: [1, 0.6, 0.95], seg: 16 }); box(g, 0.9, 0.12, 0.2, dk, 0, 6.85, 0.75, { rz: 0 });
    for (const sd of [-1, 1]) { sph(g, 0.11, 0xFFFFFF, sd * 0.28, 6.7, 0.78, { seg: 8 }); sph(g, 0.06, 0x2A1E14, sd * 0.28, 6.7, 0.87, { seg: 6 }); } box(g, 0.42, 0.08, 0.05, 0x2A1E14, 0, 6.35, 0.83);
    door(g, 0, 0, 1.31, 0.7, 0.95, 0x5A3A28); return { g, top: 7.8 }; };

  B.lollipopBig = () => { const g = group(); // a big swirly lollipop: a rainbow spiral candy on a white stick, a pink bow, with a little candy kiosk at its foot
    const tex = canvasTex(256, 256, (c, w, h) => { const cols = ['#FF5A8A', '#FFFFFF', '#FFD36E', '#FFFFFF', '#6FB6FF', '#FFFFFF', '#7CE38B', '#FFFFFF']; c.fillStyle = '#FF5A8A'; c.fillRect(0, 0, w, h); c.lineCap = 'round';
      for (let k = 0; k < 8; k++) { c.strokeStyle = cols[k]; c.lineWidth = 15; c.beginPath(); for (let a = 0; a < 6.28 * 3.2; a += 0.05) { const r = 4 + a * 6.0, aa = a + k * 0.785; c.lineTo(128 + Math.cos(aa) * r, 128 + Math.sin(aa) * r); } c.stroke(); } });
    cyl(g, 0.16, 0.16, 6.2, 0xFFFFFF, 0, 3.1, -0.4, { seg: 12 }); const d = cyl(g, 2.5, 2.5, 0.6, 0xFFFFFF, 0, 8.2, -0.4, { rx: PI / 2, seg: 40 });
    d.material = [new THREE.MeshStandardMaterial({ color: 0xFF5A8A, roughness: 0.25 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25 }), new THREE.MeshStandardMaterial({ map: tex, roughness: 0.25 })];
    for (const sd of [-1, 1]) sph(g, 0.45, 0xFF6FA8, sd * 0.45, 5.7, -0.4, { s: [1, 0.55, 0.4], rz: sd * 0.4, seg: 12 }); sph(g, 0.18, 0xFF6FA8, 0, 5.7, -0.35, { seg: 8 });
    box(g, 2.4, 1.6, 1.4, 0xFFF1DC, 0, 0.8, 1.2); for (let q = 0; q < 6; q++) box(g, 0.42, 0.12, 0.8, q % 2 ? 0xFFFFFF : 0xFF5A8A, -1.05 + q * 0.42, 1.75, 2.0, { rx: 0.35 });
    door(g, 0, 0, 1.91, 0.6, 1.1, 0xFF5A8A); for (const x of [-0.8, 0.8]) { cyl(g, 0.04, 0.04, 0.6, 0xFFFFFF, x, 1.0, 2.15); cyl(g, 0.2, 0.2, 0.08, x < 0 ? 0x6FB6FF : 0xFFD36E, x, 1.3, 2.2, { rx: PI / 2, seg: 14 }); }
    return { g, top: 11.0 }; };

  B.mosqueUmra = () => { const g = group(); // a green-domed mosque with a small Kaaba in a white courtyard beside it — for the Umrah
    box(g, 6.0, 0.12, 5.4, 0xF4F0E8, 0, 0.06, 0); const m = B.mosque(0x2FA86A, 0xF8F4EC, 2); m.g.scale.setScalar(0.72); m.g.position.set(-1.1, 0.1, -0.9); g.add(m.g);
    const k = B.kaaba(); k.g.scale.setScalar(0.42); k.g.position.set(1.9, 0.1, 1.4); g.add(k.g); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; sph(g, 0.09, 0xFFFFFF, 1.9 + Math.cos(a) * 1.25, 0.25, 1.4 + Math.sin(a) * 1.25, { seg: 6 }); }
    return { g, top: 5.4 }; };

  B.eiffelReal = () => wrap(B.paris(), 1.75);

  B.caneHeart = () => { const g = group(); // a candy-cane house: white walls with red stripes, a red roof, two big candy canes bent into a heart over it, a glowing heart inside
    const tex = canvasTex(128, 128, (c, w, h) => { c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w, h); c.fillStyle = '#E0203D'; for (let q = -4; q < 8; q++) { c.beginPath(); c.moveTo(q * 32, h); c.lineTo(q * 32 + 14, h); c.lineTo(q * 32 + 14 + h, 0); c.lineTo(q * 32 + h, 0); c.fill(); } });
    const wb = box(g, 3.2, 2.0, 2.4, 0xFFFFFF, 0, 1.0, -0.4); wb.material = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.4 });
    const rr = new THREE.Shape(); rr.moveTo(-1.85, 0); rr.lineTo(1.85, 0); rr.lineTo(0, 1.3); rr.closePath(); shape3(g, rr, 2.7, 0xE0203D, 0, 2.0, -1.75); box(g, 0.1, 0.12, 2.8, 0xFFFFFF, 0, 3.32, -0.4);
    door(g, 0, 0, 0.81, 0.7, 1.15, 0xE0203D); win(g, -1.0, 1.2, 0.81, 0.45, 0.45); win(g, 1.0, 1.2, 0.81, 0.45, 0.45);
    const H = group(); H.position.set(0, 3.05, -0.4); g.add(H); const L = cane(H, 0, 0, 0, 1.35); L.rotation.set(0, PI, -0.5); const Rr = cane(H, 0, 0, 0, 1.35); Rr.rotation.set(0, 0, -0.5);
    const hh = group(); hh.position.set(0, 4.75, -0.4); g.add(hh); heart(hh, 0, 0, 0, 0.75, 0xFF3A6A, 0.35, { glow: 1.0 }); spin(hh, 0.7);
    return { g, top: 6.2 }; };

  B.villaPool2 = () => { const g = group(); // a two-storey white villa with a really big pool: wooden slats, glass walls, a terrace, loungers and palms
    box(g, 4.2, 1.5, 2.0, 0xFFFFFF, -0.3, 0.75, -1.9); box(g, 3.0, 1.3, 1.9, 0xFFFFFF, -0.9, 2.2, -1.9); box(g, 4.4, 0.12, 2.3, 0x3A3E4A, -0.3, 1.56, -1.8); box(g, 3.2, 0.12, 2.2, 0x3A3E4A, -0.9, 2.92, -1.85);
    box(g, 3.4, 1.1, 0.06, 0xBFE6FF, -0.3, 0.75, -0.89, { glow: 0.6 }); box(g, 2.2, 0.9, 0.06, 0xBFE6FF, -0.9, 2.2, -0.94, { glow: 0.6 }); for (let q = 0; q < 7; q++) box(g, 0.1, 1.3, 0.08, 0xB8865A, 0.75 + q * 0.12, 2.2, -0.93);
    box(g, 1.2, 0.1, 1.9, 0xC8A27A, 1.4, 1.62, -1.9); for (let q = 0; q < 6; q++) box(g, 0.04, 0.4, 0.04, 0xFFFFFF, 0.9 + q * 0.2, 1.85, -0.98);
    pool(g, 0, 0.9, 5.0, 2.2); box(g, 5.6, 0.06, 0.8, 0xE8DCC8, 0, 0.03, 2.5); for (const x of [-1.6, -0.6, 0.4]) lounger(g, x, 2.45); palm(g, 2.5, 2.4, 2.4); palm(g, -2.7, -0.6, 2.0);
    sph(g, 0.22, 0xFF5A8A, 1.2, 0.3, 0.9, { seg: 10 }); door(g, -1.8, 0, -0.88, 0.6, 1.1, 0xFFFFFF); return { g, top: 4.4 }; };

  B.colossalTitan = () => { const g = group(); // a colossal titan looking over a high stone wall: a huge skinless red giant, a lipless grin, steam rising off him; the door is in the wall
    const rd = 0xC0503E, rl = 0xE0806A, bn = 0xF0E0D0; const T = group(); T.position.set(0, 0, -1.4); g.add(T);
    sph(T, 2.0, rd, 0, 8.2, 0, { s: [1.3, 1.1, 0.8], seg: 18 }); for (const sd of [-1, 1]) { for (let q = 0; q < 4; q++) box(T, 0.9, 0.12, 0.1, rl, sd * 0.8, 7.0 + q * 0.6, 1.5, { rz: sd * 0.15 }); sph(T, 1.0, rd, sd * 2.4, 9.0, 0, { seg: 14 });
      cyl(T, 0.6, 0.5, 3.4, rd, sd * 2.9, 7.2, 0.6, { rz: sd * 0.2, rx: -0.5 }); sph(T, 0.6, rd, sd * 2.6, 5.8, 1.9, { seg: 12 }); }
    cyl(T, 0.7, 0.8, 1.2, rd, 0, 10.0, 0); sph(T, 1.25, rd, 0, 11.3, 0.1, { s: [0.95, 1.15, 1], seg: 20 }); for (const sd of [-1, 1]) { sph(T, 0.26, 0x1A1A22, sd * 0.42, 11.65, 1.08, { seg: 10 }); sph(T, 0.08, 0xFFE8A0, sd * 0.42, 11.65, 1.3, { seg: 6, glow: 2 }); sph(T, 0.3, rl, sd * 0.85, 11.1, 0.85, { s: [0.5, 1, 0.5], seg: 8 }); }
    box(T, 1.2, 0.5, 0.2, 0x5A1A1A, 0, 10.75, 1.12); for (let q = 0; q < 8; q++) { box(T, 0.12, 0.22, 0.08, bn, -0.5 + q * 0.143, 10.9, 1.2); box(T, 0.12, 0.2, 0.08, bn, -0.5 + q * 0.143, 10.6, 1.2); }
    for (let q = 0; q < 5; q++) box(T, 0.08, 0.8, 0.08, rl, -0.6 + q * 0.3, 11.9, 0.95, { rx: -0.3 }); sph(T, 0.18, 0x2A1A1A, 0, 11.2, 1.3, { s: [0.8, 0.5, 0.5], seg: 8 });
    puffs(g, [[-2.8, 12.6, -1.0, 0.8], [2.6, 12.0, -1.6, 0.9], [-1.2, 13.4, -1.8, 0.7], [1.6, 13.8, -1.2, 0.6], [3.4, 10.2, -0.6, 0.7]], 0xF4F0EE, { transparent: 0.75 });
    const st = 0xB8B0A0; box(g, 5.6, 6.0, 1.4, st, 0, 3.0, 0.6, { flat: true }); for (let q = 0; q < 9; q++) box(g, 0.4, 0.5, 1.5, st, -2.6 + q * 0.65, 6.25, 0.6); for (let y = 0.6; y < 6; y += 0.7) box(g, 5.62, 0.04, 1.42, 0x9A9282, 0, y, 0.6);
    door(g, 0, 0, 1.31, 1.0, 1.7, 0x5A3A28); bulbs(g, [[-2.2, 5.2, 1.32], [2.2, 5.2, 1.32]], 0.12);
    return { g, top: 13.0 }; };

  B.tower5000kg = () => { const m = tower(0xE8463A, 46, '5000', () => {}); flag(m.g, 'kg', 0, 46.3, 0, 3.0, 2.0, 4.0); // a 5000-floor red tower with a big flag of Kyrgyzstan on top
    for (let k = 1; k < 9; k++) box(m.g, 4.15, 0.12, 4.15, 0xFFD32A, 0, k * 5, 0, { glow: 0.5 }); return { g: m.g, top: 51.5 }; };

  B.snowmanBig = () => wrap(B.snowmanHouse(), 1.3);

  B.yurtGold = () => { const g = group(); // a golden yurt: golden felt walls with red Kyrgyz ornament bands, a golden dome, the tunduk crown on top, a carved red door
    const gd = { metal: 0.45, rough: 0.3, glow: 0.15 }; cyl(g, 2.6, 2.6, 2.0, 0xE8B83A, 0, 1.0, 0, { seg: 32, ...gd }); for (const y of [0.35, 1.75]) tor(g, 2.62, 0.1, 0xC8263D, 0, y, 0, { rx: PI / 2, seg: 32 });
    for (let q = 0; q < 16; q++) { const a = q / 16 * 6.28; box(g, 0.22, 0.22, 0.06, 0xC8263D, Math.sin(a) * 2.63, 1.05, Math.cos(a) * 2.63, { ry: a, rz: PI / 4 }); }
    cone(g, 2.85, 1.5, 0xF0C850, 0, 2.75, 0, { seg: 32, ...gd }); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; box(g, 0.08, 0.06, 2.3, 0xC8263D, Math.sin(a) * 1.55, 2.78, Math.cos(a) * 1.55, { ry: a, rx: 0.5 }); }
    cyl(g, 0.6, 0.65, 0.3, 0xC8263D, 0, 3.4, 0, { seg: 20 }); tor(g, 0.5, 0.06, 0xFFD36E, 0, 3.58, 0, { rx: PI / 2 }); for (let q = 0; q < 3; q++) box(g, 1.0, 0.06, 0.06, 0xFFD36E, 0, 3.58, 0, { ry: q * PI / 3 });
    door(g, 0, 0, 2.6, 0.9, 1.5, 0xC8263D); flag(g, 'kg', 2.9, 0, 1.6, 1.0, 0.65, 2.6); return { g, top: 4.4 }; };

  B.firBlue = () => { const g = group(); // a big beautiful blue spruce: seven frosty blue tiers, silver and white baubles, a garland of white lights, a silver star
    cyl(g, 0.5, 0.6, 1.2, 0x7A4E2A, 0, 0.6, 0); for (let q = 0; q < 7; q++) { const r = 3.0 - q * 0.36, y = 1.0 + q * 1.9; cone(g, r, 2.8, 0x4F8FCF, 0, y + 1.4, 0, { seg: 14, flat: true }); cone(g, r * 0.55, 0.6, 0xEAF6FF, 0, y + 2.5, 0, { seg: 14 }); }
    const bc = [0xFFFFFF, 0xC9D6E8, 0x9CC8F8, 0xE8EEF6]; for (let q = 0; q < 24; q++) { const t = q / 24, a = q * 2.4, r = 2.6 * (1 - t * 0.8); sph(g, 0.22 - t * 0.08, bc[q % 4], Math.cos(a) * r, 1.6 + t * 12, Math.sin(a) * r, { seg: 10, metal: 0.6, rough: 0.25 }); }
    bulbs(g, Array.from({ length: 60 }, (_, q) => { const t = q / 60, a = t * 6.28 * 7, r = 2.8 * (1 - t * 0.82); return [Math.cos(a) * r, 1.6 + t * 13, Math.sin(a) * r]; }), 0.1);
    const s = group(); s.position.set(0, 16.3, 0); g.add(s); starSolid(s, 1.0, 0.35, 0xE8EEF6, 0, 0, 0, { metal: 0.6, glow: 1.2 }); spin(s, 0.6); door(g, 0, 0, 0.62, 0.6, 1.0, 0x5A3A28);
    return { g, top: 17.6 }; };

  B.flowerHouse = () => { const g = group(); // a flower house: a big pink flower on a thick green stem with leaves; the yellow middle has a round window, the door is in the stem
    cyl(g, 0.55, 0.75, 5.6, 0x3EA84A, 0, 2.8, 0, { seg: 14 }); for (const sd of [-1, 1]) sph(g, 1.1, 0x4EB85A, sd * 1.2, 1.8 + (sd > 0 ? 0.8 : 0), 0.1, { s: [1, 0.25, 0.5], rz: -sd * 0.5, seg: 12 });
    const F = group(); F.position.set(0, 6.6, 0.2); F.rotation.x = 0.25; g.add(F); for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28; sph(F, 1.15, q % 2 ? 0xFF8AC0 : 0xFF6FA8, Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0, { s: [1, 0.62, 0.3], rz: a, seg: 14 }); }
    cyl(F, 1.15, 1.15, 0.7, 0xFFD32A, 0, 0, 0.15, { rx: PI / 2, seg: 24 }); cyl(F, 0.5, 0.5, 0.1, 0xFFE8A0, 0, 0, 0.52, { rx: PI / 2, seg: 20, glow: 1.0 }); tor(F, 0.52, 0.06, 0xC88A1A, 0, 0, 0.52);
    door(g, 0, 0, 0.72, 0.55, 1.0, 0x2E7A3A); for (const [x, c] of [[-1.8, 0xFFD36E], [1.9, 0xB48AF2], [-1.2, 0xFF5A5A]]) { cyl(g, 0.03, 0.03, 0.6, 0x3EA84A, x, 0.3, 1.4); sph(g, 0.2, c, x, 0.65, 1.4, { seg: 8 }); }
    return { g, top: 9.2 }; };

  B.cozyHouse = () => { const g = group(); // a cute cosy little house: a warm cream cottage with a red roof, a wreath on the door, warm lit windows, smoke from the chimney, a bench and lanterns
    const m = cottage(0xFFF1DC, 0xC8604A, { flowers: 0xFF8AD8, door: 0x8A5A34 }); g.add(m.g); tor(g, 0.32, 0.09, 0x2E8A4E, 0, 1.25, 1.62); sph(g, 0.08, 0xE8203A, 0, 1.0, 1.66, { seg: 6 });
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-2.0 + q * 0.36, 2.95, 1.75]), 0.08); box(g, 0.5, 1.4, 0.5, 0xA85A3A, 1.1, 4.0, -0.4); puffs(g, [[1.2, 5.2, -0.4, 0.3], [1.5, 5.8, -0.5, 0.38], [1.9, 6.5, -0.6, 0.45]], 0xFFFFFF, { transparent: 0.8 });
    box(g, 1.2, 0.08, 0.4, 0x8A5A34, 2.2, 0.45, 2.3); for (const x of [1.7, 2.7]) box(g, 0.08, 0.45, 0.35, 0x6A4A2A, x, 0.22, 2.3);
    for (const x of [-2.4, 2.4]) { cyl(g, 0.04, 0.04, 1.2, 0x2A2E40, x, 0.6, 2.6); const l = sph(g, 0.14, 0xFFE38A, x, 1.3, 2.6, { seg: 8 }); l.material.emissive.setHex(0xFFC040); l.material.emissiveIntensity = 2.5; }
    return { g, top: 5.0 }; };

  B.cloudHouse = () => { const m = B.cloudPink(0xFFFFFF, 0xEAF4FF); recolor(m, { 0xFF6FA8: 0x6FB6FF, 0xE877A8: 0x6FB6FF }); // a white fluffy cloud house with a little rainbow over it
    const cols = [0xFF5A5A, 0xFFB03A, 0xFFE03A, 0x5AD86A, 0x5AA8FF, 0xA06AE8]; cols.forEach((c, q) => tor(m.g, 2.9 - q * 0.18, 0.09, c, 0, 1.0, -1.0, { arc: PI, glow: 0.4 }));
    return m; };

  B.penthouseGazprom = () => { const g = group(); // a five-storey glass penthouse with a rooftop pool and two water slides down to a pool below, and beside it a slim twisting blue glass tower with the Gazprom flame
    const wh = 0xF4F2EE; for (let k = 0; k < 5; k++) { box(g, 3.0, 1.2, 2.6, wh, -1.0, 0.6 + k * 1.25, -0.8); box(g, 2.8, 0.9, 0.06, 0xBFE6FF, -1.0, 0.65 + k * 1.25, 0.52, { glow: 0.55 }); box(g, 3.2, 0.08, 2.8, 0x3A3E4A, -1.0, 1.22 + k * 1.25, -0.8); }
    box(g, 3.2, 0.3, 2.8, 0xFFFFFF, -1.0, 6.4, -0.8); box(g, 2.4, 0.12, 1.8, 0x3AC8E8, -1.2, 6.6, -0.9, { glow: 0.4 }); box(g, 1.0, 0.8, 0.9, wh, -0.1, 6.9, -1.6); box(g, 1.1, 0.06, 1.0, 0x3A3E4A, -0.1, 7.32, -1.6);
    tube(g, Array.from({ length: 24 }, (_, q) => { const t = q / 23, a = t * PI * 2.0; return V(0.85 + Math.cos(a) * 0.7, 6.4 - t * 6.0, 0.9 + Math.sin(a) * 0.7 + t * 0.6); }), 0.2, 0xFFB020);
    tube(g, Array.from({ length: 24 }, (_, q) => { const t = q / 23; return V(-2.4 - t * 0.6, 6.4 - t * 6.0 + Math.sin(t * PI) * 0.6, 0.6 + t * 1.6); }), 0.2, 0x3A8AE8);
    pool(g, -1.2, 2.2, 3.0, 1.2); door(g, -1.0, 0, 0.52, 0.6, 0.95, 0x3A3E4A);
    const T = group(); T.position.set(1.9, 0, -1.2); g.add(T); const n = 14; for (let q = 0; q < n; q++) { const t = q / n, r = 0.95 * (1 - t * 0.8) + 0.1, hh = 1.7; const s = cyl(T, r * 0.92, r, hh, 0x6FA8E8, 0, hh / 2 + q * hh, 0, { seg: 5, metal: 0.5, rough: 0.2, glow: 0.25 }); s.rotation.y = q * 0.22; }
    cone(T, 0.15, 1.6, 0x9CC8F8, 0, n * 1.7 + 0.8, 0, { seg: 5, metal: 0.5 });
    const fl = group(); fl.position.set(0, 4.0, 0.95); T.add(fl); const fs = new THREE.Shape(); fs.moveTo(0, 0); fs.bezierCurveTo(0.45, 0.2, 0.42, 0.75, 0, 1.2); fs.bezierCurveTo(-0.42, 0.75, -0.45, 0.2, 0, 0); shape3(fl, fs, 0.08, 0x2E8AE8, 0, 0, 0, { glow: 1.0 });
    plate(T, 'ГАЗПРОМ', 0, 3.4, 0.98, 1.5, 0.36, '#2E6AC8', '#FFFFFF', 'bold 40px Inter');
    return { g, top: n * 1.7 + 1.6 }; };
}
