// Servidor mínimo: cuenta visitas y partidas, compara el reto diario y lleva el ranking semanal. Las páginas y las imágenes se sirven solas, sin pasar por aquí.
const JUEGOS = ['inicio', 'hoy', 'mapache', 'pinguinos', 'bolita', 'ene', 'baldosas', 'autos', 'cartas', 'volcan', 'agua'], TIPOS = ['visita', 'partida', 'respuesta', 'reto'];
const dia = (n = 0) => new Date(Date.now() - 3 * 36e5 + n * 864e5).toISOString().slice(0, 10); // el día cambia a medianoche de Chile en verano
const di = (o, status = 200) => new Response(o === null ? null : JSON.stringify(o), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

// Un código que cambia cada día. La sal se borra al día siguiente: después nadie puede volver a calcularlo. La dirección IP nunca se guarda.
async function quien(req, db, hoy) {
  await db.prepare('INSERT OR IGNORE INTO sal (dia, valor) VALUES (?, ?)').bind(hoy, crypto.randomUUID() + crypto.randomUUID()).run();
  const { valor } = await db.prepare('SELECT valor FROM sal WHERE dia = ?').bind(hoy).first();
  const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode([valor, req.headers.get('cf-connecting-ip'), req.headers.get('user-agent')].join('|')));
  return [...new Uint8Array(h)].slice(0, 10).map(b => b.toString(16).padStart(2, '0')).join('');
}
async function evento(req, db) {
  if (Number(req.headers.get('content-length') || 0) > 500) return di({ error: 'grande' }, 413);
  const e = await req.json().catch(() => null);
  if (!e || !JUEGOS.includes(e.juego) || !TIPOS.includes(e.tipo)) return di({ error: 'dato' }, 400);
  const hoy = dia(), origen = /^[a-z0-9-]{1,30}$/.test(e.origen || '') ? e.origen : 'directo', nivel = Number.isInteger(e.nivel) ? Math.min(Math.max(e.nivel, 0), 99) : 0, bien = e.bien === true ? 1 : 0, id = await quien(req, db, hoy);
  const { n } = await db.prepare('INSERT INTO personas (dia, id, n) VALUES (?1, ?2, 1) ON CONFLICT (dia, id) DO UPDATE SET n = n + 1 RETURNING n').bind(hoy, id).first();
  if (n > 600) return di(null, 204); // un robot no puede inflar los números
  const pasos = [db.prepare('INSERT INTO cuenta (dia, juego, tipo, origen, nivel, n, bien) VALUES (?1, ?2, ?3, ?4, ?5, 1, ?6) ON CONFLICT (dia, juego, tipo, origen, nivel) DO UPDATE SET n = n + 1, bien = bien + ?6').bind(hoy, e.juego, e.tipo, origen, nivel, bien)];
  if (n === 1) pasos.push(db.prepare('INSERT INTO llegadas (dia, origen, n) VALUES (?1, ?2, 1) ON CONFLICT (dia, origen) DO UPDATE SET n = n + 1').bind(hoy, origen), db.prepare('DELETE FROM sal WHERE dia < ?').bind(hoy), db.prepare('DELETE FROM personas WHERE dia < ?').bind(hoy), db.prepare('DELETE FROM diario WHERE dia < ?').bind(dia(-3)));
  await db.batch(pasos);
  return di(null, 204);
}
async function diario(req, db, u) {
  const d = u.searchParams.get('dia'), p = Number(u.searchParams.get('puntos'));
  if (![dia(-1), dia(), dia(1)].includes(d) || !Number.isInteger(p) || p < 0 || p > 300) return di({ error: 'dato' }, 400);
  await db.prepare('INSERT OR IGNORE INTO diario (dia, id, puntos) VALUES (?, ?, ?)').bind(d, await quien(req, db, dia()), p).run();
  const { total, menos } = await db.prepare('SELECT COUNT(*) total, SUM(puntos < ?2) menos FROM diario WHERE dia = ?1').bind(d, p).first();
  return di({ supera: total >= 20 ? Math.round(100 * menos / (total - 1)) : null }); // con menos de 20 personas no se dice nada
}
// --- Ranking semanal. Voluntario: un apodo armado con dos palabras de una lista y un número, el personaje y los puntos. La clave que identifica a cada participante nace en su teléfono y aquí solo se guarda resumida. ---
const lunes = f => { const n = Math.floor(Date.parse(f) / 864e5); return n - (n + 3) % 7; }, ent = (x, a, b) => Number.isInteger(x) && x >= a && x <= b;
const resumen = async c => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`nejo-ranking|${c}`)))].slice(0, 12).map(b => b.toString(16).padStart(2, '0')).join('');
async function tabla(db, sem, yo) { return di({ ...await semanaDe(db, sem, yo), antes: await semanaDe(db, sem - 7, yo) }); }
async function semanaDe(db, sem, yo) {
  const { results } = await db.prepare('SELECT id, a, b, n, p, g, f, m, e, r, puntos FROM ranking WHERE semana = ? AND puntos > 0 ORDER BY puntos DESC, hora LIMIT 20').bind(sem).all(), { total } = await db.prepare('SELECT COUNT(*) total FROM ranking WHERE semana = ? AND puntos > 0').bind(sem).first();
  const sale = r => ({ apodo: [r.a, r.b, r.n], p: r.p, g: r.g, f: r.f, m: r.m, e: r.e || 0, r: r.r, puntos: r.puntos, ...(r.id === yo ? { yo: true } : {}) }), mio = yo && await db.prepare('SELECT * FROM ranking WHERE semana = ? AND id = ? AND puntos > 0').bind(sem, yo).first(); let lugar = 0, sigue = null;
  if (mio) lugar = 1 + (await db.prepare('SELECT COUNT(*) c FROM ranking WHERE semana = ?1 AND (puntos > ?2 OR (puntos = ?2 AND hora < ?3))').bind(sem, mio.puntos, mio.hora).first()).c;
  if (lugar > 1) { const s = await db.prepare('SELECT * FROM ranking WHERE semana = ?1 AND (puntos > ?2 OR (puntos = ?2 AND hora < ?3)) ORDER BY puntos, hora DESC LIMIT 1').bind(sem, mio.puntos, mio.hora).first(); if (s) sigue = sale({ ...s, id: '' }); } // a quién se puede alcanzar
  const d = mio && await db.prepare('SELECT * FROM ranking WHERE semana = ?1 AND id != ?4 AND puntos > 0 AND (puntos < ?2 OR (puntos = ?2 AND hora >= ?3)) ORDER BY puntos DESC, hora LIMIT 1').bind(sem, mio.puntos, mio.hora, yo).first(), detras = d ? sale({ ...d, id: '' }) : null; // y quién viene justo detrás
  return { total, lugar, sigue, detras, top: results.map(sale), yo: mio && !results.some(r => r.id === yo) ? sale(mio) : null };
}
async function ranking(req, db, u) {
  const hoy = dia(), semanas = [dia(-1), hoy, dia(1)].map(lunes);
  if (req.method === 'GET') { const s = Number(u.searchParams.get('semana')); return semanas.includes(s) ? tabla(db, s, null) : di({ error: 'dato' }, 400); }
  if (Number(req.headers.get('content-length') || 0) > 500) return di({ error: 'grande' }, 413);
  const e = await req.json().catch(() => null); if (!e || !/^[0-9a-f]{32}$/.test(e.clave || '')) return di({ error: 'dato' }, 400);
  const id = await resumen(e.clave); if (req.method === 'DELETE') { await db.prepare('DELETE FROM ranking WHERE id = ?').bind(id).run(); return di(null, 204); }
  // Nadie puede tener más puntos que los que se alcanzan a ganar hasta hoy: 300 por día y 100 del reto de la semana.
  const [a, b, n] = Array.isArray(e.apodo) ? e.apodo : [], van = lunes(dia(1)) === e.semana ? Math.floor(Date.parse(dia(1)) / 864e5) - e.semana + 1 : 7;
  if (!semanas.includes(e.semana) || !ent(a, 0, 15) || !ent(b, 0, 11) || !ent(n, 10, 99) || !ent(e.p, 0, 15) || !ent(e.g, 0, 10) || !ent(e.f, 0, 11) || !ent(e.m, 0, 15) || !ent(e.e ?? 0, 0, 12) || !ent(e.r, 0, 6) || !ent(e.puntos, 0, van * 300 + 100)) return di({ error: 'dato' }, 400);
  const q = await quien(req, db, hoy), { n: veces } = await db.prepare('INSERT INTO personas (dia, id, n) VALUES (?1, ?2, 1) ON CONFLICT (dia, id) DO UPDATE SET n = n + 1 RETURNING n').bind(hoy, `r${q}`).first(); if (veces > 400) return di({ error: 'mucho' }, 429);
  await db.batch([db.prepare('INSERT INTO ranking (semana, id, a, b, n, p, g, f, puntos, hora, m, r, e) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13) ON CONFLICT (semana, id) DO UPDATE SET a = ?3, b = ?4, n = ?5, p = ?6, g = ?7, f = ?8, m = ?11, r = ?12, e = ?13, hora = CASE WHEN ?9 > puntos THEN ?10 ELSE hora END, puntos = MAX(puntos, ?9)').bind(e.semana, id, a, b, n, e.p, e.g, e.f, e.puntos, Date.now(), e.m, e.r, e.e ?? 0), db.prepare('DELETE FROM ranking WHERE semana < ?').bind(lunes(hoy) - 14)]);
  return tabla(db, e.semana, id);
}
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    try {
      if (u.pathname === '/api/evento' && req.method === 'POST' && (!req.headers.get('origin') || req.headers.get('origin') === u.origin)) return await evento(req, env.DB);
      if (u.pathname === '/api/diario' && req.method === 'GET') return await diario(req, env.DB, u);
      if (u.pathname === '/api/ranking' && ['GET', 'POST', 'DELETE'].includes(req.method) && (!req.headers.get('origin') || req.headers.get('origin') === u.origin)) return await ranking(req, env.DB, u);
    } catch (e) { console.error(e); return di({ error: 'servidor' }, 500); }
    return u.pathname.startsWith('/api/') ? di({ error: 'no existe' }, 404) : env.ASSETS.fetch(req);
  },
};
