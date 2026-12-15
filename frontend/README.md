# Bence Online Coaching – frontend

Felelős: **Németh Bence**. Az alap (csak frontendes) weboldal: sötét + lime design (Archivo / Inter / JetBrains Mono),
termékek, árak, kosár és kalóriakalkulátor, egyelőre backend nélkül.
Sima HTML + CSS + vanilla JavaScript: nincs framework, nincs CDN, nincs build lépés.

## Megnyitás

- **VS Code Live Server**: jobb klikk az `index.html`-en → *Open with Live Server*.
- Dupla kattintással is megnyílik, de `file://` címről a böngésző nem tölti be a saját betűtípusokat
  (biztonsági szabály), ezért akkor tartalék betű látszik.

## Oldalak

| Fájl | Tartalom |
|---|---|
| `index.html` | Főoldal: hero, ajánlatok, folyamat, csomag-összehasonlítás, GYIK |
| `coaching.html` | Online coaching részletei, ár, elvárások, folyamat |
| `edzestervek.html` | A 6 kész edzésterv |
| `termekek.html` | Minden termék kategóriaszűrővel |
| `kalkulator.html` | Kalóriakalkulátor (Mifflin–St Jeor, makrókkal) |
| `rolam.html` | Bemutatkozás |
| `kapcsolat.html` | Elérhetőségek + üzenet űrlap (egyelőre csak ellenőrzés) |
| `kosar.html` | Kosár (a böngészőben, `localStorage`-ban tárolva) |

## JavaScript modulok (`js/`)

Minden oldal ugyanebben a sorrendben tölti be a közös modulokat (`<script defer>`), utána jön az oldal saját szkriptje.

| Fájl | Feladat |
|---|---|
| `data.js` | Termékek és árak (a kosár ebből számol) |
| `utils.js` | **Tiszta függvények**: pénzformázás, validátorok, kosár matematika |
| `calc-core.js` | **Tiszta függvény**: kalóriaszámítás (Mifflin–St Jeor) |
| `ui.js` | DOM segédek: `el()` elemkészítő, értesítés, mezőhibák kiírása |
| `header.js` | Mobil menü, év a láblécben |
| `cart.js` | Kosár (`oc-kosar`), „Kosárba rakom” gombok, kosár oldal |
| `products.js` | Termékek oldal kategóriaszűrője |
| `calc.js` | Kalkulátor oldal |
| `contact.js` | Kapcsolati űrlap ellenőrzése |

## Egyéb

- `css/style.css` – minden stílus, a tetején a design tokenek (`:root`)
- `fonts/`, `img/` – helyi betűtípusok (SIL OFL 1.1) és optimalizált képek
- Felhasználói adat soha nem kerül `innerHTML`-be: csak `textContent` és `createElement` (XSS ellen).
