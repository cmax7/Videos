// Cuenta visitas y partidas. No guarda nada en el teléfono ni manda datos personales.
// ?v=algo en el enlace dice de qué video llegó la persona.
const origen = (new URLSearchParams(location.search).get('v') || '').toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 30);

export function medir(juego, tipo, extra = {}) {
  try {
    fetch('/api/evento', {
      method: 'POST', keepalive: true, credentials: 'omit',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ juego, tipo, origen, ...extra }),
    }).catch(() => {});
  } catch {}
}

// Qué lugar ocupa un puntaje entre los de hoy. null si no hay suficiente gente o no hay conexión.
export async function comparar(dia, puntos) {
  try {
    const r = await fetch(`/api/diario?dia=${dia}&puntos=${puntos}`, { credentials: 'omit' });
    const d = r.ok ? await r.json() : null;
    return d && Number.isInteger(d.supera) ? d.supera : null;
  } catch { return null; }
}
