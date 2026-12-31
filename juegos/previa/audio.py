"""Sonido completo de este juego: python3 juegos/previa/audio.py out/x.wav   (musica y mezcla de neon.py, efectos de efectos.py y las voces ya grabadas; no gasta cupo)"""
import os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D, '..', '..'))
sys.exit(subprocess.run([sys.executable, os.path.join(R, 'motor', 'comun', 'sonido', 'neon.py'), sys.argv[1], 'Achird'], env={**os.environ, 'JUEGO': os.path.basename(D)}, cwd=R).returncode)
