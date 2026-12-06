// THE SCORE — single source of truth for music AND picture.
// Globetown, episode 9: the new city on the clouds (the poll's choice). 50 houses: @xweizy_'s bread first (she was
// promised "the very first"), then every house from episode 6 (that episode never went out), then the two earliest new
// orders. The rest of the new orders go to episode 10. The city is a real one: streets, cars, people, a square, shops.
(function () {
  const node = typeof require !== 'undefined';
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30, W = 720, H = 1280;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;
  const B = { expand: 1, first: 5, custom: 7, cta: 33, end: 41 };
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 48 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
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
  const FIRST = ['xweizy_', 'whiteBread'];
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

  // the visiting order: block by block in a serpentine from the back (north) row to the front, so the camera glides short hops
  const todo = ORDERS.map((o) => ({ name: '@' + o[0], style: o[1], lot: assigned.get(o) }));
  const bz = [...new Set(todo.map((h) => h.lot.block[1]))].sort((a, b) => a - b);
  const path = [];
  bz.forEach((cz, i) => { const dir = i % 2 ? -1 : 1;
    const bxs = [...new Set(todo.filter((h) => h.lot.block[1] === cz).map((h) => h.lot.block[0]))].sort((a, b) => dir * (a - b));
    for (const cx of bxs) { const inB = todo.filter((h) => h.lot.block[0] === cx && h.lot.block[1] === cz);
      inB.sort((a, b) => (a.lot.z - b.lot.z) || dir * (a.lot.x - b.lot.x)); path.push(...inB); } });

  const STEP = 2 * BEAT;
  const tCustom0 = T(B.custom);
  const houses = [
    { name: '@' + FIRST[0], style: FIRST[1], kind: 'chick', lot: firstLot, t: T(B.first), light: T(B.first) + BEAT },
    ...path.map((h, k) => ({ ...h, kind: 'custom', t: tCustom0 + k * STEP, light: tCustom0 + k * STEP + BEAT * 0.5 })),
  ];
  const lastCustom = houses[houses.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, lastCustom, cta, end: T(B.end), STEP,
    vo: [{ file: 'voice/ep9-intro.wav', t: 0.35 }, { file: 'voice/ep9-mid.wav', t: tCustom0 - 1.9 }, { file: 'voice/ep9-cta.wav', t: cta + 0.2 }],
    menu: [],
    // karaoke lines (placeholder times until the voiceover arrives)
    // karaoke lines, timed to the recorded voice (intro at +0.35 s, mid cut from 13.25 s, cta cut from 16.95 s)
    subs: (() => { const I = 0.35, Mi = tCustom0 - 1.9 - 13.25, C = cta + 0.2 - 16.95; return [
      [I + 0.0, I + 4.1, 'Ура! Вы выбрали — город в облаках!'],
      [I + 4.2, I + 6.95, 'Смотрите: улицы, машины, фонтан, каток…'],
      [I + 7.35, I + 10.2, 'И сегодня я строю пятьдесят ваших домов!'],
      [I + 10.55, I + 12.95, 'Первый — хлебушек, как я и обещал!'],
      [Mi + 13.3, Mi + 14.85, 'А теперь — все остальные!'],
      [Mi + 15.05, Mi + 16.7, 'Ищи свой ник над домиком!'],
      [C + 17.05, C + 20.0, 'Важно! Лимит — пятьдесят домов за серию.'],
      [C + 20.3, C + 24.95, 'Кто первым напишет — того построим в следующей серии!'],
      [C + 25.25, C + 29.35, 'А кто уже написал — обязательно достроим!'],
      [C + 29.6, C + 31.0, 'Подписывайся!'],
    ]; })(),
    board: cta + 0.6,
  };
  const SCORE = { FPS, W, H, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, ev, plan: { P, ROAD, RIN, ROUT, RISL, CENT, lots, civic, parks, firstLot } };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
