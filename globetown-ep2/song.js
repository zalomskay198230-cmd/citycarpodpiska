// THE SONG — a cosy winter lullaby, every sound tied to an event in score.js.
const path = require('path');
const { SR, Bus, reverb, pingpong } = require('./engine/audio/dsp');
const I = require('./engine/audio/instruments');
const MIX = require('./engine/audio/mix');
const U = require('./engine/util');
const sc = require('./score');
const { T, BEAT, DURATION, m, ev, clock } = sc;

const N = Math.ceil(DURATION * SR);
const bus = () => new Bus(N);
const keys = bus(), pad = bus(), bass = bus(), perc = bus(), fx = bus();
const verb = bus(), dly = bus();

// ---------- pads: soft, slow attack ----------
for (const c of sc.chords) {
  const dur = c.t1 - c.t0;
  for (const n of c.notes) { const { L, R } = I.padNote(n, dur, { cutoff: 900, attack: 0.6, release: 1.6 }); pad.addStereo(L, R, c.t0, 0.08); }
}

// ---------- pizzicato bass on beats 1 and 3 (from bar 2) ----------
clock.eachStep(2, 7, 4, (t, b, s) => {
  if (s % 2) return;
  const c = sc.chordAt(t);
  if (c) bass.addMono(I.pizz(c.bass + 12 + (s === 2 ? 7 : 0)), t, 0.5);
});
bass.addMono(I.pizz(m('F2')), ev.end, 0.5);

// ---------- music box lullaby ----------
for (const n of sc.musicbox) { const mb = I.musicBox(n.midi); keys.addMono(mb, n.t, 0.2); verb.addMono(mb, n.t, 0.2); dly.addMono(mb, n.t, 0.07); }
// the build cursor: every hop is a music-box note + a soft tick
for (const n of sc.cursorNotes) {
  const mb = I.musicBox(n.midi, { decay: 1.0 }); keys.addMono(mb, n.t, 0.2); verb.addMono(mb, n.t, 0.15);
  fx.addMono(I.woodTick(1.6), n.t, 0.25);
}

// soft brushed shaker groove after the house appears
clock.eachStep(3, 7, 8, (t, b, s) => { if (s % 2 === 1) perc.addMono(I.shaker(0.6, 40 + s), t, 0.3, 0.3); });

// ---------- the houses: whoosh down, land (thud + pop + bell), then the window chime ----------
ev.houses.filter((h) => !h.existing).forEach((h, i) => {
  const pan = (i % 2 ? 0.25 : -0.25);
  fx.addMono(I.noiseSweep(0.3, 4000, 700, { q: 1, pink: true }), h.t - 0.32, 0.12);
  fx.addMono(I.thud(120, 0.12), h.t, 0.7);
  fx.addMono(I.pop(1200 + i * 200), h.t, 0.5, pan);
  const b = I.bell(m2f(m(['F5', 'A5', 'C6', 'A5', 'F5'][i])), 0.5, 2, 2); fx.addMono(b, h.t, 0.2); verb.addMono(b, h.t, 0.2);
  const tg = I.ting(m(['C7', 'E7', 'G7', 'E7', 'C7'][i]), { gap: 0.02 });
  fx.addMono(tg, h.light, 0.35, pan); verb.addMono(tg, h.light, 0.3);
  fx.addMono(I.tvClick(), h.light, 0.6); // light switch click
});

// ---------- caption stamps ----------
// build-menu cards: a soft rising music-box note each
ev.menu.forEach((t, i) => { const mb = I.musicBox(m(['C6', 'E6', 'G6', 'C7'][i]), { decay: 0.8 }); keys.addMono(mb, t, 0.16); verb.addMono(mb, t, 0.12); });

// ---------- voiceover ----------
const voice = bus();
for (const v of ev.vo) { const b = MIX.loadAudio(path.join(__dirname, v.file), { at: v.t, length: DURATION }); for (let i = 0; i < N; i++) { voice.L[i] += b.L[i]; voice.R[i] += b.R[i]; } }
MIX.duck([keys, pad, bass, perc, verb, dly], voice, { depth: 0.6, release: 0.35 });
function m2f(n) { return 440 * Math.pow(2, (n - 69) / 12); }

// ---------- mix ----------
const stems = {
  keys, pad, bass, perc, fx, voice,
  verb: reverb(verb, { room: 0.88, damp: 0.35 }),
  dly: pingpong(dly, BEAT * 0.75, 0.35, 4000),
};
const GAIN = { voice: 1.9, keys: 1.0, pad: 2.4, bass: 0.8, perc: 0.9, fx: 0.9, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 30);
MIX.fadeOut(mix, DURATION - 1.4, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.8'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : -13 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS at drive ${M.drive.toFixed(2)}` : ''})`);
