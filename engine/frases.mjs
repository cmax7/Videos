// Cierre de cada video: felicitar, desafiar, invitar a seguir y volver a empezar. Ninguna frase se repite entre videos.
// Tiempo disponible: acierto 2.5 s, reta 1.7 s, sigue 3.5 s, bucle 1.6 s. Los que empiezan con "libre" estan listos para los proximos videos.
const Y = '#ffd84a';
export const CIERRES = {
  'autos-07': { acierto: ['Si acertaste, ¡tienes ojos de campeón!', [[['Si acertaste, ¡tienes']], [['ojos de campeón', Y], ['!']]], 76], reta: ['Reta a un amigo a superarte.', [[['Reta', Y], [' a un amigo']], [['a superarte']]], 80], sigue: ['Síguenos para el próximo reto.', [[['Síguenos', Y], [' para']], [['el próximo reto']]], 80], bucle: ['Y otra vez...', [[['Y otra vez...']]], 96] },
  'vasos-01': { acierto: ['¿La encontraste? ¡Qué concentración!', [[['¿La encontraste?']], [['¡Qué concentración!', Y]]], 76], reta: ['Desafía a tu mejor amigo.', [[['Desafía', Y], [' a tu']], [['mejor amigo']]], 80], sigue: ['Síguenos, que el próximo es más difícil.', [[['Síguenos', Y], [', el próximo']], [['es más difícil']]], 76], bucle: ['¿Otra ronda?', [[['¿Otra ronda?']]], 96] },
  'libre-1': { acierto: ['¿Lo tenías? ¡Qué reflejos!', [[['¿Lo tenías?']], [['¡Qué reflejos!', Y]]], 80], reta: ['¿Quién más podría lograrlo?', [[['¿Quién más']], [['podría lograrlo', Y], ['?']]], 80], sigue: ['Ya viene el próximo. ¡No te lo pierdas!', [[['Viene otro reto']], [['¡No te lo pierdas!', Y]]], 76], bucle: ['¿Una más?', [[['¿Una más?']]], 96] },
  'libre-2': { acierto: ['¿Le diste? ¡Eso fue brillante!', [[['¿Le diste?']], [['¡Brillante!', Y]]], 84], reta: ['Envíalo y compara resultados.', [[['Envíalo', Y], [' y compara']], [['resultados']]], 80], sigue: ['Quédate, que esto recién empieza.', [[['Quédate', Y], [', esto']], [['recién empieza']]], 80], bucle: ['Desde el principio...', [[['Desde el principio...']]], 80] },
  'libre-3': { acierto: ['¿No te engañó? ¡Impresionante!', [[['¿No te engañó?']], [['¡Impresionante!', Y]]], 80], reta: ['Que lo intente tu familia.', [[['Que lo intente']], [['tu familia', Y]]], 80], sigue: ['Únete y entrena tu mente.', [[['Únete', Y], [' y entrena']], [['tu mente']]], 80], bucle: ['¿Y si pruebas de nuevo?', [[['¿Y si pruebas']], [['de nuevo?']]], 80] },
};
export function cierre(id) {
  const c = CIERRES[id]; if (!c) throw new Error('Falta escribir el cierre de ' + id + ' en engine/frases.mjs');
  const n = {}; for (const [v, q] of Object.entries(CIERRES)) for (const [f] of Object.values(q)) { if (n[f]) throw new Error(`Frase de cierre repetida en ${n[f]} y ${v}: ${f}`); n[f] = v; }
  return Object.fromEntries(Object.entries(c).map(([k, [di, ve, z]]) => [k, { di, ve, z }]));
}
