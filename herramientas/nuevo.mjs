// Empieza un video nuevo. node herramientas/nuevo.mjs <nombre> ["¿Pregunta del gancho?"] [--molde bolita]
// Sin molde parte de la plantilla (mundo nuevo). Con molde copia un juego que ya funciona, para conservar su estilo y cambiar UNA cosa. Los moldes por tipo estan en docs/COMO-SE-HACE.md
import fs from 'fs'; import path from 'path';
const a = process.argv.slice(2), k = a.indexOf('--molde'), molde = k < 0 ? 'plantilla' : a.splice(k, 2)[1], [n, t] = a, R = path.resolve(import.meta.dirname, '..'), J = path.join(R, 'juegos'), A = path.join(J, molde || '-'), B = path.join(J, n || '-');
const fin = m => { console.log(m); process.exit(1); };
if (!/^[a-z][a-z0-9]{2,20}$/.test(n || '')) fin('Nombre corto, en minusculas y sin espacios. Ejemplo: node herramientas/nuevo.mjs glaciar "¿...?" --molde letras');
if (!fs.existsSync(A)) fin('No existe el molde. Hay: ' + fs.readdirSync(J).join(', ')); if (fs.existsSync(B)) fin('Ya existe juegos/' + n); if (t && !/^¿.*\?$/.test(t)) fin('El gancho es siempre una pregunta: "¿...?"');
fs.mkdirSync(B); const viejo = '¿Tu vista es más rápida que esta piedra?', nombre = new RegExp(`(?<=[/'"\`=-])${molde}(?=[/'"\`-]|\\.json)`, 'g');
for (const f of fs.readdirSync(A)) { const o = path.join(A, f); if (!fs.statSync(o).isFile() || f === 'ficha.md') continue; let s = fs.readFileSync(o, 'utf8'); s = molde === 'plantilla' ? s.replaceAll('plantilla', n) : s.replace(nombre, n); if (t) s = s.replaceAll(viejo, t); fs.writeFileSync(path.join(B, f), s); }
let s = fs.readFileSync(path.join(J, 'plantilla', 'ficha.md'), 'utf8').replaceAll('plantilla', n); if (molde !== 'plantilla') s = s.replace('- **Molde:**', `- **Molde:** juegos/${molde}`); fs.writeFileSync(path.join(B, 'ficha.md'), s);
console.log(`Listo: juegos/${n}/ (molde: ${molde})\n  1. ficha.md     investigacion, concepto y emocion de cada momento\n  2. plan.mjs     tiempos, frases, textos, titulo y juego\n  3. scene.mjs    el mundo\n  4. frases.json  voz: grabar TODAS las frases (las del molde no sirven con el nombre nuevo)\n  5. audio.py     cancion y efectos\n  6. check.mjs    que el juego sea honesto\nDespues: node herramientas/comprobar.mjs ${n}`);
