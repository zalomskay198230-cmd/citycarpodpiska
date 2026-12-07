// THE SCORE — single source of truth for music AND picture.
// Globetown, cloud city series 2 (folder history: episode 9 was series 1): the new city on the clouds (the poll's choice). 50 houses: @xweizy_'s bread first (she was
// promised "the very first"), then every house from episode 6 (that episode never went out), then the two earliest new
// orders. The rest of the new orders go to episode 10. The city is a real one: streets, cars, people, a square, shops.
(function () {
  const node = typeof require !== 'undefined';
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30, W = 720, H = 1280;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;
  const B = { expand: 1, first: 5, custom: 8, cta: 34, end: 42 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 50 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- the city plan ----------
  // streets every 16 units (x, z = ±8, ±24), a ring road at radius 44..47, the island's cloud rim out to 52.
  // Every block is 13 x 13 with a sidewalk round a lawn; a lawn holds four 5.5 x 5.5 lots.
  const P = 16, ROAD = 3, RIN = 44, ROUT = 47, RISL = 53;
  const CENT = [-32, -16, 0, 16, 32];
  const lots = [];
  for (const cx of CENT) for (const cz of CENT) {
    if (cx === 0 && cz === 0) continue; // the central square
    for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
      const x = cx + sx * 2.85, z = cz + sz * 2.85;
      const far = Math.hypot(Math.abs(x) + 2.75, Math.abs(z) + 2.75);
      if (far > RIN - 1.2) continue;
      // a house faces a street: +z if the block's south street is on its side, else +x, else whichever side is outward
      const face = sz > 0 ? 'z' : sx > 0 ? 'x' : (Math.abs(cz) >= Math.abs(cx) ? 'z' : 'x');
      lots.push({ x, z, face, block: [cx, cz] });
    }
  }

  // ---------- residents ----------
  const FIRST1 = ['xweizy_', 'whiteBread'];
  // everyone from episode 6 (it never went out), in the order they asked; then the two earliest new orders
  const ORDERS = [
    ['nurai_2905', 'butterSquish'], ['zhaniya_ulan', 'tower1000b'], ['sofi26875', 'breadLoaf'], ['mukhitdinov_ibraxim', 'console5'],
    ['akmaral15936', 'tower400b'], ['kanymzanemilbekova', 'block10'], ['ameliette_230543', 'gingerMan'], ['islsmserykbay', 'paris'],
    ['romansplaynet_fan', 'energyCan'], ['_z0ya135_', 'pointe'], ['atyrkulongarova', 'tower100000'], ['tmg_marina', 'whiteBlackRoof'],
    ['fhjs795', 'tower10000b'], ['jaxioffical', 'stadium7'], ['aip8339', 'kaaba'], ['yawixm', 'firTurquoise'],
    ['vikatedeeva2011', 'stoneTower'], ['viktoriiak_2202', 'f1car'], ['biboshka71', 'soccerBall'], ['tyty57304', 'mushroom'],
    ['b.i.k.t.o.r', 'muscleCar'], ['altynbekaisana_', 'swampHouse'], ['_sherniyz_iskenderov_12_', 'shawarmaHeart'], ['nuraimiraskyzy', 'diamond15'],
    ['___olivia___eva___fl_', 'catGrey'], ['egor44395', 'car3'], ['amisha_ahatova', 'washer'], ['el1str0k', 'heartKitty'],
    ['inkar_sigma', 'phone'], ['ivan944919', 'candyVan'], ['kussemissov', 'kitten'], ['dana670963', 'tower1000c'],
    ['iana56356', 'castleYellow'], ['adelina46022', 'mecca'], ['ilovenastya186', 'reindeer'], ['mehrimah4579', 'chickFreckles'],
    ['arina_sport.dream', 'cupcake'], ['kuranbaeva.sumaya', 'tower100b'], ['dimid344', 'chickEgg'], ['zlata_kovalova_2016', 'candyCane'],
    ['natashik_colorist', 'darkFortress'], ['d94472706', 'grocery'], ['vladislavdomshinminecrft', 'needle'], ['biruza08', 'nugget'],
    ['mederovhan', 'chickenBucket'], ['elaman_champion', 'footballField'], ['bekayyyym14', 'earth'],
    ['amiko.7488', 'quran'], ['nnchagyl', 'cocoa'],
  ];
  const TALL = { tower100000: 46, needle: 58, tower10000b: 36, tower1000b: 28, tower1000c: 28, tower400b: 20, tower100b: 14, diamond15: 13, paris: 16 };

  // the first house: on the square's south-east corner, right in front of the camera
  const lotKey = (l) => l.x.toFixed(2) + ',' + l.z.toFixed(2);
  const byDist = lots.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const firstLot = byDist.find((l) => l.x > 0 && l.z > 0 && l.face === 'z') || byDist[0];
  const free = byDist.filter((l) => l !== firstLot);
  // civic buildings and parks are spread through the city first: every fourth lot of the inner city
  const CIVIC = ['school', 'cinema', 'cafe', 'hospital', 'bakery', 'fire', 'shop', 'library', 'post', 'rink', 'playground', 'police'];
  const civic = [];
  { const inner = free.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC.length)]; civic.push({ ...l, kind: CIVIC[q] }); } }
  const civicSet = new Set(civic.map(lotKey));
  let houseLots = free.filter((l) => !civicSet.has(lotKey(l))).slice(0, ORDERS.length);
  // tall towers go to the north-west lots (farthest from the camera) so they never hide a neighbour
  const tallOrders = ORDERS.filter(([, s]) => TALL[s]).sort((a, b) => TALL[b[1]] - TALL[a[1]]);
  const nw = houseLots.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  const assigned = new Map();
  tallOrders.forEach((o, q) => assigned.set(o, nw[q]));
  const left = houseLots.filter((l) => ![...assigned.values()].includes(l));
  ORDERS.filter((o) => !assigned.has(o)).forEach((o, q) => assigned.set(o, left[q]));
  const parks = free.filter((l) => !civicSet.has(lotKey(l)) && ![...assigned.values()].includes(l));

  // ---------- series 1 houses: they stand on the main island from the start ----------
  const old = [{ name: '@' + FIRST1[0], style: FIRST1[1], lot: firstLot }, ...ORDERS.map((o) => ({ name: '@' + o[0], style: o[1], lot: assigned.get(o) }))];
  old.forEach((h) => { h.lot = { ...h.lot, isl: 0 }; });

  // ---------- series 2: the fairy on the main square, then a new island district east of the city ----------
  const ISL2 = { x: 128, z: -24 };
  const FIRST = ['darlingdarya_', 'fairy'];
  const fairyLot = { x: 0, z: 1.6, face: 'z', isl: 0, block: [0, 0] };
  const ORDERS2 = [
    ['mango_sop', 'kaabaBig'], ['asanbekov.ariet7', 'arena'], ['rinochka1110', 'catWhite'], ['manasovnaaasss', 'cheese'],
    ['karima50667', 'flameGold'], ['novoselova0_0', 'budgie'], ['niyazz.25', 'skyCastle'], ['drozdov____robert', 'firGiant'],
    ['t_azel_12', 'sun'], ['alen_kurghinyan', 'eiffelGold'], ['yevusicc', 'shell'], ['davletovak95', 'flameRed'],
    ['diana_sarbayeva', 'magicSchool'], ['akylaika26062016', 'crescent'], ['dovud_bek000', 'tram'], ['amina_130715', 'candyBig'],
    ['azriiiks', 'paris'], ['vladimir.belkinn', 'treeSlide'], ['marinina__maya', 'tower1000m'], ['shinnikita2024', 'soccerBall'],
    ['ailinoo163', 'flowerMonster'], ['alisamazalevskaia', 'magicSchool2'], ['matvey_chu_', 'hyena'], ['jasminka68ya', 'block10b'],
    ['iuliiatarasova2013', 'cheetah'], ['zhenia_ultra_molnia', 'airport'], ['kamila.tffamily', 'gingerBig'], ['anita_anna01', 'prettyA'],
    ['jasmine_car_', 'prettyB'], ['dilbarchon_karimova', 'heartLights'], ['assemgul979', 'alienBlue'],
    ['uulcha210', 'rainbowHouse'], ['veroniia20', 'horseBlack'], ['shakush_04', 'santa'], ['lanaranoctis', 'dreamCats'],
    ['aruuke11485', 'tower67'], ['eveline57892', 'ogre'], ['lera_chibirova', 'trophy'], ['aidarmscd', 'towerKG'],
    ['kopshevaiaiana', 'towerBY'], ['velvetrose_2011', 'gift'], ['diggg700', 'catScarf'], ['mhstw_small', 'phoneTall'],
    ['barktavasovachynarkul', 'alaska'], ['maram219915', 'panda'], ['geo_krii', 'mercury'], ['tamara__araratovna', 'clockGothic'],
    ['sardorovna_977', 'towerUZ'], ['aizere_0401', 'whale'],
  ];
  const TALL2 = { mercury: 44, towerUZ: 36, towerKG: 30, tower1000m: 28, eiffelGold: 27, towerBY: 26, tower67: 22, treeSlide: 22, phoneTall: 18, paris: 16, firGiant: 14 };
  const lots2 = lots.map((l) => ({ ...l, isl: 1 }));
  const byD2 = lots2.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC2 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library'];
  const civic2 = []; { const inner = byD2.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC2.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC2.length)]; civic2.push({ ...l, kind: CIVIC2[q] }); } }
  const c2 = new Set(civic2.map(lotKey));
  const hl2 = byD2.filter((l) => !c2.has(lotKey(l))).slice(0, ORDERS2.length);
  const as2 = new Map();
  const nw2 = hl2.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS2.filter(([, s]) => TALL2[s]).sort((a, b) => TALL2[b[1]] - TALL2[a[1]]).forEach((o, q) => as2.set(o, nw2[q]));
  const left2 = hl2.filter((l) => ![...as2.values()].includes(l));
  ORDERS2.filter((o) => !as2.has(o)).forEach((o, q) => as2.set(o, left2[q]));
  const parks2 = byD2.filter((l) => !c2.has(lotKey(l)) && ![...as2.values()].includes(l));

  // the visiting order: block by block in a serpentine from the back (north) row to the front, so the camera glides short hops
  const todo = ORDERS2.map((o) => ({ name: '@' + o[0], style: o[1], lot: as2.get(o) }));
  const bz = [...new Set(todo.map((h) => h.lot.block[1]))].sort((a, b) => a - b);
  const path = [];
  bz.forEach((cz, i) => { const dir = i % 2 ? -1 : 1;
    const bxs = [...new Set(todo.filter((h) => h.lot.block[1] === cz).map((h) => h.lot.block[0]))].sort((a, b) => dir * (a - b));
    for (const cx of bxs) { const inB = todo.filter((h) => h.lot.block[0] === cx && h.lot.block[1] === cz);
      inB.sort((a, b) => (a.lot.z - b.lot.z) || dir * (a.lot.x - b.lot.x)); path.push(...inB); } });

  const STEP = 2 * BEAT;
  const tCustom0 = T(B.custom);
  const houses = [
    { name: '@' + FIRST[0], style: FIRST[1], kind: 'chick', lot: fairyLot, t: T(B.first), light: T(B.first) + BEAT },
    ...path.map((h, k) => ({ ...h, kind: 'custom', t: tCustom0 + k * STEP, light: tCustom0 + k * STEP + BEAT * 0.5 })),
  ];
  const lastCustom = houses[houses.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, old, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, lastCustom, cta, end: T(B.end), STEP,
    vo: [{ file: 'voice/s2-intro.wav', t: 0.35 }, { file: 'voice/s2-mid.wav', t: tCustom0 - 1.9 }, { file: 'voice/s2-cta.wav', t: cta + 0.2 }],
    menu: [],
    // karaoke: the intro is a placeholder until it is recorded; mid and cta reuse the series 1 recording (same cuts)
    subs: (() => { const I = 0.35, Mi = tCustom0 - 1.9 - 13.25, C = cta + 0.2 - 16.95; return [
      [I + 0.0, I + 1.2, 'Серия два!'],
      [I + 1.3, I + 3.75, 'Нас всё больше — и город растёт:'],
      [I + 3.95, I + 5.75, 'смотрите, новый остров!'],
      [I + 6.0, I + 9.05, 'Сегодня снова строю пятьдесят ваших домов.'],
      [I + 9.25, I + 12.6, 'А первой — фея, прямо в центре города!'],
      [I + 12.8, I + 14.7, 'Самый красивый домик!'],
      [Mi + 13.3, Mi + 14.85, 'А теперь — все остальные!'],
      [Mi + 15.05, Mi + 16.7, 'Ищи свой ник над домиком!'],
      [C + 17.05, C + 20.0, 'Важно! Лимит — пятьдесят домов за серию.'],
      [C + 20.3, C + 24.95, 'Кто первым напишет — того построим в следующей серии!'],
      [C + 25.25, C + 29.35, 'А кто уже написал — обязательно достроим!'],
      [C + 29.6, C + 31.0, 'Подписывайся!'],
    ]; })(),
    board: cta + 0.6,
  };
  const SCORE = { FPS, W, H, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, ev,
    plan: { P, ROAD, RIN, ROUT, RISL, CENT, lots, civic, parks, civic2, parks2, ISL2, fairyLot } };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
