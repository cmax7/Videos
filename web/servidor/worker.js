// Servidor mínimo: cuenta visitas y partidas, y compara el reto diario. Las páginas y las imágenes se sirven solas, sin pasar por aquí.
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
export default {
  async fetch(req, env) {
    const u = new URL(req.url);
    try {
      if (u.pathname === '/api/evento' && req.method === 'POST' && (!req.headers.get('origin') || req.headers.get('origin') === u.origin)) return await evento(req, env.DB);
      if (u.pathname === '/api/diario' && req.method === 'GET') return await diario(req, env.DB, u);
    } catch (e) { console.error(e); return di({ error: 'servidor' }, 500); }
    return u.pathname.startsWith('/api/') ? di({ error: 'no existe' }, 404) : env.ASSETS.fetch(req);
  },
};
