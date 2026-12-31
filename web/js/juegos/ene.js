// Atención: una sola letra distinta entre muchas iguales.
import { barajar, entero, elegir } from '../base/azar.js';
const PARES = [['N', 'M'], ['6', '9'], ['Q', 'O'], ['F', 'E'], ['8', 'B'], ['G', 'C'], ['Z', '2'], ['W', 'V']];
const DICHO = { 6: 'el 6', 8: 'el 8' };
export const nivelEne = n => { const cols = Math.min(5 + Math.floor((n + 1) / 2), 10); return { cols, filas: Math.min(Math.round(cols * 1.25), 12), ms: Math.max(12500 - n * 500, 6000), chueco: n >= 5 ? Math.min(6 + n, 16) : 0, rondas: Math.min(3 + Math.floor(n / 4), 5) }; };

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, pares, unica = null, metas = [];
  caja.innerHTML = '<div class="muro"><div class="letras"></div></div>';
  const muro = caja.querySelector('.letras');
  function llenar([si, no]) {
    const total = cfg.cols * cfg.filas, donde = entero(azar, 0, total - 1), otra = cfg.dos ? (donde + entero(azar, cfg.cols + 1, total - cfg.cols - 1)) % total : -1;
    muro.style.cssText = `--c:${cfg.cols};--f:${cfg.filas}`;
    muro.replaceChildren(...Array.from({ length: total }, (_, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = i === donde || i === otra ? si : no;
      if (cfg.chueco) b.style.rotate = `${Math.round((azar() * 2 - 1) * cfg.chueco)}deg`;
      return b;
    }));
    metas = [donde, otra].filter(i => i >= 0).map(i => muro.children[i]); return unica = metas[0];
  }
  return {
    preparar(n, a, esp) { cfg = nivelEne(n); if (esp) { cfg.dos = true; cfg.ms *= 1.5; } azar = a; pares = n === 1 ? [PARES[0], ...barajar(azar, PARES.slice(1))] : barajar(azar, PARES); muro.replaceChildren(); muro.className = 'letras'; muro.style.cssText = `--c:${cfg.cols};--f:${cfg.filas}`; },
    muestra() { llenar(PARES[0]); },
    async demo() {
      const par = elegir(Math.random, PARES), meta = llenar(par), todas = [...muro.children];
      kit.paso(0); await reloj.espera(1300);
      kit.paso(1); await kit.toca(meta); meta.classList.add('bien'); muro.classList.add('visto'); await reloj.espera(1100); muro.classList.remove('visto'); kit.mano(null);
      kit.paso(2); for (const b of barajar(Math.random, todas.filter(b => b !== meta)).slice(0, 2)) { await kit.toca(b); b.classList.add('mal'); await reloj.espera(250); } await reloj.espera(500);
    },
    async jugar() {
      let vidas = 3, aciertos = 0;
      kit.vidas(3); muro.replaceChildren(); kit.turno('mira', 'Prepárate'); kit.decir('Busca la *distinta*'); await kit.cuenta(); await reloj.espera(950);
      for (let i = 0; i < cfg.rondas && vidas; i++) {
        const [si, no] = pares[i % pares.length], meta = llenar([si, no]);
        kit.turno('tuya', 'Búscala'); kit.pasos(cfg.rondas, i); if (i) son.ya();
        kit.decir(cfg.dos ? `Encuentra ${DICHO[si] ? 'los' : 'las'} *dos ${si}*` : DICHO[si] ? `Encuentra el *${si}*` : `Encuentra la *${si}*`, `Está entre muchas ${no}`);
        const cron = kit.tiempo(cfg.ms); kit.pista(cfg.ms * .5, () => { const f = Math.floor([...muro.children].indexOf(meta) / cfg.cols); [...muro.children].forEach((b, k) => b.classList.toggle('tibia', Math.floor(k / cfg.cols) === f)); kit.decir(`Está en *esta fila*`); });
        let cerrar; const listo = new Promise(ok => { cerrar = ok; }); kit.pensar();
        muro.onclick = e => {
          const b = e.target.closest('button'); if (!b || reloj.pausado || b.disabled) return;
          if (metas.includes(b)) { metas = metas.filter(x => x !== b); unica = metas[0]; if (!metas.length) return cerrar(true); b.disabled = true; b.classList.add('bien'); son.acierto(); kit.decir('¡Bien! Falta *una*'); return; }
          b.disabled = true; b.classList.add('mal'); vidas--; kit.vidas(vidas); kit.vibrar(120); son.tapa(); kit.palabra('Esa no'); if (!vidas) cerrar(false);
        };
        const bien = await Promise.race([listo, reloj.animar(cfg.ms, t => { cron(t); kit.prisa(t > .7); }).then(() => false)]);
        muro.onclick = null; reloj.cancelar(); kit.pista(0); cron(1); kit.prisa(false); [...muro.children].forEach(b => b.classList.remove('tibia')); (metas.length ? metas : [meta]).forEach(b => b.classList.add('bien')); muro.classList.add('visto');
        if (bien) { aciertos++; kit.penso(); son.acierto(); kit.vibrar(25); } else { if (vidas) { vidas--; kit.vidas(vidas); } son.pierde(); kit.decir('Estaba *aquí*'); kit.apunta(metas[0] || meta, si, 'chica', -.1); }
        await reloj.espera(bien ? 750 : 1700); muro.classList.remove('visto'); kit.senal(null);
      }
      const pide = Math.ceil(cfg.rondas * .6), bien = vidas > 0 && aciertos >= pide; // antes bastaba con una
      if (bien) son.gana();
      return { bien, fallos: 3 - vidas, puntos: Math.round(100 * aciertos / cfg.rondas), titulo: bien ? (aciertos === cfg.rondas ? '¡Vista de águila!' : '¡Nivel ganado!') : 'No alcanzaste', nota: `Encontraste ${aciertos} de ${cfg.rondas}${bien ? '' : `. Necesitas ${pide}`}` };
    },
    destruir() {},
    prueba: () => ({ bien: unica && [...muro.children].indexOf(unica) }),
  };
}
