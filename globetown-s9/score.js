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

  // ---------- series 2 houses: they stand on island 2 from the start (alisamazalevskaia moves to a new house) ----------
  const MOVED = new Set(['alisamazalevskaia']);
  const fairy = { name: '@' + FIRST[0], style: FIRST[1], lot: fairyLot };
  const old2 = ORDERS2.filter((o) => !MOVED.has(o[0])).map((o) => ({ name: '@' + o[0], style: o[1], lot: as2.get(o) }));
  const parks2b = [...parks2, ...ORDERS2.filter((o) => MOVED.has(o[0])).map((o) => as2.get(o))];

  // ---------- series 3: Stella first, on the square of a third island west of the city; then 49 houses there ----------
  const ISL3 = { x: -128, z: -24 };
  const FIRST3 = ['raikaxxh', 'stella'];
  const stellaLot = { x: 0, z: 1.6, face: 'z', isl: 2, block: [0, 0] };
  const ORDERS3 = [
    // promised in series 2 (the queue), in the order they asked
    ['nanami68817', 'pawBlack'], ['tochka_evgen', 'choron'], ['kaipbeklima', 'cloudPink'], ['konovalova_zhvezdochka', 'wolf'],
    ['nurajym12', 'pizza'], ['ishvan___kerzhakov_13', 'iceCream'], ['renee_elvy', 'tulip'], ['leyla66301', 'volleyball'],
    ['erkenaz5932', 'castlePink'], ['4_je.ep_4', 'tower10000kg'], ['milks_milk_mimi', 'prettyPink'], ['alimaknmtva', 'iceCream2'],
    ['watima_06', 'mosqueGreen'], ['yussupova_k_', 'gummies'], ['bukharovaaishamirzhanovna', 'mosqueGold'], ['mileenis5', 'nyCloud'],
    ['aylinka_2016_17', 'mecca'], ['mane_isroyan', 'paris'], ['pulotov_3290', 'tower1mBlue'], ['imo_gorodskoy', 'goldToilet'],
    ['adil894414', 'tower50black'], ['_sofiiafox_', 'backpack'], ['dunara10', 'rainbow2'], ['anarkulov_assss2014', 'castleBig'],
    ['alimov04._', 'burj'], ['eseniya5_2', 'watermelon'], ['jumaliew.z', 'tower1m'], ['sar_dor06092016', 'donut'], ['arina_sport.dream', 'tower11000'],
    // the 20 earliest new orders
    ['viky_ted', 'towerCute'], ['demidova_naste4ka', 'amanitaWhite'], ['minko_chann', 'prettyLilac'], ['bemka19061', 'starHouse'],
    ['1__nizom__1', 'tvTashkent'], ['amankeldi_aylin', 'baiterek'], ['nina185254', 'bow'], ['chipunianian', 'starSanta'],
    ['safaryan1064', 'mansion99'], ['ars_aliyev', 'bed'], ['alisamazalevskaia', 'candle'], ['eck0unltd600', 'coin'],
    ['ayana014_sss', 'funPark'], ['fati.bostanova', 'parrot'], ['qzbxq', 'butterfly'], ['_878031', 'mosqueBlue'],
    ['gazelle.27581920', 'firGiant2'], ['skhu.aa', 'catGinger'], ['ayisha_hasanova_', 'mosqueTeal'], ['ten.duu', 'elfTower'],
  ];
  const TALL3 = { burj: 57, tower1mBlue: 46, tower1m: 44, tower10000kg: 38, tower11000: 37, tvTashkent: 37, baiterek: 26, tower50black: 23, elfTower: 19, paris: 16 };
  const lots3 = lots.map((l) => ({ ...l, isl: 2 }));
  const byD3 = lots3.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC3 = ['bakery', 'school', 'cinema', 'playground', 'rink', 'cafe'];
  const civic3 = []; { const inner = byD3.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC3.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC3.length)]; civic3.push({ ...l, kind: CIVIC3[q] }); } }
  const c3 = new Set(civic3.map(lotKey));
  const hl3 = byD3.filter((l) => !c3.has(lotKey(l))).slice(0, ORDERS3.length);
  const as3 = new Map();
  const nw3 = hl3.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS3.filter(([, s]) => TALL3[s]).sort((a, b) => TALL3[b[1]] - TALL3[a[1]]).forEach((o, q) => as3.set(o, nw3[q]));
  const left3 = hl3.filter((l) => ![...as3.values()].includes(l));
  ORDERS3.filter((o) => !as3.has(o)).forEach((o, q) => as3.set(o, left3[q]));
  const parks3 = byD3.filter((l) => !c3.has(lotKey(l)) && ![...as3.values()].includes(l));

  // ---------- series 4: the people who asked for a new house lose the old one (its lot becomes a little park) ----------
  const M4 = new Set(['altynbekaisana_', 'yawixm', 'mukhitdinov_ibraxim', 'alen_kurghinyan', 'geo_krii', 'assemgul979', 'kaipbeklima']);
  const isMoved = (h) => M4.has(h.name.slice(1));
  const stella = { name: '@' + FIRST3[0], style: FIRST3[1], lot: stellaLot };
  const old3 = ORDERS3.map((o) => ({ name: '@' + o[0], style: o[1], lot: as3.get(o) }));
  const oldAll = [...old, fairy, ...old2, stella, ...old3];
  const movedLots = oldAll.filter(isMoved).map((h) => h.lot);

  // ---------- series 4: a fourth island south of the city; @altynbekaisana_'s golden house first, on its square ----------
  const ISL4 = { x: 0, z: 136 };
  const FIRST4 = ['altynbekaisana_', 'goldHouse'];
  const goldLot = { x: 0, z: 1.6, face: 'z', isl: 3, block: [0, 0] };
  const ORDERS4 = [
    // the queue from series 3, in the order they asked
    ['abdula88209', 'tower10000s'], ['alishkk14', 'minion'], ['tokh1rovicc_', 'nyHouseUS'], ['alen_kurghinyan', 'flagArmenia'],
    ['aidairuslan15', 'grinch'], ['samiracvejba', 'cloudPink'], ['tik20047', 'footballer'], ['raiana69672', 'towerMillionaire'],
    ['abdykadyrov_abdulla', 'shawarma100'], ['madinacalolova', 'tower1bn'], ['pol_ik67', 'phoneBooth'], ['geo_krii', 'skyscraperRU'],
    ['taisiya0802kartosha', 'titanic'], ['rhino.941397', 'blackNeon'], ['imko_sh', 'tower9991'], ['zubalzatn', 'snegurochka'],
    ['arhavolk', 'venom'], ['aisha592930', 'palace'], ['ladymary_nt', 'eiffelBig'], ['miroslavarkhipova221', 'starGold'],
    ['assemgul979', 'tower1000a'], ['luna.griffindor', 'castleLilac'], ['eldiarovaas', 'goldKG'], ['bekayyyym14', 'rainbowPalace'],
    ['shapagat3197', 'iphone'], ['s_ansaarr', 'colosseum'], ['eva_blonde__', 'ginger3'],
    // the earliest new orders
    ['milswgger', 'cookie'], ['welwlroo', 'kittenWhite'], ['hj810348', 'bmw'], ['kan_ykei2017', 'tower10m'],
    ['a1da.moon', 'tower5000'], ['azzoh.wlx', 'arenaKG'], ['sokolenkokatya', 'hamster'], ['kyschaan', 'chiikawa'],
    ['mirik_kbd', 'jackRussell'], ['yasmins_2015', 'pomni'], ['tvikciis', 'firGiant'], ['kaipbeklima', 'towerKZ500'],
    ['ulugbekk__077', 'tvTashkent'], ['aiat2170', 'towerKG20'], ['zamirbekovbaiaman69', 'tower9000'], ['theaibiike32', 'cosmetics'],
    ['na_diia6526', 'dogUA'], ['yawixm', 'firGold'], ['petrova_elinka_', 'skyscraperPink'], ['435.liana', 'flora'],
    ['mukhitdinov_ibraxim', 'miku'], ['na84931', 'giftPink'],
  ];
  const TALL4 = { skyscraperRU: 55, tower1bn: 48, tower10m: 44, towerMillionaire: 40, tower9991: 40, tvTashkent: 37, tower10000s: 36, tower9000: 34, tower5000: 32, flagArmenia: 31, tower1000a: 30, skyscraperPink: 28, eiffelBig: 27, towerKZ500: 26, shawarma100: 21, towerKG20: 15 };
  const lots4 = lots.map((l) => ({ ...l, isl: 3 }));
  const byD4 = lots4.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC4 = ['hospital', 'shop', 'library', 'playground', 'rink', 'fire'];
  const civic4 = []; { const inner = byD4.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC4.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC4.length)]; civic4.push({ ...l, kind: CIVIC4[q] }); } }
  const c4 = new Set(civic4.map(lotKey));
  const hl4 = byD4.filter((l) => !c4.has(lotKey(l))).slice(0, ORDERS4.length);
  const as4 = new Map();
  const nw4 = hl4.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS4.filter(([, s]) => TALL4[s]).sort((a, b) => TALL4[b[1]] - TALL4[a[1]]).forEach((o, q) => as4.set(o, nw4[q]));
  const left4 = hl4.filter((l) => ![...as4.values()].includes(l));
  ORDERS4.filter((o) => !as4.has(o)).forEach((o, q) => as4.set(o, left4[q]));
  const parks4 = byD4.filter((l) => !c4.has(lotKey(l)) && ![...as4.values()].includes(l));


  // ---------- series 5: the people who asked for a new house lose the old one (its lot becomes a little park) ----------
  const M5 = new Set(['shapagat3197', 's_ansaarr', 'niyazz.25', 'velvetrose_2011', 'ayana014_sss', 'akylaika26062016']);
  const gold = { name: '@' + FIRST4[0], style: FIRST4[1], lot: goldLot };
  const old4 = ORDERS4.map((o) => ({ name: '@' + o[0], style: o[1], lot: as4.get(o) }));
  const oldAll5 = [...oldAll.filter((h) => !isMoved(h)), gold, ...old4];
  const isMoved5 = (h) => M5.has(h.name.slice(1));
  const movedLots5 = oldAll5.filter(isMoved5).map((h) => h.lot);

  // ---------- series 5: a fifth island south-east, joined to the fourth by a bridge; @67mariam6767's golden fir first ----------
  const ISL5 = { x: 128, z: 136 };
  const FIRST5 = ['67mariam6767', 'goldFirScene'];
  const firLot = { x: 0, z: 1.6, face: 'z', isl: 4, block: [0, 0] };
  const ORDERS5 = [
    // the queue from series 4
    ['dnilchrdntsv', 'vikhorkov'], ['viktoriiak_2202', 'prettyMint'], ['kos.mosbekov', 'mosqueNamed'], ['nagisaki_3', 'pagoda'],
    ['lexa.1105', 'khata'], ['kamran_ahmedov', 'kaabaBig'],
    // the new orders, in the order they asked
    ['shapagat3197', 'train'], ['eldar_radoff', 'wizardBoy'], ['ebubuaisha', 'tower3000'], ['niyazz.25', 'flyingHouse'],
    ['ritararitaa', 'turtleGiant'], ['dastanovichv', 'police'], ['aminaaa6137', 'firBig'], ['s_ansaarr', 'goldCastleKZ'],
    ['yuliya_she_ko', 'haunted'], ['alia.gnv8', 'cubaHouse'], ['bayakunovn', 'firDressed'], ['velvetrose_2011', 'stadiumMay'],
    ['juliano4kar', 'iceCreamUp'], ['yana201673', 'hotdog'], ['ayana014_sss', 'belle'], ['asiya23825', 'smiley'],
    ['and_rey6267', 'tower67m'], ['akylaika26062016', 'waterHouse'], ['askarbekov5669', 'burjKG'], ['satoruuuan', 'gojo'],
    ['f.i.x.i.c', 'motorcycle'], ['rozel.ya', 'diamondCandy'], ['kaulitz_lli', 'kittenNY'], ['11.1ayana.__', 'lego'],
    ['martyniuk2831', 'snegurochka'], ['kira_zaluzhna', 'notreDame'], ['in_k550', 'tower10mBMW'], ['sobirova.mekhribon', 'meccaTower'],
    ['usama_aa245', 'tower2000'], ['polina97728', 'santaHatHouse'], ['lera_3810', 'homeAlone'], ['zulbika75', 'tower1T'],
    ['umar982779', 'tower100mGoldKG'], ['shynbol_tova.a', 'pudding'], ['tatyana_l_e', 'dedMoroz'], ['daww4ik777', 'carShowroom'],
    ['arietsokubasev', 'patrick'],
  ];
  const TALL5 = { burjKG: 60, tower1T: 58, tower100mGoldKG: 46, tower67m: 45, tower10mBMW: 42, meccaTower: 31, tower3000: 32, tower2000: 30, turtleGiant: 14, firBig: 23 };
  const lots5 = lots.map((l) => ({ ...l, isl: 4 }));
  const byD5 = lots5.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC5 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library', 'hospital'];
  const civic5 = []; { const inner = byD5.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC5.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC5.length)]; civic5.push({ ...l, kind: CIVIC5[q] }); } }
  const c5 = new Set(civic5.map(lotKey));
  const hl5 = byD5.filter((l) => !c5.has(lotKey(l))).slice(0, ORDERS5.length);
  const as5 = new Map();
  const nw5 = hl5.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS5.filter(([, s]) => TALL5[s]).sort((a, b) => TALL5[b[1]] - TALL5[a[1]]).forEach((o, q) => as5.set(o, nw5[q]));
  const left5 = hl5.filter((l) => ![...as5.values()].includes(l));
  ORDERS5.filter((o) => !as5.has(o)).forEach((o, q) => as5.set(o, left5[q]));
  const parks5 = byD5.filter((l) => !c5.has(lotKey(l)) && ![...as5.values()].includes(l));

  // ---------- series 6: the people who asked for a new house lose the old one (its lot becomes a little park) ----------
  const M6 = new Set(['matvey_chu_', 'dastanovichv', 'alia.gnv8', 'tatyana_l_e', 'jaxioffical']);
  const fir5 = { name: '@' + FIRST5[0], style: FIRST5[1], lot: firLot };
  const old5 = ORDERS5.map((o) => ({ name: '@' + o[0], style: o[1], lot: as5.get(o) }));
  const oldAll6 = [...oldAll5.filter((h) => !isMoved5(h)), fir5, ...old5];
  const isMoved6 = (h) => M6.has(h.name.slice(1));
  const movedLots6 = oldAll6.filter(isMoved6).map((h) => h.lot);

  // ---------- series 6: a sixth island south-west, joined to the fourth by a bridge; @sofikso's chick first ----------
  const ISL6 = { x: -128, z: 136 };
  const FIRST6 = ['sofikso', 'chickHero'];
  const chickLot = { x: 0, z: 1.6, face: 'z', isl: 5, block: [0, 0] };
  const ORDERS6 = [
    // the queue from series 5 was empty; the new orders, in the order they asked
    ['_mimava', 'yorkie'], ['adyaa_orzh', 'boutique'], ['muha.mmedali9782', 'bernabeu'], ['nastya_most67', 'snowmanHouse'],
    ['jyldyzkasagynova.n', 'nutella'], ['4g.semya.rab.23643923', 'tower5000kg'], ['sofias137', 'firRainbow'], ['sardalbekvaa_', 'castleGlitter'],
    ['lianarhideq', 'santaWorkshop'], ['esenalievna.001', 'pyramid'], ['matvey_chu_', 'hyenaNew'], ['ba_mu88', 'edibleHouse'],
    ['nurtilekzumadilov14', 'mosqueKG'], ['alisa_bakleneva_', 'mjHouse'], ['ainazik6030', 'prettyLavender'], ['winterrrrrrr58', 'toothless'],
    ['daniell12074', 'mandarin'], ['milana.miss18', 'gingerMilana'], ['dastanovichv', 'whiteMansion'], ['nusrsslt', 'villaFootball'],
    ['baitur316', 'firHouseB'], ['edmon88988', 'snowmanGold'], ['warmhazze', 'cherry'], ['alia.gnv8', 'cubaIsland'],
    ['v3ra_star', 'heartBig'], ['amankuular12', 'kremlinFir'], ['zamirbekov_umar25', 'tower10000u'], ['timursoikin', 'fir500'],
    ['aki6mora', 'petronas'], ['da.riya2406', 'nyHatFir'], ['abdyganykochkorbekov', 'burjSofia'], ['tatyana_l_e', 'bauble'],
    ['ksusha11462', 'candyCane'], ['jaxioffical', 'r10House'],
  ];
  const TALL6 = { burjSofia: 60, tower10000u: 40, petronas: 36, fir500: 34, tower5000kg: 35, firRainbow: 14, firHouseB: 20 };
  const lots6 = lots.map((l) => ({ ...l, isl: 5 }));
  const byD6 = lots6.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC6 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library', 'hospital'];
  const civic6 = []; { const inner = byD6.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC6.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC6.length)]; civic6.push({ ...l, kind: CIVIC6[q] }); } }
  const c6 = new Set(civic6.map(lotKey));
  const hl6 = byD6.filter((l) => !c6.has(lotKey(l))).slice(0, ORDERS6.length);
  const as6 = new Map();
  const nw6 = hl6.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS6.filter(([, s]) => TALL6[s]).sort((a, b) => TALL6[b[1]] - TALL6[a[1]]).forEach((o, q) => as6.set(o, nw6[q]));
  const left6 = hl6.filter((l) => ![...as6.values()].includes(l));
  ORDERS6.filter((o) => !as6.has(o)).forEach((o, q) => as6.set(o, left6[q]));
  const parks6 = byD6.filter((l) => !c6.has(lotKey(l)) && ![...as6.values()].includes(l));

  // ---------- series 7: the people who asked for a new house lose the old one (its lot becomes a little park) ----------
  const M7 = new Set(['mhstw_small', 'arietsokubasev', 'zamirbekov_umar25', 'ayana014_sss', 'sobirova.mekhribon', 'ayisha_hasanova_', 'tatyana_l_e', 'geo_krii', 'anita_anna01', 'luna.griffindor', 'abdyganykochkorbekov', 'ten.duu']);
  const chick6 = { name: '@' + FIRST6[0], style: FIRST6[1], lot: chickLot };
  const old6 = ORDERS6.map((o) => ({ name: '@' + o[0], style: o[1], lot: as6.get(o) }));
  const oldAll7 = [...oldAll6.filter((h) => !isMoved6(h)), chick6, ...old6];
  const isMoved7 = (h) => M7.has(h.name.slice(1));
  const movedLots7 = oldAll7.filter(isMoved7).map((h) => h.lot);

  // ---------- series 7: a seventh island north of the main one, joined to it by a bridge; @geo_krii's palace first, in the very centre ----------
  const ISL7 = { x: 0, z: -136 };
  const FIRST7 = ['geo_krii', 'palaceGeo'];
  const palLot = { x: 0, z: 1.6, face: 'z', isl: 6, block: [0, 0] };
  const ORDERS7 = [
    // the queue from series 6 was empty; the new orders, in the order they asked
    ['bedniii_student', 'kremlinRU'], ['elvirzoro', 'leopard'], ['lianarhideq', 'dragonGuard'], ['saynovnaaa_0777', 'pinkTriangle'],
    ['tatynai_ruslanova', 'footballKG'], ['rhino.722652', 'orange2'], ['amira.08.09.17', 'firCabin'], ['aruujan315', 'roundRainbow'],
    ['diyar030316', 'dragonRed'], ['kamila41541', 'capybara'], ['_stl_002_', 'prettyNormal'], ['tosi.320', 'snowmanTower'],
    ['samanta88950', 'prettyPeach'], ['baitur316', 'policeBaitur'], ['aksam.ay', 'catHouse'], ['talasbekov2015', 'school33'],
    ['mhstw_small', 'builderHouse'], ['bfowkngb_', 'snowHouse'], ['eli.na1244', 'orangeFruit'], ['safikooo8', 'strawberry'],
    ['arietsokubasev', 'mountainHouse'], ['sahurik_', 'ferrariHouse'], ['sagynovaaiblike2016', 'mansionPool'], ['shjcnjbmkhbaxvjggnnb', 'burjAgain'],
    ['a.s.i.k.oo', 'gingerHug'], ['alihan_jenishbekovich14', 'hasbik'], ['blaze_vamos', 'wrestler'], ['zamirbekov_umar25', 'tower100000'],
    ['ali_456900', 'tower1000a'], ['aikominko_2013', 'parisHouse'], ['ayana014_sss', 'topkapi'], ['maargoo_13', 'gym'],
    ['sobirova.mekhribon', 'meccaBig'], ['ayisha_hasanova_', 'kaabaAyisha'], ['elmar08', 'mosqueElmar'], ['r0biish11', 'iceMall'],
    ['ayana.krasotka_', 'cake2'], ['tatyana_l_e', 'tulip'], ['umida85663', 'house67'], ['valyuk_shano_71rus', 'tower800'],
    ['anita_anna01', 'snowflakeHouse'], ['luna.griffindor', 'castleNordic'], ['abdyganykochkorbekov', 'shawarma'], ['marysiaim', 'aerialHoop'],
    ['ilkham37753', 'laughSmiley'], ['ten.duu', 'goldCastleGiant'], ['s.s.swim7', 'gingerSwim'], ['esenalievna.001', 'prettyRose'],
  ];
  // @adilet71209 asked for a mosque right next to @nurtilekzumadilov14's mosque (island 6): it takes the free park lot closest to it, and is built last
  const ADILET = ['adilet71209', 'mosqueAdilet'];
  const nurLot = as6.get(ORDERS6.find((o) => o[0] === 'nurtilekzumadilov14'));
  const adLot = parks6.slice().sort((a, b) => Math.hypot(a.x - nurLot.x, a.z - nurLot.z) - Math.hypot(b.x - nurLot.x, b.z - nurLot.z))[0];
  const parks6b = parks6.filter((l) => l !== adLot);
  const TALL7 = { burjAgain: 60, tower100000: 48, snowmanTower: 36, tower800: 32, tower1000a: 26, meccaBig: 15, parisHouse: 12 };
  const lots7 = lots.map((l) => ({ ...l, isl: 6 }));
  const byD7 = lots7.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC7 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library', 'hospital'];
  const civic7 = []; { const inner = byD7.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC7.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC7.length)]; civic7.push({ ...l, kind: CIVIC7[q] }); } }
  const c7 = new Set(civic7.map(lotKey));
  const hl7 = byD7.filter((l) => !c7.has(lotKey(l))).slice(0, ORDERS7.length);
  const as7 = new Map();
  const nw7 = hl7.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS7.filter(([, s]) => TALL7[s]).sort((a, b) => TALL7[b[1]] - TALL7[a[1]]).forEach((o, q) => as7.set(o, nw7[q]));
  const left7 = hl7.filter((l) => ![...as7.values()].includes(l));
  ORDERS7.filter((o) => !as7.has(o)).forEach((o, q) => as7.set(o, left7[q]));
  const parks7 = byD7.filter((l) => !c7.has(lotKey(l)) && ![...as7.values()].includes(l));

  // ---------- series 8: a new house replaces the old one (its lot becomes a little park); for some people only one of their houses moves ----------
  const M8 = new Set(['lianarhideq|santaWorkshop', 'baitur316|policeBaitur', 'nusrsslt', 'zamirbekov_umar25', 'maargoo_13', 'muha.mmedali9782', 'tatyana_l_e', 'ilkham37753', 'abdyganykochkorbekov', 'bekayyyym14']);
  const pal7 = { name: '@' + FIRST7[0], style: FIRST7[1], lot: palLot };
  const old7 = [...ORDERS7.map((o) => ({ name: '@' + o[0], style: o[1], lot: as7.get(o) })), { name: '@' + ADILET[0], style: ADILET[1], lot: { ...adLot, isl: 5 } }];
  const oldAll8 = [...oldAll7.filter((h) => !isMoved7(h)), pal7, ...old7];
  const isMoved8 = (h) => M8.has(h.name.slice(1)) || M8.has(h.name.slice(1) + '|' + h.style);
  const movedLots8 = oldAll8.filter(isMoved8).map((h) => h.lot);

  // ---------- series 8: an eighth island north-east, joined to island 2 by a bridge; @kuklinamilana29's giant fir with a star first ----------
  const ISL8 = { x: 128, z: -160 };
  const FIRST8 = ['kuklinamilana29', 'firStar'];
  const firStarLot = { x: 0, z: 1.6, face: 'z', isl: 7, block: [0, 0] };
  const ORDERS8 = [
    // the queue from series 7 was empty; the new orders, in the order they asked
    ['lianarhideq', 'santaWorkshop2'], ['baitur316', 'policeAgain'], ['nusrsslt', 'villaMega'], ['oot9631', 'poolTower'],
    ['egenberdi055', 'whiteHouseKG'], ['bekayyyym14', 'mercedes'], ['fatima20120910', 'catPool'], ['zamirbekov_umar25', 'towerMega'],
    ['rustam35614', 'bmwM5'], ['bilal32585', 'hen'], ['carnaj2015', 'tower100c'], ['maargoo_13', 'burjMandarin'],
    ['daria28552', 'catGrey'], ['alisakusharat', 'snowmanTables'], ['m1nara_._', 'turkishMansion'], ['yunus102647', 'mandarinBig'],
    ['muha.mmedali9782', 'cr7House'], ['tatyana_l_e', 'lemon'], ['ilkham37753', 'laughAgain'], ['abdyganykochkorbekov', 'kaabaAgain'],
  ];
  const TALL8 = { towerMega: 80, burjMandarin: 62, tower100c: 21, whiteHouseKG: 9 };
  const lots8 = lots.map((l) => ({ ...l, isl: 7 }));
  const byD8 = lots8.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC8 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library', 'hospital'];
  const civic8 = []; { const inner = byD8.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC8.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC8.length)]; civic8.push({ ...l, kind: CIVIC8[q] }); } }
  const c8 = new Set(civic8.map(lotKey));
  const hl8 = byD8.filter((l) => !c8.has(lotKey(l))).slice(0, ORDERS8.length);
  const as8 = new Map();
  const nw8 = hl8.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS8.filter(([, s]) => TALL8[s]).sort((a, b) => TALL8[b[1]] - TALL8[a[1]]).forEach((o, q) => as8.set(o, nw8[q]));
  const left8 = hl8.filter((l) => ![...as8.values()].includes(l));
  ORDERS8.filter((o) => !as8.has(o)).forEach((o, q) => as8.set(o, left8[q]));
  const parks8 = byD8.filter((l) => !c8.has(lotKey(l)) && ![...as8.values()].includes(l));

  // ---------- series 9 (the last series in the clouds): a new house replaces the old one (its lot becomes a little park) ----------
  const M9 = new Set(['nusrsslt', 'alisakusharat', 'anita_anna01', 'abdyganykochkorbekov', 'talasbekov2015', 'arietsokubasev', 'yawixm', 'da.riya2406']);
  const old8 = [{ name: '@' + FIRST8[0], style: FIRST8[1], lot: firStarLot }, ...ORDERS8.map((o) => ({ name: '@' + o[0], style: o[1], lot: as8.get(o) }))];
  const oldAll9 = [...oldAll8.filter((h) => !isMoved8(h)), ...old8];
  const isMoved9 = (h) => M9.has(h.name.slice(1));
  const movedLots9 = oldAll9.filter(isMoved9).map((h) => h.lot);

  // ---------- series 9: a ninth island north-west, joined to island 3 by a bridge; @nusrsslt's Hogwarts first ----------
  const ISL9 = { x: -128, z: -160 };
  const FIRST9 = ['nusrsslt', 'hogwarts'];
  const hogLot = { x: 0, z: 1.2, face: 'z', isl: 8, block: [0, 0] };
  const ORDERS9 = [
    // the queue from series 8 was empty; the new orders, in the order they asked
    ['alisakusharat', 'ginger50'], ['anita_anna01', 'hedgehog'], ['sovfia___', 'greyDog'], ['kseniiacherneva', 'snowman60'],
    ['_misssssmira_', 'cottageMaltese'], ['abdyganykochkorbekov', 'firHouse'], ['sabitkyzykhanshaiym', 'pinkTower29'], ['1likovvv', 'optimusNeymar'],
    ['adela77728', 'tower1000d'], ['talasbekov2015', 'hulk'], ['samira563674', 'lollipopBig'], ['z_luvgwx', 'mosqueUmra'],
    ['lika.nogaideli', 'eiffelReal'], ['dra_gon0309', 'caneHeart'], ['vizaeva.n', 'villaPool2'], ['bkaorl', 'colossalTitan'],
    ['asanbekov_05.12', 'tower5000kg'], ['n.arminaa', 'snowmanBig'], ['arietsokubasev', 'yurtGold'], ['yawixm', 'firBlue'],
    ['aibi_almanbetova', 'flowerHouse'], ['blt3tr__', 'cozyHouse'], ['da.riya2406', 'cloudHouse'], ['_amorxsrri_', 'penthouseGazprom'],
  ];
  const TALL9 = { tower5000kg: 90, tower1000d: 80, snowman60: 70, eiffelReal: 60, ginger50: 50, penthouseGazprom: 40, pinkTower29: 30, firBlue: 20, colossalTitan: 15, snowmanBig: 12, lollipopBig: 11 };
  const lots9 = lots.map((l) => ({ ...l, isl: 8 }));
  const byD9 = lots9.slice().sort((a, b) => Math.hypot(a.x, a.z) - Math.hypot(b.x, b.z) || a.x - b.x || a.z - b.z);
  const CIVIC9 = ['cafe', 'shop', 'post', 'playground', 'rink', 'library', 'hospital'];
  const civic9 = []; { const inner = byD9.filter((l) => Math.hypot(l.x, l.z) < 36); for (let q = 0; q < CIVIC9.length; q++) { const l = inner[Math.floor((q + 0.5) * inner.length / CIVIC9.length)]; civic9.push({ ...l, kind: CIVIC9[q] }); } }
  const c9 = new Set(civic9.map(lotKey));
  const hl9 = byD9.filter((l) => !c9.has(lotKey(l))).slice(0, ORDERS9.length);
  const as9 = new Map();
  const nw9 = hl9.slice().sort((a, b) => (a.x + a.z) - (b.x + b.z));
  ORDERS9.filter(([, s]) => TALL9[s]).sort((a, b) => TALL9[b[1]] - TALL9[a[1]]).forEach((o, q) => as9.set(o, nw9[q]));
  const left9 = hl9.filter((l) => ![...as9.values()].includes(l));
  ORDERS9.filter((o) => !as9.has(o)).forEach((o, q) => as9.set(o, left9[q]));
  const parks9 = byD9.filter((l) => !c9.has(lotKey(l)) && ![...as9.values()].includes(l));

  // the visiting order: block by block in a serpentine from the back (north) row to the front, so the camera glides short hops
  const todo = ORDERS9.map((o) => ({ name: '@' + o[0], style: o[1], lot: as9.get(o) }));
  const bz = [...new Set(todo.map((h) => h.lot.block[1]))].sort((a, b) => a - b);
  const path = [];
  bz.forEach((cz, i) => { const dir = i % 2 ? -1 : 1;
    const bxs = [...new Set(todo.filter((h) => h.lot.block[1] === cz).map((h) => h.lot.block[0]))].sort((a, b) => dir * (a - b));
    for (const cx of bxs) { const inB = todo.filter((h) => h.lot.block[0] === cx && h.lot.block[1] === cz);
      inB.sort((a, b) => (a.lot.z - b.lot.z) || dir * (a.lot.x - b.lot.x)); path.push(...inB); } });

  const STEP = 2 * BEAT;
  const tCustom0 = T(B.custom);
  const houses = [
    { name: '@' + FIRST9[0], style: FIRST9[1], kind: 'chick', lot: hogLot, t: T(B.first), light: T(B.first) + BEAT },
    // fewer houses than slots: spread them over the same 96 beats, every house still lands on a beat
    ...path.map((h, k) => { const t = tCustom0 + Math.round(k * 96 / Math.max(1, path.length - 1)) * BEAT; return { ...h, kind: 'custom', t, light: t + BEAT * 0.5 }; }),
  ];
  const lastCustom = houses[houses.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, old: oldAll9.filter((h) => !isMoved9(h)), expand: T(B.expand), chick: T(B.first), custom0: tCustom0, lastCustom, cta, end: T(B.end), STEP,
    vo: [{ file: 'voice/s9-intro.wav', t: 0.35 }, { file: 'voice/s9-mid.wav', t: tCustom0 - 1.9 }, { file: 'voice/s9-cta.wav', t: cta + 0.2 }],
    menu: [],
    // karaoke: the intro is a placeholder until it is recorded; mid and cta reuse the series 1 recording (same cuts)
    subs: (() => { const I = 0.35, Mi = tCustom0 - 1.9 - 13.25, C = cta + 0.2; return [
      [I + 0.0, I + 1.13, 'Серия девять!'],
      [I + 1.47, I + 4.5, 'Девятый остров — и он последний в облаках!'],
      [I + 4.95, I + 6.83, 'Здесь все ваши новые заказы.'],
      [I + 7.21, I + 9.71, 'А первым — настоящий Хогвартс!'],
      [Mi + 13.3, Mi + 14.85, 'А теперь — все остальные!'],
      [Mi + 15.05, Mi + 16.7, 'Ищи свой ник над домиком!'],
      [C + 0.0, C + 3.23, 'А вот и все наши облака — девять островов!'],
      [C + 3.76, C + 6.06, 'Но это — последняя серия в облаках.'],
      [C + 6.68, C + 7.61, 'Где строим дальше?'],
      [C + 8.1, C + 12.51, 'Подводный город, город на Луне, в джунглях или ледяной город?'],
      [C + 12.95, C + 13.65, 'Голосуй в опросе!'],
      [C + 14.2, C + 15.8, ''], // no words: the button turns to «Подписывайся!»
    ]; })(),
    get board() { return this.subs[this.subs.length - 4][0]; },
  };
  const pk = (k) => movedLots.filter((l) => (l.isl || 0) === k);
  const pk5 = (k) => movedLots5.filter((l) => (l.isl || 0) === k);
  const pk6 = (k) => movedLots6.filter((l) => (l.isl || 0) === k);
  const pk7 = (k) => movedLots7.filter((l) => (l.isl || 0) === k);
  const pk8 = (k) => movedLots8.filter((l) => (l.isl || 0) === k);
  const pk9 = (k) => movedLots9.filter((l) => (l.isl || 0) === k);
  const SCORE = { FPS, W, H, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, ev,
    plan: { P, ROAD, RIN, ROUT, RISL, CENT, lots, civic, parks: [...parks, ...pk(0), ...pk5(0), ...pk6(0), ...pk7(0), ...pk8(0), ...pk9(0)], civic2, parks2: [...parks2b, ...pk(1), ...pk5(1), ...pk6(1), ...pk7(1), ...pk8(1), ...pk9(1)], civic3, parks3: [...parks3, ...pk(2), ...pk5(2), ...pk6(2), ...pk7(2), ...pk8(2), ...pk9(2)], civic4, parks4: [...parks4, ...pk5(3), ...pk6(3), ...pk7(3), ...pk8(3), ...pk9(3)], civic5, parks5: [...parks5, ...pk6(4), ...pk7(4), ...pk8(4), ...pk9(4)], civic6, parks6: [...parks6b, ...pk7(5), ...pk8(5), ...pk9(5)], civic7, parks7: [...parks7, ...pk8(6), ...pk9(6)], civic8, parks8: [...parks8, ...pk9(7)], civic9, parks9, ISL: [{ x: 0, z: 0 }, ISL2, ISL3, ISL4, ISL5, ISL6, ISL7, ISL8, ISL9], ISL2, ISL3, ISL4, ISL5, ISL6, ISL7, ISL8, ISL9 } };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
