# Planer paneli – salon

- `src/core.js` – SSOT (`CONFIG`) i logika: rzędy, paczki, przydział sztuk i odłożonych reszt, konflikty wariantów.
- `src/planer.html`, `src/animacja.html` – szablony widoków; `/*@@CORE@@*/` zastępowane przez `core.js`.
- `python3 build.py` – buduje samodzielne pliki: `planer-paneli-makieta.html`, `animacja-ukladania.html`.
- `SLOWNIK.md` – słownik domeny (terminy kanoniczne, aliasy do wycofania).
