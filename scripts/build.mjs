// node scripts/build.mjs [--sync]   Genera dist/ (español en /, inglés en /en/) sin dependencias.
// Datos: src/escaparate.json (todos los proyectos; lo genera LINKEDIN/github/escaparate.py), src/content*.mjs (fichas de los
// públicos) y data/github.json (cifras de GitHub; --sync las refresca). El README del perfil NO sale de aquí.
import fs from 'node:fs';
import { createHash } from 'node:crypto';
import { projects as DETAIL } from '../src/content.mjs';
import * as EN from '../src/content.en.mjs';
const ROOT = new URL('..', import.meta.url), P = f => new URL(f, ROOT), SNAP = P('data/github.json');
const H = { 'user-agent': 'portfolio-build', accept: 'application/vnd.github+json', ...(process.env.GITHUB_TOKEN && { authorization: 'Bearer ' + process.env.GITHUB_TOKEN }) };
async function api(p) { const r = await fetch('https://api.github.com/' + p, { headers: H }); if (!r.ok) throw new Error(`${r.status} ${p}`); return [await r.json(), r.headers.get('link') || '']; }
async function sync() {
  const out = { at: new Date().toISOString(), repos: {} };
  for (const { repo } of DETAIL) {
    const [r] = await api('repos/' + repo), [lang] = await api(`repos/${repo}/languages`);
    const [c, link] = await api(`repos/${repo}/commits?per_page=1`), [last] = await api(`repos/${repo}/commits?per_page=4`);
    const [rel] = await api(`repos/${repo}/releases?per_page=1`), [runs] = await api(`repos/${repo}/actions/runs?branch=${r.default_branch}&per_page=10`);
    const run = runs.workflow_runs.find(x => x.conclusion && !/^(Graph Update|Dependabot)/i.test(x.name));
    out.repos[repo] = { created: r.created_at, pushed: r.pushed_at, license: r.license?.spdx_id ?? null, lang, commits: +(link.match(/page=(\d+)>; rel="last"/)?.[1] ?? c.length),
      last: last.map(x => ({ d: x.commit.author.date, m: x.commit.message.split('\n')[0].slice(0, 110), u: x.html_url })), release: rel[0]?.tag_name ?? null, ci: run ? { ok: run.conclusion === 'success', name: run.name, u: run.html_url } : null };
  }
  fs.mkdirSync(P('data/'), { recursive: true }); fs.writeFileSync(SNAP, JSON.stringify(out, null, 1));
}
if (process.argv.includes('--sync')) try { await sync(); } catch (e) { if (!fs.existsSync(SNAP)) throw e; console.warn('Se usa la última copia:', e.message); }
const gh = JSON.parse(fs.readFileSync(SNAP));
const ALL = JSON.parse(fs.readFileSync(P('src/escaparate.json')));
const AY = fs.existsSync(P('src/ayudas.json')) ? JSON.parse(fs.readFileSync(P('src/ayudas.json'))) : [];
const AYSVG = AY.length && fs.existsSync(P('img/ayudas.svg')) ? fs.readFileSync(P('img/ayudas.svg'), 'utf8') : '';
const AYT = { 'permisos-workflow': ['permisos mínimos en workflows', 'least-privilege workflow permissions'], gitignore: ['.env en .gitignore', '.env in .gitignore'], 'enlace-roto': ['enlaces rotos', 'broken links'] };
const AYE = { abierta: ['abierta', 'open'], aceptada: ['aceptada', 'merged'], cerrada: ['cerrada', 'closed'] };
const DID = { vector: 'vector-explorer', sondesk: 'soniditos' }; // id del escaparate -> id de la ficha
const MAIL = 'mailto:molla.alvar@hotmail.com', LI = 'https://www.linkedin.com/in/pepe-alvar/', GHU = 'https://github.com/virtuanista', SITE = 'https://virtuanista.github.io/';
for (const p of DETAIL) if (!EN.projects[p.id]) throw new Error('Falta la traducción de ' + p.id);
for (const p of ALL.filter(p => p.link)) if (!DETAIL.find(d => d.id === (DID[p.id] ?? p.id))) throw new Error('Falta la ficha de ' + p.id);
fs.rmSync(P('dist/'), { recursive: true, force: true }); fs.mkdirSync(P('dist/en/'), { recursive: true });
for (const f of ['style.css', 'app.js']) fs.copyFileSync(P('src/' + f), P('dist/' + f));
const V = createHash('md5').update(fs.readFileSync(P('src/style.css')) + fs.readFileSync(P('src/app.js'))).digest('hex').slice(0, 8);
fs.cpSync(P('img/'), P('dist/img/'), { recursive: true });

