<!-- markdownlint-disable MD033 MD036 MD041 -->
<div align="center">

# 🎮 Programació · Bloc 1 · Videojocs

**Itinerari de programació de WooW Noves Tecnologies per a infants de 8 a 12 anys · Bloc 1 de 3**

[![CI](https://github.com/woowedu/programacio-01-videojocs/actions/workflows/ci.yml/badge.svg)](https://github.com/woowedu/programacio-01-videojocs/actions/workflows/ci.yml)
[![MakeCode Arcade](https://img.shields.io/badge/MakeCode-Arcade-ff3399)](https://arcade.makecode.com)
[![Idioma: català](https://img.shields.io/badge/idioma-catal%C3%A0-ffd700)](#-com-funciona)
[![Edat: 8-12 anys](https://img.shields.io/badge/edat-8--12%20anys-1f6feb)](#-sessions)
[![Sessions: 1 de 10](https://img.shields.io/badge/sessions-1%20de%2010-orange)](#-sessions)
[![Llicència: CC BY-NC-ND 4.0](https://img.shields.io/badge/llic%C3%A8ncia-CC%20BY--NC--ND%204.0-lightgrey)](LICENSE)
[![Últim canvi](https://img.shields.io/github/last-commit/woowedu/programacio-01-videojocs?label=%C3%BAltim%20canvi)](https://github.com/woowedu/programacio-01-videojocs/commits/main)

</div>

---

## 📚 Sessions

Cada sessió és un **tutorial pas a pas** que s'obre directament a l'editor, sense instal·lar res i sense crear cap compte.

| # | Sessió | Durada | Conceptes | Tutorial |
|:-:|---|:-:|---|:-:|
| 1 | 🦀 **El cranc de la platja** | 60 min | sprites · variables · esdeveniments · atzar · puntuació | [▶️ Obrir](https://arcade.makecode.com/#tutorial:https://github.com/woowedu/programacio-01-videojocs/sessio-01) |

<details>
<summary>📱 Codis QR per a l'aula</summary>

| Sessió 1 |
|:-:|
| <img src="recursos/qr/sessio-01.png" alt="QR de la sessió 1" width="160"> |

</details>

## 🧭 Com funciona

1. L'alumne obre l'enllaç o escaneja el QR.
2. S'obre l'editor amb el tutorial al lateral.
3. Segueix els passos, prova el joc a la consola i, si s'encalla, fa servir la bombeta 💡 de pistes.

> [!NOTE]
> La **guia del formador** i les **fitxes de repte** no són en aquest repositori. Els formadors de WooW les tenen al seu espai intern.

## 🗂️ Estructura

```text
.
├── sessio-01.md              # Tutorial de la sessió 1
├── solucions/
│   └── sessio-01/            # Solució de referència (es compila a la CI)
├── recursos/qr/              # Codis QR de cada sessió
├── scripts/
│   └── validar-tutorials.mjs # Comprovacions d'estructura
├── pxt.json                  # Projecte MakeCode (ha de llistar cada tutorial)
└── main.ts                   # Buit: s'executa en obrir un tutorial
```

## 🛠️ Manteniment

<details>
<summary>Afegir una sessió nova</summary>

1. Crea `sessio-NN.md` i afegeix-lo a `files` de `pxt.json`.
2. Crea `solucions/sessio-NN/` amb `pxt.json` i `main.ts` (el codi final de la sessió).
3. Afegeix la fila a la taula de sessions i genera el seu QR a `recursos/qr/`.
4. Obre un *pull request*: la CI ho ha de deixar en verd ✅.

</details>

<details>
<summary>Què comprova la CI</summary>

| Treball | Què fa |
|---|---|
| **Validar tutorials** | Estructura dels `.md`, pistes i blocs ben tancats, imatges existents, `pxt.json` coherent i enllaços al README |
| **Compilar solucions** | Compila el projecte i cada solució amb l'eina oficial de MakeCode (`mkc`) |
| **Revisar Markdown** | Format del README i del CHANGELOG |

Per executar la validació en local: `node scripts/validar-tutorials.mjs`

</details>

<details>
<summary>Publicar canvis</summary>

MakeCode desa en memòria cau els tutorials de GitHub. Després d'un canvi, crea una **versió nova des de la integració GitHub de l'editor**: una *release* feta directament a github.com no buida la memòria cau.

</details>

## 📄 Llicència

© WooW Noves Tecnologies · [woow.edu.es](https://woow.edu.es) · [info@woow.edu.es](mailto:info@woow.edu.es)

Materials publicats amb llicència [CC BY-NC-ND 4.0](LICENSE): es poden compartir citant WooW, **sense ús comercial** i **sense modificacions**.

<sub>MakeCode és una marca registrada de Microsoft Corporation. Aquest projecte no està afiliat a Microsoft.</sub>
