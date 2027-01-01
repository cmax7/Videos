"""Sonido de los autos: VIDEO=autos-10 usa su propia mezcla (audio10.py); los anteriores, neon.py. python3 juegos/autos/audio.py out/x.wav"""
import os, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(os.path.join(D, '..', '..')); diez = os.environ.get('VIDEO') == 'autos-10'
sys.exit(subprocess.run([sys.executable, os.path.join(D, 'audio10.py'), sys.argv[1]] if diez else [sys.executable, os.path.join(R, 'motor', 'comun', 'sonido', 'neon.py'), sys.argv[1], 'Achird'], env={**os.environ, 'JUEGO': 'autos'}, cwd=R).returncode)
