// node scripts/inicio.mjs (después de build.mjs): portada, casos, laboratorio y «ahora». La portada anterior pasa a /escaparate/.
import fs from 'node:fs';
import { execSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath as F } from 'node:url';
import * as ES from '../nuevo/contenido.mjs';
import * as EN from '../nuevo/contenido.en.mjs';

// Textos de la interfaz en cada idioma (los contenidos están en nuevo/contenido*.mjs).
const TXT = {
  es: { base: '', lang: 'es', otro: ['/en/', 'EN', 'en'], saltar: 'Saltar al contenido', inicio: 'Inicio', secciones: 'Secciones', menu: 'Menú', ahora: 'Ahora', todos: 'Los 75 proyectos',
    nav: ['Sobre mí', 'Trayectoria', 'Proyectos', 'Laboratorio', 'Método', 'Contacto'], viven: 'Los Mogubs viven en', escaparate: 'Escaparate', hecho: 'Hecho por', gato: 'Gatito',
    tituloPortada: 'Pepe Alvar · Data & AI Engineer · Mogub, agentes y datos', tituloEsc: 'Escaparate: 75 proyectos · Pepe Alvar', captura: 'Captura de', leer: 'Leer el caso', ficha: 'Ficha técnica', fichaT: 'Ficha',
    verProy: 'Ver proyectos', r: [['Sobre mí', 'Madrid · en remoto'], ['Lo que hago', 'Con pruebas, no con adjetivos'], ['Trayectoria', '2015 → hoy'], ['Proyectos', 'Mogub, agentes y datos'], ['Laboratorio', 'Lo aprendido construyendo'], ['Método', 'Reglas que no me salto'], ['Contacto', 'Correo o LinkedIn']],
    queHago: 'Qué hago ahora →', intro: ['Seis casos: Mogub y sus agentes primero, después datos y observabilidad. Los demás, hasta 75, están en el ', 'escaparate', '.'], leerN: 'Leer →',
    contactoT: 'Escucho ofertas en remoto.', contactoP: 'De datos, analytics engineering o IA aplicada. Escríbeme por correo o por LinkedIn.', escribir: 'LinkedIn', correo: 'Escribirme un correo', vel: 'Velocidad', saltarObra: 'Saltar',
    caso: 'caso de estudio', sigCaso: 'Siguiente caso', nota: 'Nota', sigNota: 'Siguiente nota', lab: 'Laboratorio', proy: 'Proyectos', ahoraDesc: 'En qué estoy trabajando ahora.', ahoraFrase: f => `Lo que tengo entre manos, a ${f}.`,
    queEs: '¿Qué es esto?', queEsP: ['Qué hago en este momento. Lo de antes está en la ', 'trayectoria', '.'],
    a: { rotula: 'rotula', enlaza: 'enlaza', cuelga: 'cuelga la captura de', titula: 'titula', frase: 'escribe la frase', aviso: 'pone el aviso de disponibilidad', titular: 'escribe el titular', orbe: 'enciende el orbe de Mogub', lema: 'escribe el lema', resume: 'resume la trayectoria',
      cifra: 'comprueba la cifra', proyectos: 'enlaza los proyectos', titulo: 'escribe el título', parrafo: 'redacta un párrafo', anota: 'anota en qué estoy', monta: 'monta', etapa: 'coloca la etapa', escribe: 'escribe', presenta: 'presenta los proyectos',
      archiva: 'archiva la nota', regla: 'anota la regla', stack: 'ordena el stack de', despedida: 'escribe la despedida', busco: 'concreta qué busco' },
    obra: { planifica: 'Azabache diseña la obra…', plan: '<b>Azabache</b> diseña la obra: {s} secciones, {p} piezas, {m} Mogubs', trabajando: '<b>{n}</b> trabajando en <b>{sec}</b>', fin: 'Obra terminada en <b>{s} s</b> · {p} piezas · {m} Mogubs', listo: '¡Listo!', reparte: 'reparte el trabajo', revisa: 'echa un ojo', saltada: 'Obra saltada · todo está a la vista', portada: 'Portada' } },
  en: { base: '/en', lang: 'en', otro: ['/', 'ES', 'es'], saltar: 'Skip to content', inicio: 'Home', secciones: 'Sections', menu: 'Menu', ahora: 'Now', todos: 'All 75 projects',
    nav: ['About', 'Career', 'Projects', 'Lab', 'Method', 'Contact'], viven: 'The Mogubs live at', escaparate: 'Showcase', hecho: 'Made by', gato: 'Kitten',
    tituloPortada: 'Pepe Alvar · Data & AI Engineer · Mogub, agents and data', tituloEsc: 'Showcase: 75 projects · Pepe Alvar', captura: 'Screenshot of', leer: 'Read the case', ficha: 'Technical sheet', fichaT: 'Sheet',
    verProy: 'See projects', r: [['About', 'Madrid · remote'], ['What I do', 'With proof, not adjectives'], ['Career', '2015 → today'], ['Projects', 'Mogub, agents and data'], ['Lab', 'Learned by building'], ['Method', 'Rules I do not skip'], ['Contact', 'Email or LinkedIn']],
    queHago: 'What I am doing now →', intro: ['Six cases: Mogub and its agents first, then data and observability. The rest, up to 75, are in the ', 'showcase', '.'], leerN: 'Read →',
    contactoT: 'Open to remote roles.', contactoP: 'In data, analytics engineering or applied AI. Email me or message me on LinkedIn.', escribir: 'LinkedIn', correo: 'Send me an email', vel: 'Speed', saltarObra: 'Skip',
    caso: 'case study', sigCaso: 'Next case', nota: 'Note', sigNota: 'Next note', lab: 'Lab', proy: 'Projects', ahoraDesc: 'What I am working on now.', ahoraFrase: f => `What I have on my plate, as of ${f}.`,
    queEs: 'What is this?', queEsP: ['What I am doing at the moment. What came before is in the ', 'career section', '.'],
    a: { rotula: 'labels', enlaza: 'links', cuelga: 'hangs the screenshot of', titula: 'titles', frase: 'writes the tagline', aviso: 'sets the availability notice', titular: 'writes the headline', orbe: 'lights up the Mogub orb', lema: 'writes the motto', resume: 'sums up the career',
      cifra: 'checks the figure', proyectos: 'links the projects', titulo: 'writes the title', parrafo: 'drafts a paragraph', anota: 'notes what I am on', monta: 'builds', etapa: 'places the stage', escribe: 'writes', presenta: 'introduces the projects',
      archiva: 'files note', regla: 'notes rule', stack: 'sorts the stack for', despedida: 'writes the sign-off', busco: 'spells out what I look for' },
    obra: { planifica: 'Azabache is designing the build…', plan: '<b>Azabache</b> designs the build: {s} sections, {p} pieces, {m} Mogubs', trabajando: '<b>{n}</b> working on <b>{sec}</b>', fin: 'Build finished in <b>{s} s</b> · {p} pieces · {m} Mogubs', listo: 'Done!', reparte: 'hands out the work', revisa: 'takes a look', saltada: 'Build skipped · everything is in view', portada: 'Home' } },
};

