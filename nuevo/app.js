
(() => {
  const raiz = document.documentElement;
  window.Orbes?.montar(document);

  // Si la obra no arranca (tour.js no carga o falla), la página no se queda escondida.
  addEventListener('load', () => setTimeout(() => { if (raiz.classList.contains('obra') && !window.__obra) raiz.classList.remove('obra'); }, 1500));

  // Cabecera con borde al bajar.
  const cab = document.querySelector('.cab');
  const alBajar = () => cab?.classList.toggle('bajado', scrollY > 10);
  addEventListener('scroll', alBajar, { passive: true }); alBajar();

  // Menú en pantallas estrechas.
  const btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  const cierra = () => { if (!menu || menu.hidden) return; menu.hidden = true; btn.setAttribute('aria-expanded', 'false'); };
  btn?.addEventListener('click', e => { e.stopPropagation(); menu.hidden = !menu.hidden; btn.setAttribute('aria-expanded', String(!menu.hidden)); if (!menu.hidden) menu.querySelector('a')?.focus(); });
  menu?.addEventListener('click', e => { if (e.target.closest('a')) cierra(); });
  document.addEventListener('click', e => { if (menu && !menu.contains(e.target)) cierra(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && menu && !menu.hidden) { cierra(); btn?.focus(); } });

  // Explorador de proyectos: pestañas con flechas, Inicio y Fin.
  const exp = document.querySelector('[data-explorador]');
  if (exp) {
    const tabs = [...exp.querySelectorAll('[role="tab"]')];
    const elige = (t, foco) => {
      tabs.forEach(x => { const si = x === t; x.setAttribute('aria-selected', String(si)); x.tabIndex = si ? 0 : -1; document.getElementById(x.getAttribute('aria-controls')).hidden = !si; });
      if (foco) t.focus();
      window.Orbes?.montar(exp);
    };
    tabs.forEach((t, i) => {
      t.tabIndex = i ? -1 : 0;
      t.addEventListener('click', () => elige(t));
      t.addEventListener('keydown', e => {
        const n = { ArrowDown: i + 1, ArrowRight: i + 1, ArrowUp: i - 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
        if (n == null) return; e.preventDefault(); elige(tabs[(n + tabs.length) % tabs.length], true);
      });
    });
  }

  // Sección activa en la navegación.
  const enlaces = [...document.querySelectorAll('.nav a[href^="#"]')];
  if (enlaces.length && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) enlaces.forEach(a => a.classList.toggle('activo', a.getAttribute('href') === '#' + x.target.id)); }), { rootMargin: '-45% 0px -50% 0px' });
    enlaces.forEach(a => { const s = document.querySelector(a.getAttribute('href')); if (s) io.observe(s); });
    for (const id of ['inicio', 'proyectos']) { const x = document.getElementById(id); if (x) io.observe(x); }   // secciones sin enlace en el menú: apagan el resalte
  }
  // Escaparate: filtros por categoría y por código, y búsqueda (sin recargar).
  const fil = document.querySelector('[data-filtros]');
  if (fil) {
    const q = fil.querySelector('[data-q]'), cuenta = fil.querySelector('[data-cuenta]'), vacio = document.querySelector('[data-vacio]');
    const piezas = [...document.querySelectorAll('.piezas .pieza')], en = raiz.lang === 'en';
    let cat = '', vis = '';
    const aplica = () => { const t = q.value.trim().toLowerCase(); let n = 0;
      for (const p of piezas) { const si = (!cat || p.dataset.cat === cat) && (!vis || p.dataset.vis === vis) && (!t || p.dataset.q.includes(t)); p.hidden = !si; n += si; }
      cuenta.textContent = cat || vis || t ? `${n} ${en ? (n === 1 ? 'project' : 'projects') : (n === 1 ? 'proyecto' : 'proyectos')}` : ''; vacio.hidden = n > 0; };
    fil.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
      // Categoría: una siempre elegida. Código abierto / privados: se activan y se quitan con otro clic.
      const quita = 'vis' in b.dataset && b.getAttribute('aria-pressed') === 'true';
      for (const x of b.parentNode.querySelectorAll('button')) x.setAttribute('aria-pressed', String(x === b && !quita));
      if ('cat' in b.dataset) cat = b.dataset.cat; else vis = quita ? '' : b.dataset.vis; aplica(); });
    q.addEventListener('input', aplica);
  }
})();

// Sin menú contextual nativo ni selección/arrastre (el buscador conserva los suyos).
(() => {
  const campo = e => e.target?.closest?.('input, textarea');
  addEventListener('contextmenu', e => { if (!campo(e)) e.preventDefault(); });
  addEventListener('selectstart', e => { if (!campo(e)) e.preventDefault(); });
  addEventListener('dragstart', e => { if (!campo(e)) e.preventDefault(); });
})();

// Vídeos sin sonido: el de la ficha arranca solo; los de las tarjetas, al entrar en pantalla (y paran al salir).
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (const v of document.querySelectorAll('video[data-auto]')) v.play().catch(() => {});
  const piezas = document.querySelectorAll('.pieza[data-video]');
  if (!piezas.length || !('IntersectionObserver' in window) || navigator.connection?.saveData) return;
  const io = new IntersectionObserver(es => es.forEach(x => {
    const p = x.target; let v = p.querySelector('video');
    if (x.isIntersecting) {
      if (!v) {
        v = Object.assign(document.createElement('video'), { muted: true, loop: true, playsInline: true, preload: 'auto', src: p.dataset.video });
        v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1; v.disablePictureInPicture = true;
        v.addEventListener('playing', () => v.classList.add('suena'));
        p.querySelector('.pieza-img').append(v);
      }
      v.play().catch(() => {});
    } else if (v) v.pause();
  }), { threshold: .5 });
  piezas.forEach(p => io.observe(p));
})();
