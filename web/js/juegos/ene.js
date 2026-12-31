// Atención: una sola letra distinta entre muchas iguales.
import { barajar, entero, elegir } from '../base/azar.js';
const PARES = [['N', 'M'], ['6', '9'], ['Q', 'O'], ['F', 'E'], ['8', 'B'], ['G', 'C'], ['Z', '2'], ['W', 'V']];
const DICHO = { 6: 'el 6', 8: 'el 8' };
export const nivelEne = n => { const cols = Math.min(5 + Math.floor((n + 1) / 2), 10); return { cols, filas: Math.min(Math.round(cols * 1.25), 12), ms: Math.max(12500 - n * 500, 6000), chueco: n >= 5 ? Math.min(6 + n, 16) : 0, rondas: Math.min(3 + Math.floor(n / 4), 5) }; };

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, pares, unica = null;
  caja.innerHTML = '<div class="muro"><div class="letras"></div></div>';
  const muro = caja.querySelector('.letras');
  function llenar([si, no]) {
    const total = cfg.cols * cfg.filas, donde = entero(azar, 0, total - 1);
    muro.style.cssText = `--c:${cfg.cols};--f:${cfg.filas}`;
    muro.replaceChildren(...Array.from({ length: total }, (_, i) => {
      const b = document.createElement('button'); b.type = 'button'; b.textContent = i === donde ? si : no;
      if (cfg.chueco) b.style.rotate = `${Math.round((azar() * 2 - 1) * cfg.chueco)}deg`;
      return b;
    }));
    return unica = muro.children[donde];
  }
  return {
    preparar(n, a) { cfg = nivelEne(n); azar = a; pares = n === 1 ? [PARES[0], ...barajar(azar, PARES.slice(1))] : barajar(azar, PARES); muro.replaceChildren(); muro.className = 'letras'; muro.style.cssText = `--c:${cfg.cols};--f:${cfg.filas}`; },
    muestra() { llenar(PARES[0]); },
    async jugar() {
      let vidas = 3, aciertos = 0, tic = 0;
      kit.vidas(3); muro.replaceChildren(); kit.decir('Prepara la vista'); await kit.cuenta(); await reloj.espera(350);
      for (let i = 0; i < cfg.rondas && vidas; i++) {
        const [si, no] = pares[i % pares.length], meta = llenar([si, no]);
        kit.decir(`Encuentra ${DICHO[si] || `la ${si}`}`); son.ya();
        let cerrar; const listo = new Promise(ok => { cerrar = ok; });
        muro.onclick = e => {
          const b = e.target.closest('button'); if (!b || reloj.pausado || b.disabled) return;
          if (b === meta) return cerrar(true);
          b.disabled = true; b.classList.add('mal'); vidas--; kit.vidas(vidas); kit.vibrar(120); son.tapa(); if (!vidas) cerrar(false);
        };
        tic = 0; const bien = await Promise.race([listo, reloj.animar(cfg.ms, t => { kit.avance(t); kit.prisa(t > .7); const s = Math.floor(t * cfg.ms / 500); if (t > .7 && s !== tic) { tic = s; son.tic(); } }).then(() => false)]);
        muro.onclick = null; reloj.cancelar(); kit.prisa(false); meta.classList.add('bien'); muro.classList.add('visto');
        if (bien) { aciertos++; son.acierto(); kit.vibrar(25); } else { if (vidas) { vidas--; kit.vidas(vidas); } son.pierde(); kit.decir('Aquí estaba'); }
        await reloj.espera(bien ? 750 : 1700); muro.classList.remove('visto');
      }
      const pide = Math.ceil(cfg.rondas * .6), bien = vidas > 0 && aciertos >= pide; // antes bastaba con una
      if (bien) son.gana();
      return { bien, puntos: Math.round(100 * aciertos / cfg.rondas), titulo: bien ? (aciertos === cfg.rondas ? 'Vista de águila' : 'Nivel superado') : 'Se te escapó', nota: `Encontraste ${aciertos} de ${cfg.rondas}${bien ? '' : `. Necesitas ${pide}`}` };
    },
    destruir() {},
    prueba: () => ({ bien: unica && [...muro.children].indexOf(unica) }),
  };
}
