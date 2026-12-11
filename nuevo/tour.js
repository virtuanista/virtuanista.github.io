// Visita: los Mogubs montan la portada.
(() => {
  const raiz = document.documentElement;
  const Q = JSON.parse(document.getElementById('cuadrilla')?.textContent || '{}');
  const TX = JSON.parse(document.getElementById('obra-t')?.textContent || '{}'), pon = (t, v) => t.replace(/\{(\w+)\}/g, (_, k) => v[k]);
  const dock = document.querySelector('.dock'), estado = dock?.querySelector('.dock-estado');
  const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!dock || quieto || !window.MogubEnjambre) { raiz.classList.remove('obra'); return; }
  window.__obra = true;

  const PARA = Symbol('para');
  let obra = null, vel = 1;
  try { vel = +localStorage.getItem('pa:obra:vel') === 2 ? 2 : 1; } catch {}
  const velBtn = dock.querySelector('.dock-vel'); velBtn.textContent = vel + '×';
  const color = id => Q[id].colores.split(',')[1];
  const nombreSeccion = s => s.querySelector('.rotulo')?.childNodes[1]?.textContent.replace('/', '').trim() || TX.portada;
  const centroOrbe = () => { const r = document.querySelector('.portada-orbe').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  function nuevaObra() {
    const o = { fin: false, t0: performance.now(), piezas: 0, cursores: new Map(), cadenas: new Map(), pend: new Map(), timers: new Set(), textos: new Map() };
    o.espera = ms => new Promise((ok, mal) => { if (o.fin) return mal(PARA); const id = setTimeout(() => { o.timers.delete(id); o.fin ? mal(PARA) : ok(); }, ms / vel); o.timers.add(id); });
    o.velo = document.createElement('div'); o.velo.className = 'velo';
    o.guiasCapa = document.createElement('div'); o.guiasCapa.className = 'capa-obra'; o.guiasCapa.setAttribute('aria-hidden', 'true');
    document.body.append(o.velo, o.guiasCapa);
    o.enj = MogubEnjambre.crear(document.body, true);
    return o;
  }

  function cursor(o, id) {
    if (o.cursores.has(id)) return o.cursores.get(id);
    const col = color(id), c = o.enj.cursor(id, Q[id].nombre, col, centroOrbe());
    c.rapidez = 1.3 * vel;
    const [r, g, b] = [1, 3, 5].map(i => parseInt(col.slice(i, i + 2), 16)), claro = r * .299 + g * .587 + b * .114 > 125;
    const nom = c.el.querySelector('.nombre'); if (claro && nom) { nom.style.color = '#0b0b12'; nom.style.textShadow = 'none'; }
    c.el.style.transition = 'opacity .35s';
    o.cursores.set(id, c);
    return c;
  }

  // Los textos se teclean de verdad sobre la página: se guardan, se vacían y se vuelven a escribir.
  function nodosTexto(el) {
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT), r = [];
    for (let n = w.nextNode(); n; n = w.nextNode()) if (n.data.trim()) r.push(n);
    return r;
  }
  async function teclea(o, c, el) {
    const nodos = nodosTexto(el), orig = nodos.map(n => n.data);
    const r = el.getBoundingClientRect();
    el.style.minHeight = r.height + 'px';
    o.textos.set(el, [nodos, orig]);
    nodos.forEach(n => { n.data = ''; });
    el.classList.add('hecho');
    c.modo('texto'); await c.ir(r.left + 2, r.top + Math.min(r.height / 2, 14)); await c.clic();
    const total = orig.reduce((s, t) => s + t.length, 0), seguidos = Math.min(total, 36), paso = Math.max(3, Math.round(total / 12));
    let hecho = 0;
    for (let i = 0; i < nodos.length; i++) {
      for (let k = 0; k < orig[i].length;) {
        if (o.fin) throw PARA; // si se salta mientras el cursor viaja, no se vuelve a escribir encima del texto ya restaurado
        const s = hecho < seguidos ? 1 : paso;
        k = Math.min(orig[i].length, k + s); hecho += s; nodos[i].data = orig[i].slice(0, k);
        const rr = el.getBoundingClientRect(), f = Math.min(1, hecho / total);
        c.tx = rr.left + 8 + f * Math.min(rr.width, 600); c.ty = rr.top + 12 + f * Math.max(0, rr.height - 24);
        await o.espera(hecho <= seguidos ? 16 : 24);
      }
    }
    o.textos.delete(el); el.style.minHeight = '';
    c.modo('flecha');
  }

  // Enmarcar con la cruz, con la medida debajo, como en un programa de diseño; luego la pieza entra.
  async function enmarca(o, c, el) {
    const r = el.getBoundingClientRect(), abajo = Math.min(r.bottom, innerHeight - 20);
    c.modo('cruz'); await c.ir(r.left, r.top); c.pulsar(true);
    const g = document.createElement('div'); g.className = 'guia ve'; g.style.setProperty('--c', c.color);
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: '0', height: '0' }); g.innerHTML = '<i></i>';
    o.guiasCapa.append(g);
    let vivo = true;
    const sigue = () => { if (!vivo) return; const w = Math.max(0, c.x - r.left), h = Math.max(0, c.y - r.top); g.style.width = w + 'px'; g.style.height = h + 'px'; g.firstChild.textContent = `${Math.round(w)} × ${Math.round(h)}`; requestAnimationFrame(sigue); };
    requestAnimationFrame(sigue);
    await c.ir(r.right, abajo); vivo = false; c.pulsar(false);
    g.firstChild.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    el.classList.add('hecho');
    try { await o.espera(160); } finally { g.remove(); c.modo('flecha'); }
  }

  async function pulsa(o, c, el) {
    const r = el.getBoundingClientRect();
    c.modo('flecha'); await c.ir(r.left + Math.min(r.width / 2, 60), r.top + r.height / 2); await c.clic();
    el.classList.add('hecho');
  }

  async function pieza(o, el) {
    if (o.fin) return;
    const id = el.dataset.o, c = cursor(o, id);
    if (!el.getClientRects().length) { el.classList.add('hecho'); o.pend.set(id, o.pend.get(id) - 1); return; }
    c.ocupado++; c.el.style.opacity = '1';
    c.di(el.dataset.a, 1400 / vel);
    try {
      if (el.matches('p, h1, h2, h3') && nodosTexto(el).length) await teclea(o, c, el);
      else if (el.matches('a, button')) await pulsa(o, c, el);
      else await enmarca(o, c, el);
    } finally { c.ocupado--; o.pend.set(id, o.pend.get(id) - 1); if (!o.pend.get(id)) c.el.style.opacity = '.45'; }
    el.classList.add('hecho'); o.piezas++;
  }

  // Cada Mogub hace sus piezas de una en una, pero todos trabajan a la vez.
  function encarga(o, el) {
    const id = el.dataset.o, antes = o.cadenas.get(id) || Promise.resolve();
    o.pend.set(id, (o.pend.get(id) || 0) + 1);
    const p = antes.then(() => pieza(o, el));
    o.cadenas.set(id, p.catch(() => {}));
    return p;
  }

  async function aVista(o, el) {
    const r = el.getBoundingClientRect();
    if (r.top > 70 && r.bottom < innerHeight - 110) return;
    scrollTo({ top: scrollY + r.top - innerHeight * .28, behavior: 'smooth' });
    await o.espera(380);
  }

  function cuenta(o, sec) {
    if (o.fin) return;
    const n = [...o.pend.values()].filter(Boolean).length || 1;
    estado.innerHTML = pon(TX.trabajando, { n: `${n} Mogub${n === 1 ? '' : 's'}`, sec: nombreSeccion(sec) });
  }

  async function corre(o) {
    scrollTo({ top: 0, behavior: 'instant' });
    dock.hidden = false;
    document.querySelectorAll('[data-o]').forEach(el => { if (!el.getClientRects().length) el.classList.add('hecho'); });
    const secciones = [...document.querySelectorAll('main > section')];
    const total = document.querySelectorAll('[data-o]:not(.hecho)').length;
    estado.innerHTML = pon(TX.plan, { s: secciones.length, p: total, m: Object.keys(Q).length });
    await o.espera(1100);
    o.velo.classList.add('abierto'); raiz.classList.add('cab-lista');
    // Primero se enciende el orbe; de él salen todos, en corro.
    document.querySelector('.portada-orbe').classList.add('hecho');
    await o.espera(500);
    const ids = Object.keys(Q), cen = centroOrbe();
    ids.forEach((id, i) => { const a = i / ids.length * Math.PI * 2 - Math.PI / 2; void cursor(o, id).ir(cen.x + Math.cos(a) * 120, cen.y + Math.sin(a) * 120); });
    await o.espera(700);
    for (const sec of secciones) {
      const tareas = [];
      for (const el of sec.querySelectorAll('[data-o]:not(.hecho)')) {
        await aVista(o, el);
        tareas.push(encarga(o, el).then(() => cuenta(o, sec)).catch(e => { if (e !== PARA) throw e; }));
        cuenta(o, sec);
        await o.espera(60);
      }
      await Promise.all(tareas);
    }
    raiz.classList.add('pie-lista');
    const s = Math.round((performance.now() - o.t0) / 1000);
    estado.innerHTML = pon(TX.fin, { s, p: o.piezas, m: o.cursores.size });
    // Vuelven al orbe y se quedan rondando, como en Azabache.
    scrollTo({ top: 0, behavior: 'smooth' });
    await o.espera(900);
    const c2 = centroOrbe(), lista = [...o.cursores.values()];
    lista.forEach((c, i) => { const a = i / lista.length * Math.PI * 2; c.rapidez = 1; c.el.style.opacity = '1'; void c.ir(c2.x + Math.cos(a) * 170, c2.y + Math.sin(a) * 150); });
    lista[0]?.di(TX.listo, 1600);
    await o.espera(1800);
    termina(o, false);
  }

  function termina(o, saltada) {
    if (!o || o.fin) return;
    o.fin = true; o.timers.forEach(clearTimeout);
    for (const [el, [nodos, orig]] of o.textos) { nodos.forEach((n, i) => { n.data = orig[i]; }); el.style.minHeight = ''; }
    document.querySelectorAll('[data-o]').forEach(el => el.classList.add('hecho'));
    raiz.classList.remove('obra', 'cab-lista', 'pie-lista');
    o.velo.remove(); o.guiasCapa.remove();
    if (saltada) o.enj.parar();
    else {
      // Se quedan rondando el orbe mientras se vea la portada.
      const zona = () => { const r = document.querySelector('.portada-orbe').getBoundingClientRect(); return new DOMRect(r.left - 60, r.top - 40, r.width + 120, r.height + 80); };
      o.enj.deambular(zona);
      const fuera = new IntersectionObserver(es => { if (!es[0].isIntersecting) { o.enj.parar(); fuera.disconnect(); } });
      fuera.observe(document.querySelector('.portada-orbe'));
    }
    if (saltada) { estado.textContent = TX.saltada; setTimeout(() => { if (obra === o) dock.hidden = true; }, 1600); }
    else dock.hidden = true;
    for (const t of ['wheel', 'touchstart', 'keydown', 'pointerdown']) removeEventListener(t, corta, true);
  }

  function corta(e) { if (e.target?.closest?.('.dock')) return; termina(obra, true); }

  function empieza() {
    if (obra && !obra.fin) return;
    if (obra) obra.enj.parar();
    document.querySelectorAll('[data-o]').forEach(el => el.classList.remove('hecho'));
    raiz.classList.add('obra');
    const o = obra = nuevaObra();
    for (const t of ['wheel', 'touchstart', 'keydown', 'pointerdown']) addEventListener(t, corta, { capture: true, passive: true });
    corre(o).catch(e => { if (e !== PARA) { console.error(e); termina(o, true); } });
  }

  dock.querySelector('.dock-saltar').addEventListener('click', () => termina(obra, true));
  velBtn.addEventListener('click', () => { vel = vel === 1 ? 2 : 1; velBtn.textContent = vel + '×'; obra?.cursores.forEach(c => { c.rapidez = 1.3 * vel; }); try { localStorage.setItem('pa:obra:vel', vel); } catch {} });

  if (raiz.classList.contains('obra')) empieza();
})();
