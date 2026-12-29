// Letras y numeros solidos con la forma de la tipografia del canal (Russo One). russo-formas.json: contornos en unidades de alto 1 (mayuscula: cerca de .7)
import * as THREE from 'three'; const F = await (await fetch('/motor/comun/fuentes/russo-formas.json')).json(), G = {};
export const ancho = c => c === ' ' ? .3 : F[c].w;
export function letra(c, prof = .22, bisel = .03) { // geometria centrada en x, apoyada en y = 0
  const k = c + prof + bisel; if (G[k]) return G[k]; const s = new THREE.ShapePath(); for (const [o, ...a] of F[c].p) { if (o === 'M') s.moveTo(...a); else if (o === 'L') s.lineTo(...a); else if (o === 'Q') s.quadraticCurveTo(...a); else if (o === 'C') s.bezierCurveTo(...a); }
  const g = new THREE.ExtrudeGeometry(s.toShapes(), { depth: prof, bevelEnabled: bisel > 0, bevelThickness: bisel, bevelSize: bisel * .8, bevelOffset: -bisel * .3, bevelSegments: 3, curveSegments: 8 }); g.translate(-F[c].w / 2, 0, -prof / 2); return G[k] = g;
}
export const reparte = (p, aire = .03) => { let x = 0; const L = [...p].map(c => { const w = ancho(c), q = x + w / 2; x += w + aire; return q; }), W = x - aire; return { x: L.map(q => q - W / 2), W }; };   // centro de cada letra y ancho total
