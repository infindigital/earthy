/* Procedural product renders (SVG). Swap any of these for real photography:
   set data-img="path.png" on an element with [data-bottle] and it will use the image instead. */
(function () {
  const TONES = {
    sage:  { a: '#c4d3a8', b: '#8da56f', c: '#5f7a4a', cap: '#f6f2ea', band: '#8a5a3c' },
    clay:  { a: '#efc7b0', b: '#d79071', c: '#a8583c', cap: '#1b1f1a', band: '#d9c7a3' },
    cream: { a: '#f7f0e1', b: '#e7d9bc', c: '#c9b48a', cap: '#2c3a2b', band: '#8a5a3c' },
    forest:{ a: '#6f8f6d', b: '#3f6046', c: '#23382a', cap: '#efe6d3', band: '#c9a46b' },
    blue:  { a: '#b8cfe0', b: '#7ea1c0', c: '#4a6f94', cap: '#f6f2ea', band: '#c9a46b' },
    rose:  { a: '#f4d3d6', b: '#e5a3ac', c: '#b8667a', cap: '#f6f2ea', band: '#8a5a3c' }
  };
  let uid = 0;

  function defs(id, t) {
    return `<defs>
      <linearGradient id="g${id}" x1="0" x2="1"><stop offset="0" stop-color="${t.c}"/><stop offset=".28" stop-color="${t.a}"/><stop offset=".62" stop-color="${t.b}"/><stop offset="1" stop-color="${t.c}"/></linearGradient>
      <linearGradient id="s${id}" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff" stop-opacity=".55"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset=".86" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
      <linearGradient id="c${id}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".22"/><stop offset=".3" stop-color="#fff" stop-opacity=".5"/><stop offset=".7" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient>
      <linearGradient id="b${id}" x1="0" x2="1"><stop offset="0" stop-color="${t.band}"/><stop offset=".35" stop-color="#fff" stop-opacity=".55"/><stop offset="1" stop-color="${t.band}"/></linearGradient>
      <radialGradient id="sh${id}"><stop offset="0" stop-color="#1b2a1d" stop-opacity=".35"/><stop offset="1" stop-color="#1b2a1d" stop-opacity="0"/></radialGradient>
    </defs>`;
  }
  function label(id, cx, y, w, h, no, name, dark) {
    const col = dark ? '#f6f2ea' : '#25352a';
    return `<g fill="${col}" text-anchor="middle" font-family="Fraunces, serif">
      <rect x="${cx - w / 2}" y="${y}" width="${w}" height="${h}" rx="3" fill="${dark ? 'rgba(255,255,255,.08)' : 'rgba(255,252,244,.55)'}"/>
      <text x="${cx}" y="${y + h * .34}" font-size="${w * .15}" letter-spacing="${w * .05}" font-weight="500">EARTHY</text>
      <line x1="${cx - w * .12}" x2="${cx + w * .12}" y1="${y + h * .46}" y2="${y + h * .46}" stroke="${col}" stroke-width=".6" opacity=".6"/>
      <text x="${cx}" y="${y + h * .66}" font-size="${w * .1}" font-style="italic" opacity=".85">${name}</text>
      <text x="${cx}" y="${y + h * .88}" font-size="${w * .08}" letter-spacing="${w * .03}" opacity=".7">${no}</text></g>`;
  }

  const shapes = {
    dropper(id, t, no, name) {
      return `<svg viewBox="0 0 200 380" xmlns="http://www.w3.org/2000/svg">${defs(id, t)}
      <ellipse cx="100" cy="366" rx="64" ry="9" fill="url(#sh${id})"/>
      <path d="M86 18c0-9 28-9 28 0v58H86z" fill="${t.cap}"/><path d="M86 18c0-9 28-9 28 0v58H86z" fill="url(#c${id})"/>
      <rect x="78" y="74" width="44" height="26" rx="3" fill="url(#b${id})"/>
      <path d="M72 100h56v14c14 6 24 20 24 38v196c0 10-8 16-18 16H66c-10 0-18-6-18-16V152c0-18 10-32 24-38z" fill="url(#g${id})"/>
      <path d="M72 100h56v14c14 6 24 20 24 38v196c0 10-8 16-18 16H66c-10 0-18-6-18-16V152c0-18 10-32 24-38z" fill="url(#s${id})"/>
      <rect x="92" y="104" width="16" height="160" rx="8" fill="${t.cap}" opacity=".25"/>
      ${label(id, 100, 200, 84, 112, no, name)}
      <path d="M58 140c0-10 6-18 14-22" stroke="#fff" stroke-opacity=".6" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
    },
    pump(id, t, no, name) {
      return `<svg viewBox="0 0 200 380" xmlns="http://www.w3.org/2000/svg">${defs(id, t)}
      <ellipse cx="100" cy="366" rx="66" ry="9" fill="url(#sh${id})"/>
      <path d="M40 22h74c14 0 24 6 28 14l2 8h-34l-6-6H40z" fill="${t.cap}"/>
      <rect x="92" y="42" width="14" height="38" fill="${t.cap}"/>
      <rect x="76" y="78" width="46" height="22" rx="3" fill="${t.cap}"/><rect x="76" y="78" width="46" height="22" rx="3" fill="url(#c${id})"/>
      <path d="M66 100h68c16 4 22 16 22 30v216c0 12-8 20-20 20H64c-12 0-20-8-20-20V130c0-14 6-26 22-30z" fill="url(#g${id})"/>
      <path d="M66 100h68c16 4 22 16 22 30v216c0 12-8 20-20 20H64c-12 0-20-8-20-20V130c0-14 6-26 22-30z" fill="url(#s${id})"/>
      ${label(id, 100, 190, 86, 128, no, name, true)}</svg>`;
    },
    jar(id, t, no, name) {
      return `<svg viewBox="0 0 240 300" xmlns="http://www.w3.org/2000/svg">${defs(id, t)}
      <ellipse cx="120" cy="286" rx="96" ry="10" fill="url(#sh${id})"/>
      <rect x="32" y="64" width="176" height="52" rx="10" fill="${t.cap}"/><rect x="32" y="64" width="176" height="52" rx="10" fill="url(#c${id})"/>
      <rect x="40" y="112" width="160" height="8" fill="url(#b${id})"/>
      <path d="M40 120h160v132c0 18-10 28-28 28H68c-18 0-28-10-28-28z" fill="url(#g${id})"/>
      <path d="M40 120h160v132c0 18-10 28-28 28H68c-18 0-28-10-28-28z" fill="url(#s${id})"/>
      ${label(id, 120, 150, 96, 100, no, name)}</svg>`;
    },
    tube(id, t, no, name) {
      return `<svg viewBox="0 0 160 380" xmlns="http://www.w3.org/2000/svg">${defs(id, t)}
      <ellipse cx="80" cy="366" rx="52" ry="8" fill="url(#sh${id})"/>
      <rect x="54" y="302" width="52" height="56" rx="6" fill="${t.cap}"/><rect x="54" y="302" width="52" height="56" rx="6" fill="url(#c${id})"/>
      <path d="M46 302 L34 40 Q34 24 52 24 H108 Q126 24 126 40 L114 302z" fill="url(#g${id})"/>
      <path d="M46 302 L34 40 Q34 24 52 24 H108 Q126 24 126 40 L114 302z" fill="url(#s${id})"/>
      <path d="M36 28h88v14H36z" fill="${t.band}" opacity=".5"/>
      ${label(id, 80, 120, 62, 110, no, name)}</svg>`;
    },
    stack(id, t, no, name) { // combo: bottle + jar
      return `<svg viewBox="0 0 300 380" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(-6 0) scale(.88)">${shapes.dropper(id, t, no, name).replace(/<\/?svg[^>]*>/g, '')}</g>
      <g transform="translate(120 120) scale(.72)">${shapes.jar(id + 'x', TONES.cream, '', 'Barrier').replace(/<\/?svg[^>]*>/g, '')}</g></svg>`;
    }
  };

  function render(el) {
    const type = el.dataset.bottle, tone = TONES[el.dataset.tone] || TONES.sage;
    if (el.dataset.img) { el.innerHTML = `<img src="${el.dataset.img}" alt="${el.dataset.name || ''}" loading="lazy">`; return; }
    el.innerHTML = (shapes[type] || shapes.dropper)(++uid, tone, el.dataset.no || '', el.dataset.name || '');
  }
  window.EarthyBottles = { render, TONES, renderAll: (root = document) => root.querySelectorAll('[data-bottle]').forEach(render) };

  /* Botanical line-art for ingredient cards + treatments */
  const ART = {
    lotus: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6" stroke-linecap="round"><path d="M100 150C70 140 56 110 66 76c18 8 30 26 34 74z"/><path d="M100 150C130 140 144 110 134 76c-18 8-30 26-34 74z"/><path d="M100 150C80 120 84 80 100 46c16 34 20 74 0 104z"/><path d="M100 150C54 150 34 124 30 100c26 0 54 16 70 50z"/><path d="M100 150c46 0 66-26 70-50-26 0-54 16-70 50z"/><path d="M40 160q60 20 120 0"/></g></svg>',
    rice: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6" stroke-linecap="round"><path d="M100 176V70"/><path d="M100 60c-8 8-8 18 0 26 8-8 8-18 0-26zM100 90c-9 7-10 18-2 27 9-7 10-18 2-27zM100 90c9 7 10 18 2 27-9-7-10-18-2-27zM100 122c-9 7-10 18-2 27 9-7 10-18 2-27zM100 122c9 7 10 18 2 27-9-7-10-18-2-27z"/><path d="M100 150c-18 0-34-8-40-24M100 150c18 0 34-8 40-24"/></g></svg>',
    aloe: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6" stroke-linecap="round"><path d="M100 170C84 130 82 80 100 36c18 44 16 94 0 134z"/><path d="M96 170C60 150 44 110 50 70c24 18 40 58 46 100z"/><path d="M104 170c36-20 52-60 46-100-24 18-40 58-46 100z"/><path d="M92 170C60 170 36 150 28 126c24-2 50 10 64 44z"/><path d="M108 170c32 0 56-20 64-44-24-2-50 10-64 44z"/></g></svg>',
    berry: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6" stroke-linecap="round"><path d="M100 70c-30-4-50 18-44 50 6 30 30 50 44 56 14-6 38-26 44-56 6-32-14-54-44-50z"/><path d="M100 70c0-14 4-24 14-30M100 70c-8-12-22-14-32-8M100 70c10-10 24-10 32-2"/><path d="M80 100v.1M100 96v.1M120 100v.1M90 124v.1M110 124v.1M100 148v.1" stroke-width="4"/></g></svg>',
    oat: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6" stroke-linecap="round"><path d="M100 180V60"/><path d="M100 70c-14-4-22-16-20-30 14 4 22 16 20 30zM100 70c14-4 22-16 20-30-14 4-22 16-20 30zM100 100c-14-4-22-16-20-30 14 4 22 16 20 30zM100 100c14-4 22-16 20-30-14 4-22 16-20 30zM100 130c-14-4-22-16-20-30 14 4 22 16 20 30zM100 130c14-4 22-16 20-30-14 4-22 16-20 30z"/></g></svg>',
    peptide: '<svg viewBox="0 0 200 200"><g fill="none" stroke="#2b4630" stroke-width="1.6"><circle cx="60" cy="80" r="16"/><circle cx="104" cy="60" r="12"/><circle cx="144" cy="96" r="18"/><circle cx="106" cy="130" r="14"/><circle cx="62" cy="144" r="10"/><path d="M74 72l18-8M114 66l22 18M140 114l-20 14M94 138l-22 6M58 128V96"/></g></svg>'
  };
  window.EarthyArt = ART;
})();
