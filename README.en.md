<p align="center"><a href="README.md">Español</a> · <b>English</b></p>

<a href="https://virtuanista.github.io/en/"><img src="docs/portada-en.webp" width="100%" alt="Portfolio home: Pepe Alvar, data and AI with agents"></a>

<h1 align="center">Pepe Alvar's portfolio</h1>

<p align="center">Data and AI with agents: six in-depth case studies, lab notes, career and a showcase with all 75 projects.</p>

<p align="center">
<a href="https://virtuanista.github.io/en/"><img alt="Web" src="https://img.shields.io/badge/web-virtuanista.github.io-8b6cff?style=flat-square"></a>
<a href="LICENSE"><img alt="MIT license" src="https://img.shields.io/badge/license-MIT-1f6b45?style=flat-square"></a>
<img alt="No dependencies on the web" src="https://img.shields.io/badge/web_dependencies-0-625d66?style=flat-square">
</p>

## What is inside

- **Home** (`/en/`): who I am, what I do, career, the six case studies, lab, method and contact. On arrival the Mogubs build the page in front of you; any gesture skips it and it does not start with "reduce motion".
- **Case studies** (`/en/proyectos/<id>/`), **lab notes** (`/en/laboratorio/<id>/`) and **Now** (`/en/ahora/`).
- **Showcase** (`/en/escaparate/`): all 75 projects with filters and search, and a page per project (`/en/p/<id>/`).
- Spanish at `/` and English at `/en/`.

## How it is built

| Part | Where |
|:--|:--|
| Home, case studies, lab and "Now" | `nuevo/contenido.mjs` and `nuevo/contenido.en.mjs`; style `nuevo/estilo.css`; tour `nuevo/tour.js` |
| Showcase and project pages | `src/escaparate.json` and `src/content*.mjs`; mockups in `img/s/` and screenshots in `img/`. Same style as the home page |
| Build | `node scripts/build.mjs [--sync]` then `node scripts/inicio.mjs` (bundles and minifies with esbuild) → `dist/` |
| Publishing | GitHub Actions on every push and on Mondays (refreshes the GitHub figures without commits) |

## License

Code under [MIT](LICENSE). The orb and swarm engine belongs to [Mogub](https://mogub.app) and is only included minified. Screenshots show projects with their own licenses and credits.

<p align="center"><sub>Made by <a href="https://github.com/virtuanista">Pepe Alvar</a></sub></p>
