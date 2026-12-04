// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 7 (595 followers): the episode-6 town grows by one more ring with a third ring road.
// Only ordered houses: the first is a Burj Khalifa wound in garlands, then in-place rebuilds, then the new ring.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA7;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;

  const B = { expand: 1, first: 5, custom: 7, cta: 35.5, end: 40.5 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 48 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the map: 76x76; the episode-6 town (66x66) in the middle at offset 5 ----------
  const T6 = DATA.town6;
  const P7 = 5, N6 = T6.N, N = N6 + 2 * P7;
  const O = T6.O + P7, IN = T6.IN; // the episode-4 core
  const ring = (i, j) => Math.max(O - i, O - j, i - (O + IN - 1), j - (O + IN - 1)); // 1-2 river, 4/9/14 ring roads
  const ringNew = (i, j) => Math.max(P7 - i, P7 - j, i - (P7 + N6 - 1), j - (P7 + N6 - 1)); // 1..5 = the new ring
  const inOld = (i, j) => ringNew(i, j) <= 0;
  const isWater = (i, j) => { const r = ring(i, j); return r === 1 || r === 2; };
  const ROWS = T6.ROWS.map((r) => r + P7), COLS = T6.COLS.map((c) => c + P7);
  const RINGS = [4, 9, 14];
  const onRing = (i, j) => RINGS.includes(ring(i, j));
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i) || onRing(i, j);
  const isBridge = (i, j) => isWater(i, j) && (ROWS.includes(j) || COLS.includes(i));
  const roadAxis = (i, j) => {
    const r = ring(i, j), lo = O - r, hi = O + IN - 1 + r, rg = onRing(i, j);
    const a = ROWS.includes(j) || (rg && (j === lo || j === hi));
    const b = COLS.includes(i) || (rg && (i === lo || i === hi));
    return a && b ? 'x' : a ? 'i' : 'j';
  };
  const sh = (p) => [p[0] + P7, p[1] + P7];
  const decor = Object.fromEntries(Object.entries(T6.decor).map(([k, v]) => [k, sh(v)]));
  const key = (i, j) => i + ',' + j;

  // ---------- the new ring's furniture ----------
  const F = N - 1; // last index
  const props = T6.props.map((p) => ({ ...p, at: sh(p.at) }));
  const used = new Set();
  props.forEach((p) => { for (let a = 0; a < p.w; a++) for (let b = 0; b < p.w; b++) used.add(key(p.at[0] + a, p.at[1] + b)); });
  const put = (kind, i, j, w = 1) => { for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) used.add(key(i + a, j + b)); props.push({ kind, at: [i, j], w }); };
  // the new front corner: a festive square with a big fir, snowmen, stalls and a carousel; firs at the side corners
  put('bigFir', F - 4, F - 7); put('snowman', F - 1, F - 5); put('snowman', F - 5, F - 1);
  put('stall', F, F - 4); put('stall', F - 4, F); put('carousel', F - 1, 1, 2); put('carousel', 1, F - 1, 2);
  put('bigFir', 1, P7 + 34); put('bigFir', P7 + 34, 1); put('bigFir', 1, 1);
  const arches = T6.arches.map(sh);
  const lo3 = O - 14, hi3 = O + IN - 1 + 14;
  for (const c of COLS) { arches.push([c, hi3]); arches.push([c, lo3]); }
  for (const r of ROWS) { arches.push([hi3, r]); arches.push([lo3, r]); }

  const trees = T6.trees.map(sh);
  const LOTR = 2; // new houses stand between the new ring road and the edge
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const r = ringNew(i, j);
    if (r < 1 || isRoad(i, j) || used.has(key(i, j))) continue;
    if (r === LOTR) continue;
    if (r === 5 ? U.hash(i, j, 37) > 0.35 : r === 4 ? U.hash(i, j, 37) > 0.7 : U.hash(i, j, 37) > 0.8) trees.push([i, j]);
  }

  // ---------- residents ----------
  const FIRST = ['lmknjbhvgcfxdzsap0o9i8u7y6t5r4', 'burjLights'];
  // plain or old houses rebuilt in place as what the resident asked for
  const INPLACE = [
    ['dilbarchon_karimova', 'parisNight'], ['niyazz.25', 'office200'], ['davletovak95', 'chocoHouse'],
    ['inzhila373', 'terem'], ['maryam301014', 'axolotl'], ['aliia75369', 'kaaba'], ['kseniia._konstantinovna', 'maltipoo'], ['sheremetovaarina', 'ninjaRamen'],
  ];
  // too tall to rebuild in the middle of town (it would hide the neighbours): the old house goes, the new one stands on the new ring
  const MOVED = ['zhenia_ultra_molnia'];
  const NEWS = [
    ['zhenia_ultra_molnia', 'tower99999'], ['zuzu_lur_', 'knightHelmet'], ['ziuzia501', 'sunHouse'], ['a.g.a.t.a_i', 'gingerIcing'], ['aidin77819', 'house67'],
    ['milswgger', 'fridge'], ['muhammad6396088', 'firHouse'], ['nead3_kvatina', 'turtle'], ['_waraf77', 'cr7Cup'],
    ['vika.19279', 'playButton'], ['anarkulov_assss2014', 'blueAlien'], ['theodoros_strdis', 'ghost'], ['arzu.mustafayeva.2027', 'blackCat'],
    ['koketai6', 'bigMosque'], ['alinakabes', 'yakutTower'], ['alfi_a_2019', 'prettyA'], ['aidemi5650', 'mecca'],
    ['asan68772', 'kickHouse'], ['aikominko_2013', 'flower'], ['xrwdvc.717', 'presidential'], ['tochka_evgen', 'choron'],
    ['zharnevich', 'leopardCat'], ['sumaia17675', 'kingdom'], ['ler.x_2015', 'mandarin'], ['zhenia76603', 'moto'],
    ['asylym1777', 'prettyB'], ['mxamjr', 'giantFir'], ['nurmuhammad44307', 'cloudCastle'], ['maryanna.like', 'dedMorozRed'],
    ['zhanelgimnastka', 'dedMoroz100'], ['serktes', 'towerHuge'], ['su124794', 'chocoTower'],
    ['chipunianian', 'calicoCat'], ['luna.griffindor', 'tower400c'], ['good80100', 'princess'], ['ayala_judoka', 'pryanik'],
    ['alen_kurghinyan', 'paris'], ['vishka_show', 'prettyC'], ['pol_ik67', 'hamsterSandwich'], ['patimat96916', 'tower1e8'],
    ['fatimka8012', 'tower700'], ['daniiyshka', 'iceRink'],
    ['manasovnaaasss', 'xmasHouse'], ['salamandrikss', 'salamander'], ['aisha_moon56', 'firSnowy'], ['bielkinasofiia', 'bubble'],
    ['oleksandra14_photo', 'glassStar'], ['hojahmetov_', 'quranBook'], ['bini48967', 'loveHotel12'],
  ];
  const old = T6.houses.map((h) => ({ ...h, lot: sh(h.lot), kind: 'old', t: -1, light: -1 }));
  const byName = Object.fromEntries(old.map((h) => [h.name, h]));
  const taken = new Set(old.map((h) => key(...h.lot)));
  // the first house: right at the fir-tree square
  const firstLot = [F - 4, F - 4];
  taken.add(key(...firstLot));
  { const ti = trees.findIndex(([i, j]) => i === firstLot[0] && j === firstLot[1]); if (ti >= 0) trees.splice(ti, 1); }

  const inplace = INPLACE.map(([n, style]) => { const h = byName['@' + n]; if (!h) throw new Error('not in town: ' + n); return { name: h.name, style, lot: h.lot, old: h }; });
  const path = []; { let cur = firstLot; const left = inplace.slice(); while (left.length) { let bi = 0, bd = 1e9; left.forEach((h, q) => { const d = Math.hypot(h.lot[0] - cur[0], h.lot[1] - cur[1]); if (d < bd) { bd = d; bi = q; } }); const h = left.splice(bi, 1)[0]; path.push(h); cur = h.lot; } }

  // new ring lots: the inner kerb of the two front edges, every other tile, clear of the crossing streets
  const lotOK = (i, j) => !isRoad(i, j) && !used.has(key(i, j)) && !taken.has(key(i, j));
  const LOTI = P7 + N6 - 1 + LOTR;
  const edgeLots = (fix) => { const L = []; for (let s = F - 8; s > P7; s--) { const [ii, jj] = fix === 'i' ? [LOTI, s] : [s, LOTI]; if (!lotOK(ii, jj)) continue; if (L.length && Math.abs(L[L.length - 1][fix === 'i' ? 1 : 0] - s) < 2) continue; L.push([ii, jj]); } return L; };
  const half = Math.ceil(NEWS.length / 2);
  const A = edgeLots('i').slice(0, half).reverse(), Bl = edgeLots('j').slice(0, NEWS.length - half).reverse(); // back to front
  if (A.length + Bl.length < NEWS.length) throw new Error('out of lots');
  const lots = [...A, ...Bl];
  const fresh = NEWS.map(([n, style], q) => ({ name: '@' + n, style, lot: lots[q] }));
  for (const h of fresh) { taken.add(key(...h.lot)); const ti = trees.findIndex(([i, j]) => i === h.lot[0] && j === h.lot[1]); if (ti >= 0) trees.splice(ti, 1); }

  const STEP = 2 * BEAT; // every ordered house gets two beats on screen
  const tCustom0 = T(B.custom);
  const order = [...path, ...fresh];
  const custom = order.map((h, k) => ({ name: h.name, style: h.style, kind: 'custom', lot: h.lot, t: tCustom0 + k * STEP, light: tCustom0 + k * STEP + BEAT * 0.5 }));
  path.forEach((h, k) => { if (h.old) h.old.until = custom[k].t - 0.3; });
  custom.forEach((h) => { if (MOVED.includes(h.name.slice(1)) && byName[h.name]) byName[h.name].until = h.t - 0.3; });
  const houses = [
    ...old,
    { name: '@' + FIRST[0], style: FIRST[1], kind: 'chick', lot: firstLot, t: T(B.first), light: T(B.first) + BEAT },
    ...custom,
  ];
  const lastCustom = custom[custom.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = custom.map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, plain0: DURATION + 10, lastPlain: DURATION + 10, lastCustom,
    cta, end: T(B.end), firstTitle: 'Бурдж в гирляндах!',
    vo: [{ file: 'voice/ep7-intro.wav', t: 0.35 }, { file: 'voice/ep7-mid.wav', t: tCustom0 - 1.68 }, { file: 'voice/ep7-cta.wav', t: cta }],
    intro: [0.35, 1.45, 4.05, 6.0, 8.0], midCap: tCustom0 - 1.6, pognali: tCustom0 - 1.6 + 1.85,
    cap1: cta + 0.15, cap2: cta + 1.5, cap2b: cta + 2.55, cap2c: cta + 4.2, cap3: cta + 5.3, menu: [],
  };
  const markers = { expand: ev.expand, first: ev.chick, custom: tCustom0, cta };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, N6, P7, O, O3: IN, IN, ROWS, COLS, RINGS, ring, ringNew, inOld, isRoad, isWater, isBridge, roadAxis, decor, trees, props, arches, ev, markers, towerH: T6.towerH, preview: false };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
