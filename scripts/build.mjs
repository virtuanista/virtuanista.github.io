// node scripts/build.mjs [--sync]   Prepara dist/ (vacío, con las imágenes) y, con --sync, refresca data/github.json.
// Las páginas las escribe después scripts/inicio.mjs con el sistema de diseño nuevo. El README del perfil NO sale de aquí.
import fs from 'node:fs';
import { projects as DETAIL } from '../src/content.mjs';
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
fs.rmSync(P('dist/'), { recursive: true, force: true }); fs.mkdirSync(P('dist/en/'), { recursive: true });
fs.cpSync(P('img/'), P('dist/img/'), { recursive: true });
console.log('dist/ preparado con las imágenes; ahora, node scripts/inicio.mjs');
