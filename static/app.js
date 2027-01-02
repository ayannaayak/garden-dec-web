{
  const $ = id => document.getElementById(id);

  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, all = (s, r = document) => [...r.querySelectorAll(s)], clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), phone = matchMedia('(max-width:760px)');

  // Before and after
  const ba = $('ba-r'), draw = () => ba.parentNode.style.setProperty('--x', ba.value + '%'); if (ba) { ba.addEventListener('input', draw); draw(); }
  // On a touch screen the whole picture is the handle: slide sideways anywhere on it, or tap. Up and down still scrolls the page
  if (ba) { const s = ba, box = s.parentNode; let from = null, on = false; const at = e => { const r = box.getBoundingClientRect(); s.value = clamp((e.clientX - r.left) / r.width) * 100; s.dispatchEvent(new Event('input')); };
    box.addEventListener('pointerdown', e => { from = e.target === s ? null : e; on = false; }); box.addEventListener('pointercancel', () => { from = null; });
    box.addEventListener('pointermove', e => { if (!from) return; const dx = Math.abs(e.clientX - from.clientX), dy = Math.abs(e.clientY - from.clientY); if (!on && dx > 5 && dx > dy) on = true; if (on) at(e); });
    box.addEventListener('pointerup', e => { if (from && (on || Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) < 8)) at(e); from = null; }); }

  // Close the phone menu after a tap
  { const m = document.querySelector('.menu'); m.querySelector('div').addEventListener('click', () => { m.open = false; });
    addEventListener('pointerdown', e => { if (!m.contains(e.target)) m.open = false; }); addEventListener('keydown', e => { if (e.key === 'Escape' && m.open) { m.open = false; m.firstElementChild.focus(); } });
    all('div a', m).forEach((a, n) => a.style.setProperty('--n', n)); }

  // Phones: the bar steps aside while you read down, and comes back as soon as you scroll up
  { const h = document.querySelector('header'), m = document.querySelector('.menu'), small = matchMedia('(max-width:760px),(max-height:500px)'); let last = scrollY;
    addEventListener('scroll', () => { const y = scrollY; if (Math.abs(y - last) < 8) return; h.classList.toggle('away', small.matches && y > last && y > 240 && !m.open); last = y; }, { passive: true }); }

  // Phones: long lists are rows that swipe sideways. A thin bar under each one shows how far along you are
  all('.swipe').forEach(row => { const bar = document.createElement('i'); bar.className = 'bar'; bar.setAttribute('aria-hidden', 'true'); row.after(bar);
    const set = () => { bar.style.setProperty('--w', (row.clientWidth / row.scrollWidth).toFixed(3)); bar.style.setProperty('--x', (row.scrollLeft / row.scrollWidth).toFixed(3)); if (phone.matches) row.tabIndex = 0; else row.removeAttribute('tabindex'); };
    row.addEventListener('scroll', set, { passive: true }); new ResizeObserver(set).observe(row); });

  // Wide menu: one soft highlight slides from link to link under the mouse
  { const nav = document.querySelector('nav'), g = document.createElement('i'); g.className = 'glide'; nav.prepend(g);
    all('nav > a, nav > .has > a').forEach(a => a.addEventListener('pointerenter', () => { if (!nav.classList.contains('on')) { g.style.transition = 'none'; requestAnimationFrame(() => requestAnimationFrame(() => { g.style.transition = ''; })); } nav.style.setProperty('--gx', a.offsetLeft + 'px'); nav.style.setProperty('--gw', a.offsetWidth + 'px'); nav.classList.add('on'); }));
    nav.addEventListener('pointerleave', () => nav.classList.remove('on')); }

  // Silent videos: load only when near the screen, never on their own for people who ask for less motion or less data
  const still = calm || navigator.connection?.saveData;
  document.querySelectorAll('.film').forEach(f => {
    if ('wide' in f.dataset && matchMedia('(max-width:760px),(max-aspect-ratio:11/10),(max-height:500px)').matches) return; // phones and tall screens keep the picture
    const v = f.querySelector('video'), b = f.querySelector('button'), once = f.dataset.play === 'once'; let held = still, done = false;
    const show = () => { const s = !v.paused ? 'pause' : v.ended ? 'again' : 'play'; b.dataset.state = s; b.setAttribute('aria-label', { pause: 'Pause ', again: 'Replay ', play: 'Play ' }[s] + b.dataset.label); };
    const start = () => { if (!v.src) v.src = phone.matches && v.dataset.phone || matchMedia('(max-width:1080px)').matches && v.dataset.mid || v.dataset.src; v.muted = true; v.play().catch(() => {}); };
    v.addEventListener('playing', () => f.classList.add('on'));
    ['play', 'pause', 'ended'].forEach(e => v.addEventListener(e, show));
    v.addEventListener('ended', () => { done = true; }); v.addEventListener('error', () => { f.classList.remove('on'); b.hidden = true; });
    b.addEventListener('click', () => { if (v.paused) { held = false; start(); } else { held = true; v.pause(); } });
    b.hidden = false; show();
    const watch = () => new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!held && !(once && done)) start(); } else if (!v.paused) v.pause(); }, { threshold: once ? .55 : .1 }).observe(f);
    document.readyState === 'complete' ? watch() : addEventListener('load', watch);
  });

  // "Plan my balcony" links tick the matching choice in the form
  document.querySelectorAll('[data-space]').forEach(l => l.addEventListener('click', () => { const o = $('sp-' + l.dataset.space); o.checked = true; o.dispatchEvent(new Event('input', { bubbles: true })); }));

  // Phones: keep the main button in reach between the top picture and the form
  { const bar = document.querySelector('.stick'), seen = new Map(), io = new IntersectionObserver(es => { es.forEach(e => seen.set(e.target, e.isIntersecting)); bar.classList.toggle('up', ![...seen.values()].some(Boolean)); });
    if (bar) [document.querySelector('.hero, .top, .first'), $('process'), $('plan'), document.querySelector('footer')].filter(Boolean).forEach(e => io.observe(e)); }

  // Balcony: a number and its line in the list light up together
  if (document.querySelector('.spots')) { const dots = all('.spots i'), rows = all('.why li'), hot = (n, on) => [dots[n], rows[n]].forEach(e => e.classList.toggle('hot', on));
    [dots, rows].forEach(set => set.forEach((e, n) => { e.addEventListener('pointerenter', () => { rows.forEach((_, m) => hot(m, m === n)); }); e.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse' && !phone.matches) hot(n, false); }); }));
    // on a phone the list is a swipe row: the number on the picture follows the card in view, and tapping a number brings its card
    const row = rows[0].parentNode, follow = () => { if (phone.matches) { const at = Math.round(row.scrollLeft / Math.max(1, row.scrollWidth - row.clientWidth) * (rows.length - 1)); rows.forEach((_, m) => hot(m, m === at)); } };
    row.addEventListener('scroll', follow, { passive: true }); follow(); dots.forEach((d, n) => d.addEventListener('click', () => { if (phone.matches) row.scrollTo({ left: rows[n].offsetLeft - rows[0].offsetLeft, behavior: calm ? 'instant' : 'smooth' }); })); }

  // Menu: underline the part of the page on screen
  { const links = new Map(all('nav a[href^="#"]').map(l => [document.querySelector(l.getAttribute('href')), all(`header a[href="${l.getAttribute('href')}"]:not(.btn)`)])), io = new IntersectionObserver(es => es.forEach(e => links.get(e.target).forEach(l => e.isIntersecting ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current'))), { rootMargin: '-45% 0px -54% 0px' });
    links.forEach((_, s) => io.observe(s)); }

  if (!calm) {
    const root = document.documentElement; root.classList.add('move');

    // Things that arrive when they scroll into view. Anything already on screen, or above it, is left alone.
    all('main h2').forEach(h => { const w = h.textContent.split(' '); h.textContent = ''; w.forEach((t, n) => { const s = document.createElement('span'); s.className = 'wd'; s.textContent = t; s.style.setProperty('--d', n); h.append(s, ' '); }); });
    all('.promises svg *').forEach(e => e.setAttribute('pathLength', 1));
    all('.spots i').forEach((e, n) => e.style.setProperty('--d', n));
    ['#spaces .big', '.room .card', '.note', '.quotes .vow', '.voices figure', '.walk p', '.why li', '#papers .big', '.sheet', '#looks .big', '.looks fieldset', '.strip li', '#plants .split p', '.areas div', '#questions .split > div > p', '#questions tr', '.faq details', '.plan ol li', '#ask', 'footer .in > div', '#places .big', '.first .big', '.split > div > p', '.areas div', '.more li', '.said p'].forEach(sel => { const last = new Map(); all(sel).forEach(e => { const n = last.get(e.parentNode) ?? 0; last.set(e.parentNode, n + 1); e.classList.add('rv'); e.style.setProperty('--d', Math.min(n, 6)); }); });
    const rows = new Map(); // on phones, everything in a swipe row arrives together with the row
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { (rows.get(e.target) || [e.target]).forEach(x => x.classList.add('here')); seen.unobserve(e.target); } }), { rootMargin: '1000000px 0px -10% 0px' }); // the tall top margin also counts whatever a fast scroll jumped over
    all('.rv, main h2, .frame, .pots, .spots, .lights').forEach(e => { const row = phone.matches && e.closest('.swipe'); if (!row) return seen.observe(e); if (!rows.has(row)) { rows.set(row, []); seen.observe(row); } rows.get(row).push(e); });

    // The patio that builds itself: empty, then sketched, then real, then looked after
    const build = $('process'); if (build) { const stage = build.querySelector('.stage'), scene = build.querySelector('.scene'), steps = all('.steps li', build), list = build.querySelector('.steps'), item = all('.item', build), shade = all('.shade', build), snap = build.querySelector('.snap'), tags = all('.tag', build), hero = document.querySelector('.hero'), edges = all('.edge');
    const tick = () => { wait = false; const vh = innerHeight, r = build.getBoundingClientRect();
      if (scrollY < vh * 1.2) hero.style.setProperty('--hx', (scrollY * .06).toFixed(1) + 'px'); // the headline slides in behind the plants
      edges.forEach(e => { const t = e.parentNode.getBoundingClientRect().top; if (Math.abs(t) < vh * 1.5) e.style.setProperty('--py', ((t - vh * .5) * .04).toFixed(1) + 'px'); }); // leaves close to the camera move a touch faster than the page
      if (r.top < vh && r.bottom > 0) { const p = clamp(((parseFloat(getComputedStyle(stage).top) || 0) - r.top) / (r.height - stage.offsetHeight)), cur = p < .13 ? 0 : p < .35 ? 1 : p < .84 ? 2 : 3;
        steps.forEach((s, n) => { s.classList.toggle('on', n <= cur); s.classList.toggle('cur', n === cur); });
        list.style.setProperty('--v', (steps[cur].offsetTop + 4) / (list.offsetHeight - 52));
        snap.classList.toggle('here', cur === 0 && r.top < vh * .5); scene.style.setProperty('--sk', clamp((p - .13) / .15) * 100 + '%'); scene.style.setProperty('--so', p < .8 ? .95 : 0);
        item.forEach((e, n) => { const on = p > .37 + n * .05; e.classList.toggle('here', on); shade[n].classList.toggle('here', on); }); tags.forEach(t => t.classList.toggle('here', cur === 3)); } };
    let wait = false; const ask = () => { if (!wait) { wait = true; requestAnimationFrame(tick); } }; addEventListener('scroll', ask, { passive: true }); addEventListener('resize', ask); tick();

    // First screen: the headline shifts a touch with the mouse, so the plants stand clear of it
    if (matchMedia('(hover: hover)').matches) hero.addEventListener('pointermove', e => { requestAnimationFrame(() => hero.style.setProperty('--mx', ((.5 - e.clientX / innerWidth) * 4).toFixed(1) + 'px')); }); }

    // The slider shows once that it slides
    if (ba) { const s = ba; let mine = false; s.value = 62; draw(); ['pointerdown', 'keydown'].forEach(t => s.parentNode.addEventListener(t, () => { mine = true; }));
      const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); const t0 = performance.now() + 250; const go = t => { if (mine) return; const u = clamp((t - t0) / 2200), k = u < .5 ? 4 * u ** 3 : 1 - (-2 * u + 2) ** 3 / 2; s.value = 62 - 12 * k; draw(); if (u < 1) requestAnimationFrame(go); }; requestAnimationFrame(go); }, { threshold: .55 }); io.observe(s); }

    // The plant beside the form grows as the form is filled in
    if ($('plan')) { const sc = document.querySelector('.plan .scene'), grow = () => { const ok = $('mail').value && $('mail').checkValidity(); sc.style.setProperty('--grow', ok ? 1 : $('who').value.trim() ? .75 : .42); all('.shade', sc)[0].classList.add('here'); all('.shade', sc)[1].classList.toggle('here', !!ok); sc.classList.toggle('sit', !!ok); };
      const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting) return; io.disconnect(); grow(); $('ask').addEventListener('input', grow); }, { threshold: .5 }); io.observe($('plan')); }
  }

  // Contact form
  $('ask')?.addEventListener('submit', async e => {
    e.preventDefault(); const out = $('sent'), mail = $('mail'), form = e.target;
    // With no form service, the form opens an email that is already written
    if (!window.FORM_ENDPOINT && window.CONTACT?.email) {
      const { email, phone } = window.CONTACT, v = k => (form.elements[k]?.value || '').trim();
      const body = ['Hi Patio Fronda,', `I would like a garden plan for this space: ${v('space')}.`, v('message'), v('heard') && `I heard about you from: ${v('heard')}.`, [v('name'), v('email')].filter(Boolean).join('\n')].filter(Boolean).join('\n\n');
      out.textContent = `Your email is ready, so press send. If nothing opened, write to ${email}${phone ? ` or call ${phone}` : ''}.`;
      location.href = `mailto:${email}?subject=${encodeURIComponent('Garden plan request: ' + v('space'))}&body=${encodeURIComponent(body.replace(/\n/g, '\r\n'))}`; return;
    }
    if (!mail.value || !mail.checkValidity()) { out.textContent = 'Add an email address so we can reply.'; mail.focus(); return; }
    if (!window.FORM_ENDPOINT) { out.textContent = 'This form is not available right now, so nothing was sent.'; return; }
    out.textContent = 'Sending…';
    try { const r = await fetch(window.FORM_ENDPOINT, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } }); if (!r.ok) throw 0; form.reset(); out.textContent = 'Sent. We will reply by email.'; }
    catch { out.textContent = 'That did not send. Please try again.'; }
  });
}
