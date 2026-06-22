/* =====================================================================
   RD · Comportamiento compartido para GUÍAS DE ESTUDIO (Ricardo Daglio)
   ---------------------------------------------------------------------
   Cargar UNA sola vez en el sitio (footer del tema o plugin de snippets).
   Funciona para todas las guías de todas las series: actúa sobre cualquier
   contenedor con la clase ".rd" presente en la página.

   Incluye:
     1) Aparición progresiva de las <section> al hacer scroll.
   Preparado (comentado) para cuando se implemente:
     2) Autoguardado de respuestas de reflexión (sessionStorage).
     3) Conmutador de idioma ES/EN (data-es / data-en + localStorage).
   ===================================================================== */
(function () {
  'use strict';

  /* ── 1) Aparición progresiva de secciones ───────────────────────── */
  function initReveal(root) {
    var sections = root.querySelectorAll('section');
    if (!sections.length) return;

    // Respeta la preferencia de "reducir movimiento" por accesibilidad.
    var reduce = window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      sections.forEach(function (s) { s.style.opacity = '1'; });
      return;
    }

    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.opacity = '1';
          e.target.style.transform = 'translateY(0)';
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.06 });

    sections.forEach(function (s) {
      s.style.opacity = '0';
      s.style.transform = 'translateY(16px)';
      s.style.transition = 'opacity .6s ease, transform .6s ease';
      obs.observe(s);
    });
  }

  /* ── Utilidad: slug para anclas (#sec-...) sin acentos ──────────── */
  function slugify(s) {
    s = s.toLowerCase();
    if (s.normalize) s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    return s.replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }

  /* ── Navegación de secciones dentro de la guía + progreso ───────── */
  function initSectionNav(root) {
    // Sólo en documentos largos (guías): juntamos las secciones con rótulo.
    var items = [];
    root.querySelectorAll('section').forEach(function (sec) {
      var lbl  = sec.querySelector('.sl');
      var h2   = sec.querySelector('h2');
      var text = (lbl && lbl.textContent.trim()) || (h2 && h2.textContent.trim());
      if (!text) return;
      if (!sec.id) sec.id = 'sec-' + slugify(text);
      items.push({ id: sec.id, text: text, el: sec });
    });
    if (items.length < 3) return;

    var main = root.querySelector('main') || root;
    var isGuide = /guia/i.test(location.pathname);

    // Construcción del DOM (disclosure: "En esta guía: <sección actual> ▾").
    var nav = document.createElement('nav');
    nav.className = 'rd-guidenav';
    nav.setAttribute('aria-label', 'Secciones de la guía');

    var inner = document.createElement('div');
    inner.className = 'rd-guidenav__inner';

    var det = document.createElement('details');
    det.className = 'rd-guidenav__d';

    var sum = document.createElement('summary');
    sum.className = 'rd-guidenav__summary';
    sum.innerHTML =
      '<span class="rd-guidenav__eyebrow">' + (isGuide ? 'En esta guía' : 'En esta página') + '</span>' +
      '<span class="rd-guidenav__current"></span>' +
      '<span class="rd-guidenav__chev" aria-hidden="true">▾</span>';

    var ul = document.createElement('ul');
    ul.className = 'rd-guidenav__list';
    items.forEach(function (it) {
      var li = document.createElement('li');
      var a  = document.createElement('a');
      a.href = '#' + it.id;
      a.textContent = it.text;
      li.appendChild(a);
      ul.appendChild(li);
      it.link = a;
    });

    det.appendChild(sum);
    det.appendChild(ul);
    inner.appendChild(det);

    var prog = document.createElement('div');
    prog.className = 'rd-guidenav__progress';
    var bar = document.createElement('i');
    prog.appendChild(bar);

    nav.appendChild(inner);
    nav.appendChild(prog);
    main.insertBefore(nav, main.firstChild);

    var current = sum.querySelector('.rd-guidenav__current');

    // Al elegir una sección, cerramos el menú (el scroll suave hace el resto).
    ul.addEventListener('click', function (e) {
      if (e.target.closest('a')) det.removeAttribute('open');
    });

    // Scroll-spy (sección activa) + barra de progreso, con rAF.
    var ticking = false;
    function update() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var offset = nav.offsetHeight + 14;
        var active = items[0];
        for (var i = 0; i < items.length; i++) {
          if (items[i].el.getBoundingClientRect().top <= offset) active = items[i];
          else break;
        }
        items.forEach(function (it) { it.link.classList.toggle('is-active', it === active); });
        if (active && current.textContent !== active.text) current.textContent = active.text;

        var top = root.getBoundingClientRect().top;
        var total = root.offsetHeight - window.innerHeight;
        bar.style.width = (total > 0 ? Math.min(100, Math.max(0, (-top / total) * 100)) : 100).toFixed(1) + '%';
        ticking = false;
      });
    }
    current.textContent = items[0].text;
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    update();
  }

  /* ── Menú "Guías" del nav: cerrar con Escape / clic afuera / al ir ── */
  function initDropdowns() {
    var dets = document.querySelectorAll('.rd-guias__d');
    if (!dets.length) return;
    dets.forEach(function (d) {
      d.addEventListener('click', function (e) {
        if (e.target.closest('a')) d.removeAttribute('open'); // cerrar al navegar
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') dets.forEach(function (d) { d.removeAttribute('open'); });
    });
    document.addEventListener('click', function (e) {
      dets.forEach(function (d) {
        if (d.open && !d.contains(e.target)) d.removeAttribute('open');
      });
    });
  }

  /* ── Progreso de la serie (sin servidor): marcar guía leída + ──────
       decorar el índice con un ✓ en lo ya recorrido (localStorage). ── */
  function trackProgress() {
    try {
      if (/guia/i.test(location.pathname) && document.querySelector('.rd')) {
        localStorage.setItem('rd:read:' + location.pathname, '1');
      }
      var idx = document.getElementById('idx');
      if (idx) {
        idx.querySelectorAll('.gc').forEach(function (a) {
          var path = new URL(a.href, location.href).pathname;
          if (localStorage.getItem('rd:read:' + path)) a.classList.add('is-read');
        });
      }
    } catch (e) { /* localStorage no disponible: degradar en silencio */ }
  }

  /* ── 2) Autoguardado de respuestas (FUTURO) ──────────────────────────
     Cuando las guías incluyan <textarea data-reflexion="id-unico">,
     descomentar. La clave incluye la URL para no mezclar guías, y el
     idioma activo para sesiones independientes (ver punto 3).

  function initAutosave(root) {
    var fields = root.querySelectorAll('[data-reflexion]');
    fields.forEach(function (el) {
      var key = 'rd:' + location.pathname + ':' + el.getAttribute('data-reflexion');
      var saved = sessionStorage.getItem(key);
      if (saved !== null) el.value = saved;
      el.addEventListener('input', function () {
        sessionStorage.setItem(key, el.value);
      });
    });
  }
  ──────────────────────────────────────────────────────────────────── */

  /* ── 3) Conmutador de idioma ES/EN (FUTURO) ──────────────────────────
     Cuando los textos lleven atributos data-es / data-en y exista un
     botón [data-lang-toggle], descomentar.

  function initLang(root) {
    function apply(lang) {
      root.querySelectorAll('[data-es]').forEach(function (el) {
        var t = el.getAttribute('data-' + lang);
        if (t !== null) el.textContent = t;
      });
      document.documentElement.setAttribute('lang', lang);
      localStorage.setItem('rd:lang', lang);
    }
    var current = localStorage.getItem('rd:lang') || 'es';
    apply(current);
    var btn = root.querySelector('[data-lang-toggle]');
    if (btn) btn.addEventListener('click', function () {
      current = current === 'es' ? 'en' : 'es';
      apply(current);
    });
  }
  ──────────────────────────────────────────────────────────────────── */

  function init() {
    document.querySelectorAll('.rd').forEach(function (root) {
      initReveal(root);
      initSectionNav(root);
      // initAutosave(root);
      // initLang(root);
    });
    initDropdowns();
    trackProgress();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