const ROOT = new URL('..', import.meta.url), P = f => new URL(f, ROOT), D = f => P('dist/' + f);
const SITE = 'https://virtuanista.github.io';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const escribe = (ruta, html) => { fs.mkdirSync(D(ruta), { recursive: true }); fs.writeFileSync(D(ruta + 'index.html'), html); };

const mueve = (lang) => { const b = TXT[lang].base, r = b.slice(1) + (b ? '/' : '');
  escribe(r + 'escaparate/', fs.readFileSync(D(r + 'index.html'), 'utf8')
    .replace(/(src|href|srcset|poster)="(?!#|https?:|\/|mailto:|data:)([^"]+)"/g, '$1="../$2"')
    .replace(lang === 'es' ? 'href="../en/" lang="en"' : 'href="../../" lang="es"', lang === 'es' ? 'href="/en/escaparate/" lang="en"' : 'href="/escaparate/" lang="es"')
    .replace(/<link rel="canonical" href="[^"]*">/, `<link rel="canonical" href="${SITE}${b}/escaparate/">`)
    .replace(/(<link rel="alternate" hreflang="(?:es|x-default)" href=")[^"]*/g, `$1${SITE}/escaparate/`).replace(/(<link rel="alternate" hreflang="en" href=")[^"]*/, `$1${SITE}/en/escaparate/`)
    .replace(/<title>[^<]*<\/title>/, `<title>${TXT[lang].tituloEsc}</title>`)); };
