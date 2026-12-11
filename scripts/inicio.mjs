// node scripts/inicio.mjs (después de build.mjs): todas las páginas con el sistema de diseño de Mogub: portada, casos, laboratorio,
// «ahora», escaparate (/escaparate/) y la ficha de cada proyecto (/p/<id>/, la que se comparte en LinkedIn).
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath as F } from 'node:url';
import * as ES from '../nuevo/contenido.mjs';
import * as EN from '../nuevo/contenido.en.mjs';
import { projects as DETALLE } from '../src/content.mjs';
import { projects as DETALLE_EN, LANG_PARAM } from '../src/content.en.mjs';

// Textos de la interfaz en cada idioma (los contenidos están en nuevo/contenido*.mjs).
const TXT = {
  es: { base: '', lang: 'es', otro: ['/en/', 'EN', 'en'], saltar: 'Saltar al contenido', inicio: 'Inicio', secciones: 'Secciones', menu: 'Menú', ahora: 'Ahora', todos: 'Los 75 proyectos',
    nav: ['Sobre mí', 'Trayectoria', 'Proyectos', 'Laboratorio', 'Método', 'Contacto'], viven: 'Los Mogubs viven en', escaparate: 'Proyectos', hecho: 'Hecho por', gato: 'Gatito',
    tituloPortada: 'Pepe Alvar · Data & AI Engineer · Mogub, agentes y datos', tituloEsc: 'Proyectos: los 75 · Pepe Alvar', captura: 'Captura de', leer: 'Leer el caso', ficha: 'Ficha técnica', fichaT: 'Ficha',
    verProy: 'Ver proyectos', r: [['Sobre mí', 'Madrid · en remoto'], ['Lo que hago', 'Con pruebas, no con adjetivos'], ['Trayectoria', '2015 → hoy'], ['Casos', 'Mogub, agentes y datos'], ['Laboratorio', 'Lo aprendido construyendo'], ['Método', 'Reglas que no me salto'], ['Contacto', 'Correo o LinkedIn']],
    queHago: 'Qué hago ahora →', intro: ['Seis casos: Mogub y sus agentes primero, después datos y observabilidad. Los demás, hasta 75, están en ', 'Proyectos', '.'], leerN: 'Leer →',
    contactoT: 'Escucho ofertas en remoto.', contactoP: 'De datos, analytics engineering o IA aplicada. Escríbeme por correo o por LinkedIn.', escribir: 'LinkedIn', correo: 'Escribirme un correo', vel: 'Velocidad', saltarObra: 'Saltar',
    caso: 'caso de estudio', sigCaso: 'Siguiente caso', nota: 'Nota', sigNota: 'Siguiente nota', lab: 'Laboratorio', proy: 'Proyectos', ahoraDesc: 'En qué estoy trabajando ahora: Mogub y Mogub Cloud, un post de LinkedIn por proyecto y la búsqueda de un puesto en remoto de datos o IA aplicada.', ahoraFrase: f => `Lo que tengo entre manos, a ${f}.`,
    idx: { casosT: 'Casos de estudio', casosF: n => `${n} proyectos contados con detalle: la idea, cómo están hechos, las decisiones y los límites.`, casosD: 'Casos de estudio de Pepe Alvar: Mogub y sus agentes, memoria local de conversaciones con IA, texto a SQL de solo lectura y un observatorio 3D del equipo.',
      labF: 'Notas cortas sobre lo aprendido construyendo: seguridad con LLM, MCP, observabilidad de agentes y modelos locales.', labD: 'Laboratorio de Pepe Alvar: notas cortas sobre seguridad con LLM, herramientas MCP, observabilidad de agentes de código y traducción con modelos locales.',
      resto: n => `Los demás, hasta ${n}, están en el escaparate`, pubMeta: 'Proyecto de código abierto de Pepe Alvar, Data & AI Engineer.', privMeta: 'Proyecto privado de Pepe Alvar, Data & AI Engineer: el código se enseña a petición.',
      t404: 'Esta página no existe', p404: 'Puede que el enlace sea antiguo o que la dirección tenga una errata. Desde aquí se llega a todo.' },
    queEs: '¿Qué es esto?', queEsP: ['Qué hago en este momento. Lo de antes está en la ', 'trayectoria', '.'],
    a: { rotula: 'rotula', enlaza: 'enlaza', cuelga: 'cuelga la captura de', titula: 'titula', frase: 'escribe la frase', aviso: 'pone el aviso de disponibilidad', titular: 'escribe el titular', orbe: 'enciende el orbe de Mogub', lema: 'escribe el lema', resume: 'resume la trayectoria',
      cifra: 'comprueba la cifra', proyectos: 'enlaza los proyectos', titulo: 'escribe el título', parrafo: 'redacta un párrafo', anota: 'anota en qué estoy', monta: 'monta', etapa: 'coloca la etapa', escribe: 'escribe', presenta: 'presenta los proyectos',
      archiva: 'archiva la nota', regla: 'anota la regla', stack: 'ordena el stack de', despedida: 'escribe la despedida', busco: 'concreta qué busco' },
    esc: { h1: 'Proyectos', titulo: n => `Proyectos: los ${n} · Pepe Alvar`, desc: n => `Los ${n} proyectos de Pepe Alvar: datos e IA, herramientas, apps, 3D y juegos, cada uno con su ficha, capturas y vídeos cortos.`,
      frase: (n, p) => `Todo lo que he construido: ${n} proyectos, ${p} con el código abierto.`,
      cats: { datos: 'Datos e IA', herr: 'Herramientas', apps: 'Apps y plataformas', '3d': '3D y gráficos', juego: 'Juegos' }, todas: 'Todos', pubs: 'Código abierto', privs: 'Privados',
      porCat: 'Filtrar por categoría', porCod: 'Filtrar por código', buscar: 'Buscar', buscarPh: 'Buscar: SQL, Rust, 3D…', nada: 'Ningún proyecto coincide con el filtro.', uno: 'proyecto', varios: 'proyectos',
      pub: 'Código abierto', priv: 'Privado', verFicha: 'Ver ficha', codigo: 'Código', abrir: 'Abrir', jugar: 'Jugar', descargar: 'Descargar', portada: 'Volver a la portada',
      idea: 'La idea', como: 'Qué hace', limites: 'Límites', codigoT: 'El código', privTxt: 'El código es privado. Si quieres ver cómo está hecho, escríbeme y te lo enseño.',
      tec: 'Tecnología', leng: 'Lenguajes', desde: 'Empezado', ultimo: 'Último cambio', lic: 'Licencia', cat: 'Categoría', pedir: 'Escribirme sobre él', caso: 'Tiene caso de estudio',
      todos: 'Más proyectos', verTodos: n => `Los ${n} proyectos`, mas: 'Más proyectos' },
    obra: { planifica: 'Azabache diseña la obra…', plan: '<b>Azabache</b> diseña la obra: {s} secciones, {p} piezas, {m} Mogubs', trabajando: '<b>{n}</b> trabajando en <b>{sec}</b>', fin: 'Obra terminada en <b>{s} s</b> · {p} piezas · {m} Mogubs', listo: '¡Listo!', reparte: 'reparte el trabajo', revisa: 'echa un ojo', saltada: 'Obra saltada · todo está a la vista', portada: 'Portada' } },
  en: { base: '/en', lang: 'en', otro: ['/', 'ES', 'es'], saltar: 'Skip to content', inicio: 'Home', secciones: 'Sections', menu: 'Menu', ahora: 'Now', todos: 'All 75 projects',
    nav: ['About', 'Career', 'Projects', 'Lab', 'Method', 'Contact'], viven: 'The Mogubs live at', escaparate: 'Projects', hecho: 'Made by', gato: 'Kitten',
    tituloPortada: 'Pepe Alvar · Data & AI Engineer · Mogub, agents and data', tituloEsc: 'Projects: all 75 · Pepe Alvar', captura: 'Screenshot of', leer: 'Read the case', ficha: 'Technical sheet', fichaT: 'Sheet',
    verProy: 'See projects', r: [['About', 'Madrid · remote'], ['What I do', 'With proof, not adjectives'], ['Career', '2015 → today'], ['Cases', 'Mogub, agents and data'], ['Lab', 'Learned by building'], ['Method', 'Rules I do not skip'], ['Contact', 'Email or LinkedIn']],
    queHago: 'What I am doing now →', intro: ['Six cases: Mogub and its agents first, then data and observability. The rest, up to 75, are in ', 'Projects', '.'], leerN: 'Read →',
    contactoT: 'Open to remote roles.', contactoP: 'In data, analytics engineering or applied AI. Email me or message me on LinkedIn.', escribir: 'LinkedIn', correo: 'Send me an email', vel: 'Speed', saltarObra: 'Skip',
    caso: 'case study', sigCaso: 'Next case', nota: 'Note', sigNota: 'Next note', lab: 'Lab', proy: 'Projects', ahoraDesc: 'What I am working on now: Mogub and Mogub Cloud, one LinkedIn post per project and the search for a remote role in data or applied AI.', ahoraFrase: f => `What I have on my plate, as of ${f}.`,
    idx: { casosT: 'Case studies', casosF: n => `${n} projects told in detail: the idea, how they are built, the decisions and the limits.`, casosD: 'Case studies by Pepe Alvar: Mogub and its agents, a local memory of AI conversations, read-only text-to-SQL and a 3D observatory of your machine.',
      labF: 'Short notes on what I learned while building: LLM safety, MCP, agent observability and local models.', labD: 'Pepe Alvar\'s lab: short notes on LLM safety, MCP tools, observability for coding agents and translation with local models.',
      resto: n => `The rest, up to ${n}, are in the showcase`, pubMeta: 'Open-source project by Pepe Alvar, Data & AI Engineer.', privMeta: 'Private project by Pepe Alvar, Data & AI Engineer: the code is shown on request.',
      t404: 'This page does not exist', p404: 'The link may be old or the address may have a typo. Everything is reachable from here.' },
    queEs: 'What is this?', queEsP: ['What I am doing at the moment. What came before is in the ', 'career section', '.'],
    a: { rotula: 'labels', enlaza: 'links', cuelga: 'hangs the screenshot of', titula: 'titles', frase: 'writes the tagline', aviso: 'sets the availability notice', titular: 'writes the headline', orbe: 'lights up the Mogub orb', lema: 'writes the motto', resume: 'sums up the career',
      cifra: 'checks the figure', proyectos: 'links the projects', titulo: 'writes the title', parrafo: 'drafts a paragraph', anota: 'notes what I am on', monta: 'builds', etapa: 'places the stage', escribe: 'writes', presenta: 'introduces the projects',
      archiva: 'files note', regla: 'notes rule', stack: 'sorts the stack for', despedida: 'writes the sign-off', busco: 'spells out what I look for' },
    esc: { h1: 'Projects', titulo: n => `Projects: all ${n} · Pepe Alvar`, desc: n => `Pepe Alvar's ${n} projects: data and AI, tools, apps, 3D and games, each with its own page, screenshots and short videos.`,
      frase: (n, p) => `Everything I have built: ${n} projects, ${p} of them open source.`,
      cats: { datos: 'Data and AI', herr: 'Tools', apps: 'Apps and platforms', '3d': '3D and graphics', juego: 'Games' }, todas: 'All', pubs: 'Open source', privs: 'Private',
      porCat: 'Filter by category', porCod: 'Filter by code', buscar: 'Search', buscarPh: 'Search: SQL, Rust, 3D…', nada: 'No project matches the filter.', uno: 'project', varios: 'projects',
      pub: 'Open source', priv: 'Private', verFicha: 'Details', codigo: 'Code', abrir: 'Open', jugar: 'Play', descargar: 'Download', portada: 'Back to home',
      idea: 'The idea', como: 'What it does', limites: 'Limits', codigoT: 'The code', privTxt: 'The code is private. If you want to see how it is built, write to me and I will show you.',
      tec: 'Technology', leng: 'Languages', desde: 'Started', ultimo: 'Last change', lic: 'Licence', cat: 'Category', pedir: 'Email me about it', caso: 'Has a case study',
      todos: 'More projects', verTodos: n => `All ${n} projects`, mas: 'More projects' },
    obra: { planifica: 'Azabache is designing the build…', plan: '<b>Azabache</b> designs the build: {s} sections, {p} pieces, {m} Mogubs', trabajando: '<b>{n}</b> working on <b>{sec}</b>', fin: 'Build finished in <b>{s} s</b> · {p} pieces · {m} Mogubs', listo: 'Done!', reparte: 'hands out the work', revisa: 'takes a look', saltada: 'Build skipped · everything is in view', portada: 'Home' } },
};

