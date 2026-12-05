<p align="center"><a href="README.md">Español</a> · <b>English</b></p>

<a href="https://virtuanista.github.io/en/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/captura-oscuro.webp"><img src="docs/captura-claro.webp" width="100%" alt="virtuanista's portfolio"></picture></a>

<h1 align="center">virtuanista's portfolio</h1>

<p align="center">All my projects on one site: in a filterable showcase; the public ones with their sheet, technology and changes.</p>

<p align="center">
<a href="https://virtuanista.github.io/en/"><img alt="Website" src="https://img.shields.io/badge/web-virtuanista.github.io-24292f?style=flat-square&logo=github"></a>
<a href="LICENSE"><img alt="MIT licence" src="https://img.shields.io/badge/licence-MIT-1f6b45?style=flat-square"></a>
<img alt="No dependencies" src="https://img.shields.io/badge/dependencies-0-625d66?style=flat-square">
</p>

## What's inside

- **Public:** a board with filters by type, a table, open tasks, activity and one sheet per project with screenshots, concept, technology and recent changes.
- **Private:** a showcase with one card per project (a real screenshot inside its window). The code is not public: ask on LinkedIn.
- Spanish at `/` and English at `/en/`. Light and dark theme follow the system.

## How it's built

| Piece | Where |
|:--|:--|
| Public project content | `src/content.mjs` (Spanish) and `src/content.en.mjs` (English) |
| List of every project | `src/escaparate.json` and the mockups `img/s/<id>-<theme>.webp` (built by `escaparate.py`, outside this repo) |
| Public project headers | `img/h/<id>-<theme>.webp`, 1600×760 |
| GitHub data | `node scripts/build.mjs --sync` reads dates, commits, languages, CI and releases, and builds `dist/` |
| Publishing | GitHub Actions on every push and on Mondays, without creating commits |

The GitHub profile README is no longer generated here: do not copy `dist-profile/`.

## Licence

Code under [MIT](LICENSE). Screenshots show projects with their own licences and credits.

<p align="center"><sub>Made by <a href="https://github.com/virtuanista">Pepe Alvar</a></sub></p>