// Si ya se ejecutó (la portada es la nueva), no se pisa el escaparate con ella.
if (fs.readFileSync(D('index.html'), 'utf8').includes('/n/e.css')) throw new Error('Ejecuta antes node scripts/build.mjs: dist/ ya tiene la portada nueva.');
mueve('es'); mueve('en');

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
const ICONOS = '<link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/img/icono-180.png">', ICONO_VIEJO = /<link rel="icon" href="[^"]*logo\.svg"[^>]*>/;
const fichas = fs.readdirSync(D('p/'));
const RUTAS = [];
function genera(lang) {
const C = lang === 'es' ? ES : EN, T = TXT[lang], B = T.base, A = T.a;
const Q = C.CUADRILLA;
const orbe = (id, extra = '') => `<canvas class="orbe" data-colores="${Q[id].colores}" data-semilla="${Q[id].semilla}" ${extra} aria-hidden="true"></canvas>`;
const obra = (id, accion) => `data-o="${id}" data-a="${esc(accion)}"`;

const cabeza = ({ titulo, desc, ruta, og = lang === 'es' ? '/img/og-inicio.png' : '/img/og-inicio-en.png', ld = '', tipo = 'website' }) => { RUTAS.push(B + ruta); return `<!doctype html><html lang="${lang}" data-orbes="ahorro"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(titulo)}</title>
<meta name="description" content="${esc(desc)}"><link rel="canonical" href="${SITE}${B}${ruta}">
<link rel="alternate" hreflang="es" href="${SITE}${ruta}"><link rel="alternate" hreflang="en" href="${SITE}/en${ruta}"><link rel="alternate" hreflang="x-default" href="${SITE}${ruta}">
<meta property="og:title" content="${esc(titulo)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:type" content="${tipo}"><meta property="og:site_name" content="Pepe Alvar">
<meta property="og:url" content="${SITE}${B}${ruta}"><meta property="og:locale" content="${lang === 'es' ? 'es_ES' : 'en_GB'}"><meta property="og:image" content="${SITE}${og}"><meta property="og:image:alt" content="${esc(titulo)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(titulo)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${SITE}${og}">
<meta name="author" content="Pepe Alvar"><meta name="robots" content="index,follow,max-image-preview:large">
<meta name="theme-color" content="#07070b"><link rel="icon" href="/favicon.ico" sizes="48x48"><link rel="icon" href="/img/favicon-32.png" type="image/png" sizes="32x32"><link rel="apple-touch-icon" href="/img/icono-180.png"><link rel="manifest" href="/site.webmanifest">
<link rel="stylesheet" href="/n/e.css?v=${V}">${ld}
<script>document.documentElement.classList.add('js');(function(h){var v=['mogub','prisma','vision','parkour','dataminer','atlas','agent','neon','ceniza','myrmex','isleta','retro','vxtop','sondesk','vector','llmql','privados','destacados','stack'];var b='${B}';if(location.pathname===b+'/'&&v.indexOf(h)>-1&&h!=='stack')location.replace(b+'/escaparate/#'+h)})(location.hash.slice(1));try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&(!location.hash||location.hash==='#inicio')&&location.pathname==='${B}/')document.documentElement.classList.add('obra')}catch(e){}</script>
<script src="/n/a.js?v=${V}" defer></script></head><body>
<a class="saltar" href="#contenido">${T.saltar}</a>`; };

const NAV = ['#sobre-mi', '#trayectoria', '#proyectos', '#laboratorio', '#metodo', '#contacto'].map((h, i) => [h, T.nav[i]]);
const cabecera = (casa, ruta = '/') => `<header class="cab"><a class="marca" href="${B}/" aria-label="${T.inicio}">${orbe('opalo')}<span>PEPE ALVAR</span></a>
<nav class="nav" aria-label="${T.secciones}"><ul>${NAV.map(([h, t]) => `<li><a href="${casa ? '' : B + '/'}${h}">${t}</a></li>`).join('')}</ul></nav>
<div class="cab-der"><a class="chip" href="${B}/ahora/">${T.ahora}</a><a class="chip" href="${T.otro[0].replace(/\/$/, '')}${ruta}" hreflang="${T.otro[2]}" lang="${T.otro[2]}">${T.otro[1]}</a><button class="menu-btn" aria-expanded="false" aria-controls="menu">${T.menu}</button></div>
<div class="menu" id="menu" hidden><ul>${NAV.map(([h, t]) => `<li><a href="${casa ? '' : B + '/'}${h}">${t}</a></li>`).join('')}<li><a href="${B}/escaparate/">${T.todos}</a></li><li><a href="${B}/ahora/">${T.ahora}</a></li></ul></div></header>`;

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
<p class="botones"><a class="btn" href="#proyectos" ${obra('zafiro', A.proyectos)}>${T.verProy}</a><a class="btn fantasma" href="${C.PERSONA.linkedin}" ${obra('zafiro', A.enlaza + ' LinkedIn')}>LinkedIn</a><a class="btn fantasma" href="${C.PERSONA.github}" ${obra('zafiro', A.enlaza + ' GitHub')}>GitHub</a><a class="btn fantasma" href="${C.PERSONA.mogub}" ${obra('zafiro', A.enlaza + ' mogub.app')}>mogub.app</a></p>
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
const ldArt = (nombre, desc, ruta, seccion, ancla, imagen) => `<script type="application/ld+json">${JSON.stringify([{ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [[T.inicio, B + '/'], [seccion, B + '/#' + ancla], [nombre, B + ruta]].map(([n, u], i) => ({ '@type': 'ListItem', position: i + 1, name: n, item: SITE + u })) },
  { '@context': 'https://schema.org', '@type': 'Article', headline: nombre, description: desc, inLanguage: lang, url: SITE + B + ruta, ...(imagen && { image: SITE + imagen }), author: { '@type': 'Person', name: 'Pepe Alvar', url: SITE + '/' } }])}</script>`;
const art = (tipo, titulo, frase, cuerpo, aparte, extra = '') => `<main id="contenido" class="articulo"><p class="miga"><a href="${B}/">${T.inicio}</a>${tipo === 'ahora' ? '' : ` / <a href="${B}/#${tipo === 'lab' ? 'laboratorio' : 'proyectos'}">${tipo === 'lab' ? T.lab : T.proy}</a>`}</p>
<header class="art-cab"><h1>${esc(titulo)}</h1><p class="frase">${esc(frase)}</p></header>${extra}
<div class="art-cuerpo"><div>${cuerpo.map(([h, ps]) => `<section><h2>${esc(h)}</h2>${ps.map(p => `<p>${esc(p)}</p>`).join('')}</section>`).join('')}</div>${aparte}</div></main>`;

C.CASOS.forEach((c, i) => {
  const otro = C.CASOS[(i + 1) % C.CASOS.length];
  const aparte = `<aside class="ficha"><h2>${T.fichaT}</h2><dl class="datos">${c.datos.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
<p class="botones">${c.enlaces.map(([t, u]) => `<a class="btn fantasma" href="${u}">${t}</a>`).join('')}<a class="btn fantasma" href="${B}/p/${c.ficha}/">${T.ficha}</a></p>
<p class="sig">${T.sigCaso}<br><a href="${B}/proyectos/${otro.id}/">${esc(otro.nombre)} →</a></p></aside>`;
  const fig = `<figure class="captura grande"><img src="/img/casos/${c.ficha}.webp" alt="${T.captura} ${esc(c.nombre)}" width="${TAM[c.ficha][0]}" height="${TAM[c.ficha][1]}"></figure><p class="resumen">${esc(c.resumen)}</p>`;
  escribe(`${B.slice(1)}${B ? '/' : ''}proyectos/${c.id}/`, cabeza({ titulo: `${c.nombre} · ${T.caso} · Pepe Alvar`, desc: c.resumen, ruta: `/proyectos/${c.id}/`, og: `/img/og/${c.ficha}.jpg`, tipo: 'article', ld: ldArt(c.nombre, c.resumen, `/proyectos/${c.id}/`, T.proy, 'proyectos', `/img/casos/${c.ficha}.webp`) }) + cabecera(false, `/proyectos/${c.id}/`)
    + art('caso', c.nombre, c.frase, c.secciones, aparte, `<p class="tipo cab-tipo">${String(i + 1).padStart(2, '0')} / ${esc(c.tipo)}</p>` + fig) + pie + fin());
});

// ---------- Laboratorio ----------
C.LAB.forEach((l, i) => {
  const otro = C.LAB[(i + 1) % C.LAB.length];
  const aparte = `<aside class="ficha"><h2>${T.nota} ${String(i + 1).padStart(2, '0')}</h2><p>${esc(l.tipo)}</p><p class="sig">${T.sigNota}<br><a href="${B}/laboratorio/${otro.id}/">${esc(otro.nombre)} →</a></p></aside>`;
  escribe(`${B.slice(1)}${B ? '/' : ''}laboratorio/${l.id}/`, cabeza({ titulo: `${l.nombre} · ${T.lab} · Pepe Alvar`, desc: l.cuerpo[0][1][0], ruta: `/laboratorio/${l.id}/`, tipo: 'article', ld: ldArt(l.nombre, l.frase, `/laboratorio/${l.id}/`, T.lab, 'laboratorio') }) + cabecera(false, `/laboratorio/${l.id}/`) + art('lab', l.nombre, l.frase, l.cuerpo, aparte) + pie + fin());
});

// ---------- Ahora ----------
escribe(`${B.slice(1)}${B ? '/' : ''}ahora/`, cabeza({ titulo: `${T.ahora} · Pepe Alvar`, desc: T.ahoraDesc, ruta: '/ahora/' }) + cabecera(false, '/ahora/')
  + art('ahora', T.ahora, T.ahoraFrase(C.AHORA.fecha), C.AHORA.puntos.map(([h, p]) => [h, [p]]), `<aside class="ficha"><h2>${T.queEs}</h2><p>${T.queEsP[0]}<a href="${B}/#trayectoria">${T.queEsP[1]}</a>${T.queEsP[2]}</p></aside>`) + pie + fin());

}
genera('es'); genera('en');

