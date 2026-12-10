# Słownik domeny – układanie paneli w salonie

**Źródło prawdy dla pojęć.** Jedno znaczenie na jeden termin. Liczby żyją w `CONFIG` (`src/core.js`), nazwy i znaczenia – tutaj. Ten słownik obowiązuje w rozmowie, w `src/core.js`, w planerze i w animacji.
Gdy termin w kodzie lub w interfejsie różni się od kanonicznego, kolumna **Alias (do wycofania)** mówi, co zamienić.

Źródła: instrukcja z paczki (rys. 12–17), opis Kronospan dla zamków Twin Clic i 1clic 2go, ustalenia z rozmowy.
Kształt krawędzi potwierdzony przez użytkownika z pamięci (10.12.2026); przy pierwszej paczce sprawdzić na panelu.

---

## 1. Panel i jego krawędzie

| Termin kanoniczny | Definicja | Symbol w aplikacji | EN (Kronospan) | Alias (do wycofania) |
|---|---|---|---|---|
| **panel** | Jedna cała deska z paczki, 1285 × 192 mm. | „nowy” | plank, panel | deska |
| **dekor** | Wierzchnia, ozdobna strona panela. „Dekorem do góry” = tak, jak leży w podłodze. | – | decorative side | wierzch |
| **spód** | Strona przeciwna do dekoru. Tu rysujesz ołówkiem znaczniki. | – | underside | – |
| **krawędź długa** | Jeden z dwóch boków o długości 1285 mm. | – | longitudinal edge | długi bok |
| **krawędź krótka** | Jeden z dwóch boków o długości 192 mm. | – | short (facing) edge | krótki bok, koniec, czoło |
| **krawędź P (pióra)** | Krawędź z wystającym piórem. Panel ma dwie: jedną długą i jedną krótką. Z góry widać pióro, półki brak – złącze „widoczne z dołu”. | długa: czarna ciągła; krótka: ▮ | tongue side, tongue-spring side | zamek tylny |
| **krawędź W (wpustu)** | Krawędź z wpustem i wysuniętą dolną wargą. Panel ma dwie: jedną długą i jedną krótką. Z góry widać półkę (jasny pasek HDF poza dekorem) – złącze „widoczne z góry”. | długa: czarna kropkowana; krótka: ▮◀ | groove side, groove profile | zamek przedni |
| **pióro** | Wystający element krawędzi P, wchodzący we wpust. U tego panela wystaje 15 mm (pomiar użytkownika). | – | tongue | wypust |
| **wpust** | Rowek krawędzi W, przyjmujący pióro. | – | groove | rowek |
| **półka** | Dolna warga wpustu, wysunięta poza dekor; widać ją z góry. Na niej opiera się pióro kolejnego panela. | – | groove cheek, lower lip | warga |
| **krawędź cięta** | Krawędź powstała po cięciu, bez złącza. Zawsze idzie do ściany, pod klin. | czerwona przerywana | cut edge | – |

**Budowa panela (stała):** gdy panel leży dekorem do góry, a długa krawędź P jest daleko od Ciebie, krótka krawędź W (z półką) jest po PRAWEJ, krótka krawędź P po lewej.

**Zasada orientacji:** długa krawędź P patrzy na ścianę rzędu 1 (instrukcja producenta). Z budowy panela wynika wtedy kierunek układania: od lewej do prawej, patrząc na ścianę rzędu 1 – każdy kolejny panel wpinasz krawędzią P w krótką krawędź W poprzedniego. Panelu przy układaniu nie obracasz. Obrót o 180° służy tylko do odmierzenia kawałka końcowego.

## 2. Złącze i łączenie

| Termin kanoniczny | Definicja | EN | Alias |
|---|---|---|---|
| **złącze** | Para krawędzi P + W dwóch sąsiednich paneli po zatrzaśnięciu. | joint, lock | zamek |
| **złącze długie** | Złącze krawędzi długich, między rzędami. | long-side joint | – |
| **złącze krótkie** | Złącze krawędzi krótkich, w obrębie rzędu. | transverse joint, end joint | styk |
| **Twin Clic** | System złączy tego panela (napis na paczce). Obie krawędzie łączysz pod kątem. | Twin Clic | klik |
| **wpięcie pod kątem** | Krawędź P wkładasz pod kątem ok. 20–30° we wpust i opuszczasz panel płasko. | angle-in, fold down | – |
| **przesunięcie styków** | Odległość między złączami krótkimi w sąsiednich rzędach; minimum 30 cm. | joint offset | – |

## 3. Kawałki i cięcie

