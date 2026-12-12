// SERIES 2 HOUSES — the fairy for @darlingdarya_ and the 49 houses of the new island district.
// Same rules as models.js: front faces +z, base at y = 0, footprint about 5 x 5, each returns { g, top }.
export function makeModels2(THREE, K, B, live) {
  const { M, box, cyl, sph, cone, tor, cap, win, door, bulbs, plate, stripeMat, face, cottage, tower, crowns, group, shape3, heart, cat, cane, spin, windowsRing, canvasTex, steam } = K;
  const flap = (o, axis, amp, speed, base = 0, ph = 0) => live.flap.push({ o, axis, amp, speed, base, ph });
  const pulse = (o, amp, speed, ph = 0) => live.pulse.push({ o, amp, speed, ph });
  const wrap = (m, s) => { const g = group(); m.g.scale.setScalar(s); g.add(m.g); return { g, top: m.top * s }; };

  // ---------- flags (simplified, drawn on canvas) ----------
  const FLAGS = {
    fr: (c, w, h) => { [['#2F4AA8', 0], ['#FFFFFF', 1], ['#D8263D', 2]].forEach(([col, q]) => { c.fillStyle = col; c.fillRect(q * w / 3, 0, w / 3 + 1, h); }); },
    am: (c, w, h) => { [['#D8263D', 0], ['#2F4AA8', 1], ['#F2A81E', 2]].forEach(([col, q]) => { c.fillStyle = col; c.fillRect(0, q * h / 3, w, h / 3 + 1); }); },
    ru: (c, w, h) => { [['#FFFFFF', 0], ['#2F5AC8', 1], ['#D8263D', 2]].forEach(([col, q]) => { c.fillStyle = col; c.fillRect(0, q * h / 3, w, h / 3 + 1); }); },
    by: (c, w, h) => { c.fillStyle = '#C8313E'; c.fillRect(0, 0, w, h * 2 / 3); c.fillStyle = '#4AA657'; c.fillRect(0, h * 2 / 3, w, h / 3); c.fillStyle = '#FFFFFF'; c.fillRect(0, 0, w * 0.11, h);
      c.fillStyle = '#C8313E'; for (let y = 6; y < h; y += 24) { c.beginPath(); c.moveTo(w * 0.055, y); c.lineTo(w * 0.1, y + 10); c.lineTo(w * 0.055, y + 20); c.lineTo(w * 0.01, y + 10); c.fill(); } },
    uz: (c, w, h) => { [['#1EB5E0', 0], ['#FFFFFF', 1], ['#1EB53A', 2]].forEach(([col, q]) => { c.fillStyle = col; c.fillRect(0, q * h / 3, w, h / 3 + 1); }); c.fillStyle = '#CE1126'; c.fillRect(0, h / 3 - 3, w, 6); c.fillRect(0, h * 2 / 3 - 3, w, 6);
      c.fillStyle = '#FFFFFF'; c.beginPath(); c.arc(w * 0.12, h * 0.17, h * 0.12, 0, 6.28); c.fill(); c.fillStyle = '#1EB5E0'; c.beginPath(); c.arc(w * 0.15, h * 0.17, h * 0.11, 0, 6.28); c.fill();
      c.fillStyle = '#FFFFFF'; for (let q = 0; q < 12; q++) { c.beginPath(); c.arc(w * 0.26 + (q % 5) * w * 0.05, h * 0.07 + Math.floor(q / 5) * h * 0.09, 3, 0, 6.28); c.fill(); } },
    kg: (c, w, h) => { c.fillStyle = '#E8112D'; c.fillRect(0, 0, w, h); c.save(); c.translate(w / 2, h / 2); c.fillStyle = '#FFEF00'; for (let q = 0; q < 40; q++) { c.rotate(Math.PI / 20); c.beginPath(); c.moveTo(-4, h * 0.2); c.lineTo(0, h * 0.34); c.lineTo(4, h * 0.2); c.fill(); }
      c.beginPath(); c.arc(0, 0, h * 0.22, 0, 6.28); c.fill(); c.strokeStyle = '#E8112D'; c.lineWidth = 5; c.beginPath(); c.arc(0, 0, h * 0.13, 0, 6.28); c.stroke(); for (const s of [-1, 1]) { c.beginPath(); c.arc(s * h * 0.25, 0, h * 0.2, -0.9, 0.9); c.stroke(); } c.restore(); },
  };
  const flagTexs = {}; const flagTex = (k) => flagTexs[k] || (flagTexs[k] = canvasTex(192, 128, FLAGS[k]));
  function flag(p, kind, x, y, z, w = 1.6, h = 1.05, pole = 2.6) {
    cyl(p, 0.05, 0.06, pole, 0xC9CED8, x, y + pole / 2, z, { metal: 0.6 }); sph(p, 0.1, 0xFFD36E, x, y + pole + 0.05, z, { metal: 0.6, seg: 8 });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(w, h, 8, 1), new THREE.MeshStandardMaterial({ map: flagTex(kind), side: THREE.DoubleSide, roughness: 0.8 }));
    const a = f.geometry.attributes.position; for (let i = 0; i < a.count; i++) { const u = (a.getX(i) + w / 2) / w; a.setZ(i, Math.sin(u * 5) * 0.08 * u); } f.geometry.computeVertexNormals();
    f.position.set(x + w / 2 + 0.05, y + pole - h / 2, z); f.castShadow = true; p.add(f); return f;
  }
  function flagPanel(p, kind, x, y, z, w, h) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: flagTex(kind), roughness: 0.6, emissive: 0xFFFFFF, emissiveMap: flagTex(kind), emissiveIntensity: 0.2 })); m.position.set(x, y, z); p.add(m); return m; }
  const lathe = (p, pts, c, x, y, z, o = {}) => { const g = new THREE.LatheGeometry(pts.map(([r, yy]) => new THREE.Vector2(r, yy)), o.seg || 32); const m = new THREE.Mesh(g, M(c, o)); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true; p.add(m); return m; };

  // ======================= THE FAIRY (the first and most beautiful house) =======================
  B.fairy = () => { const g = group(); const f = group(); f.scale.setScalar(1.22); g.add(f);
    // a flower meadow with glowing mushrooms
    cyl(f, 3.0, 3.1, 0.18, 0x9EE0A8, 0, 0.09, 0, { seg: 48 });
    for (let q = 0; q < 26; q++) { const a = q / 26 * 6.28, r = 2.55 + (q % 2) * 0.3; sph(f, 0.17, [0xFF8AD8, 0xFFFFFF, 0xFFD36E, 0xB48AF2][q % 4], Math.cos(a) * r, 0.3, Math.sin(a) * r, { seg: 8, glow: 0.3 }); }
    for (const [a, s] of [[0.5, 1], [1.4, 0.8], [2.6, 0.9], [3.6, 1.1], [4.6, 0.8], [5.5, 1]]) { const mx = Math.cos(a) * 2.45, mz = Math.sin(a) * 2.45; cyl(f, 0.1 * s, 0.12 * s, 0.4 * s, 0xFFF6E8, mx, 0.35, mz, { seg: 8 }); sph(f, 0.26 * s, 0xFF6FB0, mx, 0.55 + 0.1 * s, mz, { half: true, glow: 0.8, seg: 12 }); }
    // the skirt is the house: a bell of petals in pink and lilac
    lathe(f, [[0, 0.2], [2.35, 0.2], [2.25, 0.8], [1.95, 1.8], [1.55, 2.9], [1.1, 3.9], [0.85, 4.35], [0, 4.4]], 0xFFB8E6, 0, 0, 0, { seg: 40 });
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; const pt = sph(f, 0.75, q % 2 ? 0xE6B8FF : 0xFFD0EE, Math.cos(a) * 2.2, 0.55, Math.sin(a) * 2.2, { s: [0.75, 0.55, 0.35] }); pt.rotation.y = -a + Math.PI / 2; }
    for (let q = 0; q < 8; q++) { const a = q / 8 * 6.28 + 0.2; const pt = sph(f, 0.6, q % 2 ? 0xFFD0EE : 0xE6B8FF, Math.cos(a) * 1.6, 2.35, Math.sin(a) * 1.6, { s: [0.7, 0.5, 0.3] }); pt.rotation.y = -a + Math.PI / 2; }
    tor(f, 2.05, 0.06, 0xFFD36E, 0, 1.25, 0, { rx: Math.PI / 2, metal: 0.6 }); tor(f, 1.38, 0.05, 0xFFD36E, 0, 3.0, 0, { rx: Math.PI / 2, metal: 0.6 });
    bulbs(f, Array.from({ length: 22 }, (_, q) => { const a = q / 22 * 6.28; return [Math.cos(a) * 2.12, 1.32, Math.sin(a) * 2.12]; }), 0.08);
    // an arched door and round windows on the skirt
    const dg = group(); dg.position.set(0, 0.2, 2.15); dg.rotation.x = -0.16; f.add(dg);
    const ds = new THREE.Shape(); ds.moveTo(-0.42, 0); ds.lineTo(0.42, 0); ds.lineTo(0.42, 0.8); ds.absarc(0, 0.8, 0.42, 0, Math.PI, false); ds.lineTo(-0.42, 0);
    shape3(dg, ds, 0.08, 0xB86AD8, 0, 0, 0); sph(dg, 0.05, 0xFFD36E, 0.22, 0.62, 0.1, { seg: 8 });
    for (const [x, y, z, ry] of [[-1.15, 2.0, 1.45, -0.65], [1.15, 2.0, 1.45, 0.65], [0, 3.35, 1.1, 0], [-1.85, 1.0, 0.9, -1.1], [1.85, 1.0, 0.9, 1.1]]) { const w = win(f, x, y, z, 0.38, 0.38, ry); w.rotation.x = -0.25; }
    // the fairy herself
    lathe(f, [[0, 4.2], [0.95, 4.25], [0.82, 4.9], [0.7, 5.45], [0, 5.5]], 0xC9A0FF, 0, 0, 0);
    tor(f, 0.86, 0.08, 0xFFD36E, 0, 4.35, 0, { rx: Math.PI / 2, metal: 0.6, glow: 0.3 });
    const skin = 0xFFE2CF;
    cyl(f, 0.2, 0.24, 0.4, skin, 0, 5.65, 0);
    sph(f, 0.82, skin, 0, 6.4, 0.05, { seg: 28 });
    const hair = 0xFFD86E; sph(f, 0.9, hair, 0, 6.55, -0.12, { seg: 28, s: [1, 1, 0.95] }); sph(f, 0.42, hair, 0, 7.4, -0.25, { seg: 16 });
    cap(f, 0.38, 1.6, hair, -0.35, 5.6, -0.55, { rz: 0.15 }); cap(f, 0.38, 1.6, hair, 0.35, 5.6, -0.55, { rz: -0.15 });
    sph(f, 0.6, hair, 0, 6.95, 0.42, { s: [1.25, 0.45, 0.6], seg: 16 }); // fringe
    face(f, 0, 6.3, 0.82, 0.62);
    // a crown of flowers and a tiara star
    for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; sph(f, 0.13, [0xFF8AD8, 0xFFFFFF, 0xB48AF2][q % 3], Math.cos(a) * 0.86, 7.15, Math.sin(a) * 0.86 - 0.05, { seg: 8, glow: 0.4 }); }
    const tiara = group(); tiara.position.set(0, 7.35, 0.62); f.add(tiara); const st = new THREE.Shape(); for (let q = 0; q < 10; q++) { const a = Math.PI / 2 + q * Math.PI / 5, rr = q % 2 ? 0.1 : 0.24; q ? st.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : st.moveTo(Math.cos(a) * rr, Math.sin(a) * rr); } shape3(tiara, st, 0.06, 0xFFF3B0, 0, 0, 0, { glow: 1.6 });
    // arms: one on the hip, one raising the wand
    cap(f, 0.16, 0.9, skin, -0.92, 4.95, 0.1, { rz: 0.6 }); cap(f, 0.15, 0.55, skin, -1.15, 4.45, 0.35, { rx: 0.9 });
    cap(f, 0.16, 1.0, skin, 1.05, 5.55, 0.15, { rz: -2.3 });
    const wand = group(); wand.position.set(1.55, 6.05, 0.25); wand.rotation.z = -0.35; f.add(wand);
    cyl(wand, 0.04, 0.04, 1.4, 0xFFFFFF, 0, 0.6, 0, { glow: 0.5 }); const ws = group(); ws.position.y = 1.4; wand.add(ws); shape3(ws, st, 0.12, 0xFFE27A, 0, 0, -0.06, { glow: 2.2 }); ws.scale.setScalar(2.2); spin(ws, 1.6);
    // wings: four translucent, softly glowing, slowly flapping
    const wingShape = (len, wid) => { const s = new THREE.Shape(); s.moveTo(0, 0); s.bezierCurveTo(wid * 0.3, len * 0.35, wid * 1.1, len * 0.75, wid * 0.55, len); s.bezierCurveTo(wid * 0.1, len * 1.05, -wid * 0.15, len * 0.5, 0, 0); return s; };
    const wingMat = (c) => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: 0.55, transparent: true, opacity: 0.62, side: THREE.DoubleSide, depthWrite: false, roughness: 0.2, metalness: 0.3 });
    for (const sd of [-1, 1]) for (const [len, wid, ang, c, ph] of [[3.1, 1.9, 0.5, 0xBFE6FF, 0], [2.0, 1.25, 2.2, 0xFFC8F0, 0.6]]) {
      const pivot = group(); pivot.position.set(sd * 0.35, 5.1, -0.62); f.add(pivot);
      const wg = new THREE.Mesh(new THREE.ShapeGeometry(wingShape(len, wid), 24), wingMat(c)); wg.rotation.z = -sd * ang; wg.scale.x = sd; pivot.add(wg);
      const edge = new THREE.Line(new THREE.BufferGeometry().setFromPoints(wingShape(len, wid).getPoints(40).map((p) => new THREE.Vector3(p.x, p.y, 0.01))), new THREE.LineBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.9 })); edge.rotation.z = wg.rotation.z; edge.scale.x = sd; pivot.add(edge);
      flap(pivot, 'y', 0.28, 3.2, -sd * 0.35, ph);
    }
    // a swirl of sparkles round her
    const sw = group(); f.add(sw); for (let q = 0; q < 18; q++) { const a = q / 18 * 6.28, r = 2.7 + Math.sin(q * 1.7) * 0.3; const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.11), new THREE.MeshStandardMaterial({ color: 0xFFFFFF, emissive: [0xFFE27A, 0xFF8AD8, 0x9AD8FF][q % 3], emissiveIntensity: 2.4 })); m.position.set(Math.cos(a) * r, 1.0 + q * 0.33, Math.sin(a) * r); sw.add(m); } spin(sw, 0.7);
    return { g, top: 9.5 * 1.22 }; };

  // ======================= promised houses =======================
  B.kaabaBig = () => wrap(B.kaaba(), 1.45);
  B.arena = () => { const g = group(); // Bishkek Arena: an oval arena in red and yellow, a glowing roof ring, a flag
    const o = group(); o.scale.set(1.15, 1, 0.92); g.add(o);
    cyl(o, 2.3, 2.45, 1.8, 0xD8263D, 0, 0.9, 0, { seg: 40 }); cyl(o, 1.9, 1.9, 0.06, 0x4EA84E, 0, 0.35, 0, { seg: 40 });
    const inner = new THREE.Mesh(new THREE.CylinderGeometry(1.95, 1.95, 1.6, 40, 1, true), M(0xFFFFFF)); inner.material.side = THREE.BackSide; inner.position.y = 1.0; o.add(inner);
    tor(o, 2.2, 0.22, 0xFFD94A, 0, 1.95, 0, { rx: Math.PI / 2, glow: 0.5 });
    for (let q = 0; q < 20; q++) { const a = q / 20 * 6.28; box(o, 0.3, 0.9, 0.06, 0xFFE3A0, Math.cos(a) * 2.42, 1.0, Math.sin(a) * 2.42, { ry: -a + Math.PI / 2, glow: 0.8 }); }
    plate(g, 'АРЕНА', 0, 2.55, 2.0, 2.2, 0.55, '#FFD94A', '#C8263D', 'bold 40px Inter');
    door(g, 0, 0, 2.22, 0.9, 0.9, 0x8A1020); flag(g, 'kg', 2.1, 1.8, 1.4, 1.3, 0.85, 2.4);
    return { g, top: 4.8 }; };
  B.catWhite = () => { const m = cat(0xF7F8FC, 0xFFFFFF, 0.92, null); bulbs(m.g, [[-1.2, 0.2, 1.8], [-0.6, 0.15, 2.0], [0, 0.15, 2.05], [0.6, 0.15, 2.0], [1.2, 0.2, 1.8]], 0.08); return m; };
  B.cheese = () => { const g = group(); // a wedge of cheese with round holes
    const s = new THREE.Shape(); s.moveTo(-2.2, 0); s.lineTo(2.2, 0); s.lineTo(-2.2, 3.2); s.closePath(); shape3(g, s, 3.2, 0xFFD34A, 0, 0, -1.6, { bevel: 0.08 });
    for (const [x, y, r] of [[-1.3, 0.8, 0.28], [0.4, 0.45, 0.22], [-1.7, 2.3, 0.2], [-0.5, 1.6, 0.18]]) cyl(g, r, r, 0.04, 0xE0A82A, x, y, 1.69, { rx: Math.PI / 2, seg: 16 });
    for (const [z, y, r] of [[0.8, 1.2, 0.3], [-0.9, 2.2, 0.25], [-0.2, 0.6, 0.2]]) cyl(g, r, r, 0.04, 0xE0A82A, -2.29, y, z, { rz: Math.PI / 2, seg: 16 });
    door(g, 0.9, 0, 1.7, 0.6, 0.95, 0xC8843A); win(g, -0.9, 1.0, 1.7, 0.36, 0.36);
    return { g, top: 4.2 }; };
  function flameHouse(cols) { const g = group(); // a house shaped like a flame: three nested flames that flicker
    cyl(g, 2.1, 2.3, 0.4, 0x5A4A44, 0, 0.2, 0, { seg: 14, flat: true }); for (let q = 0; q < 7; q++) { const a = q / 7 * 6.28; box(g, 1.3, 0.35, 0.35, 0x7A4E2A, Math.cos(a) * 1.7, 0.55, Math.sin(a) * 1.7, { ry: -a }); }
    const prof = (R, H) => Array.from({ length: 17 }, (_, q) => { const t = q / 16; return [Math.max(0.001, R * Math.sin(Math.PI * Math.pow(t, 0.62)) * (1 - 0.2 * t)), t * H]; }).concat([[0, H]]);
    const f1 = group(); f1.position.y = 0.4; g.add(f1); lathe(f1, prof(2.0, 6.4), cols[0], 0, 0, 0, { glow: 0.45 }); pulse(f1, 0.05, 6.0);
    const f2 = group(); f2.position.set(0, 0.4, 0.45); g.add(f2); lathe(f2, prof(1.35, 4.6), cols[1], 0, 0, 0, { glow: 0.7 }); pulse(f2, 0.07, 7.3, 1);
    const f3 = group(); f3.position.set(0, 0.4, 0.95); g.add(f3); lathe(f3, prof(0.75, 2.9), cols[2], 0, 0, 0, { glow: 1.1 }); pulse(f3, 0.1, 8.1, 2);
    for (const [x, h, ph] of [[-1.7, 3.0, 0.5], [1.75, 2.6, 1.7]]) { const t = group(); t.position.set(x, 0.4, 0.3); t.rotation.z = -x * 0.12; g.add(t); lathe(t, prof(0.6, h), cols[0], 0, 0, 0, { glow: 0.5 }); pulse(t, 0.12, 6.6, ph); }
    door(g, 0, 0.4, 1.85, 0.7, 1.1, 0x6A2A10); win(g, -0.75, 2.1, 1.55, 0.35, 0.4, -0.4); win(g, 0.75, 2.1, 1.55, 0.35, 0.4, 0.4);
    return { g, top: 7.4 }; }
  B.flameGold = () => flameHouse([0xFF9A1E, 0xFFD34A, 0xFFF6C8]);
  B.flameRed = () => flameHouse([0xE0263D, 0xFF6A1E, 0xFFD34A]);
  B.budgie = () => { const g = group(); // a white budgerigar on a perch: grey-scalloped wings, a long tail
    cyl(g, 0.12, 0.15, 2.0, 0x8A5A34, 0, 1.0, -0.2); box(g, 3.6, 0.22, 0.25, 0x8A5A34, 0, 2.0, -0.2, { r: 0.08 });
    const b = group(); b.position.set(0, 2.1, 0); g.add(b);
    const body = sph(b, 1.35, 0xF8FAFF, 0, 1.6, 0, { s: [1, 1.35, 1] }); sph(b, 0.95, 0xEFF3FA, 0, 1.2, 0.55, { s: [1, 1.2, 0.6] });
    sph(b, 0.95, 0xFFFFFF, 0, 3.35, 0.25);
    cone(b, 0.22, 0.45, 0xF2C46A, 0, 3.1, 1.15, { rx: 2.4 }); sph(b, 0.14, 0x8EC8F0, 0, 3.4, 1.05, { seg: 8 });
    for (const sd of [-1, 1]) { sph(b, 0.15, 0x1A1A22, sd * 0.5, 3.5, 0.92, { seg: 10 }); sph(b, 0.05, 0xFFFFFF, sd * 0.5 + 0.05, 3.55, 1.04, { seg: 6 });
      const w = sph(b, 0.85, 0xF4F6FA, sd * 1.05, 1.65, -0.15, { s: [0.35, 1.25, 0.9] }); w.rotation.z = sd * 0.15;
      for (let q = 0; q < 4; q++) box(b, 0.05, 0.08, 0.7, 0xB0B6C4, sd * 1.36, 2.3 - q * 0.32, -0.05); }
    for (const [x, rz] of [[-0.15, 0.08], [0.15, -0.08]]) cone(b, 0.22, 2.2, 0xC8D0DE, x, -0.3, -0.75, { rx: Math.PI - 0.35, rz });
    door(b, 0, 0.4, 1.25, 0.55, 0.9, 0x8EB4D8); win(b, 0, 1.9, 1.3, 0.3, 0.3);
    return { g, top: 6.6 }; };
  B.skyCastle = () => { const g = group(); const c = group(); c.scale.setScalar(0.52); g.add(c); // a white sky castle with lilac cones
    const wall = 0xF8F4FF, cn = 0x9E86E8, gold = 0xFFD36E;
    cyl(c, 3.2, 3.4, 8, wall, 0, 4, 0, { seg: 24 }); cone(c, 3.7, 5, cn, 0, 10.5, 0, { seg: 24 }); sph(c, 0.45, gold, 0, 13.3, 0, { metal: 0.5 });
    for (const [x, z] of [[-3.8, 2.6], [3.8, 2.6], [-3.8, -2.6], [3.8, -2.6]]) { cyl(c, 1.2, 1.3, 10, wall, x, 5, z, { seg: 16 }); cone(c, 1.6, 3.4, cn, x, 11.7, z, { seg: 16 }); sph(c, 0.28, gold, x, 13.6, z, { metal: 0.5 }); win(c, x, 7, z + 1.3, 0.4, 0.6); }
    box(c, 7.6, 5, 5.6, wall, 0, 2.5, 0); for (let q = 0; q < 8; q++) box(c, 0.7, 0.8, 0.7, wall, -3.5 + q, 5.4, 2.8);
    for (const x of [-2.2, 2.2]) win(c, x, 2.8, 2.85, 0.7, 1.1); box(c, 1.6, 2.6, 0.1, cn, 0, 1.3, 2.85);
    bulbs(c, Array.from({ length: 20 }, (_, q) => { const a = q / 20 * 6.28; return [Math.cos(a) * 3.45, 7.8, Math.sin(a) * 3.45]; }), 0.15);
    return { g, top: 7.6 }; };
  B.firGiant = () => { const g = group(); // a giant fir: seven snowy tiers, baubles, a spiral garland, a star
    cyl(g, 0.5, 0.65, 1.4, 0x7A4E2A, 0, 0.7, 0);
    for (let q = 0; q < 7; q++) { const r = 2.6 - q * 0.33, y = 1.4 + q * 1.55; cone(g, r, 2.4, 0x2E8A4E, 0, y + 1.2, 0, { seg: 10, flat: true }); cone(g, r * 0.5, 0.7, 0xFFFFFF, 0, y + 2.05, 0, { seg: 10 });
      for (let k = 0; k < 6; k++) { const a = k / 6 * 6.28 + q * 0.7; sph(g, 0.17, [0xE0263D, 0xFFD36E, 0x6FB6FF][(k + q) % 3], Math.cos(a) * r * 0.82, y + 0.35, Math.sin(a) * r * 0.82, { metal: 0.6, seg: 10 }); } }
    bulbs(g, Array.from({ length: 50 }, (_, q) => { const t = q / 50, a = t * 6.28 * 5, r = 2.4 * (1 - t * 0.85); return [Math.cos(a) * r, 1.6 + t * 10.5, Math.sin(a) * r]; }), 0.09);
    crowns.star(0xFFD36E)(g, 12.2); door(g, 0, 0, 0.66, 0.5, 0.95, 0x5A3A28);
    return { g, top: 15.2 }; };
  B.sun = () => { const g = group(); // the sun: a glowing ball with a face and turning rays, resting on a cloud
    for (let q = 0; q < 9; q++) { const a = q / 9 * 6.28; sph(g, 0.9 + (q % 3) * 0.2, 0xFFFFFF, Math.cos(a) * 1.7, 0.6, Math.sin(a) * 1.3, { rough: 1 }); } sph(g, 1.3, 0xFFFFFF, 0, 0.9, 0, { rough: 1 });
    door(g, 0, 0.15, 1.95, 0.6, 0.9, 0xB8C8E0, 0, -0.2);
    const s = group(); s.position.y = 3.9; g.add(s);
    sph(s, 1.9, 0xFFC83A, 0, 0, 0, { glow: 0.9, seg: 32 }); face(s, 0, -0.1, 1.85, 1.4);
    const rays = group(); s.add(rays); for (let q = 0; q < 12; q++) { const a = q / 12 * 6.28; const r = cone(rays, 0.32, 1.0, 0xFFE27A, Math.cos(a) * 2.45, Math.sin(a) * 2.45, -0.1, { glow: 1.2, seg: 8 }); r.rotation.z = a - Math.PI / 2; } spin(rays, 0.6, 'z');
    return { g, top: 7.4 }; };
  function parisTower(color, sy, metal) { const g = group(); const s = group(); s.scale.set(1, sy, 1); g.add(s); const o = metal ? { metal: 0.7, rough: 0.3 } : {};
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = box(s, 0.32, 6.4, 0.32, color, x * 1.25, 3.0, z * 1.25, o); l.rotation.set(-z * 0.28, 0, x * 0.28); }
    box(s, 2.6, 0.3, 2.6, color, 0, 5.6, 0, o); box(s, 1.4, 0.25, 1.4, color, 0, 10.2, 0, o);
    for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) { const l = box(s, 0.22, 4.8, 0.22, color, x * 0.55, 7.9, z * 0.55, o); l.rotation.set(-z * 0.1, 0, x * 0.1); }
    cone(s, 0.6, 5, color, 0, 13, 0, { seg: 4, ...o });
    for (let q = 0; q < 4; q++) { const y = 1 + q * 1.15; for (const z of [-1, 1]) box(s, 3.2 - q * 0.45, 0.08, 0.08, color, 0, y, z * (1.55 - q * 0.22), o); }
    return { g, h: 15.5 * sy }; }
  B.eiffelGold = () => { const { g, h } = parisTower(0xE8B83A, 1.65, true); // a tall golden Eiffel tower with a cross, French and Armenian flags
    cyl(g, 0.06, 0.06, 2.2, 0xFFD36E, 0, h + 1.1, 0, { metal: 0.8, glow: 0.4 }); box(g, 1.0, 0.14, 0.14, 0xFFD36E, 0, h + 1.6, 0, { metal: 0.8, glow: 0.4 });
    flag(g, 'fr', -1.4, 9.4, 0.6, 1.4, 0.9, 2.2); flag(g, 'am', 1.3, 9.4, 0.6, 1.4, 0.9, 2.2);
    bulbs(g, Array.from({ length: 14 }, (_, q) => [-1.3 + (q % 7) * 0.43, q < 7 ? 9.4 : 17.0, 1.35 - (q < 7 ? 0 : 0.6)]), 0.1);
    door(g, 0, 0, 0.2, 0.7, 1.1, 0x8A5A34); return { g, top: h + 3.2 }; };
  B.shell = () => { const g = group(); // a scallop seashell standing up, a glowing pearl at the door
    const fan = group(); fan.position.set(0, 0.4, 0); g.add(fan);
    for (let q = 0; q < 11; q++) { const a = -1.25 + q * 0.25; const rib = cap(fan, 0.42, 3.0, q % 2 ? 0xFFD6E0 : 0xFFF1E6, Math.sin(a) * 1.75, Math.cos(a) * 1.75, -0.1 * Math.abs(Math.sin(a)), { s: [1, 1, 0.75] }); rib.rotation.z = -a; }
    sph(fan, 0.8, 0xFFC0D0, 0, 0.1, 0, { s: [1.4, 0.7, 0.7] }); for (const sd of [-1, 1]) box(fan, 0.9, 0.7, 0.4, 0xFFC0D0, sd * 0.85, -0.05, 0, { r: 0.15 });
    sph(g, 0.4, 0xFFFFFF, 1.35, 0.4, 1.1, { metal: 0.3, rough: 0.1, glow: 0.6 });
    door(g, 0, 0.3, 0.5, 0.6, 0.95, 0xE07A9A); win(g, -0.9, 2.2, 0.45, 0.35, 0.35); win(g, 0.9, 2.2, 0.45, 0.35, 0.35);
    return { g, top: 4.8 }; };
  function magic(roof, seed) { const g = group(); const st = 0x9AA0AE, dk = 0x7A8090; // a school of magic: a stone hall, slim towers, pointed roofs, lit gothic windows
    box(g, 4.2, 2.8, 2.4, st, 0, 1.4, -0.3, { flat: true }); const r = new THREE.Shape(); r.moveTo(-2.2, 0); r.lineTo(2.2, 0); r.lineTo(0, 1.3); r.closePath(); shape3(g, r, 2.6, roof, 0, 2.8, -1.6);
    for (let q = 0; q < 4; q++) { const w = win(g, -1.5 + q, 1.6, 0.91, 0.3, 0.9); }
    const T = seed ? [[-2.0, 0.9, 0.55, 5.5], [2.0, 0.9, 0.55, 4.6], [-1.1, -1.4, 0.7, 7.5], [1.3, -1.3, 0.5, 6.4], [0.1, 1.2, 0.45, 3.8]] : [[-2.0, 0.8, 0.6, 4.8], [2.0, 0.8, 0.6, 5.6], [0.6, -1.4, 0.75, 8.2], [-1.6, -1.3, 0.5, 6.2], [2.1, -1.4, 0.4, 7.0]];
    for (const [x, z, rr, h] of T) { cyl(g, rr, rr * 1.08, h, st, x, h / 2, z, { seg: 12, flat: true }); cone(g, rr * 1.35, rr * 3.2, roof, x, h + rr * 1.6, z, { seg: 12 }); win(g, x, h - 0.8, z + rr + 0.01, 0.22, 0.4); win(g, x, h - 2.0, z + rr + 0.01, 0.22, 0.4); }
    const hi = T.reduce((a, b) => (b[3] > a[3] ? b : a));
    box(g, 1.6, 0.06, 1.6, dk, 0, 0.03, 1.6); door(g, 0, 0, 0.92, 0.7, 1.3, 0x5A3A28);
    const pf = group(); pf.position.set(hi[0], hi[3] + hi[2] * 3.2 + 0.3, hi[1]); g.add(pf); cyl(pf, 0.03, 0.03, 1.2, 0x2A2E40, 0, 0.6, 0); box(pf, 0.7, 0.4, 0.03, seed ? 0x2F6A3A : 0xB8263D, 0.36, 1.0, 0);
    return { g, top: hi[3] + hi[2] * 3.2 + 1.6 }; }
  B.magicSchool = () => magic(0x2F3A6A, 0);
  B.magicSchool2 = () => magic(0x3A5A4A, 1);
  B.crescent = () => { const g = group(); // a golden crescent moon standing on a cloud, with a star on a string
    const s = new THREE.Shape(); s.absarc(0, 0, 2.4, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0.95, 0.35, 2.0, 0, Math.PI * 2, true); s.holes.push(h);
    const m = shape3(g, s, 1.0, 0xFFD34A, 0, 3.0, -0.5, { bevel: 0.12, glow: 0.45 }); m.rotation.z = 0.35;
    for (let q = 0; q < 6; q++) { const a = q / 6 * 6.28; sph(g, 0.7, 0xFFFFFF, Math.cos(a) * 1.1, 0.45, Math.sin(a) * 0.8, { rough: 1 }); }
    cyl(g, 0.01, 0.01, 1.3, 0xFFFFFF, 1.2, 4.2, 0.2); const sg = group(); sg.position.set(1.2, 3.4, 0.2); g.add(sg); crowns.star(0xFFF3B0)(sg, -1.6); sg.scale.setScalar(0.45);
    door(g, -1.4, 0.7, 0.68, 0.55, 0.9, 0xC8943A, 0.4); win(g, -1.8, 2.6, 0.67, 0.35, 0.35); win(g, -1.2, 4.6, 0.67, 0.35, 0.35);
    return { g, top: 6.4 }; };
  B.tram = () => { const g = group(); // a red-and-cream tram on its rails, a pantograph on the roof
    for (const x of [-0.7, 0.7]) box(g, 0.12, 0.08, 5.4, 0x8A96AA, x, 0.05, 0, { metal: 0.6 }); for (let q = 0; q < 8; q++) box(g, 1.8, 0.06, 0.25, 0x6A4A34, 0, 0.02, -2.4 + q * 0.7);
    box(g, 1.9, 1.0, 4.6, 0xD8263D, 0, 0.85, 0, { r: 0.2 }); box(g, 1.9, 1.1, 4.6, 0xFFF1D6, 0, 1.9, 0, { r: 0.25 }); box(g, 1.7, 0.2, 4.2, 0xD8263D, 0, 2.5, 0);
    for (let q = 0; q < 4; q++) for (const sd of [-1, 1]) win(g, sd * 0.96, 1.9, -1.6 + q * 1.05, 0.6, 0.55, sd * Math.PI / 2);
    win(g, 0, 1.9, 2.31, 1.2, 0.6); door(g, 0.96, 0.35, 1.6, 0.6, 1.6, 0x8A1020, Math.PI / 2);
    const p = group(); p.position.set(0, 2.6, 0); g.add(p); box(p, 0.08, 0.8, 0.08, 0x2A2E40, 0, 0.35, 0, { rz: 0.5 }); box(p, 0.08, 0.8, 0.08, 0x2A2E40, -0.18, 0.95, 0, { rz: -0.5 }); box(p, 1.0, 0.06, 0.12, 0x2A2E40, 0.05, 1.32, 0);
    for (const z of [-1.4, 1.4]) for (const x of [-0.7, 0.7]) cyl(g, 0.28, 0.28, 0.18, 0x2A2A2A, x, 0.3, z, { rz: Math.PI / 2, seg: 14 });
    box(g, 0.5, 0.2, 0.05, 0xFFF6D8, 0, 1.0, 2.31, { glow: 2.5 }); plate(g, '9', 0, 2.62, 2.32, 0.5, 0.35, '#FFF1D6', '#1A1D44', 'bold 40px Inter');
    return { g, top: 4.2 }; };
  B.candyBig = () => { const g = group(); const c = group(); c.position.y = 2.1; g.add(c); // a big wrapped candy on a little stand
    sph(c, 1.75, 0xFFFFFF, 0, 0, 0, { s: [1.3, 1, 1], map: stripeMat(0xFF5A8A, 0xFFFFFF, 7), seg: 32 });
    for (const sd of [-1, 1]) { const w = cone(c, 1.05, 1.5, 0xFF8AB0, sd * 2.75, 0, 0, { rz: sd * Math.PI / 2, seg: 10, flat: true }); cyl(c, 0.3, 0.3, 0.5, 0xFF5A8A, sd * 2.1, 0, 0, { rz: Math.PI / 2, seg: 12 }); }
    cyl(g, 0.6, 0.9, 0.4, 0xFFFFFF, 0, 0.2, 0, { seg: 20 });
    door(g, 0, 0.75, 1.6, 0.65, 1.0, 0xC8264D, 0, -0.35); win(g, -1.0, 2.6, 1.45, 0.38, 0.38, -0.4); win(g, 1.0, 2.6, 1.45, 0.38, 0.38, 0.4);
    bulbs(g, Array.from({ length: 12 }, (_, q) => { const a = q / 12 * 6.28; return [Math.cos(a) * 2.25, 2.1 + Math.sin(a) * 1.72, 0.3]; }), 0.08);
    return { g, top: 4.7 }; };
  B.treeSlide = () => { const g = group(); // a 50-storey tree with a tree house at the top and a spiral slide down
    cyl(g, 0.75, 1.15, 19, 0x7A4E2A, 0, 9.5, 0, { seg: 12, flat: true }); for (const [a, y] of [[0.4, 6], [2.5, 10], [4.4, 13.5]]) { const br = cyl(g, 0.18, 0.3, 2.2, 0x7A4E2A, Math.cos(a) * 1.4, y, Math.sin(a) * 1.4, { seg: 8 }); br.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); sph(g, 0.8, 0x4EB85E, Math.cos(a) * 2.3, y + 0.8, Math.sin(a) * 2.3, { seg: 10, flat: true }); }
    for (const [x, y, z, r] of [[0, 21.5, 0, 2.4], [-1.6, 20.5, 0.6, 1.6], [1.6, 20.6, -0.4, 1.7], [0.3, 20.2, 1.6, 1.5], [-0.4, 20.4, -1.6, 1.6], [0, 23, 0, 1.6]]) sph(g, r, 0x3E9A4E, x, y, z, { seg: 12, flat: true });
    const th = group(); th.position.set(0, 17.2, 0.9); g.add(th); box(th, 2.6, 0.2, 2.4, 0x9A6A3A, 0, 0, 0); box(th, 2.2, 1.6, 1.8, 0xE8B070, 0, 0.9, -0.1);
    const rf = new THREE.Shape(); rf.moveTo(-1.4, 0); rf.lineTo(1.4, 0); rf.lineTo(0, 1.0); rf.closePath(); shape3(th, rf, 2.2, 0xC8463D, 0, 1.7, -1.2); win(th, -0.5, 1.0, 0.81, 0.4, 0.4); door(th, 0.5, 0.1, 0.81, 0.5, 0.95, 0x7A4420);
    for (let q = 0; q < 4; q++) box(th, 0.06, 0.5, 0.06, 0x7A4420, -1.2 + q * 0.8, 0.35, 1.15);
    const pts = []; for (let q = 0; q <= 80; q++) { const t = q / 80, a = t * 6.28 * 3.2 + 0.8; pts.push(new THREE.Vector3(Math.cos(a) * 2.05, 16.8 - t * 16.2, Math.sin(a) * 2.05)); }
    const sl = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 200, 0.34, 10), M(0x3AA0FF, { rough: 0.35 })); sl.castShadow = true; g.add(sl);
    for (let q = 0; q < 26; q++) box(g, 0.5, 0.05, 0.12, 0xC89A60, 0, 1 + q * 0.62, 1.12);
    return { g, top: 24.6 }; };
  B.tower1000m = () => tower(0xE85A8A, 28, '1000', crowns.heart(0xFFFFFF));
  B.flowerMonster = () => { const g = group(); // a friendly flower-headed monster: a grey body, a head that opens into five petals
    cap(g, 1.25, 2.4, 0x6A6E7A, 0, 2.3, 0); for (const sd of [-1, 1]) { cap(g, 0.3, 2.0, 0x6A6E7A, sd * 1.55, 2.6, 0.1, { rz: sd * 0.4 }); cap(g, 0.42, 1.2, 0x5A5E6A, sd * 0.6, 0.6, 0); }
    const h = group(); h.position.set(0, 4.6, 0.2); g.add(h); sph(h, 0.75, 0x7A1E2E, 0, 0, 0, { seg: 16 });
    for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28 + Math.PI / 2; const p = group(); p.position.set(Math.cos(a) * 0.55, Math.sin(a) * 0.55, 0.1); p.rotation.z = a - Math.PI / 2; p.rotation.x = -0.55; h.add(p);
      sph(p, 0.75, 0x6A6E7A, 0, 0.75, 0, { s: [0.75, 1.1, 0.25] }); sph(p, 0.62, 0xE0566E, 0, 0.75, 0.12, { s: [0.65, 0.95, 0.15], glow: 0.3 }); for (let k = 0; k < 3; k++) cone(p, 0.06, 0.25, 0xFFFFFF, -0.25 + k * 0.25, 0.4, 0.2, { rx: 1.2, seg: 6 }); }
    flap(h, 'y', 0.15, 1.3); door(g, 0, 0.8, 1.2, 0.65, 1.1, 0x3A3E4A); win(g, 0, 2.6, 1.22, 0.35, 0.35);
    return { g, top: 6.6 }; };
  B.block10b = () => tower(0x6FB6FF, 8, '10', crowns.roof(0x2F5AA8), 3.6);
  B.hyena = () => { const g = group(); const fur = 0xC8A060, dk = 0x5A3A20; // a cheerful spotted hyena, facing the street
    const b = group(); b.position.set(0, 2.2, -0.2); b.rotation.x = -0.18; g.add(b); cap(b, 1.2, 2.4, fur, 0, 0, 0, { rx: Math.PI / 2 });
    for (let q = 0; q < 14; q++) { const a = q * 2.4, y = Math.sin(a) * 0.9, z = -1.4 + (q / 14) * 2.6; sph(b, 0.16, dk, Math.cos(a) > 0 ? 1.15 : -1.15, y * 0.8, z, { s: [0.4, 1, 1], seg: 8 }); }
    for (const [x, z, l] of [[-0.6, 1.2, 2.2], [0.6, 1.2, 2.2], [-0.6, -1.6, 1.6], [0.6, -1.6, 1.6]]) cap(g, 0.28, l, fur, x, l / 2 + 0.1, z);
    for (let q = 0; q < 6; q++) box(g, 0.2, 0.5, 0.3, dk, 0, 3.4 - q * 0.08, 0.9 - q * 0.45);
    const hd = group(); hd.position.set(0, 3.6, 1.7); g.add(hd); sph(hd, 0.85, fur, 0, 0, 0, { seg: 16 }); sph(hd, 0.5, 0xE0C08A, 0, -0.25, 0.65, { s: [1, 0.8, 1] }); sph(hd, 0.14, 0x1A1A1A, 0, -0.05, 1.12, { seg: 8 });
    for (const sd of [-1, 1]) { sph(hd, 0.12, 0x1A1A1A, sd * 0.35, 0.25, 0.72, { seg: 8 }); sph(hd, 0.32, fur, sd * 0.6, 0.85, -0.1, { s: [1, 1, 0.4] }); sph(hd, 0.2, dk, sd * 0.6, 0.85, 0.0, { s: [1, 1, 0.3] }); }
    tor(hd, 0.25, 0.05, 0x7A2020, 0, -0.45, 0.9, { arc: Math.PI, rz: Math.PI }); cap(g, 0.15, 1.0, dk, 0, 2.6, -2.1, { rx: -0.6 });
    door(g, 1.2, 1.2, -0.3, 0.6, 1.0, 0x7A4E2A, Math.PI / 2);
    return { g, top: 5.2 }; };
  B.cheetah = () => { const m = cat(0xF2C25A, 0xFFF4DC, 0.85, null); const c = m.g.children[0]; // a cheetah in a winter hat with a pompom
    for (let q = 0; q < 22; q++) { const a = q * 2.39, v = Math.acos(1 - 2 * ((q + 0.5) / 22)); const x = Math.sin(v) * Math.cos(a), y = Math.cos(v), z = Math.sin(v) * Math.sin(a); if (z < -0.2) continue; sph(c, 0.13, 0x3A2A1A, x * 2.0, 2.0 + y * 2.0, z * 1.8, { seg: 6 }); }
    for (const sd of [-1, 1]) box(c, 0.08, 0.6, 0.05, 0x3A2A1A, sd * 0.45, 4.35, 1.72, { rz: sd * 0.15 });
    cyl(c, 1.25, 1.45, 0.9, 0xD8263D, 0, 6.0, 0.3, { seg: 20 }); cone(c, 1.25, 0.9, 0xD8263D, 0, 6.9, 0.3, { seg: 20 }); tor(c, 1.42, 0.22, 0xFFFFFF, 0, 5.6, 0.3, { rx: Math.PI / 2 }); sph(c, 0.4, 0xFFFFFF, 0, 7.45, 0.3, { seg: 12 });
    for (let q = 0; q < 8; q++) box(c, 0.3, 0.12, 0.05, 0xFFFFFF, Math.cos(q / 8 * 6.28) * 1.32, 6.1, 0.3 + Math.sin(q / 8 * 6.28) * 1.32, { ry: -q / 8 * 6.28 });
    return { g: m.g, top: 7.8 * 0.85 }; };
  B.airport = () => { const g = group(); // a giant airport in miniature: a runway, a glass terminal, a control tower and a plane
    box(g, 1.6, 0.05, 5.2, 0x4A4E5A, 1.6, 0.03, 0); for (let q = 0; q < 7; q++) box(g, 0.1, 0.02, 0.4, 0xFFFFFF, 1.6, 0.07, -2.3 + q * 0.75);
    box(g, 2.2, 1.3, 3.8, 0xBFE3FF, -1.3, 0.65, 0.2, { metal: 0.3, rough: 0.2 }); box(g, 2.4, 0.2, 4.0, 0xFFFFFF, -1.3, 1.4, 0.2);
    for (let q = 0; q < 5; q++) box(g, 0.05, 1.0, 0.6, 0xFFE3A0, -0.19, 0.65, -1.3 + q * 0.7, { glow: 0.8 });
    cyl(g, 0.35, 0.45, 4.0, 0xF4F6FA, -1.9, 2.0, -1.4); cyl(g, 0.8, 0.6, 0.7, 0x6FB6FF, -1.9, 4.3, -1.4, { metal: 0.3, glow: 0.3 }); cyl(g, 0.9, 0.9, 0.12, 0xFFFFFF, -1.9, 4.7, -1.4); sph(g, 0.12, 0xFF3030, -1.9, 4.95, -1.4, { glow: 3 });
    const p = group(); p.position.set(1.6, 0.55, 0.6); g.add(p); cap(p, 0.35, 2.6, 0xFFFFFF, 0, 0, 0, { rx: Math.PI / 2 }); box(p, 3.0, 0.08, 0.7, 0xF4F6FA, 0, -0.05, 0.1); box(p, 1.1, 0.06, 0.4, 0xF4F6FA, 0, 0.1, -1.5); box(p, 0.06, 0.7, 0.5, 0x2F5AA8, 0, 0.45, -1.5);
    for (const sd of [-1, 1]) cyl(p, 0.14, 0.14, 0.45, 0xC9CED8, sd * 0.75, -0.2, 0.2, { rx: Math.PI / 2 }); box(p, 0.5, 0.04, 0.06, 0x2F5AA8, 0, 0.1, 1.2);
    door(g, -1.3, 0, 2.11, 0.8, 1.0, 0x2F5AA8); plate(g, 'АЭРОПОРТ', -1.3, 1.65, 2.21, 2.2, 0.35, '#2F5AA8', '#FFFFFF', 'bold 40px Inter');
    return { g, top: 5.8 }; };
  B.gingerBig = () => wrap(B.gingerMan(), 1.3);
  B.prettyA = () => { const m = cottage(0xFFC8E0, 0xB8407A, { flowers: 0xFF5A8A }); for (let q = 0; q < 9; q++) box(m.g, 0.12, 0.6, 0.06, 0xFFFFFF, -2.2 + q * 0.55, 0.3, 2.3); box(m.g, 4.6, 0.08, 0.06, 0xFFFFFF, 0, 0.45, 2.3); heart(m.g, 0, 3.3, 1.52, 0.3, 0xFF5A8A, 0.1, { glow: 0.8 }); return m; };
  B.prettyB = () => { const m = cottage(0xBFE3FF, 0x2F5AA8, { flowers: 0xFFD36E }); for (let q = 0; q < 9; q++) box(m.g, 0.12, 0.6, 0.06, 0xFFFFFF, -2.2 + q * 0.55, 0.3, 2.3); box(m.g, 4.6, 0.08, 0.06, 0xFFFFFF, 0, 0.45, 2.3); for (const x of [-1.9, 1.9]) cone(m.g, 0.5, 1.4, 0x3E8A5E, x, 0.9, 1.9, { seg: 8 }); return m; };
  B.heartLights = () => { const g = group(); // a big pink heart wrapped in a garland of lights
    heart(g, 0, 2.5, 0, 2.3, 0xFF4F8A, 1.6, { glow: 0.2 });
    const hs = new THREE.Shape(); hs.moveTo(0, -1); hs.bezierCurveTo(-0.2, -0.75, -1, -0.35, -1, 0.25); hs.bezierCurveTo(-1, 0.75, -0.4, 0.95, 0, 0.55); hs.bezierCurveTo(0.4, 0.95, 1, 0.75, 1, 0.25); hs.bezierCurveTo(1, -0.35, 0.2, -0.75, 0, -1);
    bulbs(g, hs.getSpacedPoints(30).map((p) => [p.x * 2.42, 2.5 + p.y * 2.42, 0.86]), 0.1);
    bulbs(g, Array.from({ length: 12 }, (_, q) => [-1.6 + q * 0.29, 2.5 + Math.sin(q * 0.55) * 0.25 - 0.4, 0.88]), 0.08);
    win(g, -0.8, 2.9, 0.82, 0.4, 0.4); win(g, 0.8, 2.9, 0.82, 0.4, 0.4); door(g, 0, 0.6, 0.82, 0.7, 1.1, 0xB8264D);
    return { g, top: 5.4 }; };
  B.alienBlue = () => { const g = group(); const bl = 0x3A7BE0, lt = 0x9CC8F8; // a cute blue alien with big ears (the "Stitch" house)
    sph(g, 1.7, bl, 0, 1.8, 0, { s: [1, 1.05, 0.95] }); sph(g, 1.15, lt, 0, 1.6, 0.85, { s: [1, 1.1, 0.5] });
    for (const sd of [-1, 1]) { cap(g, 0.35, 0.6, bl, sd * 0.9, 0.35, 0.3); cap(g, 0.3, 1.0, bl, sd * 1.75, 2.0, 0.3, { rz: sd * 0.9 }); }
    const h = group(); h.position.set(0, 4.15, 0.25); g.add(h); sph(h, 1.35, bl, 0, 0, 0, { s: [1.25, 1, 1] });
    for (const sd of [-1, 1]) { const e = group(); e.position.set(sd * 1.5, 0.45, -0.1); e.rotation.z = -sd * 0.6; h.add(e); sph(e, 0.9, bl, sd * 0.6, 0.5, 0, { s: [1.4, 0.75, 0.25] }); sph(e, 0.7, 0xFF9AC0, sd * 0.62, 0.48, 0.08, { s: [1.3, 0.6, 0.15] }); flap(e, 'z', 0.12, 2.0, -sd * 0.6, sd); }
    for (const sd of [-1, 1]) { sph(h, 0.42, 0x15151E, sd * 0.55, 0.15, 1.05, { s: [1, 1.15, 0.6] }); sph(h, 0.12, 0xFFFFFF, sd * 0.55 + 0.12, 0.32, 1.25, { seg: 8 }); }
    sph(h, 0.32, 0x1E3A8A, 0, -0.3, 1.25, { s: [1.3, 0.8, 0.8] }); tor(h, 0.45, 0.06, 0x15151E, 0, -0.55, 1.1, { arc: Math.PI, rz: Math.PI });
    door(g, 0, 0.6, 1.45, 0.65, 1.0, 0x1E4A9A); return { g, top: 6.2 }; };

  // ======================= new comments =======================
  B.rainbowHouse = () => { const g = group(); // a rainbow arch: two clouds hold six bands of colour
    const cols = [0xFF5A5A, 0xFFA03A, 0xFFE14A, 0x6ED86E, 0x5AA8FF, 0xA87AF2];
    cols.forEach((c, q) => tor(g, 2.5 - q * 0.22, 0.13, c, 0, 0.6, 0, { arc: Math.PI, glow: 0.35 }));
    for (const sd of [-1, 1]) for (let q = 0; q < 5; q++) { const a = q / 5 * 6.28; sph(g, 0.55 + (q % 2) * 0.15, 0xFFFFFF, sd * 1.95 + Math.cos(a) * 0.55, 0.55 + (q % 3) * 0.12, Math.sin(a) * 0.55, { rough: 1 }); }
    const ch = group(); ch.position.set(0, 0, 0.2); g.add(ch); box(ch, 1.6, 1.5, 1.2, 0xFFFFFF, 0, 0.75, 0, { r: 0.4 }); door(ch, 0, 0, 0.61, 0.5, 0.85, 0x5AA8FF); win(ch, -0.5, 1.05, 0.61, 0.25, 0.25); win(ch, 0.5, 1.05, 0.61, 0.25, 0.25);
    return { g, top: 3.9 }; };
  B.horseBlack = () => { const g = group(); const k = 0x1A1A22, o = { metal: 0.25, rough: 0.35 }; // a glossy black horse with a flowing mane
    cap(g, 1.0, 2.2, k, 0, 2.3, -0.2, { rx: Math.PI / 2, ...o });
    for (const [x, z] of [[-0.5, 0.9], [0.5, 0.9], [-0.5, -1.3], [0.5, -1.3]]) { cap(g, 0.24, 1.5, k, x, 1.0, z, o); cyl(g, 0.27, 0.3, 0.22, 0x8A8E9A, x, 0.11, z); }
    const n = group(); n.position.set(0, 2.9, 1.3); n.rotation.x = 0.55; g.add(n); cap(n, 0.5, 1.3, k, 0, 0.7, 0, o);
    const hd = group(); hd.position.set(0, 1.55, 0.3); hd.rotation.x = 0.9; n.add(hd); cap(hd, 0.42, 0.9, k, 0, 0, 0.3, { rx: Math.PI / 2, ...o }); for (const sd of [-1, 1]) { cone(hd, 0.12, 0.4, k, sd * 0.25, 0.35, -0.2, { rx: -0.3 }); sph(hd, 0.08, 0xFFFFFF, sd * 0.38, 0.1, 0.15, { seg: 6 }); }
    for (let q = 0; q < 7; q++) box(n, 0.18, 0.55, 0.35, 0x3A3A48, 0, 0.3 + q * 0.25, -0.45, { rx: -0.3 });
    for (let q = 0; q < 4; q++) { const t = cap(g, 0.16, 1.2, 0x3A3A48, -0.15 + q * 0.1, 2.0, -1.75, { rx: -0.5 - q * 0.08 }); flap(t, 'z', 0.12, 2.2, 0, q); }
    door(g, 1.0, 1.65, -0.2, 0.55, 0.85, 0x3A3E4A, Math.PI / 2); win(g, -1.0, 2.3, -0.2, 0.35, 0.35, -Math.PI / 2);
    return { g, top: 5.4 }; };
  B.santa = () => { const g = group(); // a round Santa: red coat, white trim, a black belt with a gold buckle, a beard and a hat
    sph(g, 1.9, 0xD81B2D, 0, 2.0, 0, { seg: 28 }); tor(g, 1.75, 0.22, 0xFFFFFF, 0, 0.9, 0, { rx: Math.PI / 2 }); tor(g, 1.92, 0.18, 0x1A1A1A, 0, 2.2, 0, { rx: Math.PI / 2 }); box(g, 0.6, 0.5, 0.15, 0xFFD36E, 0, 2.2, 1.9, { metal: 0.6 });
    box(g, 0.35, 1.6, 0.12, 0xFFFFFF, 0, 3.0, 1.55, { rx: -0.5 });
    for (const sd of [-1, 1]) { cap(g, 0.38, 1.1, 0xD81B2D, sd * 1.9, 2.4, 0.3, { rz: sd * 0.6 }); sph(g, 0.32, 0x1A1A1A, sd * 2.35, 1.75, 0.45); cap(g, 0.45, 0.4, 0x1A1A1A, sd * 0.8, 0.3, 0.6, { rx: Math.PI / 2 }); }
    const h = group(); h.position.set(0, 4.4, 0.2); g.add(h); sph(h, 1.05, 0xFFE2CF, 0, 0, 0); sph(h, 1.1, 0xFFFFFF, 0, -0.45, 0.25, { s: [1, 0.9, 0.85] }); sph(h, 0.28, 0xFFB8A0, 0, 0.05, 1.0, { seg: 10 });
    for (const sd of [-1, 1]) { sph(h, 0.1, 0x1A1A1A, sd * 0.35, 0.35, 0.92, { seg: 8 }); sph(h, 0.3, 0xFFFFFF, sd * 0.32, 0.02, 0.95, { s: [1.2, 0.6, 0.6] }); }
    tor(h, 1.0, 0.2, 0xFFFFFF, 0, 0.55, 0, { rx: Math.PI / 2 }); const hat = cone(h, 1.0, 1.8, 0xD81B2D, 0.2, 1.4, -0.1, { rz: -0.35 }); sph(h, 0.28, 0xFFFFFF, 0.8, 2.05, -0.1);
    door(g, 0, 0.1, 1.68, 0.65, 0.95, 0x8A1020, 0, -0.3); return { g, top: 7.6 }; };
  B.dreamCats = () => { const g = group(); // a lilac dream house with a heart window and cats everywhere
    box(g, 3.8, 3.4, 3.0, 0xE8D8FF, 0, 1.7, 0); const r = new THREE.Shape(); r.moveTo(-2.2, 0); r.lineTo(2.2, 0); r.lineTo(0, 1.9); r.closePath(); shape3(g, r, 3.4, 0xFF8AB8, 0, 3.4, -1.7);
    heart(g, 0, 4.15, 1.72, 0.32, 0xFFE3A0, 0.1, { glow: 1.6 }); door(g, 0, 0, 1.51, 0.8, 1.4, 0xB86AD8); for (const x of [-1.2, 1.2]) for (const y of [1.0, 2.5]) win(g, x, y, 1.51, 0.5, 0.5);
    for (let q = 0; q < 11; q++) sph(g, 0.14, [0xFF8AD8, 0xFFFFFF][q % 2], -1.8 + q * 0.36, 0.2, 1.8, { seg: 8 });
    for (const [c, b, x, y, z, ry] of [[0xF2A65A, 0xFFF1DC, -1.1, 3.9, 0.6, 0.3], [0x9AA0AE, 0xE4E7EE, 1.3, 3.5, 0.95, -0.4], [0xFFFFFF, 0xFFFFFF, 1.6, 0, 2.1, -0.5], [0x2A2A30, 0x4A4A55, -1.7, 0, 2.0, 0.4]]) { const k = cat(c, b, 0.28, null).g; k.position.set(x, y, z); k.rotation.y = ry; g.add(k); }
    return { g, top: 6.0 }; };
  B.tower67 = () => tower(0x5AD8C0, 22, '67', crowns.star(0xFFD36E));
  B.ogre = () => { const g = group(); const gr = 0x8CC63E; // a big friendly green ogre house: trumpet ears, a brown tunic
    cyl(g, 1.9, 2.2, 2.6, 0x8A5A34, 0, 1.3, 0, { seg: 24 }); cyl(g, 1.95, 1.95, 0.3, 0x5A3A20, 0, 2.0, 0, { seg: 24 }); box(g, 2.6, 2.0, 0.1, 0xE8D8B0, 0, 1.3, 1.7, { rx: 0.15 });
    const h = group(); h.position.set(0, 4.3, 0); g.add(h); sph(h, 2.0, gr, 0, 0, 0, { s: [1.05, 0.95, 1] });
    for (const sd of [-1, 1]) { const e = group(); e.position.set(sd * 2.0, 0.6, 0); e.rotation.z = -sd * Math.PI / 2; h.add(e); cyl(e, 0.15, 0.4, 0.8, gr, 0, 0.4, 0, { seg: 12 }); cyl(e, 0.32, 0.32, 0.05, 0x5A7A2A, 0, 0.81, 0, { seg: 12 }); }
    for (const sd of [-1, 1]) { sph(h, 0.26, 0xFFFFFF, sd * 0.6, 0.45, 1.75, { seg: 10 }); sph(h, 0.13, 0x5A3A20, sd * 0.6, 0.45, 1.98, { seg: 8 }); box(h, 0.55, 0.12, 0.1, 0x5A7A2A, sd * 0.6, 0.85, 1.75, { rz: sd * 0.2 }); }
    sph(h, 0.3, 0x7AB030, 0, 0.05, 1.98, { s: [1.3, 0.8, 0.8] }); tor(h, 0.75, 0.08, 0x3A2A10, 0, -0.35, 1.5, { arc: Math.PI, rz: Math.PI });
    door(g, 0, 0, 1.75, 0.8, 1.3, 0x5A3A20, 0, 0.15); win(g, -1.3, 1.5, 1.45, 0.35, 0.35, -0.7); win(g, 1.3, 1.5, 1.45, 0.35, 0.35, 0.7);
    return { g, top: 6.8 }; };
  B.trophy = () => { const g = group(); const gd = { metal: 0.85, rough: 0.25, glow: 0.12 }; // a golden football trophy holding up the globe
    cyl(g, 1.7, 1.9, 1.3, 0x1E5A3A, 0, 0.65, 0, { seg: 32 }); tor(g, 1.72, 0.12, 0xFFC83A, 0, 1.1, 0, { rx: Math.PI / 2, ...gd }); tor(g, 1.72, 0.12, 0xFFC83A, 0, 0.3, 0, { rx: Math.PI / 2, ...gd });
    door(g, 0, 0.1, 1.86, 0.6, 0.85, 0xFFC83A); lathe(g, [[0, 1.3], [1.4, 1.3], [1.2, 1.9], [0.75, 2.6], [0.9, 3.4], [1.25, 4.6], [1.5, 5.6], [0, 5.7]], 0xFFC83A, 0, 0, 0, gd);
    for (const sd of [-1, 1]) { const pts = []; for (let q = 0; q <= 30; q++) { const t = q / 30, a = sd * t * 4 + (sd > 0 ? 0 : Math.PI); pts.push(new THREE.Vector3(Math.cos(a) * (1.1 + 0.4 * Math.sin(t * 3)), 2.0 + t * 3.8, Math.sin(a) * (1.1 + 0.4 * Math.sin(t * 3)))); }
      const tb = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.16, 8), M(0xFFD86A, gd)); tb.castShadow = true; g.add(tb); }
    const gl = group(); gl.position.y = 6.9; g.add(gl); sph(gl, 1.4, 0xFFC83A, 0, 0, 0, { seg: 28, ...gd });
    for (let q = 0; q < 9; q++) { const u = q * 2.4, v = Math.acos(1 - 2 * ((q + 0.5) / 9)); const p = new THREE.Vector3(Math.sin(v) * Math.cos(u), Math.cos(v), Math.sin(v) * Math.sin(u)); const c = sph(gl, 0.5, 0x2E8A4E, p.x * 1.3, p.y * 1.3, p.z * 1.3, { s: [1, 1, 0.3], seg: 10 }); c.lookAt(p.x * 9, p.y * 9 + 6.9, p.z * 9); }
    spin(gl, 0.5); win(g, -0.9, 0.7, 1.62, 0.3, 0.3, -0.5); win(g, 0.9, 0.7, 1.62, 0.3, 0.3, 0.5);
    return { g, top: 9.2 }; };
  function flagTower(color, h, label, kind) { const m = tower(color, h, label, (g, y) => flag(g, kind, -0.9, y, 0.3, 2.2, 1.45, 3.6)); flagPanel(m.g, kind, 0, h - 3.2, 2.03, 2.4, 1.6); m.top = h + 4.4; return m; }
  B.towerKG = () => flagTower(0xD8263D, 30, 'KG', 'kg');
  B.towerBY = () => flagTower(0xF4F0E8, 26, 'BY', 'by');
  B.towerUZ = () => flagTower(0x2FA8D8, 36, '10000', 'uz');
  B.gift = () => { const g = group(); // a gift box with a ribbon and a big bow
    box(g, 3.8, 3.2, 3.6, 0x2FB8B0, 0, 1.6, 0); box(g, 4.0, 0.45, 3.8, 0x28A098, 0, 3.15, 0);
    box(g, 0.6, 3.42, 3.66, 0xFF4F6E, 0, 1.71, 0); box(g, 3.86, 3.42, 0.6, 0xFF4F6E, 0, 1.71, 0);
    for (const sd of [-1, 1]) { const l = tor(g, 0.7, 0.24, 0xFF4F6E, sd * 0.75, 3.9, 0, { s: [1.2, 0.8, 1] }); l.rotation.y = sd * 0.25; } sph(g, 0.35, 0xFF4F6E, 0, 3.55, 0);
    for (const sd of [-1, 1]) { const t = box(g, 0.4, 1.4, 0.08, 0xFF4F6E, sd * 0.55, 3.0, 1.95); t.rotation.z = sd * 0.4; }
    door(g, -1.1, 0, 1.81, 0.7, 1.2, 0xFFD36E); win(g, 1.2, 1.9, 1.81, 0.5, 0.5); win(g, -1.2, 2.4, 1.81, 0.4, 0.4);
    return { g, top: 5.0 }; };
  B.catScarf = () => { const m = cat(0xE8944A, 0xFFF1DC, 0.82, 0xC8743A); const c = m.g.children[0]; // a warm cat wrapped in a striped scarf
    tor(c, 1.25, 0.33, 0xFFFFFF, 0, 3.55, 0.3, { rx: Math.PI / 2, map: stripeMat(0xE0263D, 0xFFFFFF, 8) }); const e = box(c, 0.55, 1.4, 0.2, 0xE0263D, 0.6, 2.8, 1.35); e.rotation.z = 0.2;
    for (const sd of [-1, 1]) sph(c, 0.35, 0xE0263D, sd * 1.25, 4.9, 0.3, { seg: 10 }); tor(c, 1.3, 0.06, 0xE0263D, 0, 5.1, 0.2, { arc: Math.PI });
    return m; };
  B.phoneTall = () => { const g = group(); const H = 17; // a hundred-storey smartphone
    box(g, 3.2, H, 0.9, 0x1E2230, 0, H / 2 + 0.4, 0, { r: 0.4 }); box(g, 2.9, H - 0.8, 0.04, 0x2A3A6A, 0, H / 2 + 0.45, 0.46, { glow: 0.4 });
    const cols = [0xFF5A6E, 0xFFD36E, 0x7CE38B, 0x6FB6FF, 0xFF8AD8, 0xB48AF2, 0x5AD8C0, 0xFF8A1E];
    for (let r = 0; r < 18; r++) for (let c = 0; c < 3; c++) box(g, 0.58, 0.58, 0.04, cols[(r * 3 + c * 5) % 8], -0.85 + c * 0.85, H - 0.4 - r * 0.88, 0.49, { glow: 1.0, r: 0.1 });
    box(g, 0.8, 0.14, 0.04, 0x1E2230, 0, H + 0.15, 0.49); box(g, 2.6, 0.4, 1.8, 0x2A2E40, 0, 0.2, 0.2); door(g, 0, 0.4, 0.5, 0.7, 0.9, 0x3A3F55);
    return { g, top: H + 1.6 }; };
  B.alaska = () => { const g = group(); // a snowy log cabin from Alaska with a little igloo and a chimney smoking
    const lg = group(); lg.position.set(-0.4, 0, -0.3); g.add(lg);
    for (let q = 0; q < 7; q++) { cyl(lg, 0.2, 0.2, 3.4, q % 2 ? 0x8A5A34 : 0x7A4E2A, 0, 0.2 + q * 0.38, 1.25, { rz: Math.PI / 2, seg: 10 }); cyl(lg, 0.2, 0.2, 3.4, q % 2 ? 0x8A5A34 : 0x7A4E2A, 0, 0.2 + q * 0.38, -1.25, { rz: Math.PI / 2, seg: 10 }); cyl(lg, 0.2, 0.2, 2.9, 0x7A4E2A, 1.5, 0.39 + q * 0.38, 0, { rx: Math.PI / 2, seg: 10 }); cyl(lg, 0.2, 0.2, 2.9, 0x7A4E2A, -1.5, 0.39 + q * 0.38, 0, { rx: Math.PI / 2, seg: 10 }); }
    const r = new THREE.Shape(); r.moveTo(-2.0, 0); r.lineTo(2.0, 0); r.lineTo(0, 1.6); r.closePath(); shape3(lg, r, 3.2, 0xF4F7FF, 0, 2.75, -1.6);
    box(lg, 0.5, 1.6, 0.5, 0x8A8E9A, 1.0, 3.8, -0.5); steam(lg, 1.0, 4.7, -0.5, 0); steam(lg, 1.0, 4.7, -0.5, 2);
    door(lg, 0.5, 0, 1.47, 0.7, 1.4, 0x5A3A20); win(lg, -0.8, 1.4, 1.47, 0.55, 0.55);
    const ig = group(); ig.position.set(1.9, 0, 1.4); g.add(ig); sph(ig, 0.9, 0xF4F7FF, 0, 0, 0, { half: true }); cyl(ig, 0.4, 0.4, 0.7, 0xF4F7FF, 0, 0.35, 0.8, { rx: Math.PI / 2, seg: 12 }); for (let q = 0; q < 3; q++) tor(ig, 0.9 * Math.cos(q * 0.45), 0.03, 0xC8D4EA, 0, 0.9 * Math.sin(q * 0.45), 0, { rx: Math.PI / 2 });
    for (const [x, z] of [[-2.1, 1.6], [2.1, -1.7]]) for (let q = 0; q < 3; q++) cone(g, 0.6 - q * 0.15, 0.9, 0x2E6A4E, x, 0.5 + q * 0.55, z, { seg: 8 });
    return { g, top: 5.4 }; };
  B.panda = () => { const g = group(); const w = 0xFAFAFA, k = 0x1E1E24; // a panda house holding bamboo
    sph(g, 1.9, w, 0, 2.0, 0, { s: [1, 1.05, 0.95] }); for (const sd of [-1, 1]) { sph(g, 0.7, k, sd * 1.0, 0.55, 0.7); cap(g, 0.45, 1.1, k, sd * 1.65, 2.5, 0.6, { rz: sd * 0.5, rx: -0.4 }); } tor(g, 1.75, 0.35, k, 0, 3.3, 0, { rx: Math.PI / 2 });
    const h = group(); h.position.set(0, 4.5, 0.15); g.add(h); sph(h, 1.4, w, 0, 0, 0, { s: [1.1, 1, 1] });
    for (const sd of [-1, 1]) { sph(h, 0.48, k, sd * 1.0, 1.05, -0.1); sph(h, 0.38, k, sd * 0.5, 0.15, 1.15, { s: [0.85, 1.15, 0.5] }); sph(h, 0.12, 0xFFFFFF, sd * 0.48, 0.25, 1.33, { seg: 8 }); }
    sph(h, 0.2, k, 0, -0.3, 1.38, { s: [1.3, 0.8, 0.8] }); tor(h, 0.2, 0.04, k, 0, -0.55, 1.3, { arc: Math.PI, rz: Math.PI });
    for (let q = 0; q < 3; q++) { const b = group(); b.position.set(2.1 + q * 0.3, 0, -0.6 + q * 0.4); g.add(b); for (let s = 0; s < 5; s++) { cyl(b, 0.1, 0.1, 0.85, 0x6EB84E, 0, 0.45 + s * 0.88, 0, { seg: 8 }); cyl(b, 0.12, 0.12, 0.06, 0x4E983E, 0, 0.88 + s * 0.88, 0, { seg: 8 }); } sph(b, 0.25, 0x6EB84E, 0.2, 4.5, 0, { s: [1.5, 0.3, 0.6] }); }
    door(g, 0, 0.3, 1.78, 0.65, 1.0, 0x2A2A30, 0, -0.2); return { g, top: 6.6 }; };
  B.mercury = () => { const g = group(); const cu = 0xC87A3A; // Mercury City Tower: stepped copper glass, a Russian flag on top
    const m = tower(cu, 30, '', () => {}, 4.2); g.add(m.g);
    box(g, 3.4, 8, 3.4, cu, 0, 34, 0, { metal: 0.5, rough: 0.3 }); for (let y = 30.6; y < 38; y += 1.0) box(g, 3.44, 0.3, 3.44, 0xFFD8A0, 0, y, 0, { glow: 0.7 });
    box(g, 2.4, 5, 2.4, cu, 0, 40.5, 0, { metal: 0.5, rough: 0.3 }); for (let y = 38.6; y < 43; y += 1.0) box(g, 2.44, 0.3, 2.44, 0xFFD8A0, 0, y, 0, { glow: 0.7 });
    box(g, 0.08, 30, 0.08, 0xFFD8A0, 2.11, 15.2, 2.11, { glow: 1.2 }); flag(g, 'ru', -0.6, 43, 0, 2.0, 1.3, 3.4);
    return { g, top: 48.5 }; };
  B.clockGothic = () => { const g = group(); const bk = 0x1E1A22, rd = 0xB81E3A; // a red-and-black gothic clock house (Kurumi style)
    box(g, 3.4, 4.6, 2.8, bk, 0, 2.3, 0); for (const sd of [-1, 1]) { box(g, 1.0, 6.2, 1.0, bk, sd * 1.75, 3.1, 0.9); cone(g, 0.85, 1.8, rd, sd * 1.75, 7.1, 0.9, { seg: 4, ry: Math.PI / 4 }); }
    const r = new THREE.Shape(); r.moveTo(-1.9, 0); r.lineTo(1.9, 0); r.lineTo(0, 2.2); r.closePath(); shape3(g, r, 3.0, rd, 0, 4.6, -1.5);
    const tex = canvasTex(256, 256, (c, w, h) => { c.fillStyle = '#FFF4E0'; c.beginPath(); c.arc(128, 128, 120, 0, 6.28); c.fill(); c.strokeStyle = '#C8A24A'; c.lineWidth = 10; c.stroke(); c.fillStyle = '#1E1A22'; c.font = 'bold 34px Inter'; c.textAlign = 'center'; c.textBaseline = 'middle';
      ['XII', 'III', 'VI', 'IX'].forEach((s, q) => { const a = q * Math.PI / 2 - Math.PI / 2; c.fillText(s, 128 + Math.cos(a) * 88, 128 + Math.sin(a) * 88); }); for (let q = 0; q < 12; q++) { const a = q * Math.PI / 6; c.fillRect(128 + Math.cos(a) * 104 - 3, 128 + Math.sin(a) * 104 - 3, 6, 6); } });
    const cf = new THREE.Mesh(new THREE.CircleGeometry(1.1, 40), new THREE.MeshStandardMaterial({ map: tex, emissive: 0xFFFFFF, emissiveMap: tex, emissiveIntensity: 0.35 })); cf.position.set(0, 3.4, 1.42); g.add(cf);
    tor(g, 1.12, 0.1, 0xC8A24A, 0, 3.4, 1.42, { metal: 0.6 }); const hands = group(); hands.position.set(0, 3.4, 1.47); g.add(hands); box(hands, 0.08, 0.8, 0.04, rd, 0, 0.35, 0); box(hands, 0.08, 0.55, 0.04, bk, 0.18, 0.15, 0, { rz: -1.2 }); spin(hands, -0.8, 'z');
    door(g, 0, 0, 1.41, 0.8, 1.5, rd); for (const sd of [-1, 1]) { win(g, sd * 1.75, 4.2, 1.41, 0.35, 0.6); win(g, sd * 1.75, 2.4, 1.41, 0.35, 0.6); }
    bulbs(g, Array.from({ length: 10 }, (_, q) => [-1.6 + q * 0.36, 4.7, 1.45]), 0.08); for (let q = 0; q < 6; q++) sph(g, 0.17, rd, -1.4 + q * 0.56, 0.2, 1.7, { seg: 8 });
    return { g, top: 8.6 }; };
  B.whale = () => { const g = group(); const bl = 0x3A6FD0; // a blue whale house riding a wave, a fountain from its blowhole
    cyl(g, 2.6, 2.7, 0.25, 0x6FC8F0, 0, 0.12, 0, { seg: 40, rough: 0.2, glow: 0.15 }); for (let q = 0; q < 10; q++) { const a = q / 10 * 6.28; sph(g, 0.35, 0xFFFFFF, Math.cos(a) * 2.4, 0.3, Math.sin(a) * 2.4, { s: [1, 0.5, 1], seg: 8 }); }
    const w = group(); w.position.set(0.3, 2.0, 0); g.add(w); sph(w, 1.75, bl, 0, 0, 0, { s: [1.45, 1, 1], seg: 28 }); sph(w, 1.5, 0xBFE0FF, 0.3, -0.55, 0.45, { s: [1.3, 0.55, 0.85] });
    for (let q = 0; q < 5; q++) box(w, 1.6, 0.05, 0.05, 0x8EB8E8, 0.4, -0.9 + q * 0.12, 1.45 - q * 0.06);
    const tl = group(); tl.position.set(-2.4, 0.4, 0); w.add(tl); flap(tl, 'z', 0.2, 1.6, 0.6); cap(tl, 0.45, 1.0, bl, -0.4, 0.3, 0, { rz: 0.9 }); for (const sd of [-1, 1]) sph(tl, 0.7, bl, -0.95, 0.9, sd * 0.55, { s: [0.5, 0.25, 1.1] });
    sph(w, 0.15, 0x1A1A22, 1.6, 0.35, 1.2, { seg: 8 }); sph(w, 0.05, 0xFFFFFF, 1.65, 0.4, 1.33, { seg: 6 }); tor(w, 0.55, 0.05, 0x1A2A5A, 1.85, -0.2, 0.8, { arc: Math.PI * 0.6, rz: Math.PI * 1.15 });
    for (const sd of [-1, 1]) sph(w, 0.6, bl, 0.6, -0.8, sd * 1.4, { s: [1, 0.25, 0.6] });
    for (let q = 0; q < 6; q++) steam(g, 0.6 + (q % 3 - 1) * 0.2, 3.6, 0, q); cyl(g, 0.1, 0.18, 1.2, 0xBFE8FF, 0.6, 4.1, 0, { glow: 0.6, transparent: 0.7 });
    door(g, 0.4, 0.3, 1.62, 0.6, 1.0, 0x2A4A9A, 0, -0.25); win(g, -0.9, 2.1, 1.55, 0.35, 0.35, -0.2); win(g, 1.4, 2.4, 1.45, 0.35, 0.35, 0.4);
    return { g, top: 5.2 }; };
  { const ap = B.airport; B.airport = () => wrap(ap(), 1.45); }
  Object.assign(B, { _flag: flag, _flagPanel: flagPanel, _FLAGS: FLAGS, _lathe: lathe, _flagTower: flagTower, _wrap: wrap, _flap: flap });
  return B;
}
