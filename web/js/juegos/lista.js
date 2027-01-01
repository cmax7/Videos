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
  { id: 'agua', ejercita: ['Razonamiento', 'Observación'], corto: 'Agua', suelo: .06, fondo: '#0a6a92', tinta: '#ffffff', nombre: '¿Qué vaso se llena primero?', entrena: 'Lógica', pregunta: '¿Qué vaso se llena primero?', frase: 'Sigue las cañerías y descubre las tapadas', como: ['*Sigue* las cañerías desde la llave.', 'Ojo: algunas están *tapadas*.', '*Toca* el vaso que se llena primero.'], truco: 'parte desde los tapones y descarta esos vasos.', medio: 4, especial: ['Primero y segundo', 'elige dos vasos, en orden'], cargar: () => import('./agua.js') },
];
// Los personajes se ganan con puntos.
// El que cuesta 0 es libre desde el comienzo. Los demás se ven bloqueados hasta juntar los puntos: el casco de piloto es el premio más alto.
// El primer texto es el que quedó guardado en los teléfonos y no se cambia, aunque el dibujo sea otro: quien tenía el hongo ahora tiene el zorro. El orden tampoco: viaja en los enlaces.
export const PERSONAJES = [['mapache', 'mapache', 'el mapache', 0, '#16a59b'], ['pinguinos', 'pinguinos', 'el pingüino', 0, '#3f8fe0'], ['j-oso', 'oso', 'el oso', 0, '#3aa35f'], ['j-pato', 'pato', 'el pato', 0, '#7a4be0'],
  ['j-hongo', 'zorro', 'el zorro', 0, '#1c8f8a'], ['j-robot', 'robot', 'el robot', 1400, '#e85d2c'], ['j-cohete', 'buho', 'el búho', 0, '#3b3f9e'], ['j-corona', 'leon', 'el león', 2200, '#2f6fd6'],
  ['s-lobo', 'lobo', 'el lobo', 0, '#ffab2e'], ['s-piloto', 'piloto', 'el casco de piloto', 7500, '#23a6c9'], ['s-caballo', 'caballo', 'el caballo', 0, '#e2553d'], ['s-astronauta', 'astronauta', 'el casco de astronauta', 800, '#5a35b8'],
  ['s-planeta', 'puma', 'el puma', 4200, '#8a2f6b'], ['s-espartano', 'espartano', 'el casco de gladiador', 5800, '#3a55b8'], ['s-samurai', 'samurai', 'el casco samurái', 300, '#f0c15a'], ['s-diamante', 'tigre', 'el tigre', 3200, '#12806f']].map(([id, arte, nombre, cuesta, color]) => ({ id, arte, nombre, cuesta, color }));
// Colores y fondos también se ganan con puntos. No se gastan: lo ganado queda para siempre. El orden no se cambia, porque su posición viaja en los enlaces.
const lista = l => l.map(([id, nombre, cuesta]) => ({ id, nombre, cuesta }));
// Cada color sirve para todos los personajes. El primer texto es el del gorro que había antes en ese lugar: así nadie pierde lo ganado.
export const COLORES = [['', '', 'los colores originales', 0], ['lana', 'cromo', 'el color cromo', 50], ['fiesta', 'cobre', 'el color cobre', 180], ['copa', 'esmeralda', 'el color esmeralda', 350], ['vikingo', 'oro', 'el color oro', 850], ['mago', 'galaxia', 'el color galaxia', 1800],
  ['detective', 'carbono', 'el color carbono', 500], ['vaquero', 'hielo', 'el color hielo', 1100], ['capitan', 'rubi', 'el color rubí', 1500], ['graduado', 'neon', 'el color neón', 2400], ['pirata', 'lava', 'el color lava', 3000]].map(([id, arte, nombre, cuesta]) => ({ id, arte, nombre, cuesta }));
// Escenas 3D en planchas (f-*). El primero es el color propio de cada personaje.
export const FONDOS = lista([['noche', 'el fondo propio', 0], ['sol', 'el fondo desierto', 0], ['menta', 'el fondo bosque', 80], ['fucsia', 'el fondo cristales', 140], ['atardecer', 'el fondo montañas', 550], ['aurora', 'el fondo glaciar', 1200], ['galaxia', 'el fondo espacio', 2000], ['oro', 'el fondo tesoro', 3000],
  ['carbono', 'el fondo colmena', 60], ['acero', 'el fondo engranajes', 250], ['rubi', 'el fondo volcán', 700], ['neon', 'el fondo ciudad neón', 1600]]);
