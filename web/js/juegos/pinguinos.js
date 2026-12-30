// Reflejos: toca solo a los de la bufanda que toca. La regla puede cambiar a mitad.
import { barajar, elegir, entero } from '../base/azar.js';

const COLORES = { roja: '#ff4438', azul: '#2f7dff', amarilla: '#ffc72e' };
export function nivelPinguinos(n) {
  return {
    hoyos: n < 3 ? 6 : 9,
    salidas: 12 + Math.min(n * 2, 18),
    arriba: Math.max(1250 - n * 75, 560),   // cuánto se queda asomado
    cada: Math.max(860 - n * 45, 420),      // cada cuánto sale otro
    colores: n < 2 ? ['roja', ''] : n < 4 ? ['roja', 'azul', ''] : ['roja', 'azul', 'amarilla', ''],
    cambios: n < 4 ? 0 : n < 8 ? 1 : 2,
  };
}
const dibujo = c => `<svg viewBox="0 0 100 116" aria-hidden="true"><ellipse cx="50" cy="66" rx="37" ry="50" fill="#1b2140"/><path d="M16 60q-13 20-7 38l12-10zM84 60q13 20 7 38L79 88z" fill="#141935"/><path d="M50 32c-10-14-29-6-27 12 1 9 5 12 5 22-4 30 8 46 22 46s26-16 22-46c0-10 4-13 5-22 2-18-17-26-27-12z" fill="#f6f8ff"/><g class="ojos"><ellipse cx="36" cy="42" rx="5.500" ry="7" fill="#12152b"/><ellipse cx="64" cy="42" rx="5.500" ry="7" fill="#12152b"/><circle cx="38" cy="39" r="2" fill="#fff"/><circle cx="66" cy="39" r="2" fill="#fff"/></g><path d="M40 51q10-6 20 0-4 10-10 11-6-1-10-11z" fill="#ff9d1f"/>${c ? `<path d="M15 66q35 20 70 0l2 12q-37 21-74 0z" fill="${COLORES[c]}"/><path d="M61 80l15-5 5 30-15 4z" fill="${COLORES[c]}"/><path d="M65 99l15-4M64 92l15-4" stroke="#fff" stroke-width="3" opacity=".75"/>` : ''}</svg>`;

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, hoyos = [], anotado = null;
  caja.innerHTML = `<div class="nieve"><svg class="paisaje" viewBox="0 0 400 260" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <path d="M0 260V150l60-62 48 44 66-86 70 90 50-46 106 80v90z" fill="#7b6bb8"/><path d="M174 46l-28 37 16-4 13 12 14-13 15 7zM60 88L40 109l14-3 9 7 12-7z" fill="#e9e6ff"/>
    <path d="M0 260v-70q90-40 200-14t200-18v102z" fill="#b9b4ea"/><g fill="#2d5a6b"><path d="M40 214l20-52 20 52zM46 190l14-40 14 40z"/><path d="M340 206l22-58 22 58zM347 180l15-44 15 44z"/><path d="M302 214l13-36 13 36z"/></g><g fill="#f4f3ff"><path d="M60 150l-6 17 6-4 6 4zM362 136l-7 20 7-5 7 5z"/></g>
    <path d="M118 208h62v-28l-31-22-31 22z" fill="#8a4a35"/><path d="M110 184l39-31 39 31-5 5-34-26-34 26z" fill="#fff"/><path d="M128 188h16v13h-16zM155 188h14v20h-14z" fill="#ffcf5c"/></svg><div class="hielo"></div></div>`;
  const hielo = caja.querySelector('.hielo');

  function bajar(h) { h.b.classList.remove('sale'); h.vivo = null; h.b.setAttribute('aria-label', `Hoyo ${h.i + 1}, vacío`); }
  function asomar(h, color) {
    h.b.querySelector('.p').innerHTML = dibujo(color);
    h.b.classList.remove('bien', 'mal'); h.b.classList.add('sale');
    h.b.setAttribute('aria-label', `Hoyo ${h.i + 1}, pingüino ${color ? `de bufanda ${color}` : 'sin bufanda'}`);
    h.b.dataset.color = color || 'nada';
  }
  return {
    preparar(n, a) {
      cfg = nivelPinguinos(n); azar = a;
      hielo.style.setProperty('--f', cfg.hoyos / 3);
      hoyos = Array.from({ length: cfg.hoyos }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.innerHTML = '<span class="p"></span>';
        const h = { b, i, vivo: null };
        b.onpointerdown = e => { e.preventDefault(); anotado?.(h); };
        b.onclick = e => { if (e.detail === 0) anotado?.(h); }; // teclado
        return h;
      });
      hielo.replaceChildren(...hoyos.map(h => h.b));
      hoyos.forEach(bajar);
    },
    muestra() { asomar(hoyos[1], 'roja'); asomar(hoyos[3], 'azul'); asomar(hoyos[5], ''); },
    async jugar() {
      hoyos.forEach(bajar);
      let regla = 'roja', fallos = 0, aciertos = 0, metas = 0, hecho = 0;
      const pedir = () => { kit.decir(`Bufanda ${regla}`, 'Toca solo esos'); kit.tinte({ roja: '#ff6a5e', azul: '#7fb2ff', amarilla: '#ffd45c' }[regla]); };
      pedir(); kit.vidas(3);
      await reloj.espera(1300);
      kit.golpe('¡YA!'); son.ya();
      await reloj.espera(400);
      const cambios = new Set();
      for (let c = 1; c <= cfg.cambios; c++) cambios.add(Math.round(cfg.salidas * c / (cfg.cambios + 1)));
      let acabar;
      const perdido = new Promise(ok => { acabar = ok; });
      const fallo = () => { fallos++; kit.vidas(3 - fallos); son.pierde(); kit.vibrar(100); if (fallos >= 3) { anotado = null; acabar('fin'); } };
      anotado = h => {
        const v = h.vivo;
        if (reloj.pausado || !v || v.tocado) return;
        v.tocado = true;
        if (v.color === v.regla) { aciertos++; h.b.classList.add('bien'); son.acierto(); kit.vibrar(20); }
        else { h.b.classList.add('mal'); fallo(); }
        reloj.animar(180).then(() => { if (h.vivo === v) bajar(h); });
      };
      const tanda = (async () => {
        for (let k = 0; k < cfg.salidas; k++) {
          if (cambios.has(k)) {
            await reloj.espera(cfg.arriba);
            regla = elegir(azar, cfg.colores.filter(c => c && c !== regla));
            kit.golpe('¡CAMBIO!'); son.alto(); pedir();
            await reloj.espera(1300);
          }
          const libres = hoyos.filter(h => !h.vivo && !h.b.classList.contains('sale'));
          if (libres.length) {
            const h = elegir(azar, libres), color = azar() < 0.52 ? regla : elegir(azar, cfg.colores.filter(c => c !== regla));
            const v = h.vivo = { color, regla, tocado: false };
            if (color === regla) metas++;
            asomar(h, color); son.toque();
            reloj.animar(cfg.arriba).then(() => {
              if (h.vivo !== v) return;
              bajar(h);
              if (!v.tocado && v.color === v.regla && fallos < 3) { fallo(); }
            });
          }
          hecho = k + 1; kit.avance(hecho / cfg.salidas);
          await reloj.espera(cfg.cada * (0.8 + azar() * 0.4));
        }
        await reloj.espera(cfg.arriba);
        return 'listo';
      })();
      const como = await Promise.race([tanda, perdido]);
      anotado = null; kit.tinte('');
      const bien = como === 'listo' && fallos < 3;
      if (bien) son.gana();
      if (!bien) reloj.cancelar();
      hoyos.forEach(bajar);
      await reloj.espera(400);
      return { bien, puntos: bien ? 100 - fallos * 15 : Math.round(60 * hecho / cfg.salidas), titulo: bien ? (fallos ? '¡Buenos reflejos!' : '¡Ni un error!') : 'Tres errores', nota: `${aciertos} pingüinos atrapados` };
    },
    destruir() { anotado = null; },
    prueba: () => ({ hoyos: hoyos.map(h => !!h.vivo && !h.vivo.tocado && h.vivo.color === h.vivo.regla) }),
  };
}
