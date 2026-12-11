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
  const IDS = Object.keys(Q);
  const equipo = document.createElement('div'); equipo.className = 'dock-equipo'; equipo.setAttribute('aria-hidden', 'true');
  equipo.innerHTML = IDS.map(id => `<i data-m="${id}" style="--c:${Q[id].colores.split(',')[1]}" title="${Q[id].nombre}"></i>`).join('') + '<span class="dock-barra"><b></b></span>';
  dock.append(equipo);
  const pinta = o => {
    equipo.querySelectorAll('i').forEach(i => i.classList.toggle('on', o.pend.get(i.dataset.m) > 0));
    equipo.querySelector('b').style.width = (o.total ? Math.min(100, o.piezas / o.total * 100) : 0) + '%';
  };
  let obra = null, vel = 1;
  try { vel = +localStorage.getItem('pa:obra:vel') === 2 ? 2 : 1; } catch {}
  const velBtn = dock.querySelector('.dock-vel'); velBtn.textContent = vel + '×';
  const color = id => Q[id].colores.split(',')[1];
  const nombreSeccion = s => s.querySelector('.rotulo')?.childNodes[1]?.textContent.replace('/', '').trim() || TX.portada;
  const centroOrbe = () => { const r = document.querySelector('.portada-orbe').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

  function nuevaObra() {
    const o = { fin: false, t0: performance.now(), piezas: 0, total: 0, turno: 0, foco: null, prom: new Map(), cursores: new Map(), cadenas: new Map(), pend: new Map(), timers: new Set(), textos: new Map() };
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
    // Con encargo va deprisa; sin él, ronda la zona de trabajo al paso que le marque el enjambre.
    let paseo = 1; Object.defineProperty(c, 'rapidez', { get: () => c.ocupado ? 1.3 * vel : paseo, set: v => { paseo = v; } });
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

  // Trazar la pieza como en un programa de diseño: plano con cuadrícula, tiradores en las esquinas y la medida debajo; al soltar, la pieza
  // se despliega dentro del trazo. No es un recuadro de selección (eso se lee como «marcar para borrar»): aquí siempre se está creando.
  async function enmarca(o, c, el) {
    const r = el.getBoundingClientRect(), abajo = Math.min(r.bottom, innerHeight - 20);
    c.modo('cruz'); await c.ir(r.left, r.top); c.pulsar(true);
    const g = document.createElement('div'); g.className = 'guia ve'; g.style.setProperty('--c', c.color);
    Object.assign(g.style, { left: r.left + 'px', top: r.top + 'px', width: '0', height: '0' }); g.innerHTML = '<i></i><b></b><b></b><b></b><b></b>';
    o.guiasCapa.append(g);
    let vivo = true;
    const sigue = () => { if (!vivo) return; const w = Math.max(0, c.x - r.left), h = Math.max(0, c.y - r.top); g.style.width = w + 'px'; g.style.height = h + 'px'; g.firstChild.textContent = `${Math.round(w)} × ${Math.round(h)}`; requestAnimationFrame(sigue); };
    requestAnimationFrame(sigue);
    await c.ir(r.right, abajo); vivo = false; c.pulsar(false);
    g.style.width = r.width + 'px'; g.style.height = (abajo - r.top) + 'px';
    g.firstChild.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
    if (o.fin) { g.remove(); throw PARA; }
    el.classList.add('traza'); void el.offsetWidth; el.classList.add('hecho');
    g.classList.add('suelta'); setTimeout(() => g.remove(), 450);
    try { await o.espera(220); } finally { c.modo('flecha'); }
  }

  async function pulsa(o, c, el) {
    const r = el.getBoundingClientRect();
    c.modo('flecha'); await c.ir(r.left + Math.min(r.width / 2, 60), r.top + r.height / 2); await c.clic();
    el.classList.add('hecho');
  }
  // Las piezas pequeñas no se trazan: el Mogub las deja en su sitio de un toque y brotan desde ahí.
  async function coloca(o, c, el) {
    const r = el.getBoundingClientRect();
    c.modo('flecha'); await c.ir(r.left + r.width / 2, r.top + Math.min(r.height / 2, innerHeight - r.top - 30));
    if (o.fin) throw PARA;
    el.classList.add('brota'); void el.offsetWidth; await c.clic();
    el.classList.add('hecho');
    await o.espera(140);
  }

  async function pieza(o, el, id) {
    if (o.fin) return;
    const c = cursor(o, id);
    if (!el.getClientRects().length) { el.classList.add('hecho'); o.pend.set(id, o.pend.get(id) - 1); return; }
    c.ocupado++; o.foco = el; pinta(o);
    c.di(el.dataset.a, 1400 / vel);
    try {
      if (el.matches('p, h1, h2, h3') && nodosTexto(el).length) await teclea(o, c, el);
      else if (el.matches('a, button')) await pulsa(o, c, el);
      else { const r = el.getBoundingClientRect(); await (r.width * r.height < 110000 ? coloca(o, c, el) : enmarca(o, c, el)); }
    } finally { c.ocupado--; o.pend.set(id, o.pend.get(id) - 1); }
    el.classList.add('hecho'); o.piezas++; pinta(o);
  }

  // Cada Mogub hace sus piezas de una en una, pero todos trabajan a la vez.
  // Cada pieza tiene su Mogub de oficio; si está liado, la coge uno libre, y si no hay, el que menos cola tenga. Así nadie mira.
  function elige(o, pref) {
    const carga = id => o.pend.get(id) || 0;
    if (!carga(pref)) return pref;
    const libres = IDS.filter(id => !carga(id));
    if (libres.length) return libres[o.turno++ % libres.length];
    return IDS.reduce((a, b) => carga(b) < carga(a) ? b : a, pref);
  }
  // Los que están sin encargo rondan la pieza que se está montando, sin salirse de la pantalla.
  function zonaObra(o) {
    const r = (o.foco?.isConnected ? o.foco : document.querySelector('.portada-orbe')).getBoundingClientRect();
    const an = Math.max(420, r.width + 200), al = Math.max(260, Math.min(r.height, innerHeight) + 150), cx = r.left + r.width / 2, cy = Math.min(Math.max(r.top + Math.min(r.height, innerHeight) / 2, 200), innerHeight - 220);
    const x = Math.max(12, Math.min(cx - an / 2, innerWidth - an - 12)), y = Math.max(76, Math.min(cy - al / 2, innerHeight - al - 110));
    return new DOMRect(x, y, Math.min(an, innerWidth - 24), Math.max(120, Math.min(al, innerHeight - 190)));
  }

  function encarga(o, el) {
    const id = elige(o, el.dataset.o), antes = o.cadenas.get(id) || Promise.resolve();
    o.pend.set(id, (o.pend.get(id) || 0) + 1);
    // Lo de dentro espera a que su caja esté puesta: nadie escribe en una pieza que aún no se ve.
    const caja = o.prom.get(el.parentElement?.closest('[data-o]'));
    const p = Promise.all([antes, caja]).then(() => pieza(o, el, id));
    o.prom.set(el, p.catch(() => {}));
    o.cadenas.set(id, p.catch(() => {}));
    return p;
  }

  // La página solo se mueve cuando nadie tiene una pieza a medias: así los marcos y los cursores no se quedan descolocados.
  async function aVista(o, el, tareas, primera) {
    const r = el.getBoundingClientRect();
    if (r.top > 70 && r.bottom < innerHeight - (primera ? 8 : 110)) return;
    await Promise.all(tareas);
    if (o.fin) throw PARA;
    const r2 = el.getBoundingClientRect();
    scrollTo({ top: scrollY + r2.top - innerHeight * .24, behavior: 'smooth' });
    await o.espera(420);
  }

  function cuenta(o, sec) {
    if (o.fin) return;
    const n = [...o.pend.values()].filter(Boolean).length || 1;
    estado.innerHTML = pon(TX.trabajando, { n: `${n} Mogub${n === 1 ? '' : 's'}`, sec: o.nombres.get(sec) });
  }

  async function corre(o) {
    scrollTo({ top: 0, behavior: 'instant' });
    dock.hidden = false;
    document.querySelectorAll('[data-o]').forEach(el => { if (!el.getClientRects().length) el.classList.add('hecho'); });
    const secciones = [...document.querySelectorAll('main > section')];
    o.nombres = new Map(secciones.map(s => [s, nombreSeccion(s)]));
    const total = o.total = document.querySelectorAll('[data-o]:not(.hecho)').length; pinta(o);
    estado.innerHTML = pon(TX.plan, { s: secciones.length, p: total, m: Object.keys(Q).length });
    // Primero se enciende el orbe; de él salen todos, en corro, y desde ese momento no se pierde de vista a ninguno.
    await o.espera(200);
    o.velo.classList.add('abierto'); raiz.classList.add('cab-lista');
    const orbe = document.querySelector('.portada-orbe'); orbe.classList.add('hecho'); o.piezas++;
    await o.espera(350);
    const ids = IDS, cen = centroOrbe(), radio = Math.min(150, orbe.getBoundingClientRect().width * .42 + 30);
    for (const [i, id] of ids.entries()) { const a = i / ids.length * Math.PI * 2 - Math.PI / 2; void cursor(o, id).ir(cen.x + Math.cos(a) * radio, cen.y + Math.sin(a) * radio); await o.espera(70); }
    if (TX.reparte) cursor(o, ids[0]).di(TX.reparte, 1100 / vel);
    await o.espera(800);
    o.enj.deambular(() => zonaObra(o));
    // Los que esperan turno no se quedan mudos: de vez en cuando uno se asoma a lo que hacen los demás.
    const asoma = async () => { while (!o.fin) { await o.espera(1500); const l = [...o.cursores.values()].filter(c => !c.ocupado); if (TX.revisa && l.length && l.length < IDS.length) l[Math.floor(Math.random() * l.length)].di(TX.revisa, 800 / vel); } };
    asoma().catch(() => {});
    for (const sec of secciones) {
      const tareas = [];
      for (const el of sec.querySelectorAll('[data-o]:not(.hecho)')) {
        await aVista(o, el, tareas, sec === secciones[0]);
        tareas.push(encarga(o, el).then(() => cuenta(o, sec)).catch(e => { if (e !== PARA) throw e; }));
        cuenta(o, sec);
        await o.espera(90);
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
    document.querySelectorAll('[data-o]').forEach(el => { el.classList.add('hecho'); el.classList.remove('traza', 'brota'); });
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
