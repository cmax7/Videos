// Memoria: se corta la luz, el mapache se escurre entre los juguetes y se lleva uno. ¿Cuál falta?
import { barajar } from '../base/azar.js';
const COSAS = { robot: 'el robot', oso: 'el oso', cohete: 'el cohete', pato: 'el pato', trompo: 'el trompo', barco: 'el barco', cactus: 'el cactus', corona: 'la corona', reloj: 'el reloj', tren: 'el tren', pelota: 'la pelota', tambor: 'el tambor', aros: 'los aros', guitarra: 'la guitarra', hongo: 'el hongo', cubo: 'el cubo' };
export const nivelMapache = n => { const cosas = Math.min(4 + Math.floor((n + 1) / 2), 12); return { cosas, ver: Math.max(cosas * (900 - n * 30), 3500), mezcla: n >= 3, opciones: n < 3 ? 3 : 4, rondas: n < 6 ? 2 : 3 }; };
// Dónde termina la base de cada juguete en su imagen: así todos se apoyan a la misma altura de la repisa.
const BASE = { aros: 302, barco: 269, cactus: 284, cohete: 290, corona: 289, cubo: 316, guitarra: 270, hongo: 285, oso: 298, pato: 272, pelota: 277, reloj: 273, robot: 282, tambor: 305, tren: 300, trompo: 265 };
const foto = c => `<img src="img/3d/j-${c}.webp" alt="${COSAS[c]}" width="320" height="320" draggable="false">`;

