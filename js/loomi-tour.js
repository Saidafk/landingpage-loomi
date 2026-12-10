// Loomi qui tourne au scroll, à partir de 48 rendus Blender (un tous les 7,5°).
// Pour chaque vue, deux images : l'objet LED éteinte (bNN) et la lumière de la LED seule, en gris (lNN).
// La lumière est colorée ici, dans la couleur de la fonctionnalité, puis ajoutée à l'objet
// :
// on garde le rendu Blender (maille, coque, reflets de la LED) pour toutes les couleurs.
// Entre deux vues, la page fond l'une dans l'autre pour que la rotation reste fluide.
// Deux définitions : hd pour les grands écrans (et le zoom), sd pour les petits.
(() => {
  const N = 48, RATIO = 1; // images carrées
  const S = window.loomiFeat;
  const canvas = document.getElementById('loomi3d');
  const box = document.getElementById('loomi-box');
  const still = document.getElementById('loomi-still');
  const ctx = canvas.getContext('2d');
  const lit = document.createElement('canvas'), L = lit.getContext('2d');
  const obj = document.createElement('canvas'), octx = obj.getContext('2d');

  const dpr = () => Math.min(devicePixelRatio || 1, 2);
  const dir = box.clientWidth * dpr() > 820 ? 'hd' : 'sd';
  const base = new Array(N), led = new Array(N);
  const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const cols = S.feats.map(f => hex(f.css));

  // Un tour complet entre deux fonctionnalités, avec une pause de trois quarts sur chacune :
  // la couleur change pendant que l'objet montre son dos.
  const ease = t => { t = Math.min(1, Math.max(0, (t - 0.18) / 0.64)); return t * t * t * (t * (t * 6 - 15) + 10); };
  const turn = f => { const i = Math.floor(f); return i + ease(f - i); };

  let raf = 0, angle = turn(S.f) * N, spin = 0, drag = null, col = cols[S.active].slice(), last = '', started = false;
  const wake = () => { if (started && !raf) raf = requestAnimationFrame(tick); };

  function resize() {
    canvas.width = Math.round(box.clientWidth * dpr()); canvas.height = Math.round(box.clientHeight * dpr());
    last = ''; wake();
  }

  // Vue chargée la plus proche (le temps que toutes arrivent)
  const near = (k, arr) => { for (let d = 0; d < N / 2; d++) { if (arr[(k + d) % N]) return (k + d) % N; if (arr[(k - d + N) % N]) return (k - d + N) % N; } return -1; };

  function mix(c, arr, a, b, t, w, h) {
    c.globalCompositeOperation = 'source-over';
    c.clearRect(0, 0, w, h);
    c.globalAlpha = 1 - t; c.drawImage(arr[a], 0, 0, w, h);
    c.globalCompositeOperation = 'lighter';
    c.globalAlpha = t; c.drawImage(arr[b], 0, 0, w, h);
    c.globalAlpha = 1;
  }

  function draw() {
    const fl = Math.floor(angle), t = angle - fl;
    let a = ((fl % N) + N) % N, b = (a + 1) % N;
    if (!base[a] || !base[b] || !led[a] || !led[b]) { a = b = near(a, base); if (a < 0 || !led[a]) return false; }
    const s = Math.min(canvas.width, canvas.height * RATIO) * 0.86;
    const w = Math.round(s), h = Math.round(s / RATIO), x = (canvas.width - w) / 2, y = (canvas.height - h) / 2;
    if (obj.width !== w || obj.height !== h) { obj.width = lit.width = w; obj.height = lit.height = h; }
    // Fondu resserré au milieu du pas : moins de double image sur les liserés fins
    const tt = a === b ? 0 : Math.min(1, Math.max(0, (t - 0.25) / 0.5));
    mix(octx, base, a, b, tt, w, h);

    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    // Ombre douce sous l'objet
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, 'rgba(40,30,30,.26)'); g.addColorStop(1, 'rgba(40,30,30,0)');
    ctx.save(); ctx.translate(x + w * 0.5, y + h * 0.965); ctx.scale(w * 0.4, h * 0.05);
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    ctx.drawImage(obj, x, y);
    // Lumière : fondu des deux vues en gris sur fond noir, multipliée par la couleur,
    // gardée seulement sur l'objet, puis ajoutée
    L.globalCompositeOperation = 'source-over'; L.globalAlpha = 1;
    L.fillStyle = '#000'; L.fillRect(0, 0, w, h);
    L.globalAlpha = 1 - tt; L.drawImage(led[a], 0, 0, w, h);
    L.globalCompositeOperation = 'lighter'; L.globalAlpha = tt; L.drawImage(led[b], 0, 0, w, h);
    L.globalAlpha = 1; L.globalCompositeOperation = 'multiply';
    L.fillStyle = `rgb(${col.map(Math.round).join(',')})`; L.fillRect(0, 0, w, h);
    L.globalCompositeOperation = 'destination-in'; L.drawImage(obj, 0, 0);
    ctx.globalCompositeOperation = 'lighter'; ctx.drawImage(lit, x, y);
    ctx.globalCompositeOperation = 'source-over';
    return true;
  }

  function tick() {
    raf = 0;
    const goal = turn(S.f) * N + spin;
    angle += (goal - angle) * 0.14; if (Math.abs(goal - angle) < 0.002) angle = goal;
    const target = cols[S.active];
    let moving = angle !== goal;
    col = col.map((v, i) => { const n = v + (target[i] - v) * 0.15; if (Math.abs(target[i] - n) > 0.5) { moving = true; return n; } return target[i]; });
    const key = angle.toFixed(3) + col.map(Math.round).join();
    if (key !== last && draw()) last = key;
    if (moving) wake();
  }

  S.onChange = wake;
  // On peut aussi le faire tourner à la main
  box.classList.add('is-3d');
  box.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; box.classList.add('drag'); box.setPointerCapture(e.pointerId); });
  box.addEventListener('pointermove', e => { if (drag) { spin = drag.s - (e.clientX - drag.x) / 8; wake(); } });
  const end = () => { drag = null; box.classList.remove('drag'); };
  box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);

  const load = (arr, p, k) => new Promise(ok => {
    const i = new Image(); i.decoding = 'async';
    i.onload = () => { arr[k] = i; last = ''; wake(); ok(true); }; i.onerror = () => ok(false);
    i.src = `img/tour/${dir}/${p}${String(k).padStart(2, '0')}.webp`;
  });
  // D'abord la vue de repos, puis une vue sur 4, puis le reste
  const order = [...Array(N).keys()].sort((a, b) => (a % 4 > 0) - (b % 4 > 0) || a - b);
  const first = Math.round(turn(S.f) * N) % N;
  Promise.all([load(base, 'b', first), load(led, 'l', first)]).then(([ok1, ok2]) => {
    if (!ok1 || !ok2) return; // l'image fixe reste affichée
    started = true;
    new ResizeObserver(resize).observe(box);
    resize();
    canvas.classList.add('ready'); setTimeout(() => { still.hidden = true; }, 450);
    const queue = order.filter(k => k !== first);
    const worker = async () => { while (queue.length) { const k = queue.shift(); await Promise.all([load(base, 'b', k), load(led, 'l', k)]); } };
    for (let i = 0; i < 3; i++) worker();
  });
})();
