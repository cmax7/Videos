// ESCENA del primer video largo: cuatro mundos, cada uno en su archivo. Aqui solo se unen.
import { lienzo, publica } from '/motor/comun/largo.mjs'; import * as Q from './plan.mjs';
await document.fonts.load('80px Russo'); const contexto = await import('./contexto.mjs'); const E = lienzo(), S = new URLSearchParams(location.search);
const archivo = ['museo', 'mar', 'observatorio', 'cumbre'], F = await Promise.all(archivo.map(a => import(`./${a}.mjs`).then(m => m.default)));
publica(E, { ...Q, contexto }, F, [['#ffcf7a', '#ff9a5c', '#3b2a78'], ['#0b6fa8', '#17b3c9', '#a8f3ea'], ['#1b1450', '#5a2fa8', '#ff8ad1'], ['#ffdf9a', '#ffb060', '#ff7a6a']]);
