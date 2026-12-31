// Memoria: mira las cartas, se dan vuelta, recuerda dónde estaba cada una.
import { barajar, elegir } from '../base/azar.js';

export function nivelCartas(n) {
  const cartas = [4, 5, 6, 6, 8, 8, 9, 9, 10, 12][Math.min(n, 10) - 1];
  return {
    cartas,
    cols: cartas <= 4 ? 2 : 3,
    preguntas: Math.min(2 + Math.floor(n / 3), 5),
    ver: Math.max(cartas * (n > 10 ? 620 - (n - 10) * 25 : 720), 3200),
    cambios: n < 4 ? 0 : Math.min(Math.floor((n - 2) / 2), 5),
  };
}
const PALOS = [['corazones', 'M12 21C4 14 2 11 2 7.500A5 5 0 0 1 12 6a5 5 0 0 1 10 1.500C22 11 20 14 12 21z', 1], ['picas', 'M12 2C5 9 2.500 11 2.500 14.500a4.500 4.500 0 0 0 8 2.700L9 22h6l-1.500-4.800a4.500 4.500 0 0 0 8-2.700C21.500 11 19 9 12 2z', 0], ['diamantes', 'M12 1.500 20 12l-8 10.500L4 12z', 1], ['tréboles', 'M12 2a4.600 4.600 0 0 1 3.900 7.100A4.600 4.600 0 1 1 13.500 17L15 22H9l1.500-5A4.600 4.600 0 1 1 8.100 9.100 4.600 4.600 0 0 1 12 2z', 0]];
const VALORES = ['A', '7', 'J', 'Q', 'K', '4', '9'];
const DICHO = { A: 'as', J: 'jota', Q: 'reina', K: 'rey' };
const palo = i => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PALOS[i][1]}" fill="currentColor"/></svg>`;
const nombre = c => `${DICHO[c.v] || c.v} de ${PALOS[c.p][0]}`;
const articulo = c => (c.v === 'Q' || c.v === 'J' ? 'la' : 'el');

