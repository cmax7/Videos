// Cálculo: resuelve la cuenta antes de que la roca llegue a la ciudad.
import { barajar, entero, elegir } from '../base/azar.js';
import { pedazos } from '../efectos.js';

export function cuenta(n, azar, jefe) {
  const tipos = n < 2 ? ['+'] : n < 4 ? ['+', '-'] : n < 7 ? ['+', '-', '×'] : ['+', '-', '×', '×+'];
  const t = jefe ? '×+' : elegir(azar, tipos), tope = Math.min(8 + n * 4, 60);
  let texto, r;
  if (t === '+') { const a = entero(azar, 2, tope), b = entero(azar, 2, tope); r = a + b; texto = `${a} + ${b}`; }
  if (t === '-') { const a = entero(azar, 5, tope + 6), b = entero(azar, 1, a - 1); r = a - b; texto = `${a} – ${b}`; }
  if (t === '×') { const m = Math.min(4 + Math.floor(n / 2), 12), a = entero(azar, 2, m), b = entero(azar, 2, 9); r = a * b; texto = `${a} × ${b}`; }
  if (t === '×+') { const a = entero(azar, 2, 9), b = entero(azar, 2, 9), c = entero(azar, 1, 20); r = a * b + c; texto = `${a} × ${b} + ${c}`; }
  // Respuestas parecidas, para que no baste con mirar de reojo.
  const otras = new Set();
  for (const d of barajar(azar, [1, -1, 2, -2, 10, -10, 3])) if (r + d >= 0 && otras.size < 2) otras.add(r + d);
  return { texto, r, opciones: barajar(azar, [r, ...otras]) };
}
export const nivelVolcan = n => ({ rocas: Math.min(6 + Math.floor(n / 2), 14), ms: Math.max(7400 - n * 420, 3000) });

