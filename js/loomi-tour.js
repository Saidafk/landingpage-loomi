// Loomi qui tourne au scroll, à partir de 36 rendus Blender (un tous les 10°).
// Deux planches de 6 × 6 vues : l'objet LED éteinte (img/loomi-tour.webp) et la lumière de la LED
// seule (img/loomi-tour-led.webp). La lumière est colorée ici, dans la couleur de la fonctionnalité,
// puis ajoutée à l'objet : on garde le rendu Blender (maille, coque, reflets de la LED) pour toutes les couleurs.
(() => {
  const N = 36, COLS = 6, FW = 448, FH = 448;
  const S = window.loomiFeat;
  const canvas = document.getElementById('loomi3d');
  const box = document.getElementById('loomi-box');
  const still = document.getElementById('loomi-still');
  const ctx = canvas.getContext('2d');
  const tint = document.createElement('canvas'); tint.width = FW; tint.height = FH;
  const tctx = tint.getContext('2d');

  const load = src => new Promise((ok, ko) => { const i = new Image(); i.decoding = 'async'; i.onload = () => ok(i); i.onerror = ko; i.src = src; });
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const cols = S.feats.map(f => hex(f.css));

  // Un tour complet entre deux fonctionnalités, avec une pause de trois quarts sur chacune :
  // la couleur change pendant que l'objet montre son dos.
  const ease = t => { t = Math.min(1, Math.max(0, (t - 0.18) / 0.64)); return t * t * t * (t * (t * 6 - 15) + 10); };
  const turn = f => { const i = Math.floor(f); return i + ease(f - i); };

  let base, led, raf = 0, angle = 0, spin = 0, drag = null, drawn = -1, col = cols[S.active].slice(), shownCol = '';
  const wake = () => { if (base && !raf) raf = requestAnimationFrame(tick); };

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    canvas.width = Math.round(box.clientWidth * dpr); canvas.height = Math.round(box.clientHeight * dpr);
    drawn = -1; wake();
  }

  function draw(k) {
    const sx = (k % COLS) * FW, sy = Math.floor(k / COLS) * FH;
    const s = Math.min(canvas.width / FW, canvas.height / FH) * 0.8;
    const w = FW * s, h = FH * s, x = (canvas.width - w) / 2, y = (canvas.height - h) / 2;
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Ombre douce sous l'objet
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(40,30,30,.28)'); g.addColorStop(1, 'rgba(40,30,30,0)');
    ctx.save(); ctx.translate(x + w * 0.5, y + h * 0.95); ctx.scale(w * 0.42, h * 0.06);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.drawImage(base, sx, sy, FW, FH, x, y, w, h);
    // Lumière de la LED, teintée puis ajoutée
    tctx.globalCompositeOperation = 'source-over';
    tctx.clearRect(0, 0, FW, FH);
    tctx.drawImage(led, sx, sy, FW, FH, 0, 0, FW, FH);
    tctx.globalCompositeOperation = 'source-in';
    tctx.fillStyle = `rgb(${col.map(Math.round).join(',')})`;
    tctx.fillRect(0, 0, FW, FH);
    ctx.globalCompositeOperation = 'lighter';
    ctx.drawImage(tint, 0, 0, FW, FH, x, y, w, h);
  }

  function tick() {
    raf = 0;
    const goal = turn(S.f) * N + spin;
    angle += (goal - angle) * 0.15; if (Math.abs(goal - angle) < 0.01) angle = goal;
    const target = cols[S.active];
    let moving = angle !== goal;
    col = col.map((v, i) => { const n = v + (target[i] - v) * 0.15; if (Math.abs(target[i] - n) > 0.5) { moving = true; return n; } return target[i]; });
    const k = ((Math.round(angle) % N) + N) % N, c = col.map(Math.round).join();
    if (k !== drawn || c !== shownCol) { draw(k); drawn = k; shownCol = c; }
    if (moving) wake();
  }

  S.onChange = wake;
  // On peut aussi le faire tourner à la main
  box.classList.add('is-3d');
  box.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; box.classList.add('drag'); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (drag) { spin = drag.s - (e.clientX - drag.x) / 12; wake(); } });
  const end = () => { drag = null; box.classList.remove('drag'); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);

  Promise.all([load('img/loomi-tour.webp'), load('img/loomi-tour-led.webp')]).then(([b, l]) => {
    base = b; led = l;
    angle = turn(S.f) * N;
    new ResizeObserver(resize).observe(box);
    resize(); tick();
    canvas.classList.add('ready'); setTimeout(() => { still.hidden = true; }, 450);
  }).catch(() => { /* l'image fixe reste affichée */ });
})();