export default async function crear({ caja, reloj, kit, quieto }) {
  const { son } = kit;
  let cfg, azar, robada = null, robadas = [];
  caja.innerHTML = '<div class="tienda"><div class="repisa"></div><div class="sospechas"></div><i class="ladron huye"></i><div class="noche"></div><i class="ladron asoma"></i></div>';
  const tienda = caja.firstChild, repisa = caja.querySelector('.repisa'), sospechas = caja.querySelector('.sospechas'), noche = caja.querySelector('.noche'), fugitivo = caja.querySelector('.huye'), cara = caja.querySelector('.asoma');
  const ladron = document.createElement('i'); ladron.className = 'ladron';
  await Promise.all([...Object.keys(COSAS).map(c => `j-${c}`), 'mapache-hoja'].map(n => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = `img/3d/${n}.webp`; })));
  // cuadro de la hoja: fila 0 camina agachado, fila 1 huye con el saco, fila 2 de frente
  const cuadro = (e, col, fila) => { e.style.backgroundPosition = `${col / 7 * 100}% ${fila * 50}%`; };
  function poner(lista, entra) {
    const cols = cfg.cosas <= 6 || cfg.cosas === 9 ? 3 : 4, filas = Math.ceil(cfg.cosas / cols); lista = [...lista, ...Array(filas * cols - lista.length).fill(null)];
    repisa.style.cssText = `--c:${cols};--f:${filas}`; repisa.classList.toggle('entra', !!entra);
    repisa.replaceChildren(...lista.map((c, i) => { const d = document.createElement('div'); d.style.setProperty('--n', i); if (c) { d.innerHTML = foto(c); d.style.setProperty('--b', ((280 - BASE[c]) / 3.2).toFixed(1)); } return d; }));
  }
  const luz = (x, y, r) => { noche.style.setProperty('--x', `${x}px`); noche.style.setProperty('--y', `${y}px`); noche.style.setProperty('--r', `${r}px`); };
  // Pasa por TODAS las repisas y junto a TODOS los juguetes, así el recorrido no delata cuál se lleva.
  async function escurrirse() {
    const cols = Number(repisa.style.getPropertyValue('--c')), celdas = [...repisa.children], filas = celdas.length / cols, base = tienda.getBoundingClientRect(), R = repisa.getBoundingClientRect(), alto = celdas[0].offsetHeight, ancho = celdas[0].offsetWidth, tam = Math.min(alto * 1.18, ancho * 1.5, 210), dura = Math.max(1250 - filas * 130, 700);
    ladron.style.width = ladron.style.height = `${tam}px`; repisa.append(ladron);
    for (let f = 0; f < filas; f++) {
      const der = f % 2 === 0, y = celdas[f * cols].offsetTop + alto - tam * .845, tocados = new Set();
      son.deslizar(.5);
      await reloj.animar(dura, t => {
        const u = der ? t : 1 - t, x = -tam * .85 + (repisa.clientWidth + tam * .7) * u, centro = x + tam * .55, k = Math.floor(t * dura / 62) % 8, salto = Math.abs(Math.sin(t * Math.PI * cols)) * tam * .05;
        cuadro(ladron, k, 0); ladron.style.transform = `translate(${x}px,${y - salto}px) scaleX(${der ? 1 : -1})`;
        luz(R.left - base.left + centro, R.top - base.top + y + tam * .6, tam * .78);
        for (let c = 0; c < cols; c++) { const d = celdas[f * cols + c], m = d.offsetLeft + ancho / 2; d.style.zIndex = (c + f) % 2 ? 3 : 1; if (!tocados.has(c) && Math.abs(centro - m) < ancho * .4) { tocados.add(c); d.classList.remove('roza'); void d.offsetWidth; d.classList.add('roza'); if (c % 2) son.toque(); } }
      });
    }
    ladron.remove();
  }
  async function fuga() { // ya con la luz encendida, cruza corriendo con el saco lleno
    const w = tienda.clientWidth, tam = Math.min(w * .42, 190), y = Math.max(repisa.offsetTop + repisa.offsetHeight - tam * .3, sospechas.offsetTop - tam * .84); fugitivo.style.width = fugitivo.style.height = `${tam}px`; fugitivo.classList.add('ve');
    await reloj.animar(950, t => { cuadro(fugitivo, Math.floor(t * 950 / 55) % 8, 1); fugitivo.style.transform = `translate(${-tam + (w + tam * 1.2) * t}px,${y}px)`; });
    fugitivo.classList.remove('ve');
  }
  const asoma = col => { cuadro(cara, col, 2); cara.classList.remove('sale'); void cara.offsetWidth; cara.classList.add('sale'); };
  return {
    preparar(n, a, esp) { cfg = nivelMapache(n); cfg.roba = esp ? 2 : 1; cfg.mezcla ||= esp; azar = a; repisa.replaceChildren(); sospechas.replaceChildren(); noche.className = 'noche'; fugitivo.classList.remove('ve'); cara.classList.remove('sale'); },
    muestra() { poner(['robot', 'corona', 'tren', 'oso', 'cohete', 'reloj', 'hongo', 'pato', 'barco', 'cubo', 'aros', 'cactus'].slice(0, cfg.cosas)); },
    async demo() {
      const c = [...repisa.children].filter(d => d.querySelector('img')); c.forEach(d => d.classList.remove('hueco', 'roba'));
      kit.paso(0); for (const d of c) { d.classList.add('foco'); await reloj.espera(230); d.classList.remove('foco'); }
      kit.paso(1); const d = c[Math.floor(Math.random() * c.length)]; await reloj.espera(250); d.classList.add('roba'); await reloj.espera(420); d.classList.add('hueco'); await reloj.espera(700);
      kit.paso(2); await kit.toca(d); d.classList.remove('hueco', 'roba'); d.classList.add('foco'); await reloj.espera(900); d.classList.remove('foco');
    },
    async jugar() {
      let aciertos = 0;
      for (let r = 0; r < cfg.rondas; r++) {
        const todas = barajar(azar, Object.keys(COSAS)), hay = todas.slice(0, cfg.cosas), fuera = todas.slice(cfg.cosas); robadas = barajar(azar, hay).slice(0, cfg.roba); robada = robadas[0];
        cara.classList.remove('sale'); sospechas.replaceChildren(); poner(hay, true); kit.turno('mira'); kit.decir('Memoriza los *juguetes*'); kit.pasos(cfg.rondas, r);
        // Al comienzo una luz los recorre uno a uno: enseña a mirar en orden.
        const cron = kit.tiempo(cfg.ver); let va = -1; await reloj.animar(cfg.ver, t => { cron(t); if (!kit.aprende) return; const k = Math.floor((t * 1.35 - .12) * hay.length); if (k !== va) { repisa.children[va]?.classList.remove('foco'); va = k; if (k >= 0 && k < hay.length) { repisa.children[k].classList.add('foco'); son.madera(); } } });
        kit.decir('¿Quién anda *ahí*?'); luz(-300, 0, 10); noche.classList.add('cae'); son.apagon(); await reloj.espera(520);
        if (!quieto) await escurrirse();
        kit.decir(''); noche.classList.add('negra'); await reloj.espera(260); son.tapa(); await reloj.espera(420);
        const quedan = hay.map(c => (robadas.includes(c) ? null : c)); poner(cfg.mezcla ? [...barajar(azar, quedan.filter(Boolean)), ...robadas.map(() => null)] : quedan);
        noche.className = 'noche'; son.ya(); kit.turno('tuya'); kit.decir(cfg.roba > 1 ? '¿Qué *dos* se robó?' : '¿Qué se *robó*?', cfg.mezcla ? 'Los juguetes cambiaron de lugar' : 'Mira el hueco'); if (!cfg.mezcla) repisa.children[hay.indexOf(robada)]?.classList.add('hueco'); if (!quieto) fuga();
        const lista = barajar(azar, [...robadas, ...fuera.slice(0, cfg.opciones - robadas.length)]);
        sospechas.style.setProperty('--c', lista.length);
        kit.pista(1600, () => kit.apunta(sospechas, '¿Cuál falta arriba?', '', 0));
        kit.pensar(); let queda = robadas.length;
        const elegida = await new Promise(ok => sospechas.replaceChildren(...lista.map((c, i) => { const b = document.createElement('button'); b.type = 'button'; b.style.setProperty('--n', i); b.innerHTML = foto(c); b.onclick = () => { if (reloj.pausado || b.disabled) return; if (robadas.includes(c) && --queda) { b.disabled = true; b.classList.add('bien'); robada = robadas.find(x => x !== c); kit.decir('¡Bien! Falta *uno*'); son.acierto(); return; } ok(c); }; return b; })));
        kit.senal(null); kit.pista(0); kit.penso();
        [...sospechas.children].forEach((b, i) => { b.disabled = true; if (robadas.includes(lista[i])) b.classList.add('bien'); else if (lista[i] === elegida) b.classList.add('mal'); });
        const bien = robadas.includes(elegida); asoma(bien ? 0 : 1);
        if (bien) { aciertos++; son.acierto(); kit.vibrar(25); kit.decir(`Se llevó ${robadas.map(x => `*${COSAS[x]}*`).join(' y ')}`, '¡Lo descubriste!'); } else { son.pierde(); kit.vibrar(150); kit.decir(`Se llevó ${robadas.map(x => `*${COSAS[x]}*`).join(' y ')}`); }
        await reloj.espera(bien ? 1350 : 1900);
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
