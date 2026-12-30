#!/bin/bash
# Instala las herramientas de efectos de sonido reales. Se puede repetir sin problema. Versiones fijas: son las que se revisaron el miércoles 30 de diciembre de 2026.
# bash herramientas/sonidos.sh
EARSHOT=613c86743cc912c1dbbbf7a8c54ac472184b5b05
REALSFX=edbefcbc3474869e6cc1e8a7ca583b0efd0dab7e
set -e; V=~/.venvs/earshot; T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
if ! "$V/bin/earshot" --version > /dev/null 2>&1; then python3 -m venv "$V"; "$V/bin/pip" install -q --disable-pip-version-check "earshot @ git+https://github.com/Leonxlnx/earshot@$EARSHOT"; fi   # nunca el paquete "earshot" de PyPI: es otro proyecto
mkdir -p ~/.local/bin ~/.claude/skills; ln -sf "$V/bin/earshot" ~/.local/bin/earshot
if [ ! -d ~/.claude/skills/real-sfx ]; then git -C "$T" init -q; git -C "$T" fetch -q --depth 1 https://github.com/Clipwing/skills "$REALSFX"; git -C "$T" checkout -q FETCH_HEAD; cp -r "$T/skills/real-sfx" ~/.claude/skills/real-sfx; fi
echo "Earshot: $(~/.local/bin/earshot --version)"; echo "Real SFX: $(find ~/.claude/skills/real-sfx/vendor -name '*.mp3' | wc -l) sonidos de interfaz"
