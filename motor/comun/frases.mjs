// Cierre de cada video: felicitar, desafiar, invitar a seguir y volver a empezar. Ninguna frase se repite entre videos.
// La felicitacion siempre es condicional ("Si acertaste..."): no sabemos si la persona encontro la respuesta.
// Llamados: siempre "Sígueme" (nunca "Síguenos" ni "Únete") y "comenta" (nunca "escribe").
// El reto dice siempre A QUIEN enviarlo, con un vinculo que toque algo (rivalidad, orgullo, carino): nunca "envialo" a secas. Ideas en RETAS.
// El bucle es igual en todos: "Comenta si acertaste, y si no..." y se completa con la pregunta del comienzo del video.
// Tiempo disponible: acierto 2.5 s, reta 1.7 s, sigue 3.5 s, bucle 1.6 s.
const Y = '#ffd84a';
// En los juegos de habilidad (sin una respuesta que acertar) el bucle es BUCLE_HABIL, aprobado para el de los pies.
const BUCLE_HABIL = ['Comenta si lo lograste, y si no...', [[['Comenta', Y], [' si lo lograste,']]], 80];
const BUCLE = ['Comenta si acertaste, y si no...', [[['Comenta', Y], [' si acertaste,']]], 80];
export const CIERRES = {
  'autos-07': { acierto: ['Si acertaste, ¡tienes ojos de campeón!', [[['Si acertaste, ¡tienes']], [['ojos de campeón', Y], ['!']]], 76], reta: ['Reta a un amigo a superarte.', [[['Reta', Y], [' a un amigo']], [['a superarte']]], 80], sigue: ['Síguenos para el próximo reto.', [[['Síguenos', Y], [' para']], [['el próximo reto']]], 80], bucle: ['Y otra vez...', [[['Y otra vez...']]], 96] },
  'vasos-01': { acierto: ['Si acertaste, estás en otro nivel.', [[['Si acertaste, estás']], [['en otro nivel', Y]]], 80], reta: ['Desafía a tu mejor amigo.', [[['Desafía', Y], [' a tu']], [['mejor amigo']]], 80], sigue: ['Síguenos, que el próximo es más difícil.', [[['Síguenos', Y], [', el próximo']], [['es más difícil']]], 76], bucle: ['¿Otra ronda?', [[['¿Otra ronda?']]], 96] },
  'autos-08': { acierto: ['Si lo lograste, ¡qué reflejos tienes!', [[['Si lo lograste,']], [['¡qué reflejos!', Y]]], 80], reta: ['¿Quién más podría lograrlo?', [[['¿Quién más']], [['podría lograrlo', Y], ['?']]], 80], sigue: ['Ya viene el próximo. ¡No te lo pierdas!', [[['Viene otro reto']], [['¡No te lo pierdas!', Y]]], 76], bucle: ['¿Una más?', [[['¿Una más?']]], 96] },
  'cartas-01': { reta: ['Mándaselo a ese amigo con quien siempre compites.', [[['Mándaselo a '], ['ese amigo', Y]], [['con quien siempre compites']]], 68], sigue: ['Sígueme, que esto recién empieza.', [[['Sígueme', Y], [', que esto']], [['recién empieza']]], 80], bucle: BUCLE },
  'pinguinos-01': { reta: ['Pásaselo a tu hermano, a ver si te gana.', [[['Pásaselo a '], ['tu hermano', Y], [',']], [['a ver si te gana']]], 76], sigue: ['Sígueme y no te pierdas el próximo.', [[['Sígueme', Y], [' y no te']], [['pierdas el próximo']]], 80], bucle: BUCLE },
  'pies-01': { nivel: ['¿Hasta qué nivel llegaste? ¡Rápido, comenta!', [[['¿Hasta qué '], ['nivel', Y], [' llegaste?']], [['¡Rápido, '], ['comenta', Y], ['!']]], 72], reta: ['Reta a tu pareja: el que pierde, paga.', [[['Reta a '], ['tu pareja', Y], [':']], [['el que pierde, paga']]], 76], sigue: ['Sígueme, que se viene otro reto.', [[['Sígueme', Y], [', que se']], [['viene otro reto']]], 80], bucle: BUCLE_HABIL },
  'vasos-02': { reta: ['Envíaselo al amigo que dice que todo es fácil.', [[['Envíaselo '], ['al amigo', Y], [' que']], [['dice que todo es fácil']]], 72], sigue: ['Sígueme para el siguiente desafío.', [[['Sígueme', Y], [' para el']], [['siguiente desafío']]], 80], bucle: BUCLE },
  // retos de buscar: el comentario pide los segundos, y el bucle es el reto a compartir, que se completa con la pregunta del comienzo
  'letras-01': { comenta: ['Comenta en cuántos segundos encontraste el seis, sin mentir.', [[['Comenta', Y], [' en cuántos segundos']], [['encontraste el 6, '], ['sin mentir', Y]]], 76], sigue: ['Sígueme, que el próximo te va a costar más.', [[['Sígueme', Y], [', el próximo']], [['te va a costar más']]], 76], reta: ['Compártelo con ese amigo que tiene vista de águila, y pregúntale...', [[['Compártelo con '], ['ese amigo', Y]], [['que tiene '], ['vista de águila', Y]]], 76] },
  'autos-09': { reta: ['Mándaselo a quien dice que puede hacer dos cosas a la vez.', [[['Mándaselo a '], ['quien dice', Y]], [['que hace dos cosas a la vez']]], 66], sigue: ['Sígueme, que mañana hay más.', [[['Sígueme', Y], [', que']], [['mañana hay más']]], 84], bucle: BUCLE },
  'karting-02': { reta: ['Mándaselo a ese amigo que tiene dos pies izquierdos.', [], 64], comenta: ['¿Fue muy fácil? Comenta si quieres que el próximo sea más difícil.', [], 68], sigue: ['Sígueme para no perdértelo.', [], 80], bucle: ['Y si fallaste, dime...', [], 80] },   // los textos en pantalla estan en su plan
  'pedales-01': { reta: ['Envíaselo al que nunca acepta perder.', [[['Envíaselo '], ['al que nunca', Y]], [['acepta perder']]], 80], sigue: ['Sígueme, que ya viene la próxima carrera.', [[['Sígueme', Y], [', ya viene']], [['la próxima carrera']]], 76], bucle: BUCLE_HABIL },
};
// Ideas sin usar para "reta" (1.2 a 1.5 s de voz). Al usar una, borrarla de aqui.
export const RETAS = [
  'Que lo intente tu familia.', 'Mándaselo al más distraído de tu grupo.',
  'Que lo intente tu mamá, te va a sorprender.', 'Compártelo con quien siempre te gana en todo.',
];
const A_QUIEN = /\b(tus?|ese|esa|al|a la|quien|con)\b/i;
const YA_SUBIDOS = ['autos-07', 'vasos-01', 'autos-08'];   // hechos antes de esa regla
export function cierre(id) {
  const c = CIERRES[id]; if (!c) throw new Error('Falta escribir el cierre de ' + id + ' en motor/comun/frases.mjs');
  const n = {}; for (const [v, q] of Object.entries(CIERRES)) for (const [f] of Object.values(q)) { if (f === BUCLE[0] || f === BUCLE_HABIL[0]) continue; if (n[f]) throw new Error(`Frase de cierre repetida en ${n[f]} y ${v}: ${f}`); n[f] = v; }
  for (const [v, q] of Object.entries(CIERRES)) if (q.acierto && !q.acierto[0].startsWith('Si ')) throw new Error('La felicitacion debe ser condicional: ' + v);
  if (!YA_SUBIDOS.includes(id) && !A_QUIEN.test(c.reta[0])) throw new Error('El reto debe decir a quien compartirselo: ' + id);
  if (!YA_SUBIDOS.includes(id) && (!c.sigue[0].startsWith('Sígueme') || !([BUCLE, BUCLE_HABIL].includes(c.bucle) || (c.comenta?.[0].startsWith('Comenta') && c.reta[0].endsWith('...'))))) throw new Error('El cierre debe decir "Sígueme" y terminar en "Comenta si acertaste, y si no...": ' + id);
  return Object.fromEntries(Object.entries(c).map(([k, [di, ve, z]]) => [k, { di, ve, z }]));
}