export default async function crear({ caja, reloj, kit, quieto }) {
  const { son } = kit;
  let cfg, azar, cartas = [], orden = [];
  caja.innerHTML = '<div class="tapete"><div class="mesa"><div class="cartas"></div></div></div>';
  const mesa = caja.querySelector('.cartas');

  const lugar = (i) => [i % cfg.cols, Math.floor(i / cfg.cols)];
  function colocar(casilla) {
    const c = cartas[orden[casilla]], filas = Math.ceil(cfg.cartas / cfg.cols), [x, y] = lugar(casilla);
    const enFila = y === filas - 1 ? cfg.cartas - y * cfg.cols : cfg.cols;
    c.el.style.left = `${(x + (cfg.cols - enFila) / 2) * 100 / cfg.cols}%`;
    c.el.style.top = `${y * 100 / filas}%`;
    c.el.setAttribute('aria-label', `Carta ${casilla + 1}`);
    c.casilla = casilla;
  }
  const voltear = (c, arriba) => c.el.classList.toggle('arriba', arriba);

  return {
    preparar(n, a, esp) {
      cfg = nivelCartas(n); if (esp) { cfg.cambios += 3; cfg.loca = true; } azar = a;
      const todas = VALORES.flatMap(v => [0, 1, 2, 3].map(p => ({ v, p })));
      cartas = barajar(azar, todas).slice(0, cfg.cartas);
      if (n === 1 && !cartas.some(c => c.v === 'A' && c.p === 0)) cartas[0] = { v: 'A', p: 0 };
      orden = cartas.map((_, i) => i);
      const filas = Math.ceil(cfg.cartas / cfg.cols);
      mesa.style.cssText = `--c:${cfg.cols};--f:${filas}`;
      mesa.replaceChildren(...cartas.map(c => {
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'carta'; b.disabled = true;
        b.innerHTML = `<span><i class="reverso"><svg viewBox="-20 -25 680 680"><use href="#n"/></svg></i><i class="anverso${PALOS[c.p][2] ? ' roja' : ''}"><em>${c.v}${palo(c.p)}</em><b>${c.v}</b>${palo(c.p)}</i></span>`;
        c.el = b;
        return b;
      }));
      orden.forEach((_, i) => colocar(i)); mesa.classList.remove('reparte');
    },
    muestra() { cartas.forEach((c, i) => voltear(c, i % 2 === 0)); },
    async demo() {
      kit.paso(0); cartas.forEach(c => { c.el.classList.remove('bien'); voltear(c, true); }); await reloj.espera(1500);
      kit.paso(1); cartas.forEach(c => voltear(c, false)); await reloj.espera(500);
      const [a, b] = barajar(Math.random, orden.map((_, i) => i)); [orden[a], orden[b]] = [orden[b], orden[a]]; for (const x of [a, b]) cartas[orden[x]].el.classList.add('viaja'); colocar(a); colocar(b); await reloj.espera(1000); cartas.forEach(c => c.el.classList.remove('viaja'));
      kit.paso(2); const c = cartas[orden[a]]; await kit.toca(c.el); voltear(c, true); await reloj.espera(260); c.el.classList.add('bien'); await reloj.espera(1100);
    },
    async jugar() {
      cartas.forEach((c, i) => { voltear(c, false); c.el.style.setProperty('--n', i); }); mesa.classList.add('reparte');
      kit.turno('mira'); kit.decir('Memoriza *cada carta*'); await reloj.espera(cartas.length * 60 + 250);
      await reloj.espera(500);
      for (const c of cartas) { voltear(c, true); son.naipe(); await reloj.espera(70); }
      await reloj.animar(cfg.ver, kit.tiempo(cfg.ver));
      kit.decir(cfg.cambios ? 'Sigue las que *se mueven*' : '');
      cartas.forEach(c => voltear(c, false)); son.tapa();
      await reloj.espera(500);
      if (cfg.cambios) {
        kit.golpe('¡CAMBIO!');
        await reloj.espera(700);
        for (let k = 0; k < cfg.cambios; k++) {
          const [a, b] = barajar(azar, orden.map((_, i) => i));
          [orden[a], orden[b]] = [orden[b], orden[a]];
          for (const x of [a, b]) cartas[orden[x]].el.classList.add('viaja');
          colocar(a); colocar(b); son.deslizar(0.6);
          await reloj.espera(cfg.loca ? 640 : 820);
          cartas.forEach(c => c.el.classList.remove('viaja'));
        }
      }
      const pedidas = barajar(azar, cartas).slice(0, cfg.preguntas);
      let aciertos = 0;
      for (let i = 0; i < pedidas.length; i++) {
        const c = pedidas[i];
        kit.avance(i / pedidas.length);
        const pinta = document.createElement('i'); pinta.className = `pinta${PALOS[c.p][2] ? ' roja' : ''}`; pinta.innerHTML = `${c.v}${palo(c.p)}`;
        kit.turno('tuya'); kit.decir(`¿Dónde está ${articulo(c)} *${nombre(c)}*?`, '', pinta); kit.pasos(pedidas.length, i);
        kit.pista(4500, () => kit.apunta(c.el, 'Prueba por aquí'));
        kit.pensar();
        const tocada = await new Promise(ok => cartas.forEach(x => { x.el.disabled = x.el.classList.contains('arriba'); x.el.onclick = () => { if (!reloj.pausado) ok(x); }; }));
        kit.senal(null); kit.pista(0); kit.penso();
        cartas.forEach(x => { x.el.disabled = true; });
        voltear(tocada, true); son.naipe();
        const bien = tocada === c;
        await reloj.espera(320);
        tocada.el.classList.add(bien ? 'bien' : 'mal');
        if (bien) { aciertos++; son.acierto(); kit.vibrar(25); }
        else { son.pierde(); kit.vibrar(120); await reloj.espera(300); voltear(c, true); c.el.classList.add('bien'); kit.decir('Estaba *aquí*'); kit.apunta(c.el, 'Era esta'); await reloj.espera(700); kit.senal(null); }
        await reloj.espera(700);
        if (!bien) break;
      }
      kit.avance(1); if (aciertos === pedidas.length) kit.pasos(pedidas.length, aciertos);
      cartas.forEach(c => voltear(c, true));
      const bien = aciertos === pedidas.length;
      if (bien) son.gana();
      await reloj.espera(500);
      return { bien, puntos: Math.round(100 * aciertos / pedidas.length), titulo: bien ? '¡Memoria perfecta!' : `Recordaste ${aciertos} de ${pedidas.length}`, nota: bien ? `Encontraste las ${pedidas.length} cartas` : 'Con un error se termina' };
    },
    destruir() {},
    prueba: () => ({ cartas: cartas.map(c => ({ n: `${articulo(c)} ${nombre(c)}`, casilla: c.casilla })) }),
  };
}
