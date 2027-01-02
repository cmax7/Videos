CREATE TABLE IF NOT EXISTS cuenta (dia TEXT, juego TEXT, tipo TEXT, origen TEXT, nivel INTEGER, n INTEGER, bien INTEGER, PRIMARY KEY (dia, juego, tipo, origen, nivel));
CREATE TABLE IF NOT EXISTS llegadas (dia TEXT, origen TEXT, n INTEGER, PRIMARY KEY (dia, origen));
CREATE TABLE IF NOT EXISTS personas (dia TEXT, id TEXT, n INTEGER, PRIMARY KEY (dia, id));
CREATE TABLE IF NOT EXISTS diario (dia TEXT, id TEXT, puntos INTEGER, PRIMARY KEY (dia, id));
CREATE TABLE IF NOT EXISTS sal (dia TEXT PRIMARY KEY, valor TEXT);

CREATE TABLE IF NOT EXISTS ranking (semana INTEGER, id TEXT, a INTEGER, b INTEGER, n INTEGER, p INTEGER, g INTEGER, f INTEGER, m INTEGER, e INTEGER DEFAULT 0, r INTEGER, puntos INTEGER, hora INTEGER, PRIMARY KEY (semana, id));
CREATE INDEX IF NOT EXISTS ranking_orden ON ranking (semana, puntos DESC, hora);

-- La base publicada nació sin la columna del efecto. Antes de subir el worker que la usa: ALTER TABLE ranking ADD COLUMN e INTEGER DEFAULT 0;
