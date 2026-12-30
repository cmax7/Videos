# Investigar nichos y videos de YouTube (sin gastar créditos)
Trabajar en una copia fuera del repositorio (crea carpetas `c/`, `v/` e `im/`).
- `base.py`: leer páginas públicas de YouTube. Búsqueda: `https://www.youtube.com/results?search_query=...&sp=EgYIBRABGAM%253D` (último año, 4 a 20 min).
- `lee.py`: con `canales.json` ({id: [nombre, {}]}) lee los últimos 30 videos de cada canal a `c/<id>.json` (vistas, duración, edad).
- `mira.py <id del video>`: Gemini mira el video completo y lo analiza. El cupo diario es limitado (error 429) y es el mismo de la voz: no gastarlo entero. Ojo con el modelo `flash-lite`: puede inventar.
- `hoja.py salida.jpg id id ...`: tira con la miniatura y tres cuadros reales de cada video.
Las fichas de video piden confirmar que no eres un robot: no saltárselo.
