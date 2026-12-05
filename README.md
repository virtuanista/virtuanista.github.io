<p align="center"><b>Español</b> · <a href="README.en.md">English</a></p>

<a href="https://virtuanista.github.io/"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/captura-oscuro.webp"><img src="docs/captura-claro.webp" width="100%" alt="Portfolio de virtuanista"></picture></a>

<h1 align="center">Portfolio de virtuanista</h1>

<p align="center">Todos mis proyectos en una web: en un escaparate con filtros; los públicos, con su ficha, tecnología y cambios.</p>

<p align="center">
<a href="https://virtuanista.github.io/"><img alt="Web" src="https://img.shields.io/badge/web-virtuanista.github.io-24292f?style=flat-square&logo=github"></a>
<a href="LICENSE"><img alt="Licencia MIT" src="https://img.shields.io/badge/licencia-MIT-1f6b45?style=flat-square"></a>
<img alt="Sin dependencias" src="https://img.shields.io/badge/dependencias-0-625d66?style=flat-square">
</p>

## Qué hay

- **Públicos:** tablero con filtros por tipo, tabla, pendientes, actividad y una ficha por proyecto con capturas, concepto, tecnología y últimos cambios.
- **Privados:** escaparate con una tarjeta por proyecto (captura real en su ventana). El código no es público: se pide por LinkedIn.
- Español en `/` e inglés en `/en/`. Tema claro y oscuro según el sistema.

## Cómo se hace

| Pieza | Dónde |
|:--|:--|
| Contenido de los públicos | `src/content.mjs` (español) y `src/content.en.mjs` (inglés) |
| Lista de todos los proyectos | `src/escaparate.json` y las maquetas `img/s/<id>-<tema>.webp` (las genera `escaparate.py`, fuera de este repo) |
| Cabeceras de los públicos | `img/h/<id>-<tema>.webp`, 1600×760 |
| Datos de GitHub | `node scripts/build.mjs --sync` lee fechas, commits, lenguajes, CI y versiones, y genera `dist/` |
| Publicación | GitHub Actions en cada push y los lunes, sin crear commits |

El README del perfil de GitHub ya no sale de aquí: no hay que copiar `dist-profile/`.

## Licencia

Código bajo [MIT](LICENSE). Las capturas muestran proyectos con sus propias licencias y créditos.

<p align="center"><sub>Hecho por <a href="https://github.com/virtuanista">Pepe Alvar</a></sub></p>
