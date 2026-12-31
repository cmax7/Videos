// Reflejos: toca solo a los de la bufanda que toca. La regla puede cambiar a mitad.
import { barajar, elegir, entero } from '../base/azar.js';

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
const dibujo = c => `<img src="img/3d/p-${c || 'nada'}.webp" alt="" width="320" height="320" draggable="false">`;
const HOYO = '<img class="hoyo" src="img/3d/hoyo.webp" alt="" width="320" height="320"><i class="agua"></i><span class="p"></span><img class="hoyo frente" src="img/3d/hoyo-frente.webp" alt="" width="320" height="320">';

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, hoyos = [], anotado = null;
  caja.innerHTML = `<div class="nieve">${Array.from({ length: 12 }, (_, i) => `<i class="copo" style="--k:${i}"></i>`).join('')}<div class="hielo"></div></div>`;
  await Promise.all(['p-roja', 'p-azul', 'p-amarilla', 'p-nada', 'hoyo', 'hoyo-frente'].map(n => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = `img/3d/${n}.webp`; })));
  const hielo = caja.querySelector('.hielo');

  function bajar(h) { h.b.classList.remove('sale', 'bien', 'mal'); h.vivo = null; h.b.setAttribute('aria-label', `Hoyo ${h.i + 1}, vacío`); }
  function asomar(h, color) {
    h.b.querySelector('.p').innerHTML = dibujo(color);
    h.b.classList.remove('bien', 'mal', 'tarde'); h.b.classList.add('sale');
    h.b.setAttribute('aria-label', `Hoyo ${h.i + 1}, pingüino ${color ? `de bufanda ${color}` : 'sin bufanda'}`);
    h.b.dataset.color = color || 'nada';
  }
  return {
    preparar(n, a) {
      cfg = nivelPinguinos(n); azar = a;
      hielo.style.setProperty('--f', cfg.hoyos / 3);
      hoyos = Array.from({ length: cfg.hoyos }, (_, i) => {
        const b = document.createElement('button');
        b.type = 'button'; b.innerHTML = HOYO;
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
      let aviso = 0; const pedir = (nota = 'Toca solo esos') => { kit.decir(`Bufanda ${regla}`, nota); const yo = ++aviso; if (nota !== 'Toca solo esos') reloj.espera(1100).then(() => { if (yo === aviso && anotado) pedir(); }); kit.tinte({ roja: '#ff6a5e', azul: '#7fb2ff', amarilla: '#ffd45c' }[regla]); };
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
        else { h.b.classList.add('mal'); fallo(); if (fallos < 3) pedir('Ese no era'); }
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
              if (!v.tocado && v.color === v.regla && fallos < 3) { h.b.classList.add('tarde'); reloj.espera(600).then(() => h.b.classList.remove('tarde')); fallo(); if (fallos < 3) pedir('Se te fue uno'); }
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
      return { bien, puntos: bien ? 100 - fallos * 15 : Math.round(60 * hecho / cfg.salidas), titulo: bien ? (fallos ? 'Buenos reflejos' : 'Ni un error') : 'Tres errores', nota: `${aciertos} pingüinos atrapados` };
    },
    destruir() { anotado = null; },
    prueba: () => ({ hoyos: hoyos.map(h => !!h.vivo && !h.vivo.tocado && h.vivo.color === h.vivo.regla) }),
  };
}
