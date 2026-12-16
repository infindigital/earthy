# Earthy by Ellenza — website

Static, fully animated e‑commerce front end (GSAP + ScrollTrigger + Lenis, all vendored locally).

Open `index.html` via any static server, e.g. `python3 -m http.server`.

- `js/bottles.js` — procedural product renders. To use real photos, add `data-img="path.png"` to any `[data-bottle]` element, or set the image in the `PRODUCTS` list in `js/main.js`.
- `js/main.js` — product catalogue (from the live site), cart (localStorage), filters, all scroll animations.
