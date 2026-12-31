// Sonidos hechos en el momento: no hay archivos que descargar.
let ctx = null, ruido = null;
let mudo = false;
export const motor = () => ctx;
export const silenciar = v => { mudo = v; if (v) ambiente(''); };

// Los teléfonos solo dejan sonar después de un toque.
export function despertar() {
  try {
    ctx ??= new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    if (!ruido) {
      ruido = ctx.createBuffer(1, ctx.sampleRate / 2, ctx.sampleRate);
      const d = ruido.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
  } catch { ctx = null; }
}
// Todo pasa por aquí: un poco de sala para que nada suene seco, y un freno para que nada sature.
let sala = null;
function mesa() {
  if (sala) return sala;
  const c = ctx.createDynamicsCompressor(), eco = ctx.createConvolver(), g = ctx.createGain(), largo = Math.floor(ctx.sampleRate * .9), b = ctx.createBuffer(2, largo, ctx.sampleRate);
  for (let k = 0; k < 2; k++) { const d = b.getChannelData(k); let z = 0; for (let i = 0; i < largo; i++) { z += .35 * ((Math.random() * 2 - 1) - z); d[i] = z * (1 - i / largo) ** 3.2; } }
  eco.buffer = b; g.gain.value = .5; c.threshold.value = -16; c.ratio.value = 5; sala = ctx.createGain(); sala.connect(c); sala.connect(eco).connect(g).connect(c); c.connect(ctx.destination); return sala;
}
// Golpe de material: naipe, piedra, nieve, roca.
function golpecito(tipo, f, dura, vol, q = .8) { if (!ctx || mudo) return; const s = ctx.createBufferSource(), fi = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime; s.buffer = ruido; fi.type = tipo; fi.frequency.value = f; fi.Q.value = q; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.0001, t + dura); s.connect(fi).connect(g).connect(mesa()); s.start(t, Math.random() * .2, dura + .02); }
function nota(f, en, dura, tipo = 'triangle', vol = 0.16, hasta = f) {
  if (!ctx || mudo) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + en;
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dura);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(g).connect(mesa()); o.start(t); o.stop(t + dura + 0.02);
  if (tipo === 'triangle' && f > 200) { // un toque de madera, como una marimba
    const p = ctx.createOscillator(), h = ctx.createGain(), k = Math.min(dura, .12); p.frequency.value = f * 4; h.gain.setValueAtTime(vol * .28, t); h.gain.exponentialRampToValueAtTime(.0001, t + k); p.connect(h).connect(mesa()); p.start(t); p.stop(t + k + .02);
  }
}
export function deslizar(seg) {
  if (!ctx || mudo) return;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
  s.buffer = ruido; f.type = 'bandpass'; f.Q.value = 1.4;
  f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(1500 + Math.random() * 500, t + seg * 0.6);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + seg * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
  s.connect(f).connect(g).connect(mesa()); s.start(t, Math.random() * 0.1, seg);
}
export const tapa = () => nota(180, 0, 0.12, 'sine', 0.35, 70);
export const ya = () => { nota(330, 0, 0.1, 'triangle', 0.17); nota(495, 0.09, 0.26, 'triangle', 0.17); nota(110, 0.09, 0.22, 'sine', 0.3, 55); };
export const alto = () => { nota(392, 0, 0.12, 'triangle', 0.17); nota(294, 0.11, 0.28, 'triangle', 0.17); nota(98, 0.11, 0.25, 'sine', 0.3, 49); };
export const apagon = () => nota(420, 0, 0.7, 'sawtooth', 0.1, 40);
export const gana = () => [392, 466, 587, 784].forEach((f, i) => nota(f, i * 0.09, 0.3));
export const pierde = () => { nota(300, 0, 0.25, 'triangle', 0.2, 230); nota(220, 0.22, 0.45, 'triangle', 0.2, 130); };
export const toque = () => nota(700, 0, 0.06, 'sine', 0.12, 900);
const ESCALA = [0, 2, 3, 5, 7, 8, 10, 12, 14]; // cada acierto seguido sube un grado de la escala menor
export const acierto = (racha = 0) => { const k = 2 ** ((ESCALA[racha] || 0) / 12); nota(440 * k, 0, 0.1, 'triangle', 0.16); nota(660 * k, 0.07, 0.18, 'triangle', 0.14); };
export const tic = () => nota(1300, 0, 0.03, 'sine', 0.1, 900);
export const golpe = () => { nota(150, 0, 0.25, 'sawtooth', 0.16, 45); deslizar(0.25); };
export const tono = i => nota([392, 440, 523, 587, 659, 784, 880, 1047, 1175, 1319, 1568, 1760, 2093, 2349, 2637, 3136][i % 16] / 1.5, 0, 0.34, 'triangle', 0.2);
export const mira = () => { nota(587, 0, 0.12, 'sine', 0.12); nota(440, 0.11, 0.24, 'sine', 0.12); };
export const naipe = () => { golpecito('highpass', 2600, .07, .16); golpecito('bandpass', 900, .05, .1); };
export const piedra = () => { golpecito('lowpass', 420, .12, .5); nota(120, 0, .1, 'sine', .22, 70); };
export const asoma = () => { nota(260, 0, .09, 'sine', .14, 620); golpecito('highpass', 3200, .08, .05); };
export const quiebra = () => { golpecito('lowpass', 900, .32, .6); golpecito('bandpass', 2400, .12, .2); nota(95, 0, .3, 'sine', .32, 40); };
export const madera = () => { nota(520, 0, .06, 'triangle', .1); golpecito('bandpass', 1300, .03, .12, 2); };
export const llega = () => nota(1175, 0, .12, 'sine', .07, 1568);
export const estrella = i => { const f = [523, 659, 880][i]; nota(f, 0, .16, 'triangle', .2); nota(f * 1.5, .05, .34, 'triangle', .16); nota(f * 3, .08, .3, 'sine', .05); };
export const especial = () => { [220, 262, 330, 440].forEach((f, i) => nota(f, i * .13, .32, 'triangle', .18)); nota(880, .55, .6, 'triangle', .14); nota(55, .5, .7, 'sine', .3, 40); };
// El agua: un chorro que corre, y el vaso que se llena subiendo de tono.
export function chorro(seg) { if (!ctx || mudo) return; const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime; s.buffer = ruido; s.loop = true; f.type = 'bandpass'; f.Q.value = .9; f.frequency.setValueAtTime(700, t); f.frequency.linearRampToValueAtTime(1900, t + seg); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.075, t + .15); s.connect(f).connect(g).connect(mesa()); s.start(t); s.stop(t + seg + 1.5); return () => g.gain.setTargetAtTime(0, ctx.currentTime, .08); }
export const llena = () => { [0, .07, .14, .22].forEach((d, i) => nota(420 + i * 150, d, .1, 'sine', .11, 760 + i * 190)); };
export const pasa = () => deslizar(0.16);

