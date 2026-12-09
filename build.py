"""Buduje samodzielne pliki HTML: wstawia src/core.js (wspólne SSOT + logika) w szablony."""
from pathlib import Path

ROOT = Path(__file__).parent
MARKER = "/*@@CORE@@*/"
TARGETS = {
    "src/planer.html": "planer-paneli-makieta.html",
    "src/animacja.html": "animacja-ukladania.html",
}

core = (ROOT / "src/core.js").read_text(encoding="utf-8")
for src, out in TARGETS.items():
    path = ROOT / src
    if not path.exists():
        continue
    template = path.read_text(encoding="utf-8")
    assert template.count(MARKER) == 1, f"{src}: brak znacznika {MARKER}"
    (ROOT / out).write_text(template.replace(MARKER, core), encoding="utf-8")
    print("zbudowano", out)
