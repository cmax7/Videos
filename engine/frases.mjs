// Cierre de cada video: felicitar, desafiar, invitar a seguir y volver a empezar. Ninguna frase se repite entre videos.
// La felicitacion siempre es condicional ("Si acertaste..."): no sabemos si la persona encontro la respuesta.
// Llamados: siempre "Sígueme" (nunca "Síguenos" ni "Únete") y "comenta" (nunca "escribe").
// El reto dice siempre A QUIEN enviarlo, con un vinculo que toque algo (rivalidad, orgullo, carino): nunca "envialo" a secas. Ideas en RETAS.
// El bucle es igual en todos: "Comenta si acertaste, y si no..." y se completa con la pregunta del comienzo del video.
// Tiempo disponible: acierto 2.5 s, reta 1.7 s, sigue 3.5 s, bucle 1.6 s.
const Y = '#ffd84a';
const BUCLE = ['Comenta si acertaste, y si no...', [[['Comenta', Y], [' si acertaste,']]], 80];
export const CIERRES = {
  'autos-07': { acierto: ['Si acertaste, ¡tienes ojos de campeón!', [[['Si acertaste, ¡tienes']], [['ojos de campeón', Y], ['!']]], 76], reta: ['Reta a un amigo a superarte.', [[['Reta', Y], [' a un amigo']], [['a superarte']]], 80], sigue: ['Síguenos para el próximo reto.', [[['Síguenos', Y], [' para']], [['el próximo reto']]], 80], bucle: ['Y otra vez...', [[['Y otra vez...']]], 96] },
  'vasos-01': { acierto: ['Si acertaste, estás en otro nivel.', [[['Si acertaste, estás']], [['en otro nivel', Y]]], 80], reta: ['Desafía a tu mejor amigo.', [[['Desafía', Y], [' a tu']], [['mejor amigo']]], 80], sigue: ['Síguenos, que el próximo es más difícil.', [[['Síguenos', Y], [', el próximo']], [['es más difícil']]], 76], bucle: ['¿Otra ronda?', [[['¿Otra ronda?']]], 96] },
  'autos-08': { acierto: ['Si lo lograste, ¡qué reflejos tienes!', [[['Si lo lograste,']], [['¡qué reflejos!', Y]]], 80], reta: ['¿Quién más podría lograrlo?', [[['¿Quién más']], [['podría lograrlo', Y], ['?']]], 80], sigue: ['Ya viene el próximo. ¡No te lo pierdas!', [[['Viene otro reto']], [['¡No te lo pierdas!', Y]]], 76], bucle: ['¿Una más?', [[['¿Una más?']]], 96] },
  'cartas-01': { reta: ['Mándaselo a ese amigo con quien siempre compites.', [[['Mándaselo a '], ['ese amigo', Y]], [['con quien siempre compites']]], 68], sigue: ['Sígueme, que esto recién empieza.', [[['Sígueme', Y], [', que esto']], [['recién empieza']]], 80], bucle: BUCLE },
  'pinguinos-01': { reta: ['Pásaselo a tu hermano, a ver si te gana.', [[['Pásaselo a '], ['tu hermano', Y], [',']], [['a ver si te gana']]], 76], sigue: ['Sígueme y no te pierdas el próximo.', [[['Sígueme', Y], [' y no te']], [['pierdas el próximo']]], 80], bucle: BUCLE },
  'autos-09': { reta: ['Que lo intente tu familia.', [[['Que lo intente']], [['tu familia', Y]]], 80], sigue: ['Sígueme y entrena tu mente.', [[['Sígueme', Y], [' y entrena']], [['tu mente']]], 80], bucle: BUCLE },
};
// Ideas sin usar para "reta" (1.2 a 1.5 s de voz). Al usar una, borrarla de aqui.
export const RETAS = [
  'Envíaselo al que nunca acepta perder.', 'Mándaselo al más distraído de tu grupo.',
  'Reta a tu pareja: el que pierde, paga.', 'Envíaselo al amigo que dice que todo es fácil.', 'Que lo intente tu mamá, te va a sorprender.', 'Compártelo con quien siempre te gana en todo.',
];
const A_QUIEN = /\b(tus?|ese|esa|al|a la|quien|con)\b/i;
const YA_SUBIDOS = ['autos-07', 'vasos-01', 'autos-08'];   // hechos antes de esa regla
export function cierre(id) {
  const c = CIERRES[id]; if (!c) throw new Error('Falta escribir el cierre de ' + id + ' en engine/frases.mjs');
  const n = {}; for (const [v, q] of Object.entries(CIERRES)) for (const [f] of Object.values(q)) { if (f === BUCLE[0]) continue; if (n[f]) throw new Error(`Frase de cierre repetida en ${n[f]} y ${v}: ${f}`); n[f] = v; }
  for (const [v, q] of Object.entries(CIERRES)) if (q.acierto && !q.acierto[0].startsWith('Si ')) throw new Error('La felicitacion debe ser condicional: ' + v);
  if (!YA_SUBIDOS.includes(id) && !A_QUIEN.test(c.reta[0])) throw new Error('El reto debe decir a quien compartirselo: ' + id);
  if (!YA_SUBIDOS.includes(id) && (!c.sigue[0].startsWith('Sígueme') || c.bucle !== BUCLE)) throw new Error('El cierre debe decir "Sígueme" y terminar en "Comenta si acertaste, y si no...": ' + id);
  return Object.fromEntries(Object.entries(c).map(([k, [di, ve, z]]) => [k, { di, ve, z }]));
}