const T = {
  es: {
    title: 'Pepe Alvar · Data & AI Engineer', desc: n => `Data & AI Engineer en Madrid, en remoto. ${n} proyectos: datos, IA aplicada, herramientas, 3D y juegos.`,
    nav: ['Proyectos', 'Sobre mí', 'Stack', 'Contacto'], eyebrow: 'Madrid · En remoto', role: 'Data & AI Engineer',
    sub: '10 años convirtiendo datos en decisiones con SQL, ETL y BI. Hoy, sistemas con LLMs locales, agentes y MCP.',
    open: 'Escucho ofertas en remoto', see: 'Ver proyectos', stats: ['Proyectos', 'Públicos', 'Commits públicos', 'Lenguajes'],
    featT: 'Destacados', featS: 'Datos e IA aplicada, con el código abierto.',
    showT: 'Escaparate', showS: n => `Todo lo que he construido: ${n} proyectos. Cada imagen es una captura real dentro de su ventana.`,
    cats: { '': 'Todos', datos: 'Datos e IA', herr: 'Herramientas', apps: 'Apps y plataformas', '3d': '3D y gráficos', juego: 'Juegos' },
    vis: { '': 'Todos', pub: 'Públicos', priv: 'Privados' }, search: 'Buscar', ph: 'SQL, Rust…', none: 'Ningún proyecto coincide.',
    pub: 'Público', priv: 'Privado', sheet: 'Ver ficha', more: 'Ver más', page: 'Página del proyecto', all: '← Todos los proyectos', related: 'Más proyectos', privTxt: 'El código es privado. Si te interesa cómo está hecho, escríbeme por LinkedIn y te lo enseño.', askLi: 'Pedir acceso por LinkedIn', code: 'Código', openW: 'Abrir', play: 'Jugar', ask: 'Pedir acceso',
    aboutT: 'Sobre mí', about: ['<b>10 años en datos corporativos</b>, de la web a sistemas y a BI: modelos de datos, SQL sobre grandes volúmenes, <b>ETL con PySpark</b> y cuadros de mando para dirección (los KPIs de un programa corporativo que ahorra ~1,5 M€ al año).',
      '<b>Desde 2025 construyo sistemas con IA</b>: texto a SQL con modelos locales, agentes que investigan con fuentes, servidores <b>MCP</b> y herramientas para trabajar con agentes de código con método (tareas, evidencias, comprobaciones y despliegue).',
      'Me gusta que las cosas se puedan comprobar: <b>usuarios de solo lectura</b>, registros, pruebas automáticas y fuentes citadas.'],
    stackT: 'Stack', groups: ['Datos', 'IA', 'Desarrollo', '3D y gráficos'],
    ctaT: 'Escucho ofertas en remoto', ctaS: 'De datos, analytics engineering o IA aplicada. Escríbeme por correo o por LinkedIn.', li: 'LinkedIn', mail: 'Escribirme un correo',
    foot: d => `Cifras de GitHub del ${d}.`, orgs: 'Organizaciones', close: 'Cerrar', why: 'Concepto', how: 'Cómo está hecho', todo: 'Pendiente y límites', nothing: 'No hay nada anotado.',
    facts: 'Ficha técnica', tech: 'Tecnología', langs: 'Lenguajes', started: 'Empezado', lastc: 'Último cambio', ci: 'Última ejecución', lic: 'Licencia', changes: 'Últimos cambios',
    ok: 'Correcta', ko: 'Con fallo', noci: 'Sin CI', mixed: 'Mixta', dl: 'Descargar', shot: 'captura', skip: 'Ir a los proyectos', loc: 'es-ES', pc: ' %',
  },
  en: {
    title: 'Pepe Alvar · Data & AI Engineer', desc: n => `Data & AI Engineer in Madrid, remote. ${n} projects: data, applied AI, tools, 3D and games.`,
    nav: ['Projects', 'About', 'Stack', 'Contact'], eyebrow: 'Madrid · Remote', role: 'Data & AI Engineer',
    sub: '10 years turning data into decisions with SQL, ETL and BI. Now, systems with local LLMs, agents and MCP.',
    open: 'Open to remote offers', see: 'See projects', stats: ['Projects', 'Public', 'Public commits', 'Languages'],
    featT: 'Featured', featS: 'Data and applied AI, with open source code.',
    showT: 'Showcase', showS: n => `Everything I have built: ${n} projects. Each image is a real screenshot inside its window.`,
    cats: { '': 'All', datos: 'Data and AI', herr: 'Tools', apps: 'Apps and platforms', '3d': '3D and graphics', juego: 'Games' },
    vis: { '': 'All', pub: 'Public', priv: 'Private' }, search: 'Search', ph: 'SQL, Rust…', none: 'No project matches.',
    pub: 'Public', priv: 'Private', sheet: 'Details', more: 'More', page: 'Project page', all: '← All projects', related: 'More projects', privTxt: 'The code is private. If you want to see how it is built, message me on LinkedIn and I will show you.', askLi: 'Ask for access on LinkedIn', code: 'Code', openW: 'Open', play: 'Play', ask: 'Ask for access',
    aboutT: 'About me', about: ['<b>10 years in corporate data</b>, from web to systems to BI: data models, SQL over large volumes, <b>PySpark ETL</b> and executive dashboards (KPIs for a company-wide programme that saves ~€1.5M a year).',
      '<b>Since 2025 I build AI systems</b>: text-to-SQL with local models, agents that research with sources, <b>MCP</b> servers and tooling to work with coding agents methodically (tasks, evidence, checks and deployment).',
      'I like things that can be checked: <b>read-only users</b>, logs, automated tests and cited sources.'],
    stackT: 'Stack', groups: ['Data', 'AI', 'Development', '3D and graphics'],
    ctaT: 'Open to remote offers', ctaS: 'In data, analytics engineering or applied AI. Email me or message me on LinkedIn.', li: 'LinkedIn', mail: 'Send me an email',
    foot: d => `GitHub figures from ${d}.`, orgs: 'Organisations', close: 'Close', why: 'Concept', how: 'How it is built', todo: 'Open tasks and limits', nothing: 'Nothing noted.',
    facts: 'Facts', tech: 'Technology', langs: 'Languages', started: 'Started', lastc: 'Last change', ci: 'Last run', lic: 'Licence', changes: 'Recent changes',
    ok: 'Passing', ko: 'Failing', noci: 'No CI', mixed: 'Mixed', dl: 'Download', shot: 'screenshot', skip: 'Skip to projects', loc: 'en-GB', pc: '%',
  },
};
const STACK = [['SQL', 'MySQL', 'PySpark', 'DuckDB', 'SQLite', 'MicroStrategy', 'ETL', 'BI'], ['Ollama', 'Hugging Face', 'MCP', 'Claude Code', 'Agentes', 'RAG', 'TensorFlow.js'],
  ['Python', 'TypeScript', 'Node.js', 'Rust', 'C++', 'Electron', 'React', 'Laravel', 'Flutter'], ['three.js', 'WebGL 2', 'wgpu', 'Direct3D 11', 'Canvas 2D', 'Remotion']];
