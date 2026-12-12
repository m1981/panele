# Planer paneli – salon

- `src/core.js` – SSOT (`CONFIG`) i logika: rzędy, paczki, przydział sztuk i odłożonych reszt, konflikty wariantów.
- `src/planer.html`, `src/animacja.html` – szablony widoków; `/*@@CORE@@*/` zastępowane przez `core.js`.
- `python3 build.py` – buduje samodzielne pliki: `planer-paneli-makieta.html`, `animacja-ukladania.html`.
- `index.html` – strona startowa GitHub Pages; przekierowuje do `animacja-ukladania.html` (zachowuje `?ekran=` i `#krok-N`).
- `SLOWNIK.md` – słownik domeny (terminy kanoniczne, aliasy do wycofania).
- Animacja: układ ekranu `?ekran=pion` albo `?ekran=16x9` (np. telewizor w poziomie); bez parametru – automatycznie z proporcji okna, obrót ekranu przebudowuje widok od tego samego kroku (`#krok-N`).
