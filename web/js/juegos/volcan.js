// Cálculo: resuelve la cuenta antes de que la roca llegue a la ciudad.
import { barajar, entero, elegir } from '../base/azar.js';

export function cuenta(n, azar) {
  const tipos = n < 2 ? ['+'] : n < 4 ? ['+', '-'] : n < 7 ? ['+', '-', '×'] : ['+', '-', '×', '×+'];
  const t = elegir(azar, tipos), tope = Math.min(8 + n * 4, 60);
  let texto, r;
  if (t === '+') { const a = entero(azar, 2, tope), b = entero(azar, 2, tope); r = a + b; texto = `${a} + ${b}`; }
  if (t === '-') { const a = entero(azar, 5, tope + 6), b = entero(azar, 1, a - 1); r = a - b; texto = `${a} − ${b}`; }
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
  const edificios = Array.from({ length: 13 }, (_, i) => { const h = 34 + (i * 37 % 46), x = i * 32 - 6; return `<path d="M${x} 300v-${h}h27v${h}z" fill="${i % 2 ? '#2a0d1c' : '#3a1224'}"/>` + [0, 1, 2].map(k => (i + k) % 3 ? `<path d="M${x + 5 + (k % 2) * 10} ${300 - h + 8 + k * 9}h6v5h-6z" fill="#ffc14a"/>` : '').join(''); }).join('');
  caja.innerHTML = `<div class="volcan"><svg class="paisaje" viewBox="0 0 400 300" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <defs><linearGradient id="lava" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#ffd34d"/><stop offset="1" stop-color="#ff4d1a"/></linearGradient></defs>
    <circle cx="200" cy="112" r="96" fill="#ff7a2b" opacity=".35"/><circle cx="200" cy="112" r="56" fill="#ffc24a" opacity=".4"/>
    <path d="M20 300L166 108q34 14 68 0L380 300z" fill="#4a1630"/><path d="M234 108L380 300H250L214 114z" fill="#33102a"/>
    <path d="M166 108q34 14 68 0-6 18-16 22-2 40 14 66 10 30-4 52-14-22-24-42-8 28-30 52 2-40 8-66 6-34-4-60-8-6-12-24z" fill="url(#lava)"/>
    <path d="M0 300v-44l60-22 40 26 70-14 60 18 70-26 100 24v38z" fill="#210a18"/>${edificios}</svg>
    <div class="roca" hidden><b></b></div><div class="opciones"></div></div>`;
  const roca = caja.querySelector('.roca'), opciones = caja.querySelector('.opciones'), cielo = caja.querySelector('.volcan');
  const poner = (t, x) => { roca.style.transform = `translate(-50%,-50%) translate(${x}px,${t * (cielo.clientHeight * 0.38)}px)`; };
  const botones = lista => opciones.replaceChildren(...lista.map(o => { const b = document.createElement('button'); b.type = 'button'; b.textContent = o; return b; }));

  return {
    preparar(n, a) { nivel = n; cfg = nivelVolcan(n); azar = a; roca.hidden = true; roca.className = 'roca'; opciones.replaceChildren(); },
    muestra() { roca.hidden = false; roca.firstChild.textContent = '7 + 5'; poner(0.25, 0); botones([11, 12, 15]); [...opciones.children].forEach(b => { b.disabled = true; }); },
    async jugar() {
      let vidas = 3, aciertos = 0, hechas = 0;
      roca.hidden = true; opciones.replaceChildren(); kit.vidas(3);
      kit.decir('Resuelve y rompe la roca');
      await reloj.espera(1000);
      kit.decir(''); kit.golpe('¡ERUPCIÓN!'); son.golpe();
      await reloj.espera(900);
      for (let i = 0; i < cfg.rocas && vidas; i++) {
        const c = cuenta(nivel, azar), x = (azar() - 0.5) * Math.min(cielo.clientWidth * 0.35, 260);
        roca.className = 'roca'; roca.hidden = false; roca.firstChild.textContent = c.texto;
        botones(c.opciones);
        let elegida = null, cerrar;
        const toque = new Promise(ok => { cerrar = ok; });
        [...opciones.children].forEach((b, k) => { b.onclick = () => { if (reloj.pausado || elegida) return; elegida = b; cerrar(c.opciones[k]); }; });
        const caida = reloj.animar(cfg.ms, t => { if (!elegida) poner(t, x * (1 - t * 0.4)); }).then(() => null);
        const r = await Promise.race([toque, caida]);
        const bien = r === c.r;
        [...opciones.children].forEach((b, k) => { b.disabled = true; if (c.opciones[k] === c.r) b.classList.add('bien'); else if (b === elegida) b.classList.add('mal'); });
        if (bien) { aciertos++; roca.classList.add('rota'); son.acierto(); kit.vibrar(25); }
        else { vidas--; kit.vidas(vidas); roca.classList.add('choca'); son.golpe(); kit.vibrar(150); if (!quieto) { cielo.classList.remove('tiembla'); void cielo.offsetWidth; cielo.classList.add('tiembla'); } }
        reloj.cancelar();
        hechas = i + 1; kit.avance(hechas / cfg.rocas);
        await reloj.espera(bien ? 480 : 1100);
      }
      roca.hidden = true; opciones.replaceChildren();
      const bien = vidas > 0;
      if (bien) son.gana();
      return { bien, puntos: Math.round(100 * aciertos / cfg.rocas), titulo: bien ? '¡Ciudad a salvo!' : 'La lava ganó esta vez', nota: `${aciertos} de ${bien ? cfg.rocas : hechas} rocas rotas` };
    },
    destruir() {},
  };
}
