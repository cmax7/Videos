// Sonidos hechos en el momento: no hay archivos que descargar.
let ctx = null, ruido = null;
let mudo = false;
export const motor = () => ctx;
export const silenciar = v => { mudo = v; };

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
function nota(f, en, dura, tipo = 'triangle', vol = 0.16, hasta = f) {
  if (!ctx || mudo) return;
  const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime + en;
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dura);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + dura);
  o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + dura + 0.02);
}
export function deslizar(seg) {
  if (!ctx || mudo) return;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
  s.buffer = ruido; f.type = 'bandpass'; f.Q.value = 1.4;
  f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(1500 + Math.random() * 500, t + seg * 0.6);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.13, t + seg * 0.4); g.gain.exponentialRampToValueAtTime(0.0001, t + seg);
  s.connect(f).connect(g).connect(ctx.destination); s.start(t, Math.random() * 0.1, seg);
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
