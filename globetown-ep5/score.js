// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 5 (layout preview): the episode-4 town becomes an island in a frozen river; bridges lead to a
// new ring district with an ice rink, a Christmas market, light arches over the streets and fir trees in garlands.
// The first new house is the gingerbread house for @elmira_petrosyan_2509.
(function () {
  const node = typeof require !== 'undefined';
  const U = node ? require('./engine/util') : globalThis.U;
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const DATA = node ? require('./data.js') : globalThis.DATA5;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30;
  const FORMAT = U.pickFormat('9:16');
  const [W, H] = U.formatSize(FORMAT);
  const SAFE = U.safeArea(W, H);
  const WIDE = W / H > 1.2;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;

  const B = { expand: 1, first: 6, custom: 8.5, cta: 33.25, end: 37.25 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 40 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the map: 56x56; the episode-4 town (44x44) in the middle at offset 6 ----------
  const T4 = DATA.town4;
  const O = 6, IN = T4.N, N = IN + 2 * O;
  const ring = (i, j) => Math.max(O - i, O - j, i - (O + IN - 1), j - (O + IN - 1)); // 0 or less = the old town
  const inOld = (i, j) => ring(i, j) <= 0;
  const isWater = (i, j) => { const r = ring(i, j); return r === 1 || r === 2; }; // the frozen river around the old town
  const ROWS = T4.ROWS.map((r) => r + O), COLS = T4.COLS.map((c) => c + O); // the old streets, carried over the bridges
  const RR = 4; // the new ring road
  const onRing = (i, j) => ring(i, j) === RR;
  const isRoad = (i, j) => ROWS.includes(j) || COLS.includes(i) || onRing(i, j);
  const isBridge = (i, j) => isWater(i, j) && (ROWS.includes(j) || COLS.includes(i));
  // which way a road tile runs: 'i' (along i), 'j' (along j) or 'x' (a crossing)
  const roadAxis = (i, j) => {
    const a = ROWS.includes(j) || (onRing(i, j) && (j === O - RR || j === O + IN - 1 + RR));
    const b = COLS.includes(i) || (onRing(i, j) && (i === O - RR || i === O + IN - 1 + RR));
    return a && b ? 'x' : a ? 'i' : 'j';
  };
  const sh = (p) => [p[0] + O, p[1] + O];
  const decor = Object.fromEntries(Object.entries(T4.decor).map(([k, v]) => [k, sh(v)]));
  const key = (i, j) => i + ',' + j;

  // ---------- the new district's furniture ----------
  const E = O + IN - 1; // last old index
  const props = [];
  const used = new Set();
  const put = (kind, i, j, w = 1) => { for (let a = 0; a < w; a++) for (let b = 0; b < w; b++) used.add(key(i + a, j + b)); props.push({ kind, at: [i, j], w }); };
  // front (high i, high j) is what the camera sees best: the rink, the market and the big fir go there
  put('rink', E + 5, E - 14, 2);
  for (let q = 0; q < 4; q++) put('stall', E + 5 - 0 + (q % 2), E - 22 + Math.floor(q / 2) * 2 - q % 2 * 0);
  put('bigFir', E - 12, E + 5); put('bigFir', E + 5, E - 4); put('bigFir', O - 6, O + 20); put('bigFir', O + 22, O - 6);
  put('snowman', E + 6, E - 9); put('snowman', E - 18, E + 6); put('snowman', O - 5, E - 6);
  put('carousel', E - 26, E + 5, 2);
  // light arches over the ring road and at the bridge heads
  const arches = [];
  for (const c of COLS) { arches.push([c, E + RR]); arches.push([c, O - RR]); }
  for (const r of ROWS) { arches.push([E + RR, r]); arches.push([O - RR, r]); }

  const trees = T4.trees.map(sh);
  for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
    const r = ring(i, j);
    if (r < 3 || isRoad(i, j) || used.has(key(i, j))) continue;
    if (r === 6 ? U.hash(i, j, 29) > 0.45 : U.hash(i, j, 29) > 0.86) trees.push([i, j]);
  }

  // ---------- residents ----------
  const FIRST = '@elmira_petrosyan_2509';
  // houses that stay where they are but are rebuilt as what the resident asked for (plain -> ordered, or a new wish)
  const INPLACE = [
    ['kopshevaiaiana', 'tower400'], ['vaska.svetsova', 'catCream'], ['mhstw_small', 'tower100fire'], ['baryshismail', 'tower200'],
    ['monn_m.me', 'catBlack'], ['__kharebov__', 'computer'], ['eliona346', 'laptop'], ['972.batirov', 'jeep'],
    ['veronika_kochem', 'catGreyScarf'], ['dzhuliaia1', 'catYellow'], ['delia_offical_', 'giantSnowman'], ['niyazz.25', 'office100'],
    ['zamirbekovbaiaman69', 'mosque'], ['susanna14771', 'dedMorozBlue'], ['sardorovna_977', 'prettyPeach'], ['2013gulish_', 'prettyBlueStar'],
    ['axmeb.2817632', 'prettyTurret'], ['s_ansaarr', 'jersey7'], ['zhenia_ultra_molnia', 'pineapple'], ['mdsters_prvt', 'tallest'],
    ['pol_ik67', 'fawnGarland'], ['lanaranoctis', 'tower10000'],
  ];
  const NEXTTO = [['raya.030205', 'castlePink2', '@shax.lumi']]; // "a pink castle next to the pink castle"
  const NEWS = [
    ['poooliiinaaaa', 'prettyLilac'], ['aliia75369', 'prettyMint'], ['vladimir.belkinn', 'prettyChalet'], ['shackshukaa', 'chocolate'],
    ['_alice.em', 'stable'], ['ka.mousik_7631', 'teddyBrown'], ['xx.krax', 'colossalTitan'], ['percommus', 'catGreyBell'],
    ['parkhamisei_', 'kittyBow'], ['rubynhik.ua', 'spiderTower'], ['urustenbekov_12', 'yurt'], ['yasidzh', 'flagKG'],
    ['seitmuratoveraly', 'capybara'], ['yasmins_2015', 'cucumber'], ['krausdara', 'shashlik'], ['maison.ksu', 'spongePineapple'],
    ['mr_sn0ke', 'shawarma'], ['ada64123', 'bigFirHouse'], ['alina859212', 'castleBlue'], ['veroniia20', 'horse'],
    ['and_rey6267', 'tower100orange'], ['na_diia6526', 'firCosy'], ['__viki.14__', 'polarBear'], ['amin110515', 'pineappleB'],
    ['nanami68817', 'snowmanCute'], ['uulcha210', 'terem'],
  ];
  const old = T4.houses.filter((h) => h.name !== FIRST).map((h) => ({ ...h, lot: sh(h.lot), t: -1, light: -1 }));
  const byName = Object.fromEntries(old.map((h) => [h.name, h]));
  const treeSet = new Set(trees.map(([i, j]) => key(i, j)));
  const taken = new Set(old.map((h) => key(...h.lot)));
  const near = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1], [1, -1], [-1, 1]].some(([a, b]) => taken.has(key(i + a, j + b)));
  const byRoad = (i, j) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => isRoad(i + a, j + b) && !isWater(i + a, j + b));
  const free = (i, j) => ring(i, j) >= 3 && i < N - 1 && j < N - 1 && i > 0 && j > 0 && !isRoad(i, j) && !used.has(key(i, j)) && !treeSet.has(key(i, j)) && !taken.has(key(i, j)) && !near(i, j) && byRoad(i, j);
  // the first house: on the front side, right across the bridge from the old town's centre
  const firstLot = (() => { let best = null, bd = 1e9; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free(i, j)) { const d = Math.hypot(i - (E + 3), j - (E + 3)) + Math.abs(i - j) * 0.6; if (d < bd) { bd = d; best = [i, j]; } } return best; })();
  taken.add(key(...firstLot));

  // in-place rebuilds, visited along a short path so the camera hops between neighbours
  const inplace = INPLACE.map(([n, style]) => { const h = byName['@' + n]; if (!h) throw new Error('not in town: ' + n); return { name: h.name, style, lot: h.lot, old: h }; });
  for (const [n, style, nb] of NEXTTO) { // the nearest open tile beside the neighbour's house (a tree there makes room)
    const o = byName[nb]; let best = null, bd = 1e9;
    for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) { const i = o.lot[0] + a, j = o.lot[1] + b; if ((!a && !b) || isRoad(i, j) || taken.has(key(i, j)) || Object.values(decor).some(([p, q]) => p === i && q === j)) continue; const d = Math.hypot(a, b) - (b > 0 || a > 0 ? 0.3 : 0); if (d < bd) { bd = d; best = [i, j]; } }
    { const i = o.lot[0] - 1, j = o.lot[1]; if (!isRoad(i, j) && !taken.has(key(i, j))) best = [i, j]; } // right beside it, clear of the giant snowman in front
    const ti = trees.findIndex(([i, j]) => i === best[0] && j === best[1]); if (ti >= 0) trees.splice(ti, 1);
    taken.add(key(...best)); inplace.push({ name: '@' + n, style, lot: best });
  }
  const path = []; { let cur = firstLot; const left = inplace.slice(); while (left.length) { let bi = 0, bd = 1e9; left.forEach((h, q) => { const d = Math.hypot(h.lot[0] - cur[0], h.lot[1] - cur[1]); if (d < bd) { bd = d; bi = q; } }); const h = left.splice(bi, 1)[0]; path.push(h); cur = h.lot; } }
  // new residents: each on the nearest free kerb lot from the previous one, starting beside the first house
  const fresh = []; { let cur = firstLot; for (const [n, style] of NEWS) { let best = null, bd = 1e9; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) if (free(i, j)) { const d = Math.hypot(i - cur[0], j - cur[1]) + (i + j < cur[0] + cur[1] - 6 ? 3 : 0); if (d < bd) { bd = d; best = [i, j]; } } if (!best) throw new Error('out of lots'); taken.add(key(...best)); fresh.push({ name: '@' + n, style, lot: best }); cur = best; } }
  { const lotsBack = fresh.map((h) => h.lot).sort((a, b) => a[0] + a[1] - b[0] - b[1] || b[0] - a[0]); fresh.forEach((h, q) => { h.lot = lotsBack[q]; }); } // built back to front: nobody hides behind an earlier house

  const STEP = 2 * BEAT; // every ordered house gets two beats on screen
  const tCustom0 = T(B.custom);
  const order = [...path, ...fresh];
  const custom = order.map((h, k) => ({ name: h.name, style: h.style, kind: 'custom', lot: h.lot, t: tCustom0 + k * STEP, light: tCustom0 + k * STEP + BEAT * 0.5 }));
  path.forEach((h, k) => { if (h.old) h.old.until = custom[k].t - 0.3; }); // the old house puffs away just before the new one lands
  const houses = [
    ...old,
    { name: FIRST, style: 'gingerBrown', kind: 'chick', lot: firstLot, t: T(B.first), light: T(B.first) + BEAT },
    ...custom,
  ];
  const lastCustom = custom[custom.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = custom.map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, plain0: DURATION + 10, lastPlain: DURATION + 10, lastCustom,
    cta, end: T(B.end), firstTitle: 'Пряничный домик!',
    vo: [{ file: 'voice/ep5-intro.wav', t: 0.35 }, { file: 'voice/ep5-mid.wav', t: tCustom0 - 2.4 }, { file: 'voice/ep5-cta.wav', t: cta }],
    intro: [0.9, 2.3, 4.4, 6.2, 9.0], midCap: tCustom0 - 2.2, pognali: tCustom0 - 1.0,
    cap1: cta + 0.2, cap2: cta + 1.9, cap2b: cta + 2.9, cap2c: cta + 5.2, cap3: cta + 6.6, menu: [],
  };
  const markers = { expand: ev.expand, first: ev.chick, custom: tCustom0, cta };
  const SCORE = { FPS, FORMAT, W, H, SAFE, WIDE, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, N, O, O3: IN, IN, ROWS, COLS, ring, inOld, isRoad, isWater, isBridge, roadAxis, decor, trees, props, arches, ev, markers, towerH: T4.towerH, preview: false };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
