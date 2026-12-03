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
clock.eachStep(2, 6, 4, (t, b, s) => {
  if (s % 2) return;
  const c = sc.chordAt(t);
  if (c) bass.addMono(I.pizz(c.bass + 12 + (s === 2 ? 7 : 0)), t, 0.5);
});
bass.addMono(I.pizz(m('F2')), ev.end, 0.5);

// ---------- music box lullaby ----------
for (const n of sc.musicbox) { const mb = I.musicBox(n.midi); keys.addMono(mb, n.t, 0.2); verb.addMono(mb, n.t, 0.2); dly.addMono(mb, n.t, 0.07); }
// snow settling = falling glissando
sc.settleNotes.forEach((n, i) => { const mb = I.musicBox(n.midi, { decay: 1.2 }); keys.addMono(mb, n.t, 0.16, (i % 2 ? 0.35 : -0.35)); verb.addMono(mb, n.t, 0.25); });

// ---------- sleigh-bell jingle on every shake ----------
function jingle(t, k) {
  const r = U.mulberry32(100 + k);
  perc.addMono(I.shaker(1, 20 + k), t, 0.5, 0);
  for (let j = 0; j < 7; j++) {
    const b = I.bell(2600 + r() * 1800, 0.06 + r() * 0.05, 1.6, 1.41);
    perc.addMono(b, t + j * 0.012 + r() * 0.01, 0.09, r() * 1.2 - 0.6);
  }
  verb.addMono(I.shaker(1, 30 + k), t, 0.15);
}
ev.shakes.forEach((t, k) => jingle(t, k));
fx.addMono(I.noiseSweep(BEAT * 2, 600, 3500, { q: 0.8, pink: true }), ev.handsIn, 0.12); // mittens swoosh in
fx.addMono(I.noiseSweep(BEAT, 3000, 500, { q: 0.8, pink: true }), ev.handsOut, 0.1); // and out
// soft brushed shaker groove after the house appears
clock.eachStep(4, 6, 8, (t, b, s) => { if (s % 2 === 1) perc.addMono(I.shaker(0.6, 40 + s), t, 0.3, 0.3); });

// ---------- the houses: pop + warm bell, then the window chime (one per resident) ----------
ev.houses.forEach((h, i) => {
  fx.addMono(I.pop(1300 + i * 300), h.t, 0.6, i ? 0.25 : -0.25);
  fx.addMono(I.thud(140, 0.1), h.t, 0.5);
  const b = I.bell(m2f(m(i ? 'A5' : 'F5')), 0.5, 2, 2); fx.addMono(b, h.t, 0.2); verb.addMono(b, h.t, 0.2);
  const tg = I.ting(m(i ? 'E7' : 'C7')); fx.addMono(tg, h.light, 0.35, i ? 0.25 : -0.25); verb.addMono(tg, h.light, 0.3);
});

// ---------- caption stamps ----------
for (const [t, p] of [[ev.cap1, 1], [ev.cap2, 1.2]]) {
  fx.addMono(I.woodTick(p), t, 0.5);
  fx.addMono(I.thud(110, 0.07), t, 0.4);
}
function m2f(n) { return 440 * Math.pow(2, (n - 69) / 12); }

// ---------- mix ----------
const stems = {
  keys, pad, bass, perc, fx,
  verb: reverb(verb, { room: 0.88, damp: 0.35 }),
  dly: pingpong(dly, BEAT * 0.75, 0.35, 4000),
};
const GAIN = { keys: 1.0, pad: 2.4, bass: 0.8, perc: 0.9, fx: 0.9, verb: 1, dly: 1 };
const out = path.join(__dirname, 'out');
const mix = MIX.mixdown(stems, GAIN, { stemDir: process.env.STEMS ? out : null });
MIX.highpass(mix, 30);
MIX.fadeOut(mix, DURATION - 1.4, DURATION);
const M = MIX.master(mix, parseFloat(process.env.DRIVE || '0.8'), undefined, { lufs: process.env.LUFS ? parseFloat(process.env.LUFS) : -13 });
MIX.writeWav(path.join(out, 'music.wav'), mix);
console.log(`wrote out/music.wav (${DURATION.toFixed(2)}s${M.lufs !== undefined ? `, ${M.lufs.toFixed(1)} LUFS at drive ${M.drive.toFixed(2)}` : ''})`);
