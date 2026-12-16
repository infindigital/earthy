(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const inr = n => '₹' + n.toLocaleString('en-IN');

  /* ---------- DATA (from the live catalogue) ---------- */
  const PRODUCTS = [
    { id: 'berry', name: 'Berry Cocktail Facewash', cat: 'cleanser', label: 'Cleanser', price: 550, was: 650, type: 'pump', tone: 'rose', bg: '#f6dfe0', no: '01' },
    { id: 'breakout', name: 'Breakout Control Facewash', cat: 'cleanser', label: 'Cleanser', price: 550, was: 650, type: 'pump', tone: 'forest', bg: '#dbe5cf', no: '02' },
    { id: 'lipmagic', name: 'Lip Magic — Lip Lightening Cream', cat: 'lip', label: 'Lip care', price: 850, was: 1000, type: 'jar', tone: 'rose', bg: '#f3e1d4', no: '03' },
    { id: 'bluetoner', name: 'Blue Magic Toner', cat: 'treat', label: 'Toner', price: 380, was: 450, type: 'dropper', tone: 'blue', bg: '#dde8ee', no: '04' },
    { id: 'glowup', name: 'Glow Up', cat: 'treat', label: 'Serum', price: 640, was: 750, type: 'dropper', tone: 'sage', bg: '#e2ead2', no: '05' },
    { id: 'trueeyes', name: 'True Eyes', cat: 'treat', label: 'Eye care', price: 720, was: 850, type: 'tube', tone: 'cream', bg: '#eee4cf', no: '06' },
    { id: 'rosy', name: 'Rosy Bloom', cat: 'lip', label: 'Lip care', price: 670, type: 'tube', tone: 'rose', bg: '#f5dcdc', no: '07' },
    { id: 'petal', name: 'Petal Kiss', cat: 'lip', label: 'Lip care', price: 670, type: 'tube', tone: 'clay', bg: '#f1d9c8', no: '08' },
    { id: 'lotuscleanser', name: 'Blue Lotus Glow Renewal Cleanser — 100 g', cat: 'cleanser', label: 'Cleanser', price: 899, type: 'pump', tone: 'blue', bg: '#d9e6ea', no: '09' },
    { id: 'lotuscream', name: 'Blue Lotus Peptide Renewal Cream', cat: 'cream', label: 'Moisturiser', price: 1599, type: 'jar', tone: 'blue', bg: '#e1e9ee', no: '10' },
    { id: 'riceglass', name: 'Rice Glass Instant Polish', cat: 'treat', label: 'Polish', price: 1350, type: 'jar', tone: 'cream', bg: '#efe8d6', no: '11' },
    { id: 'bff', name: 'BFF Barrier Strengthening Cream', cat: 'cream', label: 'Moisturiser', price: 999, type: 'jar', tone: 'sage', bg: '#e3ebd3', no: '12' },
    { id: 'silkbalm', name: 'Silk Barrier Balm', cat: 'cream', label: 'Moisturiser', price: 795, type: 'tube', tone: 'cream', bg: '#ece3cf', no: '13' },
    { id: 'blushduo', name: 'Strawberry Blush & Lip Duo', cat: 'combo', label: 'Combo', price: 699, type: 'stack', tone: 'rose', bg: '#f6dde0', no: '14' },
    { id: 'lotuscombo', name: 'Blue Lotus Combo', cat: 'combo', label: 'Combo', price: 2498, type: 'stack', tone: 'blue', bg: '#dce7ec', no: '15' },
    { id: 'bffcombo', name: 'BFF & Rice Glass Skincare Combo', cat: 'combo', label: 'Combo', price: 2349, type: 'stack', tone: 'sage', bg: '#e4ecd5', no: '16' }
  ];
  const TREAT = [
    ['Skin Treatments', 'Personalised protocols to even tone, reduce acne scars and bring back natural radiance.', '#cfdcbc', 'lotus'],
    ['Medi Facials', 'Clinic-grade facials built around your skin’s real condition — deep clean, actives, calm finish.', '#e8dcc3', 'rice'],
    ['Hydra Facial', 'Cleanse, exfoliate and infuse hydration in one comfortable, zero-downtime session.', '#cfe0e4', 'aloe'],
    ['Acne Treatment', 'Target active breakouts and the marks they leave — gently, and with a plan that lasts.', '#f0d6c8', 'berry'],
    ['Anti Ageing Treatment', 'Peptide and collagen-focused care to firm, smooth and protect over time.', '#dfd6e6', 'peptide'],
    ['Pre-Wedding Skin Treatment', 'A paced, personalised countdown so you arrive glowing, not scrambling.', '#f3dcdc', 'lotus'],
    ['Hair Treatment', 'Scalp-first care for strength, shine and reduced shedding.', '#dfe6cf', 'oat']
  ];

  EarthyBottles.renderAll();

  /* ---------- Build shop ---------- */
  const grid = $('#grid');
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card" data-cat="${p.cat}" data-id="${p.id}">
      <div class="card__img" style="--bg:${p.bg}">
        ${p.was ? `<span class="card__tag">−${Math.round((1 - p.price / p.was) * 100)}%</span>` : ''}
        <div class="card__bottle" data-bottle="${p.type}" data-tone="${p.tone}" data-no="${p.no}" data-name="${p.name.split(/[ —&]/)[0]}"></div>
        <button class="card__add" data-add="${p.id}">Add to bag — ${inr(p.price)}</button>
      </div>
      <div class="card__meta"><div><h3 class="card__name">${p.name}</h3><div class="card__cat">${p.label}</div></div>
      <div class="card__price">${p.was ? `<s>${inr(p.was)}</s>` : ''}${inr(p.price)}</div></div>
    </article>`).join('');
  EarthyBottles.renderAll(grid);

  /* ---------- Cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('earthy-cart') || '{}'); } catch (e) {}
  const cartEl = $('#cart'), scrim = $('#scrim');
  const FREE = 999;
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 2200); };
  function saveCart() { localStorage.setItem('earthy-cart', JSON.stringify(cart)); renderCart(); }
  function renderCart() {
    const rows = Object.entries(cart).filter(([id, q]) => q > 0 && PRODUCTS.find(p => p.id === id));
    const count = rows.reduce((a, [, q]) => a + q, 0);
    const sub = rows.reduce((a, [id, q]) => a + PRODUCTS.find(p => p.id === id).price * q, 0);
    $('#cartCount').textContent = count;
    $('#cartSub').textContent = inr(sub);
    $('#shipBar').style.width = Math.min(100, sub / FREE * 100) + '%';
    $('#shipText').textContent = sub >= FREE ? 'You’ve unlocked free shipping ✦' : `Add ${inr(FREE - sub)} more for free shipping`;
    $('#cartItems').innerHTML = rows.length ? rows.map(([id, q]) => {
      const p = PRODUCTS.find(x => x.id === id);
      return `<div class="ci"><div class="ci__img" style="--bg:${p.bg}" data-bottle="${p.type}" data-tone="${p.tone}" data-no="${p.no}" data-name=""></div>
        <div><h4>${p.name}</h4><small>${inr(p.price)}</small><div class="qty"><button data-q="-1" data-id="${id}" aria-label="Less">−</button><span>${q}</span><button data-q="1" data-id="${id}" aria-label="More">+</button></div></div>
        <button class="ci__rm" data-rm="${id}">Remove</button></div>`;
    }).join('') : '<div class="cart__empty">Your bag is empty.<br>Let’s fix that.</div>';
    EarthyBottles.renderAll($('#cartItems'));
  }
  const openCart = o => { cartEl.classList.toggle('is-on', o); scrim.classList.toggle('is-on', o); window.lenis && (o ? lenis.stop() : lenis.start()); };
  $('#openCart').onclick = () => openCart(true);
  $('#closeCart').onclick = scrim.onclick = () => openCart(false);
  $('#checkout').onclick = () => toast('Checkout connects to your store backend — demo only.');
  document.addEventListener('click', e => {
    const add = e.target.closest('[data-add]');
    if (add) {
      cart[add.dataset.add] = (cart[add.dataset.add] || 0) + 1; saveCart();
      const p = PRODUCTS.find(x => x.id === add.dataset.add);
      toast(p.name + ' added to your bag');
      gsap.fromTo('#cartCount', { scale: 1.8 }, { scale: 1, duration: .7, ease: 'elastic.out(1,.4)' });
    }
    const q = e.target.closest('[data-q]');
    if (q) { cart[q.dataset.id] = Math.max(0, (cart[q.dataset.id] || 0) + +q.dataset.q); saveCart(); }
    const rm = e.target.closest('[data-rm]');
    if (rm) { delete cart[rm.dataset.rm]; saveCart(); }
  });
  renderCart();

  /* ---------- Filters ---------- */
  $('#filters').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    $$('#filters button').forEach(x => x.classList.toggle('is-on', x === b));
    const f = b.dataset.f, cards = $$('.card');
    const state = Flip(cards);
    cards.forEach(c => c.style.display = (f === 'all' || c.dataset.cat === f) ? '' : 'none');
    state();
    ScrollTrigger.refresh();
  });
  // minimal FLIP so cards glide into place
  function Flip(els) {
    const first = els.map(e => e.getBoundingClientRect());
    return () => {
      els.forEach((e, i) => {
        if (e.style.display === 'none') return;
        const l = e.getBoundingClientRect();
        gsap.fromTo(e, { x: first[i].left - l.left, y: first[i].top - l.top, opacity: first[i].width ? 1 : 0, scale: first[i].width ? 1 : .94 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: .8, ease: 'power3.out', overwrite: true });
      });
    };
  }

  /* ---------- Nav / menu ---------- */
  const nav = $('#nav');
  $$('.nav__links a').forEach(a => { a.innerHTML = `<span data-text="${a.textContent}">${a.textContent}</span>`; });
  const burger = $('#burger'), mm = $('#mmenu');
  burger.onclick = () => { burger.classList.toggle('is-on'); mm.classList.toggle('is-on'); };
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-on'); mm.classList.remove('is-on'); }));

  /* ---------- Smooth scroll ---------- */
  gsap.registerPlugin(ScrollTrigger);
  if (!reduce && window.Lenis) {
    window.lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
      const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.6 }); }
    });
  }
  let lastY = 0;
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => {
    const y = s.scroll();
    nav.classList.toggle('is-scrolled', y > 40);
    nav.classList.toggle('is-hidden', y > lastY && y > 400 && !mm.classList.contains('is-on'));
    lastY = y;
  } });

  /* ---------- Text splitting ---------- */
  $$('[data-words]').forEach(el => { el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); });
  $$('[data-split2]').forEach(el => {
    el.innerHTML = el.innerHTML.split(/<br\s*\/?>/).map(l => `<span style="display:block;overflow:hidden;padding-bottom:.1em"><span class="s2" style="display:inline-block">${l}</span></span>`).join('');
  });

  /* ---------- Loader → intro ---------- */
  function intro() {
    document.body.classList.remove('is-loading');
    const tl = gsap.timeline({ defaults: { ease: 'expo.out' } });
    tl.from('.hero__title .ln>span', { yPercent: 115, rotate: 3, duration: 1.5, stagger: .12 })
      .from('.reveal-line', { opacity: 0, y: 14, duration: 1 }, .1)
      .from('.fade-up', { opacity: 0, y: 24, duration: 1.1, stagger: .12 }, .5)
      .from('.hero__bottle', { yPercent: 40, opacity: 0, duration: 1.8, stagger: .15 }, .2)
      .from('.leaf', { scale: 0, rotate: -90, opacity: 0, duration: 1.4, stagger: .1 }, .5)
      .from('.chip', { scale: .6, opacity: 0, duration: 1, stagger: .15, ease: 'back.out(2)' }, 1)
      .from('.nav', { yPercent: -100, duration: 1 }, .6);
  }
  const lt = gsap.timeline({ onComplete: () => {
    gsap.to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut', onComplete: () => $('.loader').remove() });
    setTimeout(intro, 450);
  } });
  const cnt = { v: 0 };
  lt.from('.loader__mark span', { yPercent: 100, opacity: 0, duration: 1, ease: 'expo.out' })
    .from('.loader__mark i', { opacity: 0, y: 10 }, .5)
    .to(cnt, { v: 100, duration: 1.4, ease: 'power2.inOut', onUpdate: () => { $('.loader__count').textContent = Math.round(cnt.v); $('.loader__bar b').style.width = cnt.v + '%'; } }, 0.2);

  /* ---------- Hero parallax ---------- */
  if (!reduce) {
    gsap.to('.hero__bottle:nth-of-type(1)', { y: -14, duration: 3.2, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.hero__bottle--b', { y: -22, rotate: -2, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: .4 });
    gsap.to('.hero__bottle--c', { y: -10, rotate: 2, duration: 3.6, yoyo: true, repeat: -1, ease: 'sine.inOut', delay: .8 });
    gsap.to('.leaf--1', { rotate: -10, y: 16, duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.leaf--2', { rotate: 55, y: -12, duration: 4.4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    gsap.to('.leaf--3', { rotate: -8, y: 20, duration: 6, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    if (fine) {
      const stage = $('#heroStage');
      const mv = (sel, k) => { const x = gsap.quickTo(sel, 'x', { duration: 1.2, ease: 'power3' }), y = gsap.quickTo(sel, 'yPercent', { duration: 1.2, ease: 'power3' }); return (nx, ny) => { x(nx * k); y(ny * k * .25); }; };
      const fns = [['.leaf--1', -50], ['.leaf--2', 70], ['.leaf--3', -30], ['.chip--1', 40], ['.chip--2', -40], ['.hero__glow', 30]].map(([s, k]) => mv(s, k));
      window.addEventListener('pointermove', e => {
        const nx = e.clientX / innerWidth - .5, ny = e.clientY / innerHeight - .5;
        fns.forEach(f => f(nx, ny));
        gsap.to('.orb--a', { x: nx * -80, y: ny * -60, duration: 2 });
        gsap.to('.orb--b', { x: nx * 80, y: ny * 60, duration: 2 });
      });
    }
    gsap.to('.hero__stage', { yPercent: -10, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__copy', { yPercent: 18, opacity: .2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.hero__ring', { scale: 1.25, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  }

  /* ---------- Statement words + counters ---------- */
  gsap.to('.statement__text .w', { opacity: 1, stagger: .06, ease: 'none', scrollTrigger: { trigger: '.statement__text', start: 'top 80%', end: 'bottom 55%', scrub: .6 } });
  $$('[data-count]').forEach(el => {
    const end = +el.dataset.count, o = { v: 0 }, suf = el.dataset.suffix || '+';
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) + suf }) });
  });

  /* ---------- Marquee speeds with scroll ---------- */
  const track = $('.marquee__track');
  if (track && !reduce) ScrollTrigger.create({ trigger: '.marquee', start: 'top bottom', end: 'bottom top', onUpdate: s => { track.style.animationDuration = (38 - Math.min(24, Math.abs(s.getVelocity()) / 220)) + 's'; } });

  /* ---------- Ritual: pinned storytelling ---------- */
  const calls = $$('.call'), steps = $$('.ritual__steps li');
  const setStep = i => { calls.forEach((c, k) => c.classList.toggle('is-on', k <= i)); steps.forEach((s, k) => s.classList.toggle('is-on', k === i)); };
  setStep(0);
  const rt = gsap.timeline({ scrollTrigger: { trigger: '.ritual', start: 'top top', end: '+=240%', pin: '.ritual__pin', scrub: .6, anticipatePin: 1,
    onUpdate: s => setStep(Math.min(3, Math.floor(s.progress * 4.2))) } });
  rt.fromTo('.ritual__bottle', { rotate: -8, yPercent: 8 }, { rotate: 6, yPercent: -6, duration: 4, ease: 'none' }, 0)
    .fromTo('.ritual__ring', { scale: .7 }, { scale: 1.1, duration: 4, ease: 'none' }, 0)
    .fromTo('.ritual__bg', { xPercent: 20 }, { xPercent: -20, duration: 4, ease: 'none' }, 0);

  /* ---------- Section reveals ---------- */
  $$('[data-split2]').forEach(el => gsap.from($$('.s2', el), { yPercent: 110, duration: 1.3, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 85%' } }));
  ScrollTrigger.batch('.card', { start: 'top 92%', onEnter: b => gsap.from(b, { y: 70, opacity: 0, duration: 1.1, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }) });
  gsap.from('.lab__ring', { rotate: -120, scale: .6, opacity: 0, duration: 1.8, ease: 'expo.out', scrollTrigger: { trigger: '.lab', start: 'top 70%' } });
  gsap.from('.lab__inner h2, .lab__p, .lab .eyebrow', { y: 40, opacity: 0, duration: 1.2, stagger: .12, ease: 'power3.out', scrollTrigger: { trigger: '.lab', start: 'top 65%' } });
  gsap.from('.tlist li', { y: 30, opacity: 0, stagger: .07, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.tlist', start: 'top 85%' } });
  gsap.from('.loc', { y: 50, opacity: 0, stagger: .12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.locs', start: 'top 90%' } });
  gsap.from('.foot__word', { yPercent: 60, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.foot', start: 'top 90%' } });

  /* ---------- Ingredients: horizontal scroll ---------- */
  $$('.icard__art').forEach(a => { a.innerHTML = EarthyArt[a.dataset.art]; });
  $$('.icard').forEach(c => ScrollTrigger.create({ trigger: c, start: 'left 90%', horizontal: false, once: true, onEnter: () => c.classList.add('is-drawn') }));
  const itrack = $('#ingTrack');
  ScrollTrigger.matchMedia && 0;
  const mmq = gsap.matchMedia();
  mmq.add('(min-width:1px)', () => {
    const dist = () => Math.max(0, itrack.scrollWidth - (innerWidth - itrack.getBoundingClientRect().left + scrollX) + 40);
    gsap.to(itrack, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.ing__pin', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .6, invalidateOnRefresh: true,
      onEnter: () => $$('.icard').forEach(c => c.classList.add('is-drawn')) } });
  });

  /* ---------- Clinic list ---------- */
  const tl2 = $$('#tlist li');
  function showT(i) {
    tl2.forEach((l, k) => l.classList.toggle('is-on', k === i));
    const [t, d, bg, art] = TREAT[i];
    const v = $('#tview');
    gsap.fromTo(['#ttitle', '#tdesc'], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .08, ease: 'power3.out' });
    $('#ttitle').textContent = t; $('#tdesc').textContent = d;
    $('#tart').style.setProperty('--bg', bg); $('#tart').innerHTML = EarthyArt[art];
    gsap.fromTo('#tart svg', { rotate: -12, scale: .85, opacity: 0 }, { rotate: 0, scale: 1, opacity: .8, duration: 1, ease: 'expo.out' });
  }
  tl2.forEach((l, i) => { l.addEventListener('mouseenter', () => showT(i)); l.addEventListener('click', () => showT(i)); });
  showT(0);

  /* ---------- Testimonials ---------- */
  const qs = $$('#vslider blockquote'), dots = $$('#vdots button');
  let cur = 0, timer;
  function go(i) {
    cur = (i + qs.length) % qs.length;
    qs.forEach((q, k) => q.classList.toggle('is-on', k === cur));
    dots.forEach((d, k) => { d.classList.remove('is-on'); void d.offsetWidth; d.classList.toggle('is-on', k === cur); });
    clearTimeout(timer); timer = setTimeout(() => go(cur + 1), 6000);
  }
  dots.forEach((d, i) => d.onclick = () => go(i));
  go(0);

  /* ---------- Newsletter ---------- */
  $('#news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Welcome to the Earthy list ✦'); });

  /* ---------- Cursor + magnetic buttons ---------- */
  if (fine && !reduce) {
    const cur = $('.cursor'), cx = gsap.quickTo(cur, 'x', { duration: .35, ease: 'power3' }), cy = gsap.quickTo(cur, 'y', { duration: .35, ease: 'power3' });
    window.addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); });
    document.addEventListener('pointerover', e => cur.classList.toggle('is-hover', !!e.target.closest('a,button,.card,.tlist li,.icard')));
    $$('.magnetic').forEach(b => {
      const x = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .28); y((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  }
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