| Termin kanoniczny | Definicja | Symbol w aplikacji | Alias |
|---|---|---|---|
| **kawałek** | Część panela po cięciu poprzecznym. | – | ścinek (gdy idzie do podłogi) |
| **kawałek a** | Część panela z krawędzią W krótką. Zaczyna rząd przy ścianie START. | `P1-01a` | część przednia |
| **kawałek b** | Część panela z krawędzią P krótką. Kończy rząd przy META. | `P1-01b` | część tylna |
| **kawałek początkowy** | Pierwszy kawałek rzędu przy START; długość z wzoru 30 / 70 / 110 cm. | – | start |
| **kawałek końcowy** | Ostatni kawałek rzędu przy META; długość z planu, sprawdzana na miejscu. | – | koniec |
| **reszta** | To, co zostaje z panela po odcięciu kawałka. ≥ 30 cm → **odłożona**, < 30 cm → **odpad**. | ODŁÓŻ / ODPAD | ścinek |
| **„0”** | Krawędź ze złączem, od której przykładasz miarę. | 0 ├──┤ ✂ | – |
| **cięcie poprzeczne** | Cięcie w poprzek panela (gilotyną, dekorem do góry). | ✂ | cięcie na długość |
| **cięcie wzdłużne** | Cięcie wzdłuż panela; potrzebne tylko w ostatnim rzędzie (≈ 13,5 cm szerokości). | – | rozcinanie |

## 4. Pokój i układ

| Termin kanoniczny | Definicja | Alias |
|---|---|---|
| **ściana rzędu 1** | Prawa ściana długa (6,577 m). Stoisz twarzą do niej. | PRAWA ściana |
| **TARAS** | Ściana krótka od strony tarasu (na planie górna). Patrząc na ścianę rzędu 1 – po lewej. | górna ściana |
| **KUCHNIA** | Druga ściana krótka, od strony kuchni (na planie dolna). Patrząc na ścianę rzędu 1 – po prawej. | dolna ściana, DOLNA |
| **START** | Rola, nie nazwa ściany: ściana krótka, przy której zaczynasz każdy rząd. Z budowy panela: START = TARAS. | – |
| **META** | Rola: ściana krótka, przy której kończysz każdy rząd. Z budowy panela: META = KUCHNIA. | – |
| **rząd** | Panele w jednej linii od START do META. Numeracja od ściany rzędu 1. | – |
| **wzór przesunięć** | Długości kawałków początkowych powtarzane co 3 rzędy: A 30 cm, B 70 cm, C 110 cm. | – |
| **szczelina dylatacyjna** | Odstęp od każdej ściany: 12 mm (instrukcja: 12–15 mm), mierzony do końca pióra. | dylatacja |
| **wnęka okienna** | Cofnięcie ściany TARAS przy oknie/drzwiach tarasowych; 116 cm szerokości, 16 cm głębokości, dwie sztuki. Rzędy, które w nią trafiają, mają kawałek początkowy dłuższy o głębokość wnęki. | – |
| **dno wnęki** | Ściana na końcu wnęki (przy oknie). Kawałek początkowy rzędu we wnęce zaczyna się przy dnie wnęki, ze szczeliną dylatacyjną. | – |
| **węgarek** | Boczna ściana wnęki, prostopadła do ściany TARAS. | ościeże |
| **wycięcie narożne** | Prostokątny narożnik wycięty z kawałka początkowego, gdy rząd tylko częściowo trafia we wnękę (wyrzynarką). | – |
| **wnęka przejściowa** | Przejście w ścianie przeciwległej, ok. 22 cm głębokości do listwy przejściowej; wymiary szerokości i położenia do zmierzenia. | – |
| **klin** | Dystans trzymający szczelinę dylatacyjną w trakcie układania. | dystans |

## 5. Paczki i dekor

| Termin kanoniczny | Definicja | Symbol |
|---|---|---|
| **paczka** | 10 paneli. Numer paczki = kolejność otwierania. | `P2` |
| **numer panela** | Paczka + sztuka w paczce. | `P2-07` |
| **wariant dekoru** | Jeden z N różnych wzorów nadruku; numeracja od nowa w każdej paczce. | `W1…W10` |
| **konflikt wariantu** | Dwa panele w tym samym wariancie stykające się w rzędzie lub z sąsiednim rzędem. | cienka czerwona ramka (planer) |

---

## Zmiany do wprowadzenia w kodzie po zatwierdzeniu słownika

Status: punkty 1–6 wykonane (10.12.2026).

1. ✔ „zamek przedni ◀” → „krawędź W” (symbol ◀ zostaje), „zamek tylny ▮” → „krawędź P”.
2. ✔ Szczelina 10 mm → 12 mm (`CONFIG.expansionGapMm`), wszystkie teksty z wartości w `CONFIG`.
3. ✔ Usunąć odcinanie pióra w rzędzie 1 (instrukcja go nie przewiduje).
4. ✔ „PRAWA ściana” → „ściana rzędu 1”.
5. ✔ **Odwrócić kierunek układania:** START przy TARAS, META przy KUCHNI (w planerze to wariant „start od górnej ściany”; w animacji układanie od lewej do prawej). Długości kawałków się nie zmieniają, tylko strona.
6. ✔ W `CONFIG.room.wallLabels` rozdzielić nazwy ścian (TARAS, KUCHNIA) od ról (START, META).
