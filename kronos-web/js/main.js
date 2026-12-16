/* =========================================================
   KRONOS Constructora — interacciones (JS puro, sin dependencias)
   Módulos: nav · reveals · parallax · portafolio + modal ·
            testimonios · cotizador · FAQ
   El contenido vive en js/data.js (window.KRONOS).
   ========================================================= */
(() => {
  'use strict';

  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const DATA = window.KRONOS || { filters: [], projects: [], testimonials: [], faq: [] };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const WHATSAPP = '573043953991';
  const EMAIL = 'kronosconstructorasas@gmail.com';
  const esc = (s = '') => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ---------------- Reveal on scroll ---------------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  const observeReveals = (root = document) => $$('[data-reveal]', root).forEach(el => io.observe(el));

  /* ---------------- Nav ---------------- */
  function initNav() {
    const nav = $('#nav');
    const toggle = $('#navToggle');
    const setOpen = (open) => {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open);
      toggle.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    toggle.addEventListener('click', () => setOpen(!nav.classList.contains('is-open')));
    $$('#navLinks a').forEach(a => a.addEventListener('click', () => setOpen(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('is-open')) setOpen(false); });

    // Sección activa
    const links = new Map($$('#navLinks a[href^="#"]:not(.btn)').map(a => [a.hash.slice(1), a]));
    const secIO = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        links.forEach(l => l.classList.remove('is-current'));
        links.get(e.target.id)?.classList.add('is-current');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach((_, id) => { const s = document.getElementById(id); if (s) secIO.observe(s); });
    return nav;
  }

  /* ---------------- Scroll: progreso, nav, parallax ---------------- */
  function initScroll(nav) {
    const progress = document.createElement('div');
    progress.className = 'progress';
    document.body.appendChild(progress);
    const pImgs = $$('[data-parallax-img]');
    const pEls = $$('[data-parallax]');
    let lastY = 0, ticking = false;

    const update = () => {
      const y = scrollY;
      const h = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      nav.classList.toggle('is-scrolled', y > 20);
      if (!nav.classList.contains('is-open')) {
        if (y > 600 && y > lastY + 4) nav.classList.add('is-hidden');
        else if (y < lastY - 4) nav.classList.remove('is-hidden');
      }
      lastY = y;
      if (!reduced) {
        pImgs.forEach(img => {
          const r = img.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > innerHeight) return;
          img.style.transform = `translate3d(0, ${((r.top + r.height / 2 - innerHeight / 2) / innerHeight) * -8}%, 0)`;
        });
        pEls.forEach(el => {
          const r = el.getBoundingClientRect();
          el.style.transform = `translate3d(0, ${(r.top - innerHeight / 2) * -(parseFloat(el.dataset.parallax) || .05)}px, 0)`;
        });
      }
      ticking = false;
    };
    addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
    update();
  }

  /* ---------------- Contadores ---------------- */
  function initCounters() {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach(e => {
        if (!e.isIntersecting) return;
        const el = e.target, end = +el.dataset.count, t0 = performance.now();
        const tick = (t) => {
          const p = Math.min((t - t0) / 1400, 1);
          el.textContent = Math.round(end * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(tick);
        };
        reduced ? (el.textContent = end) : requestAnimationFrame(tick);
        cio.unobserve(el);
      });
    }, { threshold: .6 });
    $$('[data-count]').forEach(el => cio.observe(el));
  }

  /* ---------------- Botones magnéticos ---------------- */
  function initMagnetic() {
    if (!finePointer || reduced) return;
    document.addEventListener('mousemove', (e) => {
      const btn = e.target.closest?.('.magnetic');
      if (!btn) return;
      const r = btn.getBoundingClientRect();
      btn.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .18}px, ${(e.clientY - r.top - r.height / 2) * .3}px)`;
    });
    document.addEventListener('mouseout', (e) => {
      const btn = e.target.closest?.('.magnetic');
      if (btn && !btn.contains(e.relatedTarget)) btn.style.transform = '';
    });
  }

  /* =========================================================
     PORTAFOLIO FILTRABLE + MODAL
     ========================================================= */
  const typeLabel = (id) => (DATA.filters.find(f => f.id === id) || {}).label || id;

  function initPortfolio() {
    const grid = $('#portfolioGrid');
    const filtersEl = $('#filters');
    if (!grid || !filtersEl) return;

    const count = (id) => id === 'all' ? DATA.projects.length : DATA.projects.filter(p => p.type === id).length;
    // Se muestran todas las categorías, aunque todavía no tengan proyectos
    filtersEl.innerHTML = DATA.filters
      .map(f => `<button type="button" data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${esc(f.label)}<small>${count(f.id)}</small></button>`)
      .join('');

    const render = (filter) => {
      const list = DATA.projects.filter(p => filter === 'all' || p.type === filter);
      grid.innerHTML = list.length ? list.map((p, i) => {
        const isDesign = p.status === 'diseno';
        const size = filter === 'all' && p.size ? ` card--${p.size}` : '';
        const nVideos = p.media.filter(m => m.type === 'video').length;
        const cta = nVideos ? `Ver el proceso en ${nVideos} video${nVideos > 1 ? 's' : ''}` : 'Ver galería del proyecto';
        const hasVideo = p.media.some(m => m.type === 'video');
        const meta = [p.location, p.year].filter(Boolean).join(' · ');
        return `
          <article class="card${size}${isDesign ? ' card--diseno' : ''}" style="--i:${i}" tabindex="0" role="button"
                   data-id="${p.id}" aria-label="Ver proyecto ${esc(p.title)}">
            <img src="${p.cover}" alt="" loading="lazy" />
            <span class="card__badge${isDesign ? ' card__badge--diseno' : ''}">
              ${hasVideo ? '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>' : ''}${isDesign ? 'Diseño' : 'Obra realizada'}
            </span>
            <span class="card__open" aria-hidden="true">↗</span>
            <div class="card__meta">
              <span class="card__num">${String(i + 1).padStart(2, '0')}</span>
              <span class="tag">${esc(typeLabel(p.type))}</span>
              <h3>${esc(p.title)}</h3>
              <p>${esc(meta)}</p>
              <span class="card__cta"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l12-7.5z"/></svg>${cta}</span>
            </div>
          </article>`;
      }).join('') : `<div class="portfolio__empty"><span aria-hidden="true">＋</span><p><b>Próximamente</b>Estamos preparando los proyectos de ${esc(typeLabel(filter))}.</p></div>`;
      bindTilt();
    };

    filtersEl.addEventListener('click', (e) => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;
      $$('button', filtersEl).forEach(x => x.setAttribute('aria-pressed', x === b));
      render(b.dataset.filter);
    });

    const openFromCard = (card) => card && openProject(card.dataset.id, card);
    grid.addEventListener('click', (e) => openFromCard(e.target.closest('.card')));
    // Cualquier botón con data-open-project abre ese proyecto (p. ej. la tarjeta del inicio)
    document.addEventListener('click', (e) => {
      const t = e.target.closest('[data-open-project]');
      if (t) openProject(t.dataset.openProject, t);
    });
    grid.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('card')) { e.preventDefault(); openFromCard(e.target); }
    });

    render('all');
  }

  function bindTilt() {
    if (!finePointer || reduced) return;
    $$('#portfolioGrid .card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - .5, py = (e.clientY - r.top) / r.height - .5;
        card.style.transform = `perspective(1000px) rotateY(${px * 4}deg) rotateX(${py * -4}deg)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---- Modales (proyecto y equipo) ---- */
  const modal = $('#projectModal');
  const memberModal = $('#memberModal');
  let openDialogEl = null;
  let lastFocus = null;

  function openDialog(el, trigger) {
    lastFocus = trigger || document.activeElement;
    openDialogEl = el;
    el.hidden = false;
    document.body.classList.add('has-modal');
    requestAnimationFrame(() => el.classList.add('is-open'));
    $('.modal__close', el).focus({ preventScroll: true });
  }

  function closeDialog() {
    const el = openDialogEl;
    if (!el) return;
    openDialogEl = null;
    el.classList.remove('is-open');
    $$('video', el).forEach(v => v.pause());
    document.body.classList.remove('has-modal');
    setTimeout(() => {
      el.hidden = true;
      if (el === modal) $('#pmStage').innerHTML = '';
    }, reduced ? 0 : 400);
    lastFocus?.focus?.({ preventScroll: true });
  }

  function showMedia(project, idx) {
    const stage = $('#pmStage');
    const m = project.media[idx];
    stage.querySelectorAll('video').forEach(v => v.pause());
    stage.classList.toggle('is-video', m.type === 'video');
    stage.innerHTML = m.type === 'video'
      ? `<video src="${m.src}" poster="${m.poster || ''}" controls playsinline autoplay muted preload="metadata"></video>`
      : `<img src="${m.src}" alt="${esc(project.title)} — ${esc(m.caption || '')}" />`;
    if (m.caption) stage.insertAdjacentHTML('beforeend', `<span class="modal__caption">${idx + 1}/${project.media.length} · ${esc(m.caption)}</span>`);
    $$('#pmThumbs button').forEach((b, i) => b.setAttribute('aria-selected', i === idx));
  }

  function openProject(id, trigger) {
    const p = DATA.projects.find(x => x.id === id);
    if (!p || !modal) return;
    $('#pmTag').textContent = `${typeLabel(p.type)} · ${p.status === 'diseno' ? 'Diseño' : 'Obra realizada'}`;
    $('#pmTitle').textContent = p.title;
    $('#pmMeta').textContent = [p.location, p.year].filter(Boolean).join(' · ');
    $('#pmDesc').textContent = `${p.summary} ${p.description}`;
    $('#pmThumbs').innerHTML = p.media.map((m, i) => `
      <button type="button" role="tab" aria-label="${esc(m.caption || 'Elemento ' + (i + 1))}">
        <img src="${m.type === 'video' ? (m.poster || p.cover) : m.src}" alt="" loading="lazy" />
        ${m.type === 'video' ? '<span class="play">▶</span>' : ''}
      </button>`).join('');
    $('#pmThumbs').hidden = p.media.length < 2;
    $$('#pmThumbs button').forEach((b, i) => b.addEventListener('click', () => showMedia(p, i)));
    showMedia(p, 0);
    openDialog(modal, trigger);
  }

  /* ---- Equipo: tarjetas + ficha detallada ---- */
  // Mismo marco para todos: foto si existe; si no, el mismo ícono de silueta
  const photoHTML = (m) => m.photo
    ? `<img src="${esc(m.photo)}" alt="${esc(m.name)}" loading="lazy" />`
    : `<div class="member__ph" aria-hidden="true"><svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8"/></svg></div>`;

  function initTeam() {
    const grid = $('#teamGrid');
    if (!grid || !DATA.team?.length) return;
    grid.innerHTML = DATA.team.map((m, i) => `
      <button type="button" class="member" data-reveal="up" data-delay="${i % 3}" data-index="${i}" aria-label="Ver perfil de ${esc(m.name)}, ${esc(m.role)}">
        <div class="member__photo">${photoHTML(m)}</div>
        <div class="member__body">
          <h3>${esc(m.name)}</h3>
          <p class="member__role">${esc(m.role)}</p>
          <p class="member__bio">${esc(m.short)}</p>
          <span class="member__more">Ver perfil <i aria-hidden="true">→</i></span>
        </div>
      </button>`).join('');
    grid.addEventListener('click', (e) => {
      const card = e.target.closest('.member');
      if (card) openMember(+card.dataset.index, card);
    });
  }

  function openMember(i, trigger) {
    const m = DATA.team[i];
    if (!m || !memberModal) return;
    const fill = (id, v) => { const el = $(id); el.textContent = v || 'Por completar'; el.classList.toggle('is-empty', !v || /^por completar/i.test(v)); };
    $('#mmPhoto').innerHTML = photoHTML(m);
    $('#mmRole').textContent = m.role;
    $('#mmName').textContent = m.name;
    $('#mmBio').textContent = m.bio || m.short;
    $('#mmFocus').innerHTML = (m.focus || []).map(f => `<li>${esc(f)}</li>`).join('');
    fill('#mmEdu', m.education);
    fill('#mmExp', m.experience);
    const phoneDigits = (m.phone || '').replace(/\D/g, '');
    $('#mmContact').innerHTML = [
      phoneDigits ? `<a class="btn btn--green btn--sm" href="https://wa.me/57${phoneDigits}" target="_blank" rel="noopener">WhatsApp <span aria-hidden="true">→</span></a>` : '',
      m.email ? `<a class="btn btn--ghost btn--sm" href="mailto:${esc(m.email)}">Correo</a>` : '',
    ].join('');
    openDialog(memberModal, trigger);
  }

  function initModal() {
    [modal, memberModal].filter(Boolean).forEach(el =>
      el.addEventListener('click', (e) => { if (e.target.closest('[data-close]')) closeDialog(); }));
    addEventListener('keydown', (e) => {
      const el = openDialogEl;
      if (!el) return;
      if (e.key === 'Escape') closeDialog();
      if (e.key === 'Tab') { // foco atrapado dentro del modal
        const f = $$('button, a[href], video[controls], [tabindex]:not([tabindex="-1"])', el).filter(x => x.offsetParent !== null);
        if (!f.length) return;
        const first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* =========================================================
     TESTIMONIOS (carrusel con autoplay, swipe y puntos)
     ========================================================= */
  function initTestimonials() {
    const track = $('#testiTrack'), dotsEl = $('#testiDots'), viewport = $('#testiViewport');
    if (!track || !DATA.testimonials.length) return;
    const initials = (n) => n.split(/\s+/).map(w => w[0]).slice(0, 2).join('').toUpperCase();
    track.innerHTML = DATA.testimonials.map(t => `
      <div class="testi__slide"><figure class="testi__card">
        <span class="testi__mark" aria-hidden="true">“</span>
        <blockquote class="testi__quote">${esc(t.quote)}</blockquote>
        <figcaption class="testi__who"><span class="testi__av" aria-hidden="true">${esc(initials(t.name))}</span>
          <span><b>${esc(t.name)}</b><small>${esc(t.role)}</small></span></figcaption>
      </figure></div>`).join('');

    let index = 0, timer = null;
    const perView = () => (innerWidth >= 900 ? 2 : 1);
    const pages = () => Math.max(1, DATA.testimonials.length - perView() + 1);
    const renderDots = () => {
      dotsEl.innerHTML = Array.from({ length: pages() }, (_, i) =>
        `<button type="button" role="tab" aria-label="Testimonio ${i + 1}" aria-selected="${i === index}"></button>`).join('');
    };
    const go = (i) => {
      index = (i + pages()) % pages();
      track.style.transform = `translateX(-${index * (100 / perView())}%)`;
      $$('button', dotsEl).forEach((d, k) => d.setAttribute('aria-selected', k === index));
    };
    const play = () => { if (reduced) return; clearInterval(timer); timer = setInterval(() => go(index + 1), 6000); };

    $('#testiPrev').addEventListener('click', () => { go(index - 1); play(); });
    $('#testiNext').addEventListener('click', () => { go(index + 1); play(); });
    dotsEl.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) { go($$('button', dotsEl).indexOf(b)); play(); } });
    viewport.addEventListener('mouseenter', () => clearInterval(timer));
    viewport.addEventListener('mouseleave', play);

    let x0 = null;
    viewport.addEventListener('pointerdown', (e) => { x0 = e.clientX; });
    viewport.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) { go(index + (dx < 0 ? 1 : -1)); play(); }
    });

    let lastPV = perView();
    addEventListener('resize', () => { if (perView() !== lastPV) { lastPV = perView(); index = 0; renderDots(); go(0); } });
    renderDots(); go(0); play();
  }

  /* =========================================================
     COTIZADOR con lógica condicional
     ========================================================= */
  const SERVICE_NAMES = { obras: 'Obras civiles', construccion: 'Construcción', disenos: 'Diseños' };

  function initQuote() {
    const form = $('#quoteForm');
    if (!form) return;
    const groups = $$('.qform__group[data-service]', form);
    const common = $('.qform__common', form);
    const status = $('#qStatus');
    const hint = $('#qHint');
    let channel = 'whatsapp';

    const activeGroup = () => groups.find(g => !g.disabled);

    // Mostrar/ocultar campos dependientes (data-when="campo=valor")
    const syncConditional = () => {
      $$('[data-when]', form).forEach(el => {
        const [name, value] = el.dataset.when.split('=');
        const group = el.closest('.qform__group');
        const src = form.querySelector(`#${CSS.escape(name)}`) ||
                    group.querySelector(`[name="${name}"]:checked`);
        const show = !!src && src.value === value && !group.disabled;
        el.hidden = !show;
        $$('input, select, textarea', el).forEach(i => { i.disabled = !show; });
      });
    };

    form.addEventListener('change', (e) => {
      if (e.target.name === 'servicio') {
        const svc = e.target.value;
        groups.forEach(g => { const on = g.dataset.service === svc; g.hidden = !on; g.disabled = !on; });
        common.hidden = false; common.disabled = false;
        hint.hidden = true;
        status.textContent = ''; status.className = 'qform__status field--full';
        $$('.is-invalid', form).forEach(f => f.classList.remove('is-invalid'));
      }
      syncConditional();
      const field = e.target.closest('.field');
      if (field?.classList.contains('is-invalid')) validateField(field);
    });
    form.addEventListener('input', (e) => {
      const field = e.target.closest('.field');
      if (field?.classList.contains('is-invalid')) validateField(field);
    });

    function validateField(field) {
      let ok = true;
      $$('input, select, textarea', field).forEach(i => { if (!i.disabled && !i.checkValidity()) ok = false; });
      const checks = $('.checks[data-min]', field);
      if (checks) ok = $$('input:checked', checks).length >= +checks.dataset.min;
      field.classList.toggle('is-invalid', !ok);
      return ok;
    }

    $$('button[type="submit"]', form).forEach(b => b.addEventListener('click', () => { channel = b.dataset.channel; }));

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const svcInput = $('input[name="servicio"]:checked', form);
      if (!svcInput) { status.textContent = 'Selecciona un servicio.'; status.className = 'qform__status field--full is-error'; return; }

      const fields = $$('.field', activeGroup()).concat($$('.field', common)).filter(f => !f.closest('[hidden]'));
      const invalid = fields.filter(f => !validateField(f));
      if (invalid.length) {
        status.textContent = 'Revisa los campos marcados en rojo.';
        status.className = 'qform__status field--full is-error';
        const first = $('input:not([type=hidden]), select, textarea', invalid[0]);
        first?.focus({ preventScroll: true });
        invalid[0].scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
        return;
      }

      // Armar resumen legible
      const fd = new FormData(form);
      const lines = [`*Solicitud de cotización — ${SERVICE_NAMES[svcInput.value]}*`, ''];
      const seen = new Set();
      for (const [k] of fd) {
        if (k === 'servicio' || seen.has(k)) continue;
        seen.add(k);
        const v = fd.getAll(k).map(x => String(x).trim()).filter(Boolean).join(', ');
        if (!v) continue;
        const unit = /lineales/i.test(k) ? ' ml' : /m²|cuadrados/i.test(k) ? ' m²' : '';
        lines.push(`• ${k}: ${v}${unit}`);
      }
      const full = $('input[name="Tipo de diseño"]:checked:not(:disabled)', form);
      if (full?.dataset.includes) lines.splice(3, 0, `• Planos incluidos: ${full.dataset.includes}`);
      if (svcInput.value === 'disenos') lines.push('', 'Nota: si se construye el diseño con KRONOS, el diseño es un obsequio.');
      if (svcInput.value === 'construccion') lines.push('', 'Nota: el diseño es un obsequio de la empresa al construir o remodelar con KRONOS.');
      const text = lines.join('\n');

      if (channel === 'email') {
        const subject = `Cotización ${SERVICE_NAMES[svcInput.value]} — ${fd.get('Nombre')}`;
        location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replace(/\*/g, ''))}`;
      } else {
        window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
      }
      status.textContent = '¡Listo! Abrimos tu ' + (channel === 'email' ? 'correo' : 'WhatsApp') + ' con la solicitud. Solo falta enviarla.';
      status.className = 'qform__status field--full is-ok';
    });

    syncConditional();
  }

  /* =========================================================
     FAQ (acordeón accesible)
     ========================================================= */
  function initFaq() {
    const list = $('#faqList');
    if (!list || !DATA.faq.length) return;
    list.innerHTML = DATA.faq.map((f, i) => `
      <div class="acc">
        <h3><button type="button" class="acc__btn" id="faq-b${i}" aria-expanded="false" aria-controls="faq-p${i}">
          <span>${esc(f.q)}</span><span class="acc__icon" aria-hidden="true"></span>
        </button></h3>
        <div class="acc__panel" id="faq-p${i}" role="region" aria-labelledby="faq-b${i}">
          <div class="acc__inner"><p>${esc(f.a)}</p></div>
        </div>
      </div>`).join('');
    list.addEventListener('click', (e) => {
      const btn = e.target.closest('.acc__btn');
      if (!btn) return;
      const item = btn.closest('.acc');
      const open = !item.classList.contains('is-open');
      $$('.acc', list).forEach(a => { a.classList.remove('is-open'); $('.acc__btn', a).setAttribute('aria-expanded', 'false'); });
      item.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', open);
    });
  }

  /* ---------------- Arranque ---------------- */
  const nav = initNav();
  initScroll(nav);
  initCounters();
  initMagnetic();
  initPortfolio();
  initTeam();
  initModal();
  initTestimonials();
  initQuote();
  initFaq();
  observeReveals();
  const y = $('#year'); if (y) y.textContent = new Date().getFullYear();
  setTimeout(() => document.documentElement.classList.add('is-loaded'), 60);
})();
