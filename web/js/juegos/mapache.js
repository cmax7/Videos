// Memoria: el mapache se lleva algo de la repisa mientras está oscuro. ¿Qué falta?
import { barajar } from '../base/azar.js';
const COSAS = { robot: 'el robot', oso: 'el oso', cohete: 'el cohete', pato: 'el pato', trompo: 'el trompo', barco: 'el barco', cactus: 'el cactus', corona: 'la corona', reloj: 'el reloj', tren: 'el tren', pelota: 'la pelota', tambor: 'el tambor', aros: 'los aros', guitarra: 'la guitarra', hongo: 'el hongo', cubo: 'el cubo' };
export const nivelMapache = n => { const cosas = Math.min(4 + Math.floor((n + 1) / 2), 12); return { cosas, ver: Math.max(cosas * (900 - n * 30), 3500), mezcla: n >= 3, opciones: n < 3 ? 3 : 4, rondas: 2 }; };
const foto = c => `<img src="img/3d/j-${c}.webp" alt="${COSAS[c]}" width="320" height="320" draggable="false">`;

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, robada = null;
  caja.innerHTML = '<div class="tienda"><div class="repisa"></div><div class="sospechas"></div><div class="noche"><img src="img/3d/mapache.webp" alt="" width="720" height="720"></div></div>';
  const repisa = caja.querySelector('.repisa'), sospechas = caja.querySelector('.sospechas'), noche = caja.querySelector('.noche');
  await Promise.all([...Object.keys(COSAS).map(c => `j-${c}`), 'mapache'].map(n => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = `img/3d/${n}.webp`; })));
  function poner(lista) { const cols = cfg.cosas <= 6 ? 3 : 4; lista = [...lista, ...Array(Math.ceil(cfg.cosas / cols) * cols - lista.length).fill(null)]; repisa.style.cssText = `--c:${cols};--f:${Math.ceil(cfg.cosas / cols)}`; repisa.replaceChildren(...lista.map(c => { const d = document.createElement('div'); d.innerHTML = c ? foto(c) : ''; return d; })); }
  return {
    preparar(n, a) { cfg = nivelMapache(n); azar = a; repisa.replaceChildren(); sospechas.replaceChildren(); noche.className = 'noche'; },
    muestra() { poner(['robot', 'corona', 'tren', 'oso', 'cohete', 'reloj'].slice(0, cfg.cosas)); },
    async jugar() {
      let aciertos = 0;
      for (let r = 0; r < cfg.rondas; r++) {
        const todas = barajar(azar, Object.keys(COSAS)), hay = todas.slice(0, cfg.cosas), fuera = todas.slice(cfg.cosas); robada = hay[Math.floor(azar() * hay.length)];
        sospechas.replaceChildren(); poner(hay); kit.decir('Memoriza los juguetes');
        await reloj.animar(cfg.ver, t => kit.avance(t));
        kit.decir(''); noche.classList.add('cae'); son.apagon(); await reloj.espera(450);
        noche.classList.add('pasa'); son.deslizar(.9); await reloj.espera(1250);
        const quedan = hay.map(c => (c === robada ? null : c)); poner(cfg.mezcla ? [...barajar(azar, quedan.filter(Boolean)), null] : quedan);
        noche.className = 'noche'; son.ya(); kit.decir('¿Qué se robó?');
        const lista = barajar(azar, [robada, ...fuera.slice(0, cfg.opciones - 1)]);
        sospechas.style.setProperty('--c', lista.length);
        const elegida = await new Promise(ok => sospechas.replaceChildren(...lista.map(c => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = foto(c); b.onclick = () => { if (!reloj.pausado) ok(c); }; return b; })));
        [...sospechas.children].forEach((b, i) => { b.disabled = true; if (lista[i] === robada) b.classList.add('bien'); else if (lista[i] === elegida) b.classList.add('mal'); });
        const bien = elegida === robada;
        if (bien) { aciertos++; son.acierto(); kit.vibrar(25); kit.decir('¡Lo descubriste!'); } else { son.pierde(); kit.vibrar(150); kit.decir(`Se robó ${COSAS[robada]}`); }
        await reloj.espera(bien ? 1000 : 1700);
        if (!bien) break;
      }
      sospechas.replaceChildren();
      const bien = aciertos === cfg.rondas; if (bien) son.gana();
      return { bien, puntos: Math.round(100 * aciertos / cfg.rondas), titulo: bien ? '¡Atrapaste al mapache!' : 'El mapache se escapó', nota: `Descubriste ${aciertos} de ${cfg.rondas} robos` };
    },
    destruir() {},
    prueba: () => ({ robada, opcion: [...sospechas.querySelectorAll('img')].findIndex(i => i.src.includes(`j-${robada}.`)) }),
  };
}