// Efectos: partículas que se mueven alrededor del personaje y neones a los lados.
export const EFECTOS = lista([['', 'sin efecto', 0], ['chispas', 'el efecto chispas', 30], ['burbujas', 'el efecto burbujas', 200], ['neon-celeste', 'el neón celeste', 320], ['nieve', 'el efecto nieve', 480], ['hojas', 'el efecto hojas de otoño', 650], ['neon-rosa', 'el neón rosa', 950],
  ['estrellas', 'el efecto lluvia de estrellas', 1300], ['brasas', 'el efecto fuego', 1700], ['rayos', 'el efecto tormenta', 2300], ['monedas', 'el efecto lluvia de oro', 2900], ['neon-arcoiris', 'el neón arcoíris', 3800], ['orbita', 'el aura de energía', 5200]]);
// El rango sale de los puntos que se juntan. Cada uno trae su marco.
export const RANGOS = [['bronce', 'Bronce', 0], ['plata', 'Plata', 400], ['oro', 'Oro', 1000], ['platino', 'Platino', 2000], ['diamante', 'Diamante', 3500], ['maestria', 'Maestría', 5500], ['leyenda', 'Leyenda', 8000]].map(([id, nombre, desde]) => ({ id, nombre, desde }));
export const rangoDe = p => RANGOS.findLastIndex(r => p >= r.desde);
export const MARCOS = lista([['', 'sin marco', 0], ...RANGOS.map(r => [r.id, `el marco ${r.nombre}`, r.desde]),
  ['carbono', 'el marco de carbono', 150], ['titanio', 'el marco de titanio', 600], ['circuito', 'el marco circuito', 1200], ['forjado', 'el marco de hierro', 1800], ['obsidiana', 'el marco de obsidiana', 2700], ['real', 'el marco real', 4800], ['dragon', 'el marco dragón', 6600], ['eclipse', 'el marco eclipse', 9500]]);
export const PREMIOS = [...PERSONAJES, ...COLORES, ...EFECTOS, ...FONDOS, ...MARCOS].filter(x => x.cuesta).sort((a, b) => a.cuesta - b.cuesta);
// Mientras más puntos pide, más raro es.
export const RAREZAS = [['comun', 'Común', 0], ['raro', 'Raro', 400], ['epico', 'Épico', 1500], ['legendario', 'Legendario', 3500]].map(([id, nombre, desde]) => ({ id, nombre, desde }));
export const rarezaDe = x => RAREZAS.findLast(r => x.cuesta >= r.desde);
export const esEspecial = n => n % 5 === 0;
export const CAPACIDADES = [...new Set(['Memoria', 'Atención', 'Rapidez', 'Coordinación', 'Cálculo', 'Lógica'])];
export const tipoDe = j => `Juego de ${j.entrena.toLowerCase()}`;
export const porId = id => JUEGOS.find(j => j.id === id);
export const imagen = j => `img/3d/${j.id}.webp`;
const numero = dia => { const [a, m, d] = dia.split('-').map(Number); return Math.floor(Date.UTC(a, m - 1, d) / 864e5); };
const tanda = (que, n) => { const l = JUEGOS.filter(j => que.includes(j.entrena)); return l[n % l.length]; };

// Tres retos por día: memoria, atención o rapidez, y coordinación, cálculo o lógica. Rotan solos.
export function retoDe(dia) {
  const n = numero(dia), semana = (n + 3) % 7; // 0 es lunes
  return { nivel: [2, 3, 3, 4, 4, 5, 5][semana], juegos: [tanda(['Memoria'], n), tanda(['Atención', 'Rapidez'], n), tanda(['Coordinación', 'Cálculo', 'Lógica'], n)] };
}
// Uno por semana, igual para todas las personas. Cambia cada lunes.
export function semanaDe(dia) {
  const n = numero(dia), l = n - (n + 3) % 7;
  return { clave: `s${l}`, nivel: 5, juego: JUEGOS[(l / 7 | 0) * 4 % JUEGOS.length], quedan: 7 - (n - l) };
}