for (const [base, de, a] of [['p/', 'href="/#proyectos"', 'href="/escaparate/#proyectos"'], ['en/p/', 'href="/en/#proyectos"', 'href="/en/escaparate/#proyectos"']])
  for (const f of fs.readdirSync(D(base))) { const r = D(base + f + '/index.html'); fs.writeFileSync(r, fs.readFileSync(r, 'utf8').replaceAll(de, a).replace(ICONO_VIEJO, ICONOS)); }
for (const r of ['escaparate/index.html', 'en/escaparate/index.html']) fs.writeFileSync(D(r), fs.readFileSync(D(r), 'utf8').replace(ICONO_VIEJO, ICONOS));
fs.writeFileSync(D('site.webmanifest'), JSON.stringify({ name: 'Pepe Alvar · Data & AI Engineer', short_name: 'Pepe Alvar', start_url: '/', display: 'standalone', background_color: '#07070b', theme_color: '#07070b', icons: [{ src: '/img/icono-192.png', sizes: '192x192', type: 'image/png' }, { src: '/img/icono-512.png', sizes: '512x512', type: 'image/png' }] }));
fs.copyFileSync(P('favicon.ico'), D('favicon.ico'));
const urls = [...RUTAS, '/escaparate/', '/en/escaparate/', ...fichas.map(f => `/p/${f}/`), ...fichas.map(f => `/en/p/${f}/`)];
const hoy = new Date().toISOString().slice(0, 10);
fs.writeFileSync(D('sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u => `  <url><loc>${SITE}${u}</loc><lastmod>${hoy}</lastmod></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(D('robots.txt'), `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
console.log(`Portada nueva (${V}) en español e inglés, ${ES.CASOS.length} casos, ${ES.LAB.length} notas, ${urls.length} URLs en el mapa.`);