const ROOT = new URL('..', import.meta.url), P = f => new URL(f, ROOT), D = f => P('dist/' + f);
const SITE = 'https://virtuanista.github.io';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escribe = (ruta, html) => { fs.mkdirSync(D(ruta), { recursive: true }); fs.writeFileSync(D(ruta + 'index.html'), html); };

// Datos del escaparate: src/escaparate.json (lo genera LINKEDIN/github/escaparate.py), fichas de los públicos (src/content*.mjs)
// y cifras de GitHub (data/github.json, las refresca build.mjs --sync).
const TODOS = JSON.parse(fs.readFileSync(P('src/escaparate.json'))), GH = JSON.parse(fs.readFileSync(P('data/github.json')));
for (const t of Object.values(TXT)) { t.todos = t.todos.replace('75', TODOS.length); t.tituloEsc = t.tituloEsc.replace('75', TODOS.length); t.intro[0] = t.intro[0].replace('75', TODOS.length); }
const DID = { vector: 'vector-explorer', sondesk: 'soniditos' }; // id del escaparate -> id de la ficha
for (const d of DETALLE) if (!DETALLE_EN[d.id]) throw new Error('Falta la traducción de ' + d.id);
for (const p of TODOS.filter(p => p.link)) if (!DETALLE.find(d => d.id === (DID[p.id] ?? p.id))) throw new Error('Falta la ficha de ' + p.id);
// Tamaño de una imagen WebP (para reservar su hueco y que la página no salte al cargarla).
const tamWebp = f => { const b = fs.readFileSync(P('img/' + f)), t = b.toString('ascii', 12, 16);
  if (t === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
  if (t === 'VP8L') { const n = b.readUInt32LE(21); return [1 + (n & 0x3fff), 1 + ((n >> 14) & 0x3fff)]; }
  return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff]; };

