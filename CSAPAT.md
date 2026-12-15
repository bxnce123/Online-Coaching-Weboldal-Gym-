# Csapat és felelősségi körök

Vizsgaremek – Szoftverfejlesztő és -tesztelő szakma, Bence Coaching webáruház és coaching oldal.

| Tag | Szerep | Mappa | GitHub |
|---|---|---|---|
| **Németh Bence** | Frontend (felület, reszponzív nézet, kliensoldali JS) | [`frontend/`](frontend/) | [@bxnce123](https://github.com/bxnce123) |
| **Szabó Vince** | Backend (Node.js + Express REST API, tesztek), repó gyökérfájljai | [`backend/`](backend/) | [@szavince](https://github.com/szavince) |
| **Vass Dániel László** | Adatbázis (MySQL séma, mintaadatok, nézetek, ER-diagram) | [`database/`](database/) | [@xDanielVassx](https://github.com/xDanielVassx) |

A `docs/` (dokumentáció) és a `prezentacio/` mappa közös munka.

## Mappaszerkezet

```
├── frontend/      Németh Bence       – HTML oldalak, CSS, JavaScript modulok
├── backend/       Szabó Vince        – Express API, üzleti logika, Jest tesztek
├── database/      Vass Dániel László – séma, seed, nézetek, lekérdezések, ER-diagram
├── docs/          közös              – fejlesztői és felhasználói dokumentáció, tesztjegyzőkönyv
└── prezentacio/   közös              – vizsgabemutató
```

## Munkamenet

- Mindenki csak a saját mappájában dolgozik, és a saját GitHub-fiókjával commitol.
- Commit-üzenetek formája: `típus(terület): leírás`, például `feat(frontend): ...`, `fix(backend): ...`, `docs(database): ...`.
- A felelősök a [`.github/CODEOWNERS`](.github/CODEOWNERS) fájlban is szerepelnek, így a GitHub minden fájlnál mutatja, kié.
- Heti ütemezés: 2026. 12. 14. – 2027. 04. 12., hetente egy kisebb lépés.
