// El catálogo. Para sumar un reto: su módulo en esta carpeta, su objeto en img/3d (ver herramientas/objetos.html), su bloque de color (herramientas/bloques.mjs) y una línea aquí.
export const JUEGOS = [
  { id: 'mapache', ejercita: ['Memoria visual', 'Observación'], corto: 'Mapache', suelo: .09, fondo: '#105e70', tinta: '#ffffff', nombre: 'El mapache ladrón', entrena: 'Memoria', pregunta: '¿Qué robó el mapache?', frase: 'Memoriza la repisa y descubre qué falta', como: ['*Memoriza* los juguetes de la repisa.', 'Se corta la luz y el mapache *se lleva algo*.', '*Toca* lo que se robó.'], truco: 'nómbralos en voz baja, de izquierda a derecha.', ritmo: [3, 6], medio: 3, especial: ['El doble robo', 'el mapache se lleva dos juguetes'], cargar: () => import('./mapache.js') },
  { id: 'pinguinos', ejercita: ['Reflejos', 'Autocontrol'], corto: 'Pingüinos', suelo: .03, fondo: '#3068be', tinta: '#ffffff', nombre: 'Atrapa al pingüino', entrena: 'Rapidez', pregunta: '¿Qué tan rápido eres?', frase: 'Toca solo a los de la bufanda correcta', como: ['*Toca rápido* a los de la bufanda que te pidan.', '*No toques* a los demás.', 'Atento: la regla *puede cambiar*.'], truco: 'mira al centro y espera el color, no el movimiento.', medio: 0.6, especial: ['Pingüino dorado', 'atrápalo siempre, sin importar la bufanda'], cargar: () => import('./pinguinos.js') },
  { id: 'bolita', ejercita: ['Concentración', 'Seguimiento visual'], corto: 'Vasos', suelo: .09, fondo: '#572cab', tinta: '#ffffff', nombre: '¿Dónde está la bolita?', entrena: 'Atención', pregunta: '¿Puedes seguir la bolita?', frase: 'No pierdas de vista el vaso que la esconde', como: ['*Mira* qué vaso tapa la bolita.', '*Síguelo* mientras se mezclan.', '*Toca* el vaso correcto.'], truco: 'sigue solo tu vaso y olvida los demás.', ritmo: [2.5, 5], medio: 3, especial: ['A oscuras', 'el tablero gira y se apaga la luz'], cargar: () => import('./bolita.js') },
  { id: 'ene', ejercita: ['Agudeza visual', 'Rapidez'], corto: 'Letras', suelo: .13, fondo: '#2734b0', tinta: '#ffffff', nombre: 'La letra intrusa', entrena: 'Atención', pregunta: '¿Ves la que es distinta?', frase: 'Una sola letra distinta entre muchas iguales', como: ['Hay una letra *distinta* entre todas las iguales.', '*Tócala* antes de que se acabe el tiempo.', 'Tienes *tres vidas*.'], truco: 'recorre fila por fila, sin saltar.', medio: 4, especial: ['Dos intrusas', 'encuentra las dos letras distintas'], cargar: () => import('./ene.js') },
  { id: 'baldosas', ejercita: ['Memoria de secuencias', 'Concentración'], corto: 'Baldosas', suelo: .10, fondo: '#166f5e', tinta: '#ffffff', nombre: 'El camino del templo', entrena: 'Memoria', pregunta: '¿Recuerdas el camino?', frase: 'Repite el orden en que se encienden', como: ['*Mira* en qué orden se encienden las baldosas.', '*Tócalas* en ese mismo orden.', 'Si te equivocas, *se cierra*.'], truco: 'imagina el camino como un dibujo.', ritmo: [0.9, 1.7], medio: 1, especial: ['Tres caminos', 'repite tres órdenes seguidos'], cargar: () => import('./baldosas.js') },
  { id: 'autos', ejercita: ['Coordinación de manos', 'Atención dividida'], corto: 'Autos', suelo: .27, fondo: '#952479', tinta: '#ffffff', nombre: 'Dos autos a la vez', entrena: 'Coordinación', pregunta: '¿Puedes manejar dos autos?', frase: 'Cada pulgar maneja un auto', como: ['*Cada pulgar* maneja un auto.', '*Toca* su lado para cambiar de carril.', '*Esquiva* las vallas. Más adelante, *atrapa* las estrellas.'], truco: 'mira lejos, donde aparecen las vallas, y no a los autos.', especial: ['Lluvia de estrellas', 'atrapa todas las que puedas'], cargar: () => import('./autos.js') },
  { id: 'cartas', ejercita: ['Memoria visual', 'Concentración'], corto: 'Cartas', suelo: .12, fondo: '#1b6735', tinta: '#ffffff', nombre: 'Cartas ocultas', entrena: 'Memoria', pregunta: '¿Recuerdas cada carta?', frase: 'Recuerda dónde quedó cada carta', como: ['*Memoriza* las cartas.', 'Se dan vuelta y pueden *cambiar de lugar*.', '*Toca* la que te pidan.'], truco: 'agrúpalas: primero las rojas y después las negras.', ritmo: [3, 6], medio: 3, especial: ['Baraja loca', 'las cartas se mueven mucho más'], cargar: () => import('./cartas.js') },
  { id: 'volcan', ejercita: ['Agilidad mental', 'Cálculo rápido'], corto: 'Volcán', suelo: .05, fondo: '#992c1c', tinta: '#ffffff', nombre: 'Volcán de números', entrena: 'Cálculo', pregunta: '¿Calculas bajo presión?', frase: 'Resuelve antes de que caiga la roca', como: ['Cada roca trae *una operación*.', '*Elige el resultado* antes de que caiga.', 'Si caen *tres rocas*, pierdes.'], truco: 'primero las decenas y después las unidades.', medio: 2.5, especial: ['La roca gigante', 'rómpela al final para ganar'], cargar: () => import('./volcan.js') },
];
// Los personajes se ganan con puntos.
export const PERSONAJES = [['mapache', 'el mapache', 0], ['pinguinos', 'el pingüino', 100], ['j-oso', 'el oso', 250], ['j-pato', 'el pato', 450], ['j-hongo', 'el hongo', 700], ['j-robot', 'el robot', 1000], ['j-cohete', 'el cohete', 1500], ['j-corona', 'la corona', 2500]].map(([id, nombre, cuesta]) => ({ id, nombre, cuesta }));
export const proximo = puntos => PERSONAJES.find(p => p.cuesta > puntos);
export const esEspecial = n => n % 5 === 0;
export const CAPACIDADES = [...new Set(['Memoria', 'Atención', 'Rapidez', 'Coordinación', 'Cálculo'])];
export const tipoDe = j => `Juego de ${j.entrena.toLowerCase()}`;
export const porId = id => JUEGOS.find(j => j.id === id);
export const imagen = j => `img/3d/${j.id}.webp`;
const numero = dia => { const [a, m, d] = dia.split('-').map(Number); return Math.floor(Date.UTC(a, m - 1, d) / 864e5); };
const tanda = (que, n) => { const l = JUEGOS.filter(j => que.includes(j.entrena)); return l[n % l.length]; };

// Tres retos por día: memoria, atención o rapidez, y coordinación o cálculo. Rotan solos.
export function retoDe(dia) {
  const n = numero(dia), semana = (n + 3) % 7; // 0 es lunes
  return { nivel: [2, 3, 3, 4, 4, 5, 5][semana], juegos: [tanda(['Memoria'], n), tanda(['Atención', 'Rapidez'], n), tanda(['Coordinación', 'Cálculo'], n)] };
}
// Uno por semana, igual para todas las personas. Cambia cada lunes.
export function semanaDe(dia) {
  const n = numero(dia), l = n - (n + 3) % 7;
  return { clave: `s${l}`, nivel: 5, juego: JUEGOS[(l / 7 | 0) * 3 % JUEGOS.length], quedan: 7 - (n - l) };
}
