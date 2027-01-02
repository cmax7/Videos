import { nivel, generar } from './bolita-logica.js';

export default async function crear({ caja, reloj, kit, quieto }) {
  const { crearEscena } = await import('./bolita-escena.js');
  const lienzo = document.createElement('canvas');
  lienzo.className = 'lleno'; lienzo.setAttribute('aria-hidden', 'true');
  const numeros = document.createElement('div');
  numeros.id = 'numeros';
  caja.append(lienzo, numeros);
  let escena, cfg, partida;
  escena = crearEscena(lienzo, reloj, quieto, () => colocar());
  const { son } = kit;

  function colocar() {
    const botones = [...numeros.children];
    if (!botones.length) return;
    const lista = escena.enPantalla(), filas = [...new Set(lista.map(v => v.fila))];
    const altos = filas.map(f => lista.find(v => v.fila === f).py);
    const alto = Math.min(...altos.slice(1).map((y, i) => y - altos[i]), 110);
    const xs = lista.map(v => v.px), ancho = Math.min(Math.max(...xs) - Math.min(...xs), 330) / 2.15;
    botones.forEach((b, i) => { b.style.cssText = `left:${lista[i].px}px;top:${lista[i].py}px;width:${ancho}px;height:${alto - 2}px`; });
  }

  return {
    preparar(n, azar, esp) {
      cfg = nivel(n); if (esp) Object.assign(cfg, { apagon: true, giros: Math.max(1, cfg.giros), juntos: 1, aviso: '' });
      partida = generar(cfg, azar);
      numeros.replaceChildren();
      escena.armar(cfg, partida);
    },
    muestra() { escena.levantar(partida.bola, 1.05, 600, true); },
    async demo() {
      const v = partida.bola, m = partida.pasos.map(p => p.movimientos).filter(x => x.length).slice(0, 3), centro = () => { const p = escena.enPantalla().find(x => x.vaso === v); return [p.px, p.py]; };
      kit.paso(0); await escena.levantar(v, 1.05, 420, true); await reloj.espera(700); await escena.levantar(v, 0, 260); await reloj.espera(200);
      kit.paso(1); for (const x of m) { await escena.mover(x, 520); await reloj.espera(90); }
      kit.paso(2); await kit.tocaEn(...centro()); await escena.levantar(v, 1.05, 420, true); await reloj.espera(1000); kit.mano(null); await escena.levantar(v, 0, 260);
      for (const x of m.reverse()) await escena.mover(x.map(o => ({ ...o, de: o.a, a: o.de })), 420); // vuelve a su lugar para empezar de nuevo
    },
    async jugar() {
      kit.turno('mira'); kit.decir('Mira *dónde está*');
      if (cfg.aviso) kit.golpe(cfg.aviso);
      await reloj.espera(350);
      await escena.levantar(partida.bola, 1.05, 420, true);
      { const v = escena.enPantalla().find(v => v.vaso === partida.bola); if (kit.aprende && v) kit.senal(v.px, v.py - 6, 'Este es tu vaso'); }
      await reloj.espera((cfg.aviso ? 1100 : 800) + (kit.aprende ? 700 : 0)); kit.senal(null);
      await escena.levantar(partida.bola, 0, 260);
      son.tapa();
      await reloj.espera(260);
      kit.turno('mira', 'Síguelo'); kit.decir('No lo *pierdas*'); kit.golpe('¡YA!'); son.ya();
      await reloj.espera(380);
      const total = partida.pasos.length;
      for (let i = 0; i < total; i++) {
        const p = partida.pasos[i];
        if (p.apagon) { kit.golpe('¡APAGÓN!'); son.apagon(); reloj.animar(500, t => escena.apagar(t)); }
        if (p.giro) { kit.golpe('¡GIRA!'); escena.girar(p.giro, cfg.ms * 2.2 * Math.max(1, Math.abs(p.giro) * 0.8)); }
        son.deslizar(cfg.ms / 1000); if (i === 1) kit.decir('');
        reloj.animar(cfg.ms, t => kit.avance((i + t) / total));
        await escena.mover(p.movimientos, cfg.ms);
        await reloj.espera(cfg.ms * 0.16);
      }
      await reloj.espera(500);
      if (cfg.apagon) reloj.animar(500, t => escena.apagar(1 - t));
      son.alto(); kit.golpe('¡ALTO!');
      await reloj.espera(1050);

      kit.turno('tuya'); kit.decir('¿Dónde está la *bolita*?', 'Toca su vaso');
      const lista = escena.enPantalla(); kit.pensar();
      const [vaso, elegido] = await new Promise(ok => {
        numeros.replaceChildren(...lista.map((v, i) => {
          const b = document.createElement('button');
          b.type = 'button'; b.textContent = i + 1; b.dataset.vaso = v.vaso;
          b.setAttribute('aria-label', `Vaso ${i + 1}`);
          b.onclick = () => { if (!reloj.pausado) ok([v.vaso, i + 1]); };
          return b;
        }));
        colocar();
      });
      kit.penso();
      const bien = vaso === partida.bola, botones = [...numeros.children];
      const correcto = lista.findIndex(v => v.vaso === partida.bola) + 1;
      botones.forEach((b, i) => { b.disabled = true; if (i + 1 !== elegido) b.classList.add('fuera'); });
      kit.decir('');
      await reloj.espera(200);
      if (!bien) { kit.decir('Aquí *no estaba*'); await escena.levantar(vaso, 0.8, 380); son.pierde(); kit.vibrar(120); await reloj.espera(300); }
      botones.forEach((b, i) => b.classList.toggle('fuera', i + 1 !== correcto));
      botones[correcto - 1].classList.add('era');
      escena.levantar(partida.bola, 1, 420, true); kit.decir(bien ? '¡*Aquí* estaba!' : `Estaba en el *${correcto}*`);
      if (bien) { son.gana(); kit.vibrar([30, 40, 30]); escena.confeti(partida.bola); }
      await reloj.espera(700);
      return { bien, puntos: bien ? 100 : 0, titulo: bien ? '¡La encontraste!' : `Era el ${correcto}`, nota: bien ? `Estaba en el ${correcto}` : `Elegiste el ${elegido}` };
    },
    destruir() { escena.destruir(); },
    prueba: () => ({ bola: partida.bola }),
  };
}