export default async function crear({ caja, reloj, kit, quieto }) {
  const { son } = kit;
  let cfg, azar, nivel;
  caja.innerHTML = '<div class="volcan"><i class="crater"></i><i class="estallido"></i>' + Array.from({ length: 7 }, (_, i) => `<i class="brasa" style="--k:${i}"></i>`).join('') + '<i class="llamas"></i><i class="llamas"></i><i class="llamas"></i><div class="roca" hidden><i></i><b></b></div><div class="opciones"></div></div>';
  const roca = caja.querySelector('.roca'), opciones = caja.querySelector('.opciones'), cielo = caja.querySelector('.volcan');
  const estallido = caja.querySelector('.estallido'), crater = caja.querySelector('.crater');
  // La roca sale del cráter, sube un poco y cae hacia la ciudad creciendo. La cuenta se lee siempre del mismo tamaño.
  const llamas = [...caja.querySelectorAll('.llamas')];
  let va = 0;
  const poner = (t, x) => { va = t;
    const H = cielo.clientHeight, acostado = H < 520, y = H * (acostado ? .30 : .30) + H * (acostado ? .30 : .37) * t ** 1.25 - Math.sin(Math.PI * Math.min(1, t * 2.6)) * H * (acostado ? .04 : .055), u = Math.min(1, t * 2.4);
    roca.style.transform = `translate(-50%,-50%) translate(${x * Math.min(1, t * 1.7)}px,${y}px)`; roca.style.setProperty('--t', .66 + .34 * (1 - (1 - u) ** 2));
  };
  const lanzar = () => { crater.classList.remove('lanza'); void crater.offsetWidth; crater.classList.add('lanza'); };
  const botones = lista => opciones.replaceChildren(...lista.map(o => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; return b; }));

  return {
    preparar(n, a, esp) { nivel = n; cfg = nivelVolcan(n); cfg.jefe = esp; azar = a; roca.hidden = true; roca.className = 'roca'; opciones.replaceChildren(); llamas.forEach(l => l.classList.remove('arde')); },
    muestra() { roca.hidden = false; roca.lastChild.textContent = '7 + 5'; poner(0.22, 0); botones([11, 12, 15]); [...opciones.children].forEach(b => { b.disabled = true; }); },
    async demo() {
      const uno = async (texto, r, bien) => {
        roca.className = 'roca'; poner(0, 0); roca.hidden = false; roca.lastChild.textContent = texto; botones(bien ? [r - 1, r, r + 3] : [r, r + 2, r - 2]); [...opciones.children].forEach(b => { b.disabled = true; }); lanzar();
        if (bien) { await reloj.animar(1500, t => poner(t * .55, 0)); kit.paso(1); await kit.toca(opciones.children[1]); opciones.children[1].classList.add('bien'); roca.classList.add('rota'); const q = roca.getBoundingClientRect(); pedazos(q.left + q.width / 2, q.top + q.height / 2); await reloj.espera(1000); kit.mano(null); return; }
        await reloj.animar(1700, t => poner(t * t * 1.15, 0)); roca.classList.add('choca'); llamas[0].style.left = estallido.style.left = '50%'; llamas[0].classList.add('arde'); estallido.classList.remove('va'); void estallido.offsetWidth; estallido.classList.add('va'); await reloj.espera(1300); llamas[0].classList.remove('arde');
      };
      kit.paso(0); await uno('7 + 5', 12, true); kit.paso(2); await uno('9 + 4', 13, false);
    },
    async jugar() {
      let vidas = 3, aciertos = 0, hechas = 0;
      roca.hidden = true; opciones.replaceChildren(); llamas.forEach(l => l.classList.remove('arde')); kit.vidas(3);
      kit.turno('mira', 'Prepárate'); kit.decir('Resuelve y *rompe la roca*');
      await reloj.espera(1000);
      kit.decir(''); kit.golpe('¡ERUPCIÓN!'); son.golpe();
      await reloj.espera(900);
      for (let i = 0; i < cfg.rocas && vidas; i++) {
        const jefe = cfg.jefe && i === cfg.rocas - 1, c = cuenta(jefe ? 99 : nivel, azar, jefe), x = jefe ? 0 : (azar() - 0.5) * Math.min(cielo.clientWidth * 0.3, 380);
        if (jefe) { kit.golpe('¡ROCA GIGANTE!'); son.especial(); await reloj.espera(900); }
        const ms = jefe ? Math.max(cfg.ms * 2.2, 9000) : cfg.ms;
        roca.className = jefe ? 'roca jefe' : 'roca'; poner(0, x); roca.hidden = false; roca.lastChild.textContent = c.texto;
        botones(c.opciones); lanzar(); if (!i) kit.turno('tuya', 'Calcula'); kit.decir('');
        kit.pista(i ? 4200 : 1500, () => { if (i) kit.apunta(opciones.children[c.opciones.indexOf(c.r)], 'Es esta'); else kit.apunta(opciones, 'Toca el resultado', 'plana', -.12); });
        let apuro = 0;
        let elegida = null, cerrar;
        const toque = new Promise(ok => { cerrar = ok; }); kit.pensar();
        [...opciones.children].forEach((b, k) => { b.onclick = () => { if (reloj.pausado || elegida) return; elegida = b; cerrar(c.opciones[k]); }; });
        const caida = reloj.animar(ms, t => { if (elegida) return; poner(t, x); const q = Math.floor(t * ms / 420); if (t > .62 && q !== apuro) { apuro = q; son.tic(); } roca.classList.toggle('urge', t > .62); }).then(() => null);
        const r = await Promise.race([toque, caida]); reloj.cancelar(); kit.senal(null); kit.pista(0);
        const bien = r === c.r; if (bien) kit.penso();
        [...opciones.children].forEach((b, k) => { b.disabled = true; if (c.opciones[k] === c.r) b.classList.add('bien'); else if (b === elegida) b.classList.add('mal'); });
        // La cuenta resuelta queda a la vista: así también se aprende de las que se fallan.
        kit.decir(`${c.texto} = *${c.r}*`, r === null ? 'Se acabó el tiempo' : '');
        if (bien) { aciertos++; roca.classList.add('rota'); { const q = roca.getBoundingClientRect(); pedazos(q.left + q.width / 2, q.top + q.height / 2); } son.quiebra(); son.acierto(); kit.vibrar(25); }
        else { const t0 = va; son.deslizar(.3); await reloj.animar(90 + 240 * (1.2 - t0), t => poner(t0 + (1.2 - t0) * t * t, x)); roca.classList.add('choca'); vidas--; kit.vidas(vidas); llamas[2 - vidas].style.left = estallido.style.left = `calc(50% + ${x}px)`; llamas[2 - vidas].classList.add('arde'); estallido.classList.remove('va'); void estallido.offsetWidth; estallido.classList.add('va'); son.golpe(); kit.vibrar(150); if (!quieto) { cielo.classList.remove('tiembla'); void cielo.offsetWidth; cielo.classList.add('tiembla'); } }
        hechas = i + 1; kit.avance(hechas / cfg.rocas);
        await reloj.espera(bien ? 620 : 1300);
      }
      roca.hidden = true; opciones.replaceChildren();
      const bien = vidas > 0;
      if (bien) son.gana();
      return { bien, fallos: 3 - vidas, puntos: Math.round(100 * aciertos / cfg.rocas), titulo: bien ? '¡Salvaste la ciudad!' : 'Ganó el volcán', nota: `${aciertos} de ${bien ? cfg.rocas : hechas} rocas rotas` };
    },
    destruir() {},
  };
}
