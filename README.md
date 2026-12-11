<p align="center"><b>Español</b> · <a href="README.en.md">English</a></p>

<a href="https://virtuanista.github.io/"><img src="docs/portada.webp" width="100%" alt="Portada del portafolio: Pepe Alvar, datos e IA con agentes"></a>

<h1 align="center">Portafolio de Pepe Alvar</h1>

<p align="center">Datos e IA con agentes: seis casos contados a fondo, notas de laboratorio, trayectoria y un escaparate con los 75 proyectos.</p>

<p align="center">
<a href="https://virtuanista.github.io/"><img alt="Web" src="https://img.shields.io/badge/web-virtuanista.github.io-8b6cff?style=flat-square"></a>
<a href="LICENSE"><img alt="Licencia MIT" src="https://img.shields.io/badge/licencia-MIT-1f6b45?style=flat-square"></a>
<img alt="Sin dependencias en la web" src="https://img.shields.io/badge/dependencias_en_la_web-0-625d66?style=flat-square">
</p>

## Qué hay

- **Portada** (`/`): quién soy, qué hago, trayectoria, los seis casos, laboratorio, método y contacto. Al entrar, los Mogubs montan la página delante de ti; se salta con cualquier gesto y no arranca con «reducir movimiento».
- **Casos** (`/proyectos/<id>/`) y **laboratorio** (`/laboratorio/<id>/`), y **Ahora** (`/ahora/`).
- **Escaparate** (`/escaparate/`): los 75 proyectos con filtros y buscador, y una ficha por proyecto (`/p/<id>/`).
- Español en `/` e inglés en `/en/`.

## Cómo se hace

| Pieza | Dónde |
|:--|:--|
| Portada, casos, laboratorio y «Ahora» | `nuevo/contenido.mjs` y `nuevo/contenido.en.mjs`; estilo `nuevo/estilo.css`; visita `nuevo/tour.js` |
| Escaparate y fichas | `src/escaparate.json` y `src/content*.mjs`; maquetas en `img/s/` y capturas en `img/`. Mismo estilo que la portada |
| Construir | `node scripts/build.mjs [--sync]` y después `node scripts/inicio.mjs` (une y minimiza con esbuild) → `dist/` |
| Publicación | GitHub Actions en cada push y los lunes (refresca las cifras de GitHub sin crear commits) |

## Licencia

Código bajo [MIT](LICENSE). El motor de los orbes y del enjambre es de [Mogub](https://mogub.app) y aquí solo va minimizado. Las capturas muestran proyectos con sus propias licencias y créditos.

<p align="center"><sub>Hecho por <a href="https://github.com/virtuanista">Pepe Alvar</a></sub></p>
