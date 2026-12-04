// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 6: the episode-5 town (river, rink, market) grows again: a new outer ring with a second ring road,
// a fir-tree square at the front corner and lights over the road. Only ordered houses: the first is the butter squish
// for @nurai_2905 (third time asking), then in-place rebuilds, then the new ring, back to front.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA6;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;

  const B = { expand: 1, first: 5, custom: 7, cta: 31.5, end: 36.5 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 40 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the map: 66x66; the episode-5 town (56x56) in the middle at offset 5 ----------
  const T5 = DATA.town5;
  const P6 = 5, N5 = T5.N, N = N5 + 2 * P6;
  const O = T5.O + P6, IN = T5.IN; // the episode-4 core, as episode 5 counted it
  const ring = (i, j) => Math.max(O - i, O - j, i - (O + IN - 1), j - (O + IN - 1)); // ep5 rings: 1-2 river, 4 ring road, 7.. new
  const ring6 = (i, j) => Math.max(P6 - i, P6 - j, i - (P6 + N5 - 1), j - (P6 + N5 - 1)); // 1..5 = the new ring
  const inOld = (i, j) => ring6(i, j) <= 0;
  const isWater = (i, j) => { const r = ring(i, j); return r === 1 || r === 2; };
  const ROWS = T5.ROWS.map((r) => r + P6), COLS = T5.COLS.map((c) => c + P6);
  const RR = 4, RR2 = 9; // the episode-5 ring road and the new one
  const onRing = (i, j) => { const r = ring(i, j); return r === RR || r === RR2; };
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i) || onRing(i, j);
  const isBridge = (i, j) => isWater(i, j) && (ROWS.includes(j) || COLS.includes(i));
  const roadAxis = (i, j) => {
    const r = ring(i, j), lo = O - r, hi = O + IN - 1 + r, rg = onRing(i, j);
    const a = ROWS.includes(j) || (rg && (j === lo || j === hi));
    const b = COLS.includes(i) || (rg && (i === lo || i === hi));
    return a && b ? 'x' : a ? 'i' : 'j';
  };
  const sh = (p) => [p[0] + P6, p[1] + P6];
  const decor = Object.fromEntries(Object.entries(T5.decor).map(([k, v]) => [k, sh(v)]));
  const key = (i, j) => i + ',' + j;

  // ---------- the new ring's furniture ----------
  const F = N - 1; // last index
  const props = T5.props.map((p) => ({ ...p, at: sh(p.at) }));
  const used = new Set();
  props.forEach((p) => { for (let a = 0; a < p.w; a++) for (let b = 0; b < p.w; b++) used.add(key(p.at[0] + a, p.at[1] + b)); });
  const put = (kind, i, j, w = 1) => { for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) used.add(key(i + a, j + b)); props.push({ kind, at: [i, j], w }); };
  // the fir-tree square at the front corner: a big fir in lights, snowmen, two stalls, a carousel
  put('bigFir', F - 3, F - 6); put('snowman', F - 1, F - 4); put('snowman', F - 4, F - 1);
  put('stall', F, F - 3); put('stall', F - 3, F); put('carousel', F - 1, 1, 2);
  put('bigFir', 1, P6 + 30); put('bigFir', P6 + 30, 1);
  const arches = T5.arches.map(sh);
  const lo2 = O - RR2, hi2 = O + IN - 1 + RR2;
  for (const c of COLS) { arches.push([c, hi2]); arches.push([c, lo2]); }
  for (const r of ROWS) { arches.push([hi2, r]); arches.push([lo2, r]); }

  const trees = T5.trees.map(sh);
  const LOTR = 2; // new houses stand on the inner kerb of the new ring road
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const r = ring6(i, j);
    if (r < 1 || isRoad(i, j) || used.has(key(i, j))) continue;
    if (r === LOTR) continue;
    if (r === 5 ? U.hash(i, j, 31) > 0.35 : r === 4 ? U.hash(i, j, 31) > 0.7 : U.hash(i, j, 31) > 0.8) trees.push([i, j]);
  }

  // ---------- residents ----------
  const FIRST = ['nurai_2905', 'butterSquish'];
  // plain or old houses rebuilt in place as what the resident asked for
  const INPLACE = [
    ['akmaral15936', 'tower400b'], ['mukhitdinov_ibraxim', 'console5'], ['ameliette_230543', 'gingerMan'], ['islsmserykbay', 'paris'],
    ['kanymzanemilbekova', 'block10'], ['zhaniya_ulan', 'tower1000b'], ['sofi26875', 'breadLoaf'],
  ];
  // the 39 orders waiting since episode 5, then the newest ones
  const NEWS = [
    ['romansplaynet_fan', 'energyCan'], ['_z0ya135_', 'pointe'], ['atyrkulongarova', 'tower100000'], ['tmg_marina', 'whiteBlackRoof'],
    ['fhjs795', 'tower10000b'], ['jaxioffical', 'stadium7'], ['aip8339', 'kaaba'], ['yawixm', 'firTurquoise'],
    ['vikatedeeva2011', 'stoneTower'], ['viktoriiak_2202', 'f1car'], ['biboshka71', 'soccerBall'], ['tyty57304', 'mushroom'],
    ['b.i.k.t.o.r', 'muscleCar'], ['altynbekaisana_', 'swampHouse'], ['_sherniyz_iskenderov_12_', 'shawarmaHeart'], ['nuraimiraskyzy', 'diamond15'],
    ['___olivia___eva___fl_', 'catGreyOlivia'], ['egor44395', 'car3'], ['amisha_ahatova', 'washer'], ['el1str0k', 'heartKitty'],
    ['inkar_sigma', 'phone'], ['ivan944919', 'candyVan'], ['kussemissov', 'kitten'], ['dana670963', 'tower1000c'],
    ['assemgul979', 'bananaBow'], ['iana56356', 'castleYellow'], ['adelina46022', 'mecca'], ['ilovenastya186', 'reindeer'],
    ['mehrimah4579', 'chickFreckles'], ['arina_sport.dream', 'cake'], ['kuranbaeva.sumaya', 'tower100b'], ['dimid344', 'chickSmall'],
    ['zlata_kovalova_2016', 'lollipop'], ['natashik_colorist', 'darkFortress'], ['d94472706', 'grocery'], ['vladislavdomshinminecrft', 'burj'],
    ['demidova_naste4ka', 'snowyWhite'], ['biruza08', 'nugget'], ['mederovhan', 'chickenBucket'],
    ['bekayyyym14', 'smileyCool'], ['elaman_champion', 'footballField'], ['eldar_radoff', 'wizardCastle'],
  ];
  const old = T5.houses.map((h) => ({ ...h, lot: sh(h.lot), kind: 'old', t: -1, light: -1 }));
  const byName = Object.fromEntries(old.map((h) => [h.name, h]));
  const taken = new Set(old.map((h) => key(...h.lot)));
  // the first house: right at the fir-tree square
  const firstLot = [F - 3, F - 3];
  taken.add(key(...firstLot));
  { const ti = trees.findIndex(([i, j]) => i === firstLot[0] && j === firstLot[1]); if (ti >= 0) trees.splice(ti, 1); }

  const inplace = INPLACE.map(([n, style]) => { const h = byName['@' + n]; if (!h) throw new Error('not in town: ' + n); return { name: h.name, style, lot: h.lot, old: h }; });
  const path = []; { let cur = firstLot; const left = inplace.slice(); while (left.length) { let bi = 0, bd = 1e9; left.forEach((h, q) => { const d = Math.hypot(h.lot[0] - cur[0], h.lot[1] - cur[1]); if (d < bd) { bd = d; bi = q; } }); const h = left.splice(bi, 1)[0]; path.push(h); cur = h.lot; } }

  // new ring lots: the inner kerb of the two front edges, every other tile, clear of the crossing streets
  const lotOK = (i, j) => !isRoad(i, j) && !used.has(key(i, j)) && !taken.has(key(i, j));
  const LOTI = P6 + N5 - 1 + LOTR;
  const edgeLots = (fix) => { const L = []; for (let s = F - 7; s > P6; s--) { const [ii, jj] = fix === 'i' ? [LOTI, s] : [s, LOTI]; if (!lotOK(ii, jj)) continue; if (L.length && Math.abs(L[L.length - 1][fix === 'i' ? 1 : 0] - s) < 2) continue; L.push([ii, jj]); } return L; };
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
    cta, end: T(B.end), firstTitle: 'Сквиш-домик!',
    vo: [{ file: 'voice/ep6-intro.wav', t: 0.35 }, { file: 'voice/ep6-mid.wav', t: tCustom0 - 1.6 }, { file: 'voice/ep6-cta.wav', t: cta }],
    intro: [0.45, 1.75, 6.25, 8.35, 10.2], midCap: tCustom0 - 1.5, pognali: tCustom0 + 1.6,
    cap1: cta + 0.2, cap2: cta + 1.5, cap2b: cta + 2.6, cap2c: cta + 4.0, cap3: cta + 5.2, menu: [],
  };
  const markers = { expand: ev.expand, first: ev.chick, custom: tCustom0, cta };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, N5, P6, O, O3: IN, IN, ROWS, COLS, ring, ring6, inOld, isRoad, isWater, isBridge, roadAxis, decor, trees, props, arches, ev, markers, towerH: T5.towerH, preview: false };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
