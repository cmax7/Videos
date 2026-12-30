#!/usr/bin/env python3
"""Busca y baja efectos de sonido reales con licencia abierta desde Openverse (casi todos vienen de Freesound).

  python3 herramientas/openverse.py busca "gold coins drop"                 solo CC0 (sin crédito obligatorio)
  python3 herramientas/openverse.py busca "crowd gasp" --por                 suma CC BY (hay que dar crédito en la descripción)
  python3 herramientas/openverse.py baja "gold coins drop" 1 3               baja los resultados 1 y 3 a out/sonidos/

Cada descarga queda anotada en out/sonidos/creditos.json con autor, licencia y página de origen. Openverse no garantiza
la licencia: antes de publicar, confirmarla en la página de origen. Nunca usar NC (no comercial) ni ND: el canal monetiza.
"""
import json, re, sys, urllib.error, urllib.parse, urllib.request
from pathlib import Path
SALE = Path(__file__).resolve().parent.parent / 'out' / 'sonidos'; UA = {'User-Agent': 'buscador-de-sonidos/1.0'}

def busca(q, por=False, n=12):
    p = urllib.parse.urlencode({'q': q, 'license': 'cc0,pdm,by' if por else 'cc0,pdm', 'page_size': n})
    try:
        with urllib.request.urlopen(urllib.request.Request('https://api.openverse.org/v1/audio/?' + p, headers=UA), timeout=30) as r: return json.load(r)['results']
    except urllib.error.HTTPError as e:   # sin registro el cupo es diario y por conexion: en la nube se comparte con otras personas
        if e.code == 429: sys.exit(f"Openverse: se acabo el cupo gratuito de esta conexion. Vuelve en {int(e.headers.get('retry-after') or 0) // 60 + 1} minutos")
        raise

def fila(i, s):
    return f"{i:2}. {(s['title'] or '')[:48]:48} {(s.get('duration') or 0) / 1000:6.1f} s  {s['license']:4} {s['source']:12} {(s.get('creator') or '')[:20]:20} {s['foreign_landing_url']}"

if __name__ == '__main__':
    a = [x for x in sys.argv[1:] if x != '--por']; por = '--por' in sys.argv
    if len(a) < 2 or a[0] not in ('busca', 'baja'): sys.exit(__doc__)
    R = busca(a[1], por)
    if not R: sys.exit('Sin resultados: probar en inglés y con menos palabras')
    if a[0] == 'busca': print('\n'.join(fila(i + 1, s) for i, s in enumerate(R))); sys.exit()
    SALE.mkdir(parents=True, exist_ok=True); c = SALE / 'creditos.json'; L = json.loads(c.read_text()) if c.exists() else []
    for k in map(int, a[2:] or ['1']):
        s = R[k - 1]
        if re.search('nc|nd', s['license']): sys.exit('Licencia no apta para monetizar: ' + s['license'])
        f = SALE / (re.sub(r'[^a-z0-9]+', '-', (s['title'] or 'sonido').lower()).strip('-')[:40] + '-' + s['id'][:6] + '.' + (s.get('filetype') or 'mp3'))
        with urllib.request.urlopen(urllib.request.Request(s['url'], headers=UA), timeout=60) as r: f.write_bytes(r.read())
        L = [x for x in L if x['archivo'] != f.name] + [{'archivo': f.name, 'titulo': s['title'], 'autor': s.get('creator'), 'licencia': s['license'] + ' ' + (s.get('license_version') or ''), 'origen': s['foreign_landing_url'], 'credito': s.get('attribution')}]
        print('OK', f, s['license'])
    c.write_text(json.dumps(L, ensure_ascii=False, indent=1))
