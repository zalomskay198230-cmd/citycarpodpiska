// THE SCORE — single source of truth for music AND picture.
// Globetown, UNDERWATER CITY, series 5. The new 30-second format:
// a 3-second hello from the octopus, the dome grows again, @alisakusharat's volleyball court first, then every new order, then a 6-second ending.
(function () {
  const node = typeof require !== 'undefined';
  const MU = node ? require('./engine/music') : globalThis.MUSIC;
  const { m, makeClock, placeBar, makeChords } = MU;

  const FPS = 30, W = 720, H = 1280;
  const clock = makeClock({ bpm: 112, offset: 0.3 });
  const { T, BEAT } = clock;
  const B = { expand: 0.5, first: 1.25, custom: 2.75, cta: 11.25, end: 13.25 }; // in bars (one bar = 4 beats = 2.14 s)
  const DURATION = T(B.end) + 0.6;
  const { chords, chordAt } = makeChords(clock, {
    F: { notes: ['A3', 'C4', 'F4'], bass: 'F2' }, Dm: { notes: ['A3', 'D4', 'F4'], bass: 'D2' },
    Bb: { notes: ['Bb3', 'D4', 'F4'], bass: 'Bb1' }, C: { notes: ['G3', 'C4', 'E4'], bass: 'C2' },
  }, Array.from({ length: 32 }, (_, b) => [b, 0, 4, ['F', 'Dm', 'Bb', 'C'][b % 4]]));
  const musicbox = placeBar(clock, [['C6', 0, 2], ['A5', 2, 1], ['C6', 3, 1], ['F6', 4, 3], ['E6', 7, 1]], 0);

  // ---------- series 1 residents (the inner town) ----------
  // @dioxxa_xm ordered a new house, so her old lot becomes a park (style 'parkPearl', no tag)
  const OLD1 = [['s.s.swim7', 'avatarHouse'], ['mistermarim1', 'cats15'], [null, 'parkPearl'] /* @arietsokubasev ordered a plane: his moon lot is a park */, ['winterrrrrrr58', 'toothless'], ['maargoo_13', 'mickeyHouse'],
    [null, 'parkPearl'], ['umario301', 'tower1e5'], ['asylzatkamchybekovna', 'dachshund'], ['xb_a_x_a', 'mosqueKG'],
    [null, 'parkPearl'], ['sar_dor06092016', 'pineapple'], [null, 'parkPearl']];  // @muha.mmedali9782 and @ksusha11462 ordered new houses: their old lots are parks now
  // ---------- series 2 residents (the first ring) ----------
  const OLD2 = [['blt3tr__', 'spongeHouse'],
    ['marchixxs', 'ironManHouse'], [null, 'parkPearl'] /* @abdyganykochkorbekov ordered a shark: his old lot is a park */, ['iaroslav17193', 'pineapple'], ['s.s.swim7', 'iceCastle'],
    ['maimnuslsk', 'unicornHouse'], ['aksam.ay', 'catHouse'], [null, 'parkPearl'] /* @ayana014_sss: glitter shell now */, ['mohiranarzikulova', 'blueHouse'],
    ['jalilova_m00', 'villaPool2'], ['ksusha11462', 'snowmanGarland'], ['sobirova.mekhribon', 'meccaBig'], ['lizachwic', 'amanitaRed'],
    ['naina_sel', 'cockatiel'], ['11.1ayana.__', 'redHeel'], ['delia_offical_', 'dolphinHouse'], ['umarhuk', 'pineappleBig'],
    [null, 'parkPearl'] /* @alisakusharat: volleyball court now */, ['sabira50308', 'moonGold'], ['diana_sarbayeva', 'hogwartsSmall'], ['bayana89348', 'cheese'],
    ['magacha9_', 'mosqueBlue'], ['4_je.ep_4', 'tower10000KG'], [null, 'parkPearl'] /* @zubalzatn ordered Sandy's dome: her axolotl lot is a park */, ['eva.yun', 'pineappleGary']];
  // ---------- series 3 residents (the third ring); @aygerim.14_21 ordered a burger, so her Roblox lot is a park ----------
  const OLD3 = [
    ['alisamazalevskaia', 'shellFirst'], ['nusrsslt', 'villaBalcony'], ['samira_0123456789', 'catWhite'], ['vazira1482', 'conchHouse'],
    ['and_rey6267', 'oceanMonument'], ['margomacaroni', 'furSeal'], ['maram219915', 'jellyBlue'], ['ver0nika_son', 'catGrey'],
    ['vizaeva.n', 'cozyMushroom'], ['shaiakhmetov845', 'mosasaurus'], ['kseniiacherneva', 'aquariumHouse'], ['_amirovv08', 'tower400'],
    ['sprunki_2019', 'spongeHouse'], ['ayana.krasotka_', 'strawberry'], ['artuh.anna', 'friesHouse'], ['dioxxa_xm', 'dioraHouse'],
    ['kirka_p200', 'jellyPink'], ['suliman0430', 'sharkHouse'], ['velvetrose_2011', 'pinkStar'], ['lianarhideq', 'glowSeal'],
    ['alice.berlinetz', 'castleAlice'], ['saynovnaaa_0777', 'poolBalcony'], ['samiko_run', 'avatarHouse'], ['donivogue', 'cake2'],
    ['talasbekov2015', 'school75'], ['daevbon_pol', 'csHouse'], ['dora615983', 'gojoHouse'], ['alisakachan0703', 'dogWhite'],
    ['imo_gorodskoy', 'seaGlobe'], ['ali_456900', 'pineapple'], ['regina53712', 'noodleHouse'], ['e_d__m', 'beeHive'],
    ['adilet71209', 'prettyMint'], ['fatima20120910', 'empressCastle'], ['davletovak95', 'crocHouse'], ['abdyganykochkorbekov', 'sharkBig'],
    [null, 'parkPearl'] /* @zilolalovely: purple house now */, ['milanaazzx', 'squidHouse'], ['tatyana_l_e', 'smileyHouse'], [null, 'parkPearl'] /* @sofiek.diaries: a new two-storey New Year house now */,
    ['sofikso', 'prettyPeach'], ['alisavolleyball2026', 'letterM'], ['arminetortynazakaz', 'towerInfinity'], ['_missssmira_', 'villaPalm'],
    ['dilwodjonyldosev', 'heartHouse'], ['sa_miya0910', 'cactusHouse'], ['arsenabdiraimov', 'soccerBall'], ['harri_and_me', 'thorHouse'],
    [null, 'parkPearl'] /* @ksusha11462: octopus now */, ['muha.mmedali9782', 'krustyKrab'], ['dzhh.rr', 'undergroundHouse'], ['milswgger', 'jellyPurple'],
    ['amirlan_toleubekov', 'legoBrick'], ['qazaqair6840', 'fridgeHouse'], [null, 'parkPearl'] /* @akjigitova_ailun: Masha and the Bear now */, [null, 'parkPearl'],
    ['da.riya2406', 'squidHouse2']];
  // ---------- series 4 residents (the fourth ring) ----------
  const OLD4 = [['inka1s', 'filletHouse'],
    ['adelia.7771', 'mermaidVilla'], ['4883.nazar', 'catTabby'], ['aiyyna_snow', 'wingedPig'], ['kuzinkristian', 'mansion'],
    ['1kr_amja.n0va_ss', 'squareMansion'], ['gunay.agayeva3010', 'snowmanHouse'], ['a.s.i.k.oo', 'mosqueGreen'], ['nurtilekzumadilov14', 'tower5000KG'],
    ['zasminasultanova', 'pirateHouse'], ['varvarakurylo', 'bowHouse'], ['adil301017', 'humanHouse'], ['sezim_zhanabai1', 'goldfishHouse'],
    ['myrzaika.askva', 'mashaBear'], ['jmdncjemnc', 'richVilla'], ['abdrxmnvvvaaa_15', 'mountainHouse'], ['orunbaevaaibiike16', 'patrickHouse'],
    ['maks_rodina15', 'stadium'], ['aaa240989', 'pandaHouse'], ['kopshevaiaiana', 'jaxHouse'], ['siyazbekova_anel', 'ladybugHouse'],
    ['sittu_box', 'zombieHouse'], ['aygerim.14_21', 'burgerHouse'], ['kuznetsova.zlatyla', 'caracalCat'], ['zubalzatn', 'sandyDome'], ['luna.griffindor', 'clownfishHouse']];
  // ---------- series 5: the dome grows to a fifth ring. Every new comment with a heart under series 4, oldest first ----------
  // @alisakusharat asked to be first. @eveline57892 asked for a big Patrick «в центре города» — he stands on the central square.
  const FIRST = ['alisakusharat', 'volleyCourt'];
  const ORDERS = [
    ['akjigitova_ailun', 'mashaShawarma'], ['geo_krii', 'airport'], ['ali5597808', 'cardboardHouse'], ['arietsokubasev', 'planeHouse'],
    ['ayana014_sss', 'shellSparkle'], ['alike0220', 'seaCastleTeal'], ['miss_albina54', 'seaCastlePink'], ['janibekovaa_04', 'seaCastleLilac'],
    ['zilolalovely', 'purpleHouse'], ['dasa4060482', 'ratHouse'], ['goose.lover_alice', 'snowGlobeHouse'], ['ksusha11462', 'octopusHouse'],
    ['emiemili14', 'airFryer'], ['saltanat.mendibaeva88', 'mosqueSaltanat'], ['qanat_16', 'brawlHouse'], ['jumaliew.z', 'tower10M'],
    ['1.aitolkun', 'tower30'], ['kanymzanemilbekova', 'tallestTower'], ['sofiek.diaries', 'newYear2'],
    ['carnaj2015', 'tower700'], ['eveline57892', 'patrickGiant'],
  ];
  const STEP = 1.5 * BEAT;
  const tCustom0 = T(B.custom);
  const old = OLD1.map((o) => ({ name: o[0] && '@' + o[0], style: o[1], ring: 0 })).concat(OLD2.map((o) => ({ name: o[0] && '@' + o[0], style: o[1], ring: 1 }))).concat(OLD3.map((o) => ({ name: o[0] && '@' + o[0], style: o[1], ring: 2 }))).concat(OLD4.map((o) => ({ name: o[0] && '@' + o[0], style: o[1], ring: 3 })));
  const houses = [
    { name: '@' + FIRST[0], style: FIRST[1], kind: 'chick', t: T(B.first), light: T(B.first) + BEAT },
    ...ORDERS.map((o, k) => { const t = tCustom0 + k * STEP; return { name: '@' + o[0], style: o[1], kind: 'custom', t, light: t + BEAT * 0.5 }; }),
  ];
  const lastCustom = houses[houses.length - 1].t;
  const NOTES = ['F5', 'A5', 'C6', 'D6', 'F6', 'G5', 'A5', 'C6'];
  const houseNotes = houses.filter((h) => h.kind === 'custom').map((h, k) => ({ midi: m(NOTES[k % NOTES.length]) }));
  const cta = T(B.cta);
  const ev = {
    houses, old, expand: T(B.expand), chick: T(B.first), custom0: tCustom0, lastCustom, cta, end: T(B.end), STEP,
    vo: [{ file: 'voice/u5-intro.wav', t: 0.35 }, { file: 'voice/u1-cta.wav', t: cta + 0.2 }],
    menu: [],
    // karaoke: placeholders until the voice is recorded, then synced to it
    subs: (() => { const I = 0.35, C = cta + 0.2; return [
      [I + 0.0, I + 1.1, 'Серия пять!'],
      [I + 1.5, I + 3.1, 'Купол снова растёт!'],
      [I + 3.5, I + 5.5, 'И первым — поле для волейбола!'],
      [C + 0.0, C + 2.32, 'Пиши в комментах, какой дом построить!'],
      [C + 2.89, C + 4.15, 'И подписывайся!'],
    ]; })(),
  };
  const SCORE = { FPS, W, H, DURATION, clock, T, BEAT, B, m, chords, chordAt, musicbox, houseNotes, ev };
  if (node) module.exports = SCORE; else globalThis.SCORE = SCORE;
})();