const STACK_EN = { Agentes: 'Agents' };
const FEAT = ['llmql', 'dataminer', 'atlas', 'vxtop'];
const COL = { JavaScript: '#e3b341', TypeScript: '#3178c6', Python: '#3fb950', HTML: '#f0883e', CSS: '#a371f7', Rust: '#db61a2', otros: '#8b949e' };
const e = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

for (const L of ['es', 'en']) {
  const t = T[L], en = L === 'en', A = en ? '../' : '';
  const day = d => new Date(d).toLocaleDateString(t.loc, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
  const det = p => { const d = DETAIL.find(d => d.id === (DID[p.id] ?? p.id)); return d && (en ? { ...d, ...EN.projects[d.id], ...(EN.LANG_PARAM.includes(d.id) && d.web && { web: d.web + '?lang=en' }) } : d); };
  const G = d => gh.repos[d.repo];
  const list = ALL.map(p => ({ ...p, n: en ? p.name_en : p.name, s: en ? p.sum_en : p.sum, d: p.link ? det(p) : null }));
  const pubs = list.filter(p => p.d);
  const lang = {}; for (const p of pubs) for (const [k, v] of Object.entries(G(p.d)?.lang ?? {})) lang[k] = (lang[k] ?? 0) + v;
  const top = (o, n) => { const s = Object.values(o).reduce((a, b) => a + b, 0) || 1; return Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => [k, v / s]).filter(([, v]) => v >= .005); };
  const bar = o => `<span class="bar">${top(o, 5).map(([k, v]) => `<i style="flex:${v.toFixed(3)};background:${COL[k] ?? COL.otros}"></i>`).join('')}</span>`;
  const commits = pubs.reduce((a, p) => a + (G(p.d)?.commits ?? 0), 0);
  const pic = (base, alt, w, h, lazy = true, pre = A) => `<picture><source media="(prefers-color-scheme: dark)" srcset="${pre}img/${base}-oscuro.webp"><img${lazy ? ' loading="lazy"' : ''} src="${pre}img/${base}-claro.webp" alt="${e(alt)}" width="${w}" height="${h}"></picture>`;
  const go = p => p.d?.web ? `<a class="lnk" href="${p.d.web}">${p.cat === 'juego' ? t.play : t.openW} ↗</a>` : '';
  const PG = p => `/${en ? 'en/' : ''}p/${p.id}/`;
  const card = (p, pre = A) => `<article class="card" data-cat="${p.cat}" data-vis="${p.link ? 'pub' : 'priv'}" data-q="${e((p.n + ' ' + p.s + ' ' + (p.d?.stack ?? []).join(' ')).toLowerCase())}">
<a class="shot" href="${pre === A && p.d ? '#' + p.id : PG(p)}" tabindex="-1" aria-hidden="true">${pic('s/' + p.id, '', 600, 380, true, pre)}</a>
<div class="body"><div class="hd"><h3><a href="${pre === A && p.d ? '#' + p.id : PG(p)}">${e(p.n)}</a></h3><span class="pill ${p.link ? 'pub' : ''}">${p.link ? '● ' + t.pub : '🔒 ' + t.priv}</span></div>
<p>${e(p.s)}</p><div class="ft">${p.d ? `<a class="lnk" href="${pre === A ? '#' + p.id : PG(p)}">${t.sheet}</a><a class="lnk" href="${p.link}">${t.code} ↗</a>${go(p)}` : `<a class="lnk" href="${PG(p)}">${t.more}</a><a class="lnk" href="${LI}">${t.ask} ↗</a>`}</div></div></article>`;
  const feat = p => `<article class="feat"><a href="#${p.id}" class="fimg">${pic('h/' + p.id, p.n, 1600, 760)}</a><div class="fbody"><h3><a href="#${p.id}">${e(p.n)}</a></h3><p>${e(p.s)}</p><p class="chips sm">${p.d.stack.map(s => `<span>${e(s)}</span>`).join('')}</p><div class="ft"><a class="lnk" href="#${p.id}">${t.sheet}</a><a class="lnk" href="${p.link}">${t.code} ↗</a>${go(p)}</div></div></article>`;
  const ci = g => g?.ci ? `<a class="ci ${g.ci.ok ? 'ok' : 'ko'}" href="${g.ci.u}">${g.ci.ok ? t.ok : t.ko}</a>` : t.noci;
  const detail = (p, pre = A) => { const d = p.d, g = G(d) ?? { lang: {}, last: [] };
    return `<div class="two"><div><h3>${t.why}</h3><p>${e(d.why)}</p><h3>${t.how}</h3><ul>${d.tech.map(x => `<li>${e(x)}</li>`).join('')}</ul><h3>${t.todo}</h3>${d.pend.length ? `<ul class="todo">${d.pend.map(x => `<li>${e(x)}</li>`).join('')}</ul>` : `<p class="soft">${t.nothing}</p>`}</div>
<aside><h3>${t.facts}</h3><dl><dt>${t.tech}</dt><dd>${d.stack.map(e).join(', ')}</dd>${Object.keys(g.lang).length ? `<dt>${t.langs}</dt><dd>${bar(g.lang)}${top(g.lang, 3).map(([k, v]) => `${e(k)} ${Math.round(v * 100)}${t.pc}`).join(', ')}</dd>` : ''}<dt>${t.started}</dt><dd>${day(d.since)}</dd>${g.pushed ? `<dt>${t.lastc}</dt><dd>${day(g.pushed)}</dd>` : ''}<dt>Commits</dt><dd>${g.commits ?? '—'}</dd><dt>${t.ci}</dt><dd>${ci(g)}</dd><dt>${t.lic}</dt><dd>${g.license === 'NOASSERTION' ? t.mixed : g.license ?? '—'}</dd></dl>
${g.last.length ? `<h3>${t.changes}</h3>${en ? '<p class="soft note">Commit messages are shown as written, mostly in Spanish.</p>' : ''}<ol class="log">${g.last.map(c => `<li><time datetime="${c.d}">${day(c.d)}</time><a href="${c.u}">${e(c.m)}</a></li>`).join('')}</ol>` : ''}</aside></div>
${d.img?.length ? `<div class="gal">${d.img.map((i, k) => `<a href="${pre}img/${i}.webp"><img loading="lazy" src="${pre}img/${i}.webp" alt="${e(p.n)}, ${t.shot} ${k + 1}"></a>`).join('')}</div>` : ''}`; };
  const acts = p => { const d = p.d, g = G(d) ?? {}; return `${d.web ? `<a class="btn" href="${d.web}">${p.cat === 'juego' ? t.play : t.openW} ↗</a>` : ''}<a class="btn alt" href="${p.link}">${t.code} ↗</a>${g.release ? `<a class="btn alt" href="${p.link}/releases/latest">${t.dl} ${e(g.release)}</a>` : ''}`; };
  const sheet = p => `<dialog id="${p.id}" aria-labelledby="t-${p.id}"><div class="sheet"><button class="close" type="button" aria-label="${t.close}">✕</button>
<div class="sh-hero">${pic('h/' + p.id, p.n, 1600, 760)}</div><div class="sh-in"><h2 id="t-${p.id}">${e(p.n)}</h2><p class="lead">${e(p.d.sum)}</p>
<p class="act">${acts(p)}<a class="btn alt" href="${PG(p)}">${t.page}</a></p>${detail(p)}</div></div></dialog>`;
  const cats = Object.entries(t.cats);
  const html = `<!doctype html>
<html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title><meta name="description" content="${e(t.desc(list.length))}"><meta name="color-scheme" content="dark light">
<meta property="og:title" content="${t.title}"><meta property="og:description" content="${e(t.desc(list.length))}"><meta property="og:image" content="${SITE}img/og${en ? '-en' : ''}.png"><meta property="og:url" content="${SITE}${en ? 'en/' : ''}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${SITE}${en ? 'en/' : ''}"><link rel="alternate" hreflang="es" href="${SITE}"><link rel="alternate" hreflang="en" href="${SITE}en/"><link rel="alternate" hreflang="x-default" href="${SITE}">
<link rel="icon" href="${A}img/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="${A}style.css?v=${V}"><script src="${A}app.js?v=${V}" defer></script></head><body>
<a class="skip" href="#proyectos">${t.skip}</a>
<header class="nav"><div class="wrap"><a class="me" href="#top"><img src="${A}img/logo.svg" alt="" width="36" height="36"><span>Pepe <b>Alvar</b></span></a>
<nav aria-label="${t.nav[0]}"><a href="#proyectos">${t.nav[0]}</a><a href="#sobre-mi">${t.nav[1]}</a><a href="#stack">${t.nav[2]}</a><a href="#contacto">${t.nav[3]}</a></nav>
<span class="lang">${en ? '<a href="../" lang="es" hreflang="es">ES</a><b aria-current="true">EN</b>' : '<b aria-current="true">ES</b><a href="en/" lang="en" hreflang="en">EN</a>'}</span></div></header>
<main id="top">
<section class="hero"><div class="wrap hgrid"><div class="htext"><p class="eyebrow">${t.eyebrow}</p><h1>Pepe Alvar</h1><p class="role">${t.role}</p><p class="sub">${t.sub}</p>
<p class="status"><i></i>${t.open}</p>
<p class="act"><a class="btn" href="#proyectos">${t.see}</a><a class="btn alt" href="${LI}">LinkedIn ↗</a><a class="btn alt" href="${GHU}">GitHub ↗</a></p></div>
<div class="hwin" aria-hidden="true"><div class="win"><div class="bar"><i></i><i></i><i></i><span>kpi_impresion.sql</span></div><pre class="code"><span class="m">-- ${en ? 'Spend by region this quarter?' : '¿Gasto por territorio este trimestre?'}</span>
<span class="k">SELECT</span> territorio, <span class="k">SUM</span>(coste)
<span class="k">FROM</span>   kpi_impresion
<span class="k">WHERE</span>  trimestre = <span class="s">'2026-Q4'</span>
<span class="k">GROUP BY</span> territorio;
<span class="o">✓ ${en ? 'local model · read-only · audited' : 'modelo local · solo lectura · auditado'}</span></pre></div></div></div>
<div class="wrap"><dl class="stats"><div><dt>${t.stats[0]}</dt><dd>${list.length}</dd></div><div><dt>${t.stats[1]}</dt><dd>${pubs.length}</dd></div><div><dt>${t.stats[2]}</dt><dd>${commits.toLocaleString(t.loc)}</dd></div>
<div class="wide"><dt>${t.stats[3]}</dt><dd>${bar(lang)}<span class="leg">${top(lang, 5).map(([k, v]) => `<span><i style="background:${COL[k] ?? COL.otros}"></i>${e(k)} ${Math.round(v * 100)}${t.pc}</span>`).join('')}</span></dd></div></dl></div></section>
<section class="wrap sec" id="destacados"><h2>${t.featT}</h2><p class="lede">${t.featS}</p><div class="feats">${FEAT.map(id => feat(list.find(p => p.id === id))).join('')}</div></section>
<section class="wrap sec" id="proyectos"><h2>${t.showT}</h2><p class="lede">${t.showS(list.length)}</p>
<div class="tools"><div class="chips" role="group" aria-label="${t.showT}">${cats.map(([k, n]) => `<button type="button" data-cat="${k}" aria-pressed="${!k}">${n} <span>${k ? list.filter(p => p.cat === k).length : list.length}</span></button>`).join('')}</div>
<div class="seg" role="group">${Object.entries(t.vis).map(([k, n], i) => `<button type="button" data-vis="${k}" aria-pressed="${!i}">${n}</button>`).join('')}</div>
<label class="q"><span class="sr">${t.search}</span><input id="q" type="search" placeholder="${t.search}: ${t.ph}"></label><span id="count" role="status"></span></div>
<div class="grid">${[...list.filter(p => p.link), ...list.filter(p => !p.link)].map(p => card(p)).join('\n')}</div><p id="empty" hidden>${t.none}</p></section>
${AYSVG ? `<section class="wrap sec" id="ayudas"><h2>${en ? 'Helping other projects' : 'Ayudas a otros proyectos'}</h2><p class="lede">${en ? 'Small but important fixes I send to projects similar to mine. A read-only script finds them; I review every PR before it goes out.' : 'Arreglos pequeños pero importantes que envío a proyectos parecidos a los míos. Los encuentra un script que solo lee; cada PR la reviso yo antes de enviarla.'}</p><div class="grafo">${AYSVG}</div><ul class="ayl">${AY.slice().reverse().map(a => `<li><a href="${a.url}">${e(a.repo)}</a> · ${AYT[a.tipo][en ? 1 : 0]} · ${AYE[a.estado][en ? 1 : 0]}</li>`).join('')}</ul></section>` : ''}
<section class="wrap sec two-col" id="sobre-mi"><div><h2>${t.aboutT}</h2>${t.about.map(x => `<p>${x}</p>`).join('')}</div>
<div id="stack"><h2>${t.stackT}</h2>${STACK.map((g, i) => `<h3>${t.groups[i]}</h3><p class="chips sm">${g.map(s => `<span>${e(en ? STACK_EN[s] ?? s : s)}</span>`).join('')}</p>`).join('')}</div></section>
<section class="wrap sec" id="contacto"><div class="cta"><p class="status"><i></i>${t.ctaT}</p><p>${t.ctaS}</p><p class="act"><a class="btn" href="${MAIL}">${t.mail}</a><a class="btn alt" href="${LI}">${t.li} ↗</a><a class="btn alt" href="${GHU}">GitHub ↗</a></p></div></section>
</main>
<footer class="wrap"><p>${t.orgs}: <a href="https://github.com/vxtop">vxtop</a> · <a href="https://github.com/soniditos">Soniditos</a></p><p>${t.foot(day(gh.at))}</p><p>© 2026 Pepe Alvar · ${en ? 'Made by' : 'Hecho por'} <a href="https://github.com/virtuanista">virtu 🎣</a></p><img class="gato" src="${A}img/gatito.svg" alt="${en ? 'Cat' : 'Gatito'}"></footer>
${pubs.map(sheet).join('\n')}
</body></html>`;
  fs.writeFileSync(P(en ? 'dist/en/index.html' : 'dist/index.html'), html);
  // Página propia de cada proyecto (/p/<id>/): es la que se comparte en LinkedIn, con su imagen y su texto.
  for (const p of list) {
    const url = SITE.slice(0, -1) + PG(p), other = `/${en ? '' : 'en/'}p/${p.id}/`, img = `${SITE}img/og/${p.id}${en ? '-en' : ''}.jpg`;
    const title = `${p.n} · Pepe Alvar`, rel = list.filter(x => x.cat === p.cat && x.id !== p.id).sort((a, b) => !!b.link - !!a.link).slice(0, 4);
    const pageHtml = `<!doctype html>
<html lang="${L}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${e(title)}</title><meta name="description" content="${e(p.s)}"><meta name="color-scheme" content="dark light"><meta name="author" content="Pepe Alvar">
<meta property="og:type" content="article"><meta property="og:title" content="${e(title)}"><meta property="og:description" content="${e(p.s)}"><meta property="og:image" content="${img}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="627"><meta property="og:url" content="${url}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="es" href="${SITE}p/${p.id}/"><link rel="alternate" hreflang="en" href="${SITE}en/p/${p.id}/">
<link rel="icon" href="/img/logo.svg" type="image/svg+xml"><link rel="stylesheet" href="/style.css?v=${V}"></head><body class="pp">
<header class="nav"><div class="wrap"><a class="me" href="/${en ? 'en/' : ''}"><img src="/img/logo.svg" alt="" width="36" height="36"><span>Pepe <b>Alvar</b></span></a>
<nav aria-label="${t.nav[0]}"><a href="/${en ? 'en/' : ''}#proyectos">${t.nav[0]}</a><a href="/${en ? 'en/' : ''}#sobre-mi">${t.nav[1]}</a><a href="/${en ? 'en/' : ''}#contacto">${t.nav[3]}</a></nav>
<span class="lang">${en ? `<a href="${other}" lang="es" hreflang="es">ES</a><b aria-current="true">EN</b>` : `<b aria-current="true">ES</b><a href="${other}" lang="en" hreflang="en">EN</a>`}</span></div></header>
<main class="wrap"><p class="crumb"><a href="/${en ? 'en/' : ''}#proyectos">${t.all}</a></p>
<div class="ptop"><header class="ph"><p class="eyebrow">${t.cats[p.cat]}</p><h1>${e(p.n)}</h1><p class="lead">${e(p.d ? p.d.sum : p.s)}</p><p><span class="pill ${p.link ? 'pub' : ''}">${p.link ? '● ' + t.pub : '🔒 ' + t.priv}</span></p>
${p.d ? `<p class="act">${acts(p)}</p>` : `<p class="privtxt">${t.privTxt}</p><p class="act"><a class="btn" href="${LI}">${t.askLi} ↗</a></p>`}</header>
<div class="phero ${p.d ? 'h' : 's'}">${p.d ? pic('h/' + p.id, p.n, 1600, 760, false, '/') : pic('s/' + p.id, p.n, 600, 380, false, '/')}</div></div>
${p.d ? detail(p, '/') : ''}
${rel.length ? `<section class="sec"><h2>${t.related}: ${t.cats[p.cat]}</h2><div class="grid">${rel.map(x => card(x, '/')).join('')}</div></section>` : ''}
<section class="sec" id="contacto"><div class="cta"><p class="status"><i></i>${t.ctaT}</p><p>${t.ctaS}</p><p class="act"><a class="btn" href="${MAIL}">${t.mail}</a><a class="btn alt" href="${LI}">${t.li} ↗</a><a class="btn alt" href="/${en ? 'en/' : ''}">${t.see}</a></p></div></section>
</main><footer class="wrap"><p><a href="/${en ? 'en/' : ''}">virtuanista.github.io</a></p><p>© 2026 Pepe Alvar · ${en ? 'Made by' : 'Hecho por'} <a href="https://github.com/virtuanista">virtu 🎣</a></p><img class="gato" src="/img/gatito.svg" alt="${en ? 'Cat' : 'Gatito'}"></footer></body></html>`;
    fs.mkdirSync(P(`dist/${en ? 'en/' : ''}p/${p.id}/`), { recursive: true });
    fs.writeFileSync(P(`dist/${en ? 'en/' : ''}p/${p.id}/index.html`), pageHtml);
  }

  console.log(L, list.length, 'proyectos,', pubs.length, 'públicos,', commits, 'commits');
}
