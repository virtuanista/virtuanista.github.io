// Filtros del escaparate (categoría, públicos/privados y búsqueda) y fichas de los proyectos públicos (<dialog> por #id).
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const en = document.documentElement.lang === 'en';
let cat = '', vis = '';
function apply() {
  const q = $('#q').value.trim().toLowerCase();
  let n = 0;
  for (const c of $$('.card')) {
    const ok = (!cat || c.dataset.cat === cat) && (!vis || c.dataset.vis === vis) && (!q || c.dataset.q.includes(q));
    c.hidden = !ok; n += ok;
  }
  $('#count').textContent = !(cat || vis || q) ? '' : `${n} ${en ? (n === 1 ? 'project' : 'projects') : (n === 1 ? 'proyecto' : 'proyectos')}`;
  $('#empty').hidden = n > 0;
}
function press(group, btn) { for (const b of $$('button', group)) b.setAttribute('aria-pressed', b === btn); }
$('.tools .chips').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; cat = b.dataset.cat; press(b.parentNode, b); apply(); });
$('.tools .seg').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; vis = b.dataset.vis; press(b.parentNode, b); apply(); });
$('#q').addEventListener('input', apply);
apply();

// Fichas: se abren con #id y se cierran con ✕, Esc o clic fuera.
function sync() {
  const id = decodeURIComponent(location.hash.slice(1)), d = id && document.getElementById(id);
  for (const x of $$('dialog[open]')) if (x !== d) x.close();
  if (d && d.tagName === 'DIALOG' && !d.open) { d.showModal(); d.scrollTop = 0; }
}
for (const d of $$('dialog')) {
  d.addEventListener('close', () => { if (location.hash === '#' + d.id) history.pushState('', '', location.pathname + location.search); });
  d.addEventListener('click', e => { if (e.target === d || e.target.closest('.close')) d.close(); });
}
addEventListener('hashchange', sync); sync();
