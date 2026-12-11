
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
    const ini = document.getElementById('inicio'); if (ini) io.observe(ini);
  }
})();
