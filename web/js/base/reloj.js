// El tiempo de los juegos. Se puede pausar, y si se sale de la pestaña se detiene solo.
export function crearReloj() {
  let activas = [], fondo = [], ultimo = performance.now(), pausa = false, vel = 1, id = 0, vivo = true;
  function cuadro(ahora) {
    if (!vivo) return;
    id = requestAnimationFrame(cuadro);
    const real = Math.max(0, ahora - ultimo); ultimo = ahora;
    const dt = pausa ? 0 : Math.min(real, 50); // en un teléfono lento va más lento, no da saltos
    const fin = [];
    if (!pausa) {
      const ahoraVivas = activas; activas = [];
      for (const a of ahoraVivas) {
        a.t = a.ms ? Math.min(1, a.t + dt * vel / a.ms) : 1;
        a.fn(a.t);
        (a.t < 1 ? activas : fin).push(a);
      }
    }
    for (const f of fondo) f(dt * vel, real);
    fin.forEach(a => a.ok());
  }
  id = requestAnimationFrame(cuadro);
  return {
    animar: (ms, fn = () => {}) => new Promise(ok => activas.push({ t: 0, ms, fn, ok })),
    espera(ms) { return this.animar(ms); },
    cadaCuadro(fn) { fondo.push(fn); return () => { fondo = fondo.filter(f => f !== fn); }; },
    cancelar() { activas = []; }, // lo que se estaba esperando no sigue nunca
    pausar(v) { pausa = v; },
    get pausado() { return pausa; },
    velocidad(v) { vel = v; },
    destruir() { vivo = false; cancelAnimationFrame(id); activas = []; fondo = []; },
  };
}
