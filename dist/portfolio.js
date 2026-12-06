/* ============================================================
   SANDESH JOSHI — portfolio.js
   Progressive enhancement only: every feature degrades safely.
   No dependencies. Respects prefers-reduced-motion.
   ============================================================ */
(() => {
  'use strict';
  document.documentElement.classList.add('js');
  const $  = (s, c) => (c || document).querySelector(s);
  const $$ = (s, c) => Array.from((c || document).querySelectorAll(s));
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;
  const desktop = () => window.innerWidth > 940;

  /* ---------- footer year ---------- */
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ---------- loading curtain (session-once, self-hiding) ---------- */
  const loader = $('#loader');
  if (loader) {
    try {
      if (sessionStorage.getItem('sj-seen')) {
        loader.classList.add('done');
      } else {
        const count = $('.loader-count', loader);
        const t0 = performance.now();
        const tick = () => {
          const p = Math.min(100, Math.round(((performance.now() - t0) / 850) * 100));
          if (count) count.textContent = 'SANDESH JOSHI — LOADING ' + p;
          if (p < 100) requestAnimationFrame(tick);
        };
        if (!reduced) requestAnimationFrame(tick);
        setTimeout(() => {
          loader.classList.add('done');
          try { sessionStorage.setItem('sj-seen', '1'); } catch (e) {}
        }, 980);
      }
    } catch (e) { loader.classList.add('done'); }
  }

  /* ---------- reading progress + topbar state ---------- */
  const bar = $('#progress');
  const topbar = $('#topbar');
  let ticking = false;
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - innerHeight;
      if (bar) bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + '%';
      if (topbar) topbar.classList.toggle('scrolled', scrollY > 8);
      ticking = false;
    });
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */
  const burger = $('#burger');
  const drawer = $('#drawer');
  const setDrawer = (open) => {
    if (!burger || !drawer) return;
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.classList.toggle('open', open);
    document.body.classList.toggle('locked', open);
  };
  if (burger && drawer) {
    burger.addEventListener('click', () => setDrawer(burger.getAttribute('aria-expanded') !== 'true'));
    $$('a', drawer).forEach(a => a.addEventListener('click', () => setDrawer(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape') setDrawer(false); });
  }

  /* ---------- scrollspy ---------- */
  const navLinks = $$('.topnav a').filter(a => (a.getAttribute('href') || '').startsWith('/#'));
  const sections = navLinks.map(a => document.querySelector((a.getAttribute('href') || '').slice(1) ? '#' + (a.getAttribute('href') || '').split('#')[1] : '')).filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        navLinks.forEach(a => {
          const active = a.getAttribute('href') === '#' + en.target.id || a.getAttribute('href') === '/#' + en.target.id;
          a.classList.toggle('active', active);
          if (active) a.setAttribute('aria-current', 'location'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-30% 0px -62% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ---------- reveal on scroll ---------- */
  const revs = $$('.rev, .rev-img');
  if (reduced || !('IntersectionObserver' in window)) {
    revs.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revs.forEach(el => io.observe(el));
  }

  /* ---------- stat counters ---------- */
  const counters = $$('[data-count]');
  if (counters.length) {
    const setFinal = el => { el.textContent = el.dataset.count; };
    if (reduced || !('IntersectionObserver' in window)) {
      counters.forEach(setFinal);
    } else {
      const cio = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          cio.unobserve(en.target);
          const el = en.target, target = parseInt(el.dataset.count, 10) || 0, t0 = performance.now();
          const dur = 900;
          el.textContent = '0';
          const step = now => {
            const p = Math.min(1, (now - t0) / dur);
            el.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      counters.forEach(el => cio.observe(el));
    }
  }

  /* ---------- Ajman clock ---------- */
  const clock = $('#clock');
  if (clock) {
    const update = () => {
      try {
        clock.textContent = 'AJMAN, UAE — ' + new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Dubai'
        }).format(new Date());
      } catch (e) { clock.textContent = 'AJMAN, UAE'; }
    };
    update(); setInterval(update, 30000);
  }

  /* ---------- custom cursor + magnetic buttons (desktop, fine pointer) ---------- */
  if (finePointer && !reduced && desktop()) {
    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot'; ring.className = 'cursor-ring';
    dot.setAttribute('aria-hidden', 'true'); ring.setAttribute('aria-hidden', 'true');
    document.body.append(dot, ring);
    let mx = -100, my = -100, rx = -100, ry = -100;
    addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
    (function loop() {
      rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16;
      dot.style.transform = `translate(${mx}px,${my}px) translate(-50%,-50%)`;
      ring.style.transform = `translate(${rx}px,${ry}px) translate(-50%,-50%)`;
      requestAnimationFrame(loop);
    })();
    const hot = e => {
      const t = e.target.closest('a, button, [data-magnetic]');
      ring.classList.toggle('hot', !!t);
    };
    addEventListener('mouseover', hot, { passive: true });

    $$('a.btn, .cv-chip').forEach(el => {
      el.addEventListener('mousemove', e => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) / r.width;
        const dy = (e.clientY - (r.top + r.height / 2)) / r.height;
        el.style.transform = `translate(${dx * 5}px, ${dy * 5}px)`;
      });
      el.addEventListener('mouseleave', () => { el.style.transform = ''; });
    });
  }

  /* ---------- hero portrait parallax ---------- */
  const heroPlate = $('.plate');
  if (heroPlate && finePointer && !reduced) {
    addEventListener('scroll', () => {
      if (!desktop()) { heroPlate.style.transform = ''; return; }
      const y = scrollY;
      if (y < innerHeight * 1.2) heroPlate.style.transform = `translateY(${Math.min(0, -y * 0.05)}px)`;
    }, { passive: true });
  }

  /* ---------- project filters ---------- */
  const chips = $$('.chip[data-filter]');
  const cases = $$('#case-list > [data-cat]');
  const countLabel = $('#filter-count');
  const labels = { all: 'ALL TRACKS', ai: 'AI & MACHINE LEARNING', software: 'SOFTWARE & BACKEND', iot: 'IoT & EMBEDDED' };
  const applyFilter = (key, scrollToList) => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === key)));
    let shown = 0;
    cases.forEach(el => {
      const match = key === 'all' || (el.dataset.cat || '').split(/\s+/).includes(key);
      el.hidden = !match;
      if (match) shown++;
    });
    if (countLabel) {
      const total = cases.length;
      countLabel.textContent = (key === 'all')
        ? (total === shown ? 'SHOWING ' + total + ' / ' + total : shown + ' FLAGSHIPS')
        : labels[key] + ' — ' + shown + (total === shown ? '' : ' OF ' + total);
    }
    if (scrollToList) {
      const anchor = $('#work') || $('.work-hero');
      if (anchor) anchor.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
    }
  };
  if (chips.length && cases.length) {
    chips.forEach(c => c.addEventListener('click', () => {
      applyFilter(c.dataset.filter, false);
      try { history.replaceState(null, '', '#' + c.dataset.filter); } catch (e) {}
    }));
    const initial = (location.hash || '').replace('#', '');
    if (['all', 'ai', 'software', 'iot'].includes(initial)) applyFilter(initial, false);
  }

  /* ---------- deep links to case studies ---------- */
  const slug = (location.hash || '').replace('#', '');
  if (slug) {
    const target = document.getElementById(slug);
    if (target && target.matches('[data-cat]')) {
      const chip = chips.length ? chips[0] : null;
      if (chip) applyFilter('all', false);
      target.setAttribute('tabindex', '-1');
      setTimeout(() => {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
        target.classList.add('flash');
        setTimeout(() => target.classList.remove('flash'), 2200);
        target.focus({ preventScroll: true });
      }, 350);
    }
  }
})();