// Lo que se publica va unido y minimizado, sin comentarios.
fs.mkdirSync(D('n/'), { recursive: true });
const une = (fs_, out) => { const tmp = D('n/_' + out); fs.writeFileSync(tmp, fs_.map(f => fs.readFileSync(P('nuevo/' + f), 'utf8')).join('\n;\n'));
  execSync(`npx -y esbuild@0.28.2 "${F(tmp)}" --minify --legal-comments=none --log-level=error --outfile="${F(D('n/' + out))}"`, { stdio: 'inherit' }); fs.rmSync(tmp); };
// El motor de orbes y el enjambre son de Mogub: aquí solo está su versión minimizada (nuevo/mogub/).
une(['mogub/orbe.min.js', 'app.js'], 'a.js'); une(['mogub/enjambre.min.js', 'tour.js'], 'b.js');
execSync(`npx -y esbuild@0.28.2 "${F(P('nuevo/estilo.css'))}" --minify --log-level=error --outfile="${F(D('n/e.css'))}"`, { stdio: 'inherit' });
const V = createHash('md5').update(['a.js', 'b.js', 'e.css'].map(f => fs.readFileSync(D('n/' + f))).join('')).digest('hex').slice(0, 8);

// Capturas reales de cada caso (img/casos/), con su tamaño para que la página no salte al cargarlas.
const TAM = { mogub: [1585, 1000], mogubskill: [1254, 558], mogubcli: [1600, 1000], ecos: [1474, 921], llmql: [1600, 1000], vxtop: [1584, 805] };
const ICONOS = '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/img/icono-180.png">';
const RUTAS = [];
// Imagen para compartir con sello de su contenido: si cambia, LinkedIn y otras redes la vuelven a descargar.
const ogV = r => `${r}?v=${createHash('md5').update(fs.readFileSync(P(r.slice(1)))).digest('hex').slice(0, 8)}`;
function genera(lang) {
const C = lang === 'es' ? ES : EN, T = TXT[lang], B = T.base, A = T.a;
const Q = C.CUADRILLA;
const orbe = (id, extra = '') => `<canvas class="orbe" data-colores="${Q[id].colores}" data-semilla="${Q[id].semilla}" ${extra} aria-hidden="true"></canvas>`;
const obra = (id, accion) => `data-o="${id}" data-a="${esc(accion)}"`;

const cabeza = ({ titulo, desc, ruta, og = lang === 'es' ? '/img/og-inicio.png' : '/img/og-inicio-en.png', ld = '', tipo = 'website' }) => { RUTAS.push(B + ruta); if (!og.includes('?v=')) og = ogV(og); return `<!doctype html><html lang="${lang}" data-orbes="ahorro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${B}${ruta}">
<link rel="alternate" hreflang="es" href="${SITE}${ruta}"><link rel="alternate" hreflang="en" href="${SITE}/en${ruta}"><link rel="alternate" hreflang="x-default" href="${SITE}${ruta}">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${tipo}"><meta property="og:site_name" content="Pepe Alvar">
<meta property="og:url" content="${SITE}${B}${ruta}"><meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_GB'}"><meta property="og:image" content="${SITE}${og}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${esc(titulo)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(titulo)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}${og}">
<meta name="author" content="Pepe Alvar"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#07070b"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/img/icono-180.png"><link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/n/e.css?v=${V}">${ld}
<script>document.documentElement.classList.add('js');(function(h){var v=['mogub','prisma','vision','parkour','dataminer','atlas','agent','neon','ceniza','myrmex','isleta','retro','vxtop','sondesk','vector','llmql','privados','destacados','stack'];var b='${B}';if(location.pathname===b+'/'&&v.indexOf(h)>-1&&h!=='stack')location.replace(b+'/escaparate/#'+h)})(location.hash.slice(1));try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&(!location.hash||location.hash==='#inicio')&&location.pathname==='${B}/')document.documentElement.classList.add('obra')}catch(e){}</script>
<script src="/n/a.js?v=${V}" defer></script></head><body>
<a class="saltar" href="#contenido">${T.saltar}</a>`; };

const NAV = ['#sobre-mi', '#trayectoria', '/escaparate/', '#laboratorio', '#metodo', '#contacto'].map((h, i) => [h, T.nav[i]]);   // «Proyectos» abre la página con los 75
const navHref = (h, casa) => h[0] === '/' ? B + h : (casa ? '' : B + '/') + h;
const cabecera = (casa, ruta = '/') => `<header class="cab"><a class="marca" href="${B}/" aria-label="${T.inicio}">${orbe('opalo')}<span>PEPE ALVAR</span></a>
<nav class="nav" aria-label="${T.secciones}"><ul>${NAV.map(([h, t]) => `<li><a href="${navHref(h, casa)}"${h === ruta ? ' class="activo" aria-current="page"' : ''}>${t}</a></li>`).join('')}</ul></nav>
<div class="cab-der"><a class="chip" href="${B}/ahora/">${T.ahora}</a><a class="chip" href="${T.otro[0].replace(/\/$/, '')}${ruta}" hreflang="${T.otro[2]}" lang="${T.otro[2]}">${T.otro[1]}</a><button class="menu-btn" aria-expanded="false" aria-controls="menu">${T.menu}</button></div>
<div class="menu" id="menu" hidden><ul>${NAV.map(([h, t]) => `<li><a href="${navHref(h, casa)}">${t}</a></li>`).join('')}<li><a href="${B}/ahora/">${T.ahora}</a></li></ul></div></header>`;

const pie = `<footer class="pie"><div class="pie-orbes">${Object.keys(Q).map(k => orbe(k)).join('')}</div>
<p>${T.viven} <a href="https://mogub.app">mogub.app</a>.</p>
<p><a href="${B}/escaparate/">${T.escaparate}</a> · <a href="${B}/ahora/">${T.ahora}</a> · <a href="${C.PERSONA.linkedin}">LinkedIn</a> · <a href="${C.PERSONA.github}">GitHub</a></p>
<p>© 2026 Pepe Alvar · ${T.hecho} <a href="${C.PERSONA.github}">virtu 🎣</a></p><img class="gato" src="/img/gatito.svg" alt="${T.gato}" width="56" height="56"></footer>`;

const fin = (tour = false) => `${tour ? `<script src="/n/b.js?v=${V}" defer></script>` : ''}</body></html>`;

const rotulo = n => { const [a, b] = T.r[n - 1]; return `<p class="rotulo" ${obra('tecla', A.rotula + ' ' + a.toLowerCase())}><span>0${n}</span>${a}<em>${b}</em></p>`; };

// ---------- Portada ----------
const PT = C.PORTADA, SM = C.SOBRE_MI;
const ld = `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebSite', name: 'Pepe Alvar', url: SITE + '/', inLanguage: ['es', 'en'] })}</script><script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'Person', name: 'Pepe Alvar', image: SITE + '/img/icono-512.png', description: PT.lema, jobTitle: 'Data & AI Engineer', url: SITE + B + '/', address: { '@type': 'PostalAddress', addressLocality: 'Madrid', addressCountry: 'ES' }, knowsLanguage: ['es', 'en'], knowsAbout: ['SQL', 'PySpark', 'Business Intelligence', lang === 'es' ? 'LLMs locales' : 'Local LLMs', 'Model Context Protocol', lang === 'es' ? 'Agentes de IA' : 'AI agents', 'Rust'], sameAs: [C.PERSONA.linkedin, C.PERSONA.github, C.PERSONA.mogub] })}</script>`;

const explorador = `<div class="explorador" data-explorador>
<ol class="exp-lista" role="tablist" aria-label="${T.proy}">${C.CASOS.map((c, i) => `<li role="presentation"><button role="tab" id="t-${c.id}" aria-controls="c-${c.id}" aria-selected="${i === 0}" ${obra('zafiro', A.enlaza + ' ' + c.nombre)}><span>${String(i + 1).padStart(2, '0')}</span>${esc(c.nombre)}<em>${esc(c.tipo)}</em></button></li>`).join('')}</ol>
${C.CASOS.map((c, i) => `<div class="exp-caso" role="tabpanel" id="c-${c.id}" aria-labelledby="t-${c.id}" ${i ? 'hidden' : ''}>
<figure class="captura" ${obra('rubi', A.cuelga + ' ' + c.nombre)}><img src="/img/casos/${c.ficha}.webp" alt="${T.captura} ${esc(c.nombre)}" ${i ? 'loading="lazy" ' : ''}width="${TAM[c.ficha][0]}" height="${TAM[c.ficha][1]}"></figure>
<div class="exp-texto"><p class="tipo">${String(i + 1).padStart(2, '0')} / ${esc(c.tipo)}</p><h3 ${obra('perla', A.titula + ' ' + c.nombre)}>${esc(c.nombre)}</h3><p class="frase" ${obra('perla', A.frase)}>${esc(c.frase)}</p><p>${esc(c.resumen)}</p>
<dl class="datos">${c.datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="botones"><a class="btn" href="${B}/proyectos/${c.id}/">${T.leer}</a><a class="btn fantasma" href="${B}/p/${c.ficha}/">${T.ficha}</a></p></div></div>`).join('')}
</div>`;

const portada = cabeza({ titulo: T.tituloPortada, desc: PT.desc, ruta: '/', ld }) + cabecera(true) + `
<main id="contenido">
<section class="portada" id="inicio">
<p class="aviso" ${obra('zafiro', A.aviso)}><i></i>${esc(PT.aviso)}</p>
<h1 ${obra('perla', A.titular)}>${PT.titular.map(l => `<span>${esc(l)}</span>`).join('')}</h1>
<div class="portada-orbe" ${obra('rubi', A.orbe)}><canvas class="orbe" data-colores="#2a1145,#8b6cff,#c8f7ff" data-semilla="2" data-nitido data-vivo aria-hidden="true"></canvas></div>
<div class="portada-texto"><p class="lema" ${obra('perla', A.lema)}>${esc(PT.lema)}</p><p ${obra('perla', A.resume)}>${esc(PT.sub)}</p></div>
<ul class="cifras">${PT.cifras.map(([n, a, b]) => `<li ${obra('obsidiana', A.cifra + ' ' + n)}><b data-contar>${esc(n)}</b><span>${esc(a)}</span><em>${esc(b)}</em></li>`).join('')}</ul>
<p class="botones"><a class="btn" href="${B}/escaparate/" ${obra('zafiro', A.proyectos)}>${T.verProy}</a><a class="btn fantasma" href="${C.PERSONA.linkedin}" ${obra('zafiro', A.enlaza + ' LinkedIn')}>LinkedIn</a><a class="btn fantasma" href="${C.PERSONA.github}" ${obra('zafiro', A.enlaza + ' GitHub')}>GitHub</a><a class="btn fantasma" href="${C.PERSONA.mogub}" ${obra('zafiro', A.enlaza + ' mogub.app')}>mogub.app</a></p>
<p class="baja">${esc(PT.pie)}</p>
</section>

<section class="seccion" id="sobre-mi">${rotulo(1)}
<div class="dos"><div><h2 ${obra('perla', A.titulo)}>${esc(SM.titulo)}</h2><dl class="datos" ${obra('onix', A.anota)}>${SM.datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl></div><div>${SM.parrafos.map(p => `<p ${obra('perla', A.parrafo)}>${esc(p)}</p>`).join('')}<p class="nota" ${obra('onix', A.anota)}>${esc(SM.ahora)} <a href="${B}/ahora/">${T.queHago}</a></p></div></div></section>

<section class="seccion" id="capacidades">${rotulo(2)}
<ol class="tarjetas">${C.CAPACIDADES.map(([t, p, tags], i) => `<li ${obra(i % 2 ? 'tecla' : 'perla', A.monta + ' «' + t.split(' ').slice(0, 3).join(' ') + '…»')}><span class="num">${String(i + 1).padStart(2, '0')}</span><h3>${esc(t)}</h3><p>${esc(p)}</p><ul class="tags">${tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul></li>`).join('')}</ol></section>

<section class="seccion" id="trayectoria">${rotulo(3)}
<div class="linea">${C.TRAYECTORIA.map(t => `<article class="etapa" ${obra('tecla', A.etapa + ' ' + t.anio)}><p class="anio">${t.anio}</p><div><p class="donde">${esc(t.donde)}</p><h3>${esc(t.puesto)}</h3><p class="fechas">${esc(t.fechas)}</p>
${t.bloques.map(([a, b, items, tags]) => `<div class="bloque" ${obra('perla', A.escribe + ' «' + b + '»')}><h4><span>${esc(a)}</span>${esc(b)}</h4><ul>${items.map(x => `<li>${esc(x)}</li>`).join('')}</ul><ul class="tags">${tags.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></article>`).join('')}</div></section>

<section class="seccion" id="proyectos">${rotulo(4)}
<p class="intro" ${obra('perla', A.presenta)}>${T.intro[0]}<a href="${B}/escaparate/">${T.intro[1]}</a>${T.intro[2]}</p>
${explorador}</section>

<section class="seccion" id="laboratorio">${rotulo(5)}
<ol class="lab">${C.LAB.map((l, i) => `<li ${obra(['obsidiana', 'zafiro', 'onix', 'opalo'][i], A.archiva + ' ' + (i + 1))}><a href="${B}/laboratorio/${l.id}/"><span>${String(i + 1).padStart(2, '0')} · ${esc(l.tipo)}</span><h3>${esc(l.nombre)}</h3><p>${esc(l.frase)}</p><em>${T.leerN}</em></a></li>`).join('')}</ol></section>

<section class="seccion" id="metodo">${rotulo(6)}
<ol class="metodo">${C.METODO.map(([n, t, p]) => `<li ${obra('onix', A.regla + ' ' + n)}><span>${n}</span><h3>${esc(t)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
<div class="stack" id="stack">${C.STACK.map(([g, xs]) => `<div ${obra('tecla', A.stack + ' ' + g)}><h3>${g}</h3><ul class="tags">${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}</div></section>

<section class="seccion contacto" id="contacto">${rotulo(7)}
<h2 ${obra('perla', A.despedida)}>${T.contactoT}</h2><p ${obra('perla', A.busco)}>${T.contactoP}</p>
<p class="botones"><a class="btn" href="mailto:${C.PERSONA.correo}" ${obra('zafiro', A.enlaza + ' ' + C.PERSONA.correo)}>${T.correo}</a><a class="btn fantasma" href="${C.PERSONA.linkedin}" ${obra('zafiro', A.enlaza + ' LinkedIn')}>${T.escribir}</a><a class="btn fantasma" href="${C.PERSONA.github}" ${obra('zafiro', A.enlaza + ' GitHub')}>GitHub</a></p></section>
</main>
<aside class="dock" hidden aria-live="polite"><div class="dock-fila"><span class="dock-orbe" title="${C.DIRECTOR.nombre}"><canvas class="orbe" data-colores="${C.DIRECTOR.colores}" data-semilla="${C.DIRECTOR.semilla}" aria-hidden="true"></canvas></span><p class="dock-estado">${T.obra.planifica}</p>
<button class="dock-vel" aria-label="${T.vel}">1×</button><button class="dock-saltar">${T.saltarObra}</button></div></aside>
<script type="application/json" id="cuadrilla">${JSON.stringify({ ...Q, [C.DIRECTOR.id]: { ...C.DIRECTOR, director: true } })}</script><script type="application/json" id="obra-t">${JSON.stringify(T.obra)}</script>
` + pie + fin(true);
fs.writeFileSync(D(B.slice(1) + (B ? '/' : '') + 'index.html'), portada);

// ---------- Casos ----------
const ldArt = (nombre, desc, ruta, seccion, ancla, imagen) => `<script type="application/ld+json">${JSON.stringify([{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[T.inicio, B + '/'], [seccion, B + ancla], [nombre, B + ruta]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
  { '@context': 'https://schema.org', '@type': 'Article', headline: nombre, description: desc, inLanguage: lang, url: SITE + B + ruta, ...(imagen && { image: SITE + imagen }), author: { '@type': 'Person', name: 'Pepe Alvar', url: SITE + '/' } }])}</script>`;
const art = (tipo, titulo, frase, cuerpo, aparte, extra = '') => `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a>${tipo === 'ahora' ? '' : ` / <a href="${B}/${tipo === 'lab' ? 'laboratorio' : 'proyectos'}/">${tipo === 'lab' ? T.lab : T.idx.casosT}</a>`}</p>
<header class="art-cab"><h1>${esc(titulo)}</h1><p class="frase">${esc(frase)}</p></header>${extra}
<div class="art-cuerpo"><div>${cuerpo.map(([h, ps]) => `<section><h2>${esc(h)}</h2>${ps.map(p => `<p>${esc(p)}</p>`).join('')}</section>`).join('')}</div>${aparte}</div></main>`;

C.CASOS.forEach((c, i) => {
  const otro = C.CASOS[(i + 1) % C.CASOS.length];
  const aparte = `<aside class="ficha"><h2>${T.fichaT}</h2><dl class="datos">${c.datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="botones">${c.enlaces.map(([t, u]) => `<a class="btn fantasma" href="${u}">${t}</a>`).join('')}<a class="btn fantasma" href="${B}/p/${c.ficha}/">${T.ficha}</a></p>
<p class="sig">${T.sigCaso}<br><a href="${B}/proyectos/${otro.id}/">${esc(otro.nombre)} →</a></p></aside>`;
  const fig = `<figure class="captura grande"><img src="/img/casos/${c.ficha}.webp" alt="${T.captura} ${esc(c.nombre)}" width="${TAM[c.ficha][0]}" height="${TAM[c.ficha][1]}"></figure><p class="resumen">${esc(c.resumen)}</p>`;
  escribe(`${B.slice(1)}${B ? '/' : ''}proyectos/${c.id}/`, cabeza({ titulo: `${c.nombre} · ${T.caso} · Pepe Alvar`, desc: c.resumen, ruta: `/proyectos/${c.id}/`, og: `/img/og/${c.ficha}${lang === 'en' ? '-en' : ''}.jpg`, tipo: 'article', ld: ldArt(c.nombre, c.resumen, `/proyectos/${c.id}/`, T.proy, '/proyectos/', `/img/casos/${c.ficha}.webp`) }) + cabecera(false, `/proyectos/${c.id}/`)
    + art('caso', c.nombre, c.frase, c.secciones, aparte, `<p class="tipo cab-tipo">${String(i + 1).padStart(2, '0')} / ${esc(c.tipo)}</p>` + fig) + pie + fin());
});

// ---------- Laboratorio ----------
C.LAB.forEach((l, i) => {
  const otro = C.LAB[(i + 1) % C.LAB.length];
  const aparte = `<aside class="ficha"><h2>${T.nota} ${String(i + 1).padStart(2, '0')}</h2><p>${esc(l.tipo)}</p><p class="sig">${T.sigNota}<br><a href="${B}/laboratorio/${otro.id}/">${esc(otro.nombre)} →</a></p></aside>`;
  escribe(`${B.slice(1)}${B ? '/' : ''}laboratorio/${l.id}/`, cabeza({ titulo: `${l.nombre} · ${T.lab} · Pepe Alvar`, desc: l.cuerpo[0][1][0], ruta: `/laboratorio/${l.id}/`, og: `/img/og/nota-${l.id}${lang === 'en' ? '-en' : ''}.jpg`, tipo: 'article', ld: ldArt(l.nombre, l.frase, `/laboratorio/${l.id}/`, T.lab, '/laboratorio/', `/img/og/nota-${l.id}${lang === 'en' ? '-en' : ''}.jpg`) }) + cabecera(false, `/laboratorio/${l.id}/`) + art('lab', l.nombre, l.frase, l.cuerpo, aparte) + pie + fin());
});

// ---------- Índices de casos y de notas, /p/ y 404 ----------
const I = T.idx, pre = `${B.slice(1)}${B ? '/' : ''}`;
const ldLista = (nombre, ruta) => `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[T.inicio, B + '/'], [nombre, B + ruta]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) })}</script>`;
escribe(`${pre}proyectos/`, cabeza({ titulo: `${I.casosT} · Pepe Alvar`, desc: I.casosD, ruta: '/proyectos/', ld: ldLista(I.casosT, '/proyectos/') }) + cabecera(false, '/proyectos/')
  + `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a></p>
<header class="art-cab"><h1>${I.casosT}</h1><p class="frase">${I.casosF(C.CASOS.length)}</p></header>
<div class="piezas indice">${C.CASOS.map((c, i) => `<article class="pieza"><a class="pieza-img" href="${B}/proyectos/${c.id}/" tabindex="-1" aria-hidden="true"><img ${i > 2 ? 'loading="lazy" ' : ''}src="/img/s/${c.ficha}-oscuro.webp" alt="" width="600" height="380"></a>
<div class="pieza-txt"><p class="tipo">${String(i + 1).padStart(2, '0')} / ${esc(c.tipo)}</p><h2><a href="${B}/proyectos/${c.id}/">${esc(c.nombre)}</a></h2><p>${esc(c.frase)}</p>
<p class="pieza-enl"><a href="${B}/proyectos/${c.id}/">${T.leer} →</a><a href="${B}/p/${c.ficha}/">${T.ficha}</a></p></div></article>`).join('\n')}</div>
<p class="sigue"><a href="${B}/escaparate/">${I.resto(TODOS.length)} →</a></p></main>` + pie + fin());
escribe(`${pre}laboratorio/`, cabeza({ titulo: `${T.lab} · Pepe Alvar`, desc: I.labD, ruta: '/laboratorio/', ld: ldLista(T.lab, '/laboratorio/') }) + cabecera(false, '/laboratorio/')
  + `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a></p>
<header class="art-cab"><h1>${T.lab}</h1><p class="frase">${I.labF}</p></header>
<ol class="lab indice">${C.LAB.map((l, i) => `<li><a href="${B}/laboratorio/${l.id}/"><span>${String(i + 1).padStart(2, '0')} · ${esc(l.tipo)}</span><h2>${esc(l.nombre)}</h2><p>${esc(l.frase)}</p><em>${T.leerN}</em></a></li>`).join('')}</ol></main>` + pie + fin());
// /p/ no tiene página propia: lleva al escaparate.
escribe(`${pre}p/`, `<!doctype html><html lang="${lang}"><head><meta charset="utf-8"><title>${T.esc.h1} · Pepe Alvar</title><meta name="robots" content="noindex"><link rel="canonical" href="${SITE}${B}/escaparate/"><meta http-equiv="refresh" content="0;url=${B}/escaparate/"></head><body><p><a href="${B}/escaparate/">${T.esc.h1}</a></p></body></html>`);
// 404 (GitHub Pages sirve /404.html en cualquier ruta): una sola página con los dos idiomas; enseña el de la dirección pedida.
if (lang === 'es') {
  const n = RUTAS.length, X = TXT.en, bloque = (t, b, l) => `<div lang="${l}" data-l="${l}"><h1>${t.idx.t404}</h1><p class="frase">${t.idx.p404}</p>
<p class="botones"><a class="btn" href="${b}/">${t.inicio}</a><a class="btn fantasma" href="${b}/proyectos/">${t.idx.casosT}</a><a class="btn fantasma" href="${b}/escaparate/">${t.escaparate}</a><a class="btn fantasma" href="${b}/laboratorio/">${t.lab}</a><a class="btn fantasma" href="${b}/ahora/">${t.ahora}</a></p></div>`;
  const html = cabeza({ titulo: `${I.t404} · Pepe Alvar`, desc: I.p404, ruta: '/404.html' }).replace('index,follow,max-image-preview:large', 'noindex').replace(/<link rel="canonical"[^>]*>|<link rel="alternate"[^>]*>|<meta property="og:url"[^>]*>/g, '')
    + cabecera(false, '/') + `<main id="contenido" class="articulo perdida"><p class="miga">404</p><header class="art-cab">${bloque(T, '', 'es')}${bloque(X, '/en', 'en')}</header></main>
<script>(function(){var en=location.pathname.indexOf('/en/')===0||location.pathname==='/en';document.documentElement.lang=en?'en':'es';var q=document.querySelectorAll('[data-l]');for(var i=0;i<q.length;i++)q[i].hidden=(q[i].getAttribute('data-l')==='en')!==en})()</script>` + pie + fin();
  RUTAS.length = n; fs.writeFileSync(D('404.html'), html);
}

// ---------- Ahora ----------
escribe(`${B.slice(1)}${B ? '/' : ''}ahora/`, cabeza({ titulo: `${T.ahora} · Pepe Alvar`, desc: T.ahoraDesc, ruta: '/ahora/' }) + cabecera(false, '/ahora/')
  + art('ahora', T.ahora, T.ahoraFrase(C.AHORA.fecha), C.AHORA.puntos.map(([h, p]) => [h, [p]]), `<aside class="ficha"><h2>${T.queEs}</h2><p>${T.queEsP[0]}<a href="${B}/#trayectoria">${T.queEsP[1]}</a>${T.queEsP[2]}</p></aside>`) + pie + fin());

// ---------- Escaparate y fichas (/escaparate/ y /p/<id>/) ----------
const E = T.esc, N = TODOS.length, en = lang === 'en';
const fecha = d => new Date(d).toLocaleDateString(en ? 'en-GB' : 'es-ES', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const det = p => { if (!p.link) return null; const d = DETALLE.find(d => d.id === (DID[p.id] ?? p.id)); return en ? { ...d, ...DETALLE_EN[d.id], ...(LANG_PARAM.includes(d.id) && d.web && { web: d.web + '?lang=en' }) } : d; };
const lista = TODOS.map(p => ({ ...p, n: en ? p.name_en : p.name, s: en ? p.sum_en : p.sum, d: det(p) }));
const orden = [...lista.filter(p => p.link), ...lista.filter(p => !p.link)];
const casoDe = id => C.CASOS.find(c => c.ficha === id);
const abrir = p => p.d?.web ? `<a href="${p.d.web}">${p.cat === 'juego' ? E.jugar : E.abrir} ↗</a>` : '';
// Vídeo corto de la tarjeta (arranca al verse): solo si existe img/v/<id>.mp4 y solo en español (los rótulos del vídeo van en español).
const video = p => !en && fs.existsSync(P(`img/v/${p.id}.mp4`)) ? ` data-video="/img/v/${p.id}.mp4?v=${createHash('md5').update(fs.readFileSync(P(`img/v/${p.id}.mp4`))).digest('hex').slice(0, 8)}"` : '';
const conVideo = p => fs.existsSync(P(`img/v/${p.id}.mp4`));   // los que no tienen vídeo van discretos: sin imagen, como lista de apoyo
const pieza = (p, h = 'h3') => `<article class="pieza${conVideo(p) ? '' : ' sobria'}" id="${p.id}"${video(p)} data-cat="${p.cat}" data-vis="${p.link ? 'pub' : 'priv'}" data-q="${esc((p.n + ' ' + p.s + ' ' + (p.d?.stack ?? []).join(' ')).toLowerCase())}">
${conVideo(p) ? `<a class="pieza-img" href="${B}/p/${p.id}/" tabindex="-1" aria-hidden="true"><img loading="lazy" src="/img/s/${p.id}-oscuro.webp" alt="" width="840" height="532"></a>` : ''}
<div class="pieza-txt"><p class="tipo">${E.cats[p.cat]} · <span class="${p.link ? 'pub' : 'priv'}">${p.link ? E.pub : E.priv}</span></p><${h}><a href="${B}/p/${p.id}/">${esc(p.n)}</a></${h}><p>${esc(p.s)}</p>
<p class="pieza-enl"><a href="${B}/p/${p.id}/">${E.verFicha}</a>${p.link ? `<a href="${p.link}">${E.codigo} ↗</a>` : ''}${abrir(p)}</p></div></article>`;
const banda = `<section class="banda"><h2>${T.contactoT}</h2><p>${T.contactoP}</p><p class="botones"><a class="btn" href="mailto:${C.PERSONA.correo}">${T.correo}</a><a class="btn fantasma" href="${C.PERSONA.linkedin}">LinkedIn</a><a class="btn fantasma" href="${B}/">${E.portada}</a></p></section>`;

const cats = Object.keys(E.cats);
escribe(`${B.slice(1)}${B ? '/' : ''}escaparate/`, cabeza({ titulo: E.titulo(N), desc: E.desc(N), ruta: '/escaparate/' }) + cabecera(false, '/escaparate/')
  + `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a></p>
<header class="art-cab"><h1>${E.h1}</h1><p class="frase">${E.frase(N, lista.filter(p => p.link).length)}</p></header>
<div class="filtros" data-filtros><div class="filtro-grupo" role="group" aria-label="${E.porCat}">${['', ...cats].map(k => `<button type="button" data-cat="${k}" aria-pressed="${!k}">${k ? E.cats[k] : E.todas} <span>${k ? lista.filter(p => p.cat === k).length : N}</span></button>`).join('')}</div>
<div class="filtro-grupo" role="group" aria-label="${E.porCod}">${[['pub', E.pubs], ['priv', E.privs]].map(([k, t]) => `<button type="button" data-vis="${k}" aria-pressed="false">${t} <span>${lista.filter(p => (k === 'pub') === !!p.link).length}</span></button>`).join('')}</div>
<label class="buscar"><span class="sr">${E.buscar}</span><input type="search" placeholder="${E.buscarPh}" data-q></label><p class="cuenta" role="status" data-cuenta></p></div>
<div class="piezas">${orden.filter(conVideo).map(p => pieza(p, 'h2')).join('\n')}</div>
<section class="resto"><h2 class="resto-t">${en ? 'More projects' : 'Más proyectos'}</h2><div class="piezas sobrias">${orden.filter(p => !conVideo(p)).map(p => pieza(p, 'h3')).join('\n')}</div></section><p class="vacio" hidden data-vacio>${E.nada}</p></main>` + pie + fin());

for (const p of lista) {
  const d = p.d, g = d ? GH.repos[d.repo] ?? { lang: {} } : null, caso = casoDe(p.id);
  const relT = lista.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => !!b.link - !!a.link), relV = relT.filter(conVideo);
  const rel = (relV.length ? relV : relT).slice(0, 4);   // con vídeo si los hay; si no, tarjetas discretas
  const total = g ? Object.values(g.lang).reduce((a, b) => a + b, 0) || 1 : 1;
  const lenguajes = g ? Object.entries(g.lang).sort((a, b) => b[1] - a[1]).slice(0, 3).filter(([, v]) => v / total >= .01).map(([k, v]) => `${k} ${Math.round(v / total * 100)} %`).join(' · ') : '';
  const imgs = d?.img?.length ? d.img : null;
  const vid = fs.existsSync(P(`img/v/${p.id}-g.mp4`));   // vídeo corto del proyecto: sustituye a la imagen grande (en inglés, su imagen fija)
  const sello = f => `${f}?v=${createHash('md5').update(fs.readFileSync(P(f.slice(1)))).digest('hex').slice(0, 8)}`;
  const fig = vid ? `<figure class="captura grande cine">${en ? `<img src="${sello(`/img/v/${p.id}-g.webp`)}" alt="${T.captura} ${esc(p.n)}" width="960" height="540">`
      : `<video data-auto muted loop playsinline preload="metadata" poster="${sello(`/img/v/${p.id}-g.webp`)}" src="${sello(`/img/v/${p.id}-g.mp4`)}" width="960" height="540" aria-label="${T.captura} ${esc(p.n)}"></video>`}</figure>`
    : imgs ? (() => { const [w, h] = tamWebp(imgs[0] + '.webp'); return `<figure class="captura grande"><img src="/img/${imgs[0]}.webp" alt="${T.captura} ${esc(p.n)}" width="${w}" height="${h}"></figure>`; })()
    : `<figure class="maqueta"><img src="/img/s/${p.id}-oscuro.webp" alt="${T.captura} ${esc(p.n)}" width="600" height="380"></figure>`;
  const resto = imgs ? imgs.slice(vid ? 0 : 1) : [];
  const galeria = resto.length ? `<div class="galeria">${resto.map((f, k) => { const [w, h] = tamWebp(f + '.webp'); return `<figure class="captura"><img loading="lazy" src="/img/${f}.webp" alt="${T.captura} ${esc(p.n)} (${k + (vid ? 1 : 2)})" width="${w}" height="${h}"></figure>`; }).join('')}</div>` : '';
  const cuerpo = d ? [[E.idea, [d.why]], [E.como, d.tech], ...(d.pend.length ? [[E.limites, d.pend]] : [])] : [[E.codigoT, [E.privTxt]]];
  const datos = d ? [[E.tec, d.stack.join(', ')], ...(lenguajes ? [[E.leng, lenguajes]] : []), [E.desde, d.desde ?? fecha(d.since)], ...(g.pushed ? [[E.ultimo, fecha(g.pushed)]] : []), ...(g.license && g.license !== 'NOASSERTION' ? [[E.lic, g.license]] : [])]
    : [[E.cat, E.cats[p.cat]], [E.codigo, E.priv]];
  const botones = d ? `${d.web ? `<a class="btn" href="${d.web}">${p.cat === 'juego' ? E.jugar : E.abrir} ↗</a>` : ''}<a class="btn ${d.web ? 'fantasma' : ''}" href="${p.link}">${E.codigo} ↗</a>${g.release ? `<a class="btn fantasma" href="${p.link}/releases/latest">${E.descargar} ${esc(g.release)}</a>` : ''}`
    : `<a class="btn" href="mailto:${C.PERSONA.correo}?subject=${encodeURIComponent(p.n)}">${E.pedir}</a><a class="btn fantasma" href="${C.PERSONA.linkedin}">LinkedIn</a>`;
  const aparte = `<aside class="ficha"><h2>${T.fichaT}</h2><dl class="datos">${datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl><p class="botones">${botones}</p>
${caso ? `<p class="sig">${E.caso}<br><a href="${B}/proyectos/${caso.id}/">${T.leer} →</a></p>` : ''}<p class="sig">${E.todos}<br><a href="${B}/escaparate/">${E.verTodos(N)} →</a></p></aside>`;
  const titulo = `${p.n} · Pepe Alvar`, desc = d ? d.sum : p.s, punto = t => /[.!?]$/.test(t) ? t : t + '.';
  const meta = d ? `${punto(desc)} ${E.cats[p.cat]}: ${d.stack.join(', ')}. ${T.idx.pubMeta}` : `${punto(desc)} ${E.cats[p.cat]}. ${T.idx.privMeta}`;
  escribe(`${B.slice(1)}${B ? '/' : ''}p/${p.id}/`, cabeza({ titulo, desc: meta, ruta: `/p/${p.id}/`, og: ogV(`/img/og/${p.id}${en ? '-en' : ''}.jpg`), tipo: 'article', ld: ldArt(p.n, desc, `/p/${p.id}/`, E.h1, '/escaparate/') })
 + cabecera(false, `/p/${p.id}/`)
    + `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a> / <a href="${B}/escaparate/">${E.h1}</a></p>
<header class="art-cab"><p class="tipo cab-tipo">${E.cats[p.cat]} · <span class="${p.link ? 'pub' : 'priv'}">${p.link ? E.pub : E.priv}</span></p><h1>${esc(p.n)}</h1><p class="frase">${esc(desc)}</p></header>${fig}
<div class="art-cuerpo"><div>${cuerpo.map(([h, xs]) => `<section><h2>${esc(h)}</h2>${xs.length > 1 || h === E.como ? `<ul>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</ul>` : `<p>${esc(xs[0])}</p>`}</section>`).join('')}${galeria}</div>${aparte}</div>
${rel.length ? `<section class="relacion"><h2>${E.mas}: ${E.cats[p.cat]}</h2><div class="piezas${relV.length ? '' : ' sobrias'}">${rel.map(x => pieza(x)).join('')}</div></section>` : ''}${banda}</main>` + pie + fin());
}

}
genera('es'); genera('en');

fs.writeFileSync(D('site.webmanifest'), JSON.stringify({ name: 'Pepe Alvar · Data & AI Engineer', short_name: 'Pepe Alvar', start_url: '/', display: 'standalone', background_color: '#07070b', theme_color: '#07070b', icons: [{ src: '/img/icono-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icono-512.png', sizes: '512x512', type: 'image/png' }] }));
fs.copyFileSync(P('favicon.ico'), D('favicon.ico'));
const urls = [...new Set(RUTAS)];
const hoy = new Date().toISOString().slice(0, 10);
fs.writeFileSync(D('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${hoy}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(D('robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Portada nueva (${V}) en español e inglés, ${ES.CASOS.length} casos, ${ES.LAB.length} notas, ${urls.length} URLs en el mapa.`);
