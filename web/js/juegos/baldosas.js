// Memoria: repite el orden en que se encienden las baldosas del templo.
import { entero, barajar } from '../base/azar.js';
export const nivelBaldosas = n => ({ lado: n < 5 ? 3 : 4, largo: Math.min(3 + Math.floor(n / 2), 12), ms: Math.max(620 - n * 28, 300), rondas: 2, reves: n >= 6 && n % 2 === 0 });

export default async function crear({ caja, reloj, kit }) {
  const { son } = kit;
  let cfg, azar, camino = [];
  caja.innerHTML = '<div class="templo"><i class="antorcha"><i></i></i><i class="antorcha"><i></i></i><div class="guardian"><img src="img/3d/idolo.webp" alt="" width="580" height="400"><i></i><i></i></div>' + Array.from({ length: 8 }, (_, i) => `<i class="chispa-t" style="--k:${i}"></i>`).join('') + '<div class="losas"></div></div>';
  const losas = caja.querySelector('.losas');
  const templo = caja.firstChild, mira = v => { templo.dataset.ojos = v; };
  const prende = async (b, ms, clase = 'luz') => { b.classList.add(clase); await reloj.espera(ms); b.classList.remove(clase); };
  return {
    preparar(n, a, esp) {
      cfg = nivelBaldosas(n); if (esp) { cfg.rondas = 3; cfg.reves = false; } azar = a; mira(''); losas.style.setProperty('--c', cfg.lado);
      losas.replaceChildren(...Array.from({ length: cfg.lado ** 2 }, (_, i) => { const b = document.createElement('button'); b.type = 'button'; b.disabled = true; b.setAttribute('aria-label', `Baldosa ${i + 1}`); b.style.setProperty('--n', i); return b; }));
    },
    muestra() { [1, 3, 5].forEach(i => losas.children[i]?.classList.add('luz')); },
    async demo() {
      const c = [...losas.children], t = barajar(Math.random, c).slice(0, 3); c.forEach(b => { b.className = ''; delete b.dataset.o; });
      kit.paso(0); for (const [i, b] of t.entries()) { b.dataset.o = i + 1; await prende(b, 480); await reloj.espera(130); }
      kit.paso(1); for (const b of t) { await kit.toca(b); b.classList.add('luz'); delete b.dataset.o; await reloj.espera(120); }
      kit.mano(null); await reloj.espera(700); kit.paso(2); t.forEach(b => { b.className = ''; }); const mal = c.find(b => !t.includes(b)); await kit.toca(mal); mal.classList.add('mal'); await reloj.espera(900); mal.className = '';
    },
    async jugar() {
      [...losas.children].forEach(b => { b.className = ''; });
      let bien = true, hechos = 0; const total = cfg.rondas * cfg.largo + cfg.rondas * (cfg.rondas - 1) / 2;
      mira('ve'); const pide = cfg.reves ? 'Memoriza, irá *al revés*' : 'Memoriza el *orden*', toca = cfg.reves ? 'Repítelo *al revés*' : 'Repite el *orden*';
      kit.turno('mira'); kit.decir(pide); await reloj.espera(1100);
      for (let r = 0; r < cfg.rondas && bien; r++) {
        camino = []; for (let i = 0; i < cfg.largo + r; i++) { let x; do x = entero(azar, 0, losas.children.length - 1); while (x === camino.at(-1)); camino.push(x); }
        kit.turno('mira'); kit.decir(pide); kit.pasos(camino.length, 0);
        mira('ve'); await reloj.espera(500);
        // Al comienzo cada baldosa trae su número; después hay que guardarlo en la cabeza.
        for (const [i, x] of camino.entries()) { son.tono(x); kit.pasos(camino.length, i + 1); if (kit.aprende) losas.children[x].dataset.o = i + 1; await prende(losas.children[x], cfg.ms); delete losas.children[x].dataset.o; await reloj.espera(cfg.ms * .32); }
        if (cfg.reves) camino.reverse();
        kit.turno('tuya'); kit.decir(toca); kit.pasos(camino.length, 0); mira('tuya');
        let cerrar, k = 0; const listo = new Promise(ok => { cerrar = ok; });
        const ayuda = () => kit.pista(k ? 3500 : 2600, () => kit.apunta(losas.children[camino[k]], k ? 'Sigue aquí' : 'Empieza aquí')); ayuda(); kit.pensar();
        [...losas.children].forEach((b, i) => { b.disabled = false; b.onclick = () => {
          if (reloj.pausado || k >= camino.length) return;
          kit.senal(null); kit.pista(0); kit.penso();
          if (i !== camino[k]) { kit.decir('Era *esta*'); bien = false; mira('mal'); b.classList.add('mal'); losas.children[camino[k]].classList.add('bien'); k = 99; return cerrar(); }
          k++; hechos++; kit.avance(hechos / total); kit.pasos(camino.length, k); son.tono(i); son.piedra(); kit.vibrar(15); b.classList.remove('toca'); void b.offsetWidth; b.classList.add('toca'); if (k === camino.length) cerrar(); else ayuda();
        }; });
        await listo; [...losas.children].forEach(b => { b.disabled = true; });
        if (bien) { mira('bien'); kit.decir(r + 1 < cfg.rondas ? '¡Bien! Ahora *uno más*' : '¡Camino *completo*!'); await reloj.espera(250); [...losas.children].forEach(b => b.classList.add('luz')); son.acierto(); await reloj.espera(500); [...losas.children].forEach(b => { b.className = ''; }); } else { son.pierde(); kit.vibrar(150); await reloj.espera(1300); }
        await reloj.espera(300);
      }
      if (bien) son.gana();
      return { bien, puntos: Math.round(100 * hechos / total), titulo: bien ? '¡Abriste el templo!' : 'El templo se cerró', nota: `${hechos} de ${total} pasos` };
    },
    destruir() {},
    prueba: () => ({ camino }),
  };
}