// --- El lugar: viento, lava, motor, gotas. Muy bajo, por debajo de la música. Se arma con ruido, sin archivos. ---
const NIVEL = { agua: .035, pinguinos: .05, volcan: .045, baldosas: .05, autos: .035, mapache: .03, cartas: .03, bolita: .03, ene: .022 };
let lugar = null;
export function armarLugar(c, id, destino) {
  const largo = 4 * c.sampleRate, b = c.createBuffer(1, largo, c.sampleRate), d = b.getChannelData(0); let z = 0;
  for (let i = 0; i < largo; i++) { z = (z + .02 * (Math.random() * 2 - 1)) / 1.02; d[i] = z * 3.5; }
  const mezcla = Math.floor(c.sampleRate * .3); for (let i = 0; i < mezcla; i++) { const k = i / mezcla; d[i] = d[i] * k + d[largo - mezcla + i] * (1 - k); } // el final empalma con el comienzo
  const nodos = [], usa = n => { nodos.push(n); return n; };
  const soplo = (tipo, f, q, vol, lento = 0, hondo = 0) => { const s = usa(c.createBufferSource()), fi = c.createBiquadFilter(), g = c.createGain(); s.buffer = b; s.loop = true; s.loopEnd = 4 - .3; fi.type = tipo; fi.frequency.value = f; fi.Q.value = q; g.gain.value = vol; s.connect(fi).connect(g).connect(destino); s.start(); if (lento) { const o = usa(c.createOscillator()), h = c.createGain(); o.frequency.value = lento; h.gain.value = hondo; o.connect(h).connect(fi.frequency); o.start(); const h2 = c.createGain(); h2.gain.value = vol * .45; o.connect(h2).connect(g.gain); } };
  const zumbido = (f, tipo, corte, vol) => { const o = usa(c.createOscillator()), fi = c.createBiquadFilter(), g = c.createGain(); o.type = tipo; o.frequency.value = f; fi.type = 'lowpass'; fi.frequency.value = corte; g.gain.value = vol; o.connect(fi).connect(g).connect(destino); o.start(); };
  if (id === 'pinguinos') { soplo('bandpass', 520, 1.2, 1.5, .11, 260); soplo('lowpass', 240, .5, .6, .07, 60); }
  else if (id === 'volcan') { soplo('lowpass', 130, .8, 1.3, .17, 40); soplo('bandpass', 900, .7, .5, .31, 300); }
  else if (id === 'autos') { zumbido(55, 'sawtooth', 210, .55); zumbido(82.7, 'sawtooth', 240, .3); soplo('bandpass', 700, .6, .8, .23, 200); }
  else if (id === 'baldosas') { soplo('lowpass', 210, .7, 1, .09, 60); soplo('bandpass', 1500, .8, .35, .4, 500); }
  else if (id === 'agua') { soplo('bandpass', 850, .8, .7, .27, 260); soplo('lowpass', 260, .6, .6, .1, 60); }
  else if (id === 'mapache') { soplo('lowpass', 300, .6, .8, .06, 60); }
  else soplo('lowpass', 420, .5, .8, .05, 90);
  return () => nodos.forEach(n => { try { n.stop(); } catch {} });
}
export function ambiente(id, fuerza = 1) {
  if (!ctx) return; const t = ctx.currentTime;
  if (lugar && lugar.id !== id) { const l = lugar; lugar = null; l.g.gain.cancelScheduledValues(t); l.g.gain.setTargetAtTime(0, t, .15); clearInterval(l.reloj); setTimeout(() => { l.para(); l.g.disconnect(); }, 900); }
  if (!NIVEL[id] || mudo) return;
  if (!lugar) {
    const g = ctx.createGain(); g.gain.value = 0; g.connect(ctx.destination); lugar = { id, g, fuerza: 1, para: armarLugar(ctx, id, g) };
    // Detalles sueltos del lugar: una gota en el templo, el tictac de la tienda, una brasa que salta.
    const yo = lugar, suelto = { agua: () => { const f = 700 + Math.random() * 600; nota(f, 0, .08, 'sine', .05, f * 1.7); }, baldosas: () => { const f = 900 + Math.random() * 700; nota(f, 0, .09, 'sine', .05, f * 1.5); nota(f, .18, .07, 'sine', .02, f * 1.5); }, mapache: () => nota(2100, 0, .02, 'square', .008, 1500), volcan: () => nota(160 + Math.random() * 120, 0, .08, 'triangle', .06, 60) }[id];
    if (suelto) yo.reloj = setInterval(() => { if (yo.fuerza === 1 && !document.hidden && (id === 'mapache' || Math.random() < .4)) suelto(); }, id === 'mapache' ? 1000 : 1700);
  }
  lugar.fuerza = fuerza; lugar.g.gain.cancelScheduledValues(t); lugar.g.gain.setTargetAtTime(NIVEL[id] * fuerza, t, .5);
}
