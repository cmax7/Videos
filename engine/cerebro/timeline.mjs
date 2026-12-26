// Lo que usa audio.py
import * as q from './plan.mjs'; const a = [...Array(25).keys()]; console.log(JSON.stringify({ ...Object.fromEntries(Object.entries(q).filter(([k, v]) => typeof v !== 'function')), g: a.map(q.golpe).sort((x, y) => x - y), s: a.map(i => q.SALE + .045 * ((i * 7) % 25)) }));
