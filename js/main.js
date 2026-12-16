(function () {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover:hover) and (pointer:fine)').matches;
  const inr = n => '₹' + n.toLocaleString('en-IN');
  const img = k => `assets/img/${k}.webp`;

  /* ---------- Catalogue (from earthybyellenza.com) ---------- */
  const PRODUCTS = [
    { id: 'berry', name: 'Berry Cocktail Facewash', cat: 'cleanser', label: 'Cleanser', price: 550, was: 650 },
    { id: 'breakout', name: 'Breakout Control Facewash', cat: 'cleanser', label: 'Cleanser', price: 550, was: 650 },
    { id: 'lipmagic', name: 'Lip Magic — Lip Lightening Cream', cat: 'lip', label: 'Lip care', price: 850, was: 1000 },
    { id: 'bluetoner', name: 'Blue Magic Toner', cat: 'treat', label: 'Toner', price: 380, was: 450 },
    { id: 'glowup', name: 'Glow Up', cat: 'treat', label: 'Serum', price: 640, was: 750 },
    { id: 'trueeyes', name: 'True Eyes', cat: 'treat', label: 'Eye care', price: 720, was: 850 },
    { id: 'rosy', name: 'Rosy Bloom', cat: 'lip', label: 'Lip & cheek tint', price: 670 },
    { id: 'petal', name: 'Petal Kiss', cat: 'lip', label: 'Lip & cheek tint', price: 670 },
    { id: 'lotuscombo', name: 'Blue Lotus Combo', cat: 'combo', label: 'Combo', price: 2498 },
    { id: 'bffcombo', name: 'BFF & Rice Glass Skincare Combo', cat: 'combo', label: 'Combo', price: 2349 },
    { id: 'lotuscleanser', name: 'Blue Lotus Glow Renewal Cleanser — 100 g', cat: 'cleanser', label: 'Cleanser', price: 899 },
    { id: 'lotuscream', name: 'Blue Lotus Peptide Renewal Cream', cat: 'cream', label: 'Moisturiser', price: 1599 },
    { id: 'riceglass', name: 'Rice Glass Instant Polish', cat: 'treat', label: 'Polish', price: 1350 },
    { id: 'bff', name: 'BFF Barrier Strengthening Cream', cat: 'cream', label: 'Moisturiser', price: 999 },
    { id: 'blushduo', name: 'Strawberry Blush & Lip Duo', cat: 'combo', label: 'Combo', price: 699 },
    { id: 'silkbalm', name: 'Silk Barrier Balm', cat: 'cream', label: 'Moisturiser', price: 795 }
  ];
  const TREAT = [
    ['Skin Treatments', 'Personalised protocols to even tone, reduce acne scars and bring back natural radiance.'],
    ['Medi Facials', 'Clinic-grade facials built around your skin’s real condition.'],
    ['Hydra Facial', 'Cleanse, exfoliate and infuse hydration in one comfortable session.'],
    ['Acne Treatment', 'Target active breakouts and the marks they leave behind.'],
    ['Anti Ageing Treatment', 'Firm, smooth and protect your skin over time.'],
    ['Pre-Wedding Skin Treatment', 'A paced, personalised plan so you arrive glowing.'],
    ['Hair Treatment', 'Scalp-first care for strength, shine and healthier hair.']
  ];
  const HERO = [['Blue Lotus Peptide Renewal Cream', '₹1,599'], ['Rice Glass Instant Polish', '₹1,350'], ['Silk Barrier Balm', '₹795']];
  const ANAT = [
    ['Peptide<br>support', 'A cream that keeps skin soft, bouncy and visibly renewed — without feeling heavy.', ['Peptide-led renewal', 'Calms the look of redness', 'Light, daily hydration', 'Soft, balanced finish']],
    ['Calm<br>cleanse', 'A gel-cream cleanser that lifts the day away and leaves skin fresh, never tight.', ['Gentle daily cleanse', 'Fresh, non-stripping feel', 'Blue lotus extract', 'Prep for treatment steps']],
    ['Barrier<br>recovery', 'Strengthens the skin barrier so moisture stays in and irritation stays out.', ['Barrier-strengthening', 'Locks in moisture', 'Comfort for sensitive skin', 'Cushiony, calm finish']],
    ['Glass<br>polish', 'A 15-minute ritual for smoother, softer, glassier-looking skin.', ['Instant polish', 'Smooths rough texture', '15-minute ritual', 'Luminous, even finish']]
  ];

  /* ---------- Shop ---------- */
  const grid = $('#grid');
  grid.innerHTML = PRODUCTS.map(p => `
    <article class="card" data-cat="${p.cat}" data-id="${p.id}">
      <div class="card__img">
        ${p.was ? `<span class="card__tag">−${Math.round((1 - p.price / p.was) * 100)}%</span>` : ''}
        <img src="${img(p.id)}" alt="${p.name}" loading="lazy" width="500" height="600">
        <button class="card__add" data-add="${p.id}">Add to bag — ${inr(p.price)}</button>
      </div>
      <div class="card__meta"><div><h3 class="card__name">${p.name}</h3><div class="card__cat">${p.label}</div></div>
      <div class="card__price">${p.was ? `<s>${inr(p.was)}</s>` : ''}${inr(p.price)}</div></div>
    </article>`).join('');

  /* ---------- Cart ---------- */
  let cart = {};
  try { cart = JSON.parse(localStorage.getItem('earthy-cart') || '{}'); } catch (e) {}
  const cartEl = $('#cart'), scrim = $('#scrim');
  const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('is-on'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('is-on'), 2200); };
  function save() { try { localStorage.setItem('earthy-cart', JSON.stringify(cart)); } catch (e) {} renderCart(); }
  function renderCart() {
    const rows = Object.entries(cart).filter(([id, q]) => q > 0 && PRODUCTS.find(p => p.id === id));
    $('#cartCount').textContent = rows.reduce((a, [, q]) => a + q, 0);
    $('#cartSub').textContent = inr(rows.reduce((a, [id, q]) => a + PRODUCTS.find(p => p.id === id).price * q, 0));
    $('#cartItems').innerHTML = rows.length ? rows.map(([id, q]) => { const p = PRODUCTS.find(x => x.id === id);
      return `<div class="ci"><img src="${img(id)}" alt=""><div><h4>${p.name}</h4><small>${inr(p.price)}</small><div class="qty"><button data-q="-1" data-id="${id}" aria-label="Less">−</button><span>${q}</span><button data-q="1" data-id="${id}" aria-label="More">+</button></div></div><button class="ci__rm" data-rm="${id}">Remove</button></div>`; }).join('')
      : '<div class="cart__empty">Your bag is empty.</div>';
  }
  const openCart = o => { cartEl.classList.toggle('is-on', o); scrim.classList.toggle('is-on', o); window.lenis && (o ? lenis.stop() : lenis.start()); };
  $('#openCart').onclick = () => openCart(true);
  $('#closeCart').onclick = scrim.onclick = () => openCart(false);
  $('#checkout').onclick = () => toast('Checkout will connect to your store — demo only.');
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-add]');
    if (a) { cart[a.dataset.add] = (cart[a.dataset.add] || 0) + 1; save(); toast(PRODUCTS.find(p => p.id === a.dataset.add).name + ' added'); gsap.fromTo('#cartCount', { scale: 1.8 }, { scale: 1, duration: .7, ease: 'elastic.out(1,.4)' }); }
    const q = e.target.closest('[data-q]'); if (q) { cart[q.dataset.id] = Math.max(0, (cart[q.dataset.id] || 0) + +q.dataset.q); save(); }
    const r = e.target.closest('[data-rm]'); if (r) { delete cart[r.dataset.rm]; save(); }
  });
  renderCart();

  /* filters with FLIP */
  const CONCERN = {
    acne: ['breakout', 'berry', 'bluetoner', 'lotuscleanser'],
    darkspots: ['glowup', 'riceglass', 'lipmagic', 'trueeyes', 'lotuscleanser'],
    dry: ['bff', 'silkbalm', 'lotuscream', 'lotuscombo', 'bffcombo'],
    dullness: ['glowup', 'riceglass', 'berry', 'lotuscream', 'bluetoner'],
    oily: ['breakout', 'berry', 'bluetoner', 'lotuscleanser'],
    normal: ['lotuscombo', 'bluetoner', 'lotuscream', 'berry', 'rosy', 'petal']
  };
  let fCat = 'all', fCon = '';
  function applyFilter() {
    $$('#filters button').forEach(x => x.classList.toggle('is-on', x.dataset.f === fCat));
    $$('#concernBar [data-c]').forEach(x => { if (x.dataset.c) x.classList.toggle('is-on', x.dataset.c === fCon); else x.hidden = !fCon; });
    const cards = $$('.card'), first = cards.map(c => c.getBoundingClientRect());
    cards.forEach(c => c.style.display = ((fCat === 'all' || c.dataset.cat === fCat) && (!fCon || CONCERN[fCon].includes(c.dataset.id))) ? '' : 'none');
    cards.forEach((c, i) => { if (c.style.display === 'none') return; const l = c.getBoundingClientRect();
      gsap.fromTo(c, { x: first[i].left - l.left, y: first[i].top - l.top, opacity: first[i].width ? 1 : 0, scale: first[i].width ? 1 : .94 }, { x: 0, y: 0, opacity: 1, scale: 1, duration: .8, ease: 'power3.out', overwrite: true }); });
    ScrollTrigger.refresh();
  }
  function setFilter(f) { fCat = f; applyFilter(); }
  $('#filters').addEventListener('click', e => { const b = e.target.closest('button'); if (b) setFilter(b.dataset.f); });
  $('#concernBar').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; fCon = (b.dataset.c === fCon) ? '' : b.dataset.c; applyFilter(); });
  $$('.cat').forEach(c => c.addEventListener('click', () => setTimeout(() => setFilter(c.dataset.go), 900)));

  /* nav */
  const burger = $('#burger'), mm = $('#mmenu');
  burger.onclick = () => { burger.classList.toggle('is-on'); mm.classList.toggle('is-on'); };
  $$('#mmenu a').forEach(a => a.addEventListener('click', () => { burger.classList.remove('is-on'); mm.classList.remove('is-on'); }));

  /* ---------- Scroll engine ---------- */
  gsap.registerPlugin(ScrollTrigger);
  if (!reduce && window.Lenis) {
    window.lenis = new Lenis({ lerp: .09 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', e => { const a = e.target.closest('a[href^="#"]'); if (!a || a.getAttribute('href') === '#') return;
      const t = $(a.getAttribute('href')); if (t) { e.preventDefault(); lenis.scrollTo(t, { duration: 1.6 }); } });
  }
  const nav = $('#nav'); let lastY = 0;
  let hidden = false, ready = false; setTimeout(() => ready = true, 4500);
  ScrollTrigger.create({ start: 0, end: 'max', onUpdate: s => { const y = s.scroll(); if (!ready) return; const h = y > lastY + 2 && y > 500 && !mm.classList.contains('is-on'); if (h !== hidden && Math.abs(y - lastY) > 2) { hidden = h; gsap.to(nav, { yPercent: h ? -140 : 0, duration: .6, ease: 'power3.out', overwrite: true }); } lastY = y; } });

  /* text splitting */
  $$('[data-words]').forEach(el => { el.innerHTML = el.textContent.trim().split(/\s+/).map(w => `<span class="w">${w}</span>`).join(' '); });
  $$('[data-split2]').forEach(el => { el.innerHTML = el.innerHTML.split(/<br\s*\/?>/).map(l => `<span style="display:block;overflow:hidden;padding-bottom:.08em"><span class="s2" style="display:inline-block">${l}</span></span>`).join(''); });

  /* ---------- Loader → intro ---------- */
  function intro() {
    document.body.classList.remove('is-loading');
    gsap.timeline({ defaults: { ease: 'expo.out' } })
      .from('.hero__type .row>span', { yPercent: 110, duration: 1.6, stagger: .12 })
      .from('.hp.is-on', { yPercent: 18, opacity: 0, duration: 1.6, clearProps: 'opacity,transform' }, .2)
      .from('.hero__dots', { scale: .6, opacity: 0, duration: 2 }, 0)
      .from('.meta, .hero__pill, .hero__count, .hero__scroll', { opacity: 0, y: 14, duration: 1.2, stagger: .08 }, .7)
      .from('.nav', { yPercent: -140, duration: 1 }, .5);
  }
  const cnt = { v: 0 };
  gsap.timeline({ onComplete: () => { gsap.to('.loader', { yPercent: -100, duration: 1.1, ease: 'expo.inOut', onComplete: () => $('.loader').remove() }); setTimeout(intro, 450); } })
    .from('.loader__logo', { scale: .4, opacity: 0, rotate: -90, duration: 1, ease: 'expo.out' })
    .from('.loader__word span', { yPercent: 110, duration: 1, ease: 'expo.out' }, .2)
    .to(cnt, { v: 100, duration: 1.3, ease: 'power2.inOut', onUpdate: () => { $('.loader__count').innerHTML = `<b style="font-weight:600">${Math.round(cnt.v)}</b>%`; } }, .1);

  /* ---------- HERO: pinned, product swaps as you scroll ---------- */
  const hps = $$('.hp'), rows = $$('.hero__type .row');
  function setHero(i) {
    hps.forEach((h, k) => h.classList.toggle('is-on', k === i));
    rows.forEach((r, k) => r.classList.toggle('is-lit', (k + i) % 2 === 0));
    $('#hpName').textContent = HERO[i][0]; $('#hpPrice').textContent = HERO[i][1]; $('#hpNo').textContent = '0' + (i + 1);
  }
  ScrollTrigger.create({ trigger: '.hero', start: 'top top', end: '+=260%', pin: '.hero__pin', scrub: true, anticipatePin: 1,
    onUpdate: s => setHero(Math.min(2, Math.floor(s.progress * 3))) });
  if (!reduce) {
    gsap.to('.hero__light', { x: -90, y: -40, duration: 7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
    if (fine) {
      const qx = gsap.quickTo('.hero__photos', 'x', { duration: 1.2, ease: 'power3' }), qy = gsap.quickTo('.hero__type', 'x', { duration: 1.4, ease: 'power3' }), qd = gsap.quickTo('.hero__dots', 'x', { duration: 1.6, ease: 'power3' });
      addEventListener('pointermove', e => { const nx = e.clientX / innerWidth - .5; qx(nx * 24); qy(nx * -34); qd(nx * 50); });
    }
  }

  /* statement */
  gsap.to('.statement__text .w', { opacity: 1, stagger: .05, ease: 'none', scrollTrigger: { trigger: '.statement__text', start: 'top 80%', end: 'bottom 55%', scrub: .6 } });
  $$('[data-count]').forEach(el => { const end = +el.dataset.count, o = { v: 0 }, suf = el.dataset.suffix ?? '+';
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () => gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => el.textContent = Math.round(o.v) + suf }) }); });

  /* ---------- SIGNATURE: Blue Lotus showcase ---------- */
  const sigLi = $$('#sigList li'), sigImg = $$('.sig__img');
  let sigCur = 'lotuscleanser';
  function sigShow(k) {
    if (k === sigCur) return;
    const out = sigImg.find(i => i.dataset.k === sigCur), inn = sigImg.find(i => i.dataset.k === k);
    sigCur = k;
    sigLi.forEach(l => l.classList.toggle('is-on', l.dataset.k === k));
    gsap.to(out, { opacity: 0, y: 40, scale: .92, duration: .45, ease: 'power2.in', onComplete: () => { out.style.visibility = 'hidden'; } });
    gsap.fromTo(inn, { opacity: 0, y: -50, scale: 1.06, rotate: -6, visibility: 'visible' }, { opacity: 1, y: 0, scale: 1, rotate: 0, duration: 1, ease: 'expo.out', delay: .25 });
  }
  sigLi.forEach(l => { l.addEventListener('mouseenter', () => sigShow(l.dataset.k)); l.addEventListener('click', e => { if (!e.target.closest('button')) sigShow(l.dataset.k); }); });
  gsap.to('.sig__leaf--a', { y: -22, rotate: -12, duration: 4, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.to('.sig__leaf--b', { y: 20, rotate: 158, duration: 5, yoyo: true, repeat: -1, ease: 'sine.inOut' });
  gsap.fromTo('.sig__photo', { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: '.sig', start: 'top bottom', end: 'bottom top', scrub: true } });
  gsap.from('.sig__arch', { clipPath: 'inset(100% 0 0 0 round 999px 999px 28px 28px)', duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.sig__stage', start: 'top 80%' } });
  gsap.from('.sig__list li', { y: 40, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.sig__list', start: 'top 85%' } });

  /* ---------- CATEGORIES ---------- */
  $$('[data-cnt]').forEach(el => { const n = PRODUCTS.filter(p => p.cat === el.dataset.cnt).length; el.textContent = n + ' products'; });
  if (matchMedia('(hover:hover)').matches) $$('.cat').forEach(cat => {
    const sp = document.createElement('i'); sp.className = 'spot'; cat.appendChild(sp);
    const imgs = $$('.cat__imgs img', cat), qs = imgs.map((im, i) => ({ d: 14 + i * 9, x: gsap.quickTo(im, 'x', { duration: .8, ease: 'power3' }), y: gsap.quickTo(im, 'y', { duration: .8, ease: 'power3' }), r: gsap.quickTo(im, 'rotate', { duration: .9, ease: 'power3' }) }));
    cat.addEventListener('pointermove', e => { const r = cat.getBoundingClientRect(), nx = (e.clientX - r.left) / r.width - .5, ny = (e.clientY - r.top) / r.height - .5; cat.style.setProperty('--mx', (nx + .5) * 100 + '%'); cat.style.setProperty('--my', (ny + .5) * 100 + '%'); qs.forEach((q, i) => { q.x(-nx * q.d * 1.6); q.y(-ny * q.d - 8); q.r(nx * (i % 2 ? -7 : 7)); }); });
    cat.addEventListener('pointerleave', () => qs.forEach(q => { q.x(0); q.y(0); q.r(0); }));
  });
  gsap.from('.cat', { y: 80, opacity: 0, scale: .96, stagger: .1, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.cats__grid', start: 'top 82%' } });
  gsap.from('.cat__imgs img', { yPercent: 30, opacity: 0, stagger: .06, duration: 1.2, ease: 'expo.out', clearProps: 'transform,opacity', scrollTrigger: { trigger: '.cats__grid', start: 'top 78%' } });

  /* ---------- ROOTED: circular reveal ---------- */
  const rv = $('#rReveal');
  gsap.timeline({ scrollTrigger: { trigger: '.rooted', start: 'top top', end: '+=260%', pin: '.rooted__pin', scrub: .7, anticipatePin: 1 } })
    .to(rv, { clipPath: 'circle(150% at 78% 62%)', ease: 'power2.inOut', duration: 3 }, 0)
    .fromTo('.rooted__prod', { yPercent: 40, rotate: 8 }, { yPercent: 0, rotate: -4, ease: 'power2.out', duration: 3 }, .6)
    .fromTo('.rooted__leaf', { xPercent: 60 }, { xPercent: 0, ease: 'power2.out', duration: 2.4 }, 1)
    .to('.rlist li', { opacity: 1, y: 0, stagger: .25, duration: .8 }, 2.4)
    .set({}, {}, 4.2);
  gsap.set('.rlist li', { y: 20 });

  /* reveals */
  $$('[data-split2]').forEach(el => gsap.from($$('.s2', el), { yPercent: 110, duration: 1.3, stagger: .1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 88%' } }));
  ScrollTrigger.batch('.card', { start: 'top 94%', onEnter: b => gsap.from(b, { y: 70, opacity: 0, duration: 1.1, stagger: .08, ease: 'power3.out', clearProps: 'transform,opacity' }) });
  gsap.from('.pillars li', { y: 40, opacity: 0, stagger: .12, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.pillars', start: 'top 85%' } });
  gsap.from('.badge', { rotate: -120, scale: .5, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.badge', start: 'top 90%' } });
  gsap.from('.lab__l > *:not(.badge)', { y: 40, opacity: 0, stagger: .1, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.lab', start: 'top 70%' } });
  gsap.from('.tlist li', { y: 30, opacity: 0, stagger: .07, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '.tlist', start: 'top 88%' } });
  gsap.from('.loc', { y: 50, opacity: 0, stagger: .12, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: '.locs', start: 'top 92%' } });
  gsap.from('.foot__word', { yPercent: 60, opacity: 0, duration: 1.6, ease: 'expo.out', scrollTrigger: { trigger: '.foot', start: 'top 92%' } });

  /* clinic */
  const tl = $$('#tlist li');
  function showT(i) { tl.forEach((l, k) => l.classList.toggle('is-on', k === i));
    gsap.fromTo(['#ttitle', '#tdesc', '#tno'], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: .7, stagger: .07, ease: 'power3.out' });
    $('#ttitle').textContent = TREAT[i][0]; $('#tdesc').textContent = TREAT[i][1]; $('#tno').textContent = String(i + 1).padStart(2, '0'); }
  tl.forEach((l, i) => { l.addEventListener('mouseenter', () => showT(i)); l.addEventListener('click', () => showT(i)); });
  showT(0);

  $('#news').addEventListener('submit', e => { e.preventDefault(); e.target.reset(); toast('Thank you — you’re on the list.'); });

  /* cursor + magnetic */
  if (fine && !reduce) {
    const c = $('.cursor'), cx = gsap.quickTo(c, 'x', { duration: .35, ease: 'power3' }), cy = gsap.quickTo(c, 'y', { duration: .35, ease: 'power3' });
    addEventListener('pointermove', e => { cx(e.clientX); cy(e.clientY); });
    document.addEventListener('pointerover', e => c.classList.toggle('is-hover', !!e.target.closest('a,button,.card,.tlist li,.ccard')));
    $$('.magnetic').forEach(b => { const x = gsap.quickTo(b, 'x', { duration: .6, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: .6, ease: 'power3' });
      b.addEventListener('pointermove', e => { const r = b.getBoundingClientRect(); x((e.clientX - r.left - r.width / 2) * .28); y((e.clientY - r.top - r.height / 2) * .35); });
      b.addEventListener('pointerleave', () => { x(0); y(0); }); });
  }
  addEventListener('load', () => ScrollTrigger.refresh());
})();
