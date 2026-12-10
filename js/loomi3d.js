import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const canvas = document.getElementById('loomi3d');
const box = canvas.parentElement;
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(renderer), 0.04).texture;
const camera = new THREE.PerspectiveCamera(28, 1, 0.1, 100);

// Bois de chêne procédural (veines fines, quelques rayons médullaires)
function oak(w, h, vertical) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); const img = g.createImageData(w, h); const d = img.data;
  const rnd = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
  const noise = (x, y) => { const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    const a = rnd(xi, yi), b = rnd(xi + 1, yi), c2 = rnd(xi, yi + 1), e = rnd(xi + 1, yi + 1);
    return a + (b - a) * u + (c2 - a) * v + (a - b - c2 + e) * u * v; };
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const X = vertical ? y : x, Y = vertical ? x : y;
    const warp = noise(X / 180, Y / 40) * 9 + noise(X / 60, Y / 14) * 2.2;
    const ring = Math.sin((Y / 7.5 + warp) * 1.0);
    const fine = noise(X / 3, Y / 0.9) * 0.5;
    let t = 0.55 + 0.25 * Math.pow(Math.abs(ring), 0.6) + 0.12 * fine + 0.08 * noise(X / 300, Y / 300);
    if (noise(X / 22, Y / 2.2) > 0.86) t += 0.08;
    const i = (y * w + x) * 4;
    d[i] = 150 + 80 * t; d[i + 1] = 108 + 62 * t; d[i + 2] = 62 + 40 * t; d[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
  return tex;
}
const woodTop = new THREE.MeshStandardMaterial({ map: oak(1024, 1024, false), roughness: 0.62, metalness: 0 });
const sideTex = oak(1024, 256, true); sideTex.wrapS = THREE.RepeatWrapping; sideTex.repeat.set(3, 1);
const woodSide = new THREE.MeshStandardMaterial({ map: sideTex, roughness: 0.6, metalness: 0 });
const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xF1EFEA, roughness: 0.78, clearcoat: 0.15, clearcoatRoughness: 0.6 });
const steel = new THREE.MeshStandardMaterial({ color: 0xd8d8d8, metalness: 1, roughness: 0.32 });

const loomi = new THREE.Group();
// Corps en céramique, coin bas arrondi
const H = 1.32, R = 1, rc = 0.14, pts = [new THREE.Vector2(0, 0)];
for (let i = 0; i <= 10; i++) { const a = -Math.PI / 2 + (i / 10) * (Math.PI / 2); pts.push(new THREE.Vector2(R - rc + Math.cos(a) * rc, rc + Math.sin(a) * rc)); }
pts.push(new THREE.Vector2(R, H)); pts.push(new THREE.Vector2(0, H));
const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 128), ceramic);
body.castShadow = true; body.receiveShadow = true; loomi.add(body);

// Bande lumineuse
const ledMat = new THREE.MeshBasicMaterial({ color: 0x4F8BFF, toneMapped: false });
const led = new THREE.Mesh(new THREE.CylinderGeometry(1.008, 1.008, 0.04, 128, 1, true), ledMat);
led.position.y = H + 0.02; loomi.add(led);
const glow = new THREE.PointLight(0x4F8BFF, 4.5, 3.6, 1.6); glow.position.set(0, H - 0.05, 1.1); loomi.add(glow);
const glow2 = new THREE.PointLight(0x4F8BFF, 3, 3.6, 1.6); glow2.position.set(0, H - 0.05, -1.1); loomi.add(glow2);

// Couvercle en chêne
const lidH = 0.3;
const lid = new THREE.Mesh(new THREE.CylinderGeometry(1.03, 1.03, lidH, 128), [woodSide, woodTop, woodTop]);
lid.position.y = H + 0.034 + lidH / 2; lid.castShadow = true; loomi.add(lid);
const rim = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.03, 16, 128), woodSide);
rim.rotation.x = Math.PI / 2; rim.position.y = lid.position.y + lidH / 2 - 0.002; loomi.add(rim);

// Bouton d'annonce vocale
const btn = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.17, 0.09, 64), steel);
btn.position.y = lid.position.y + lidH / 2 + 0.045; btn.castShadow = true; loomi.add(btn);

// Lecteur NFC sur la face : le détail asymétrique qui rend la rotation lisible
const nc = document.createElement('canvas'); nc.width = nc.height = 512; const ng = nc.getContext('2d');
ng.fillStyle = 'rgba(0,0,0,0.07)'; ng.beginPath(); ng.arc(256, 256, 200, 0, Math.PI * 2); ng.fill();
ng.strokeStyle = 'rgba(60,55,50,0.55)'; ng.lineCap = 'round';
[[46, 18], [96, 16], [146, 14]].forEach(([r, lw]) => { ng.lineWidth = lw; ng.beginPath(); ng.arc(186, 256, r, -0.85, 0.85); ng.stroke(); });
ng.fillStyle = 'rgba(60,55,50,0.55)'; ng.beginPath(); ng.arc(186, 256, 16, 0, Math.PI * 2); ng.fill();
const nfcTex = new THREE.CanvasTexture(nc); nfcTex.colorSpace = THREE.SRGBColorSpace;
const nfc = new THREE.Mesh(new THREE.CylinderGeometry(1.004, 1.004, 0.44, 32, 1, true, -0.22, 0.44),
  new THREE.MeshStandardMaterial({ map: nfcTex, transparent: true, roughness: 0.9 }));
nfc.position.y = 0.62; loomi.add(nfc);

const side = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.08, 40), steel);
side.rotation.z = Math.PI / 2; side.position.set(Math.sin(1.9) * 1.01, 0.95, Math.cos(1.9) * 1.01);
side.rotation.y = 1.9 - Math.PI / 2; side.castShadow = true; loomi.add(side);
const tilt = new THREE.Group(); tilt.rotation.set(0.28, 0, -0.32); tilt.position.y = 0.1;
loomi.position.y = -0.85; tilt.add(loomi); scene.add(tilt);

// Sol invisible qui reçoit l'ombre
const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.22 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -0.85; ground.receiveShadow = true;

const key = new THREE.DirectionalLight(0xfff1e6, 2.2); key.position.set(-3, 5, 3); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.camera.near = 1; key.shadow.camera.far = 15;
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 });
scene.add(key);
scene.add(new THREE.HemisphereLight(0xfff3e6, 0xfce0e5, 0.6));

// Couleur de la bande lumineuse pour chaque fonctionnalité. Le défilement, la légende et le halo
// sont gérés dans index.html (ils marchent aussi sans la 3D) : on lit leur état dans window.loomiFeat.
const S = window.loomiFeat;
const cols = S.feats.map(f => new THREE.Color(f.css));
const still = document.getElementById('loomi-still');
let raf = 0, shown = false;
const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

function resize() {
  const w = box.clientWidth, h = box.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const narrow = w / h < 1;
  camera.position.set(0, narrow ? 3.2 : 2.6, narrow ? 9.6 : 8.2);
  camera.lookAt(0, 0.1, 0);
  camera.updateProjectionMatrix();
  dirty = true; wake();
}
let angle = 0, dirty = true;
S.onChange = () => { dirty = true; wake(); };
// Micro-interactions sur l'objet : il suit la souris et se fait tourner à la main
const lb = document.getElementById('loomi-box');
lb.classList.add('is-3d');
let tx = 0, ty = 0, cx = 0, cy = 0, spin = 0, drag = null;
lb.addEventListener('pointermove', e => {
  const r = lb.getBoundingClientRect();
  tx = ((e.clientY - r.top) / r.height - 0.5) * 0.25; ty = ((e.clientX - r.left) / r.width - 0.5) * 0.3;
  if (drag) { spin = drag.s + (e.clientX - drag.x) / 90; }
  dirty = true; wake();
});
lb.addEventListener('pointerleave', () => { tx = ty = 0; dirty = true; wake(); });
lb.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; lb.classList.add('drag'); lb.setPointerCapture(e.pointerId); });
const endDrag = () => { drag = null; lb.classList.remove('drag'); };
lb.addEventListener('pointerup', endDrag); lb.addEventListener('pointercancel', endDrag);
const near = (a, b) => Math.abs(a - b) < 1e-4;
// On ne dessine que quand quelque chose bouge : pas de boucle d'animation qui tourne pour rien
function tick() {
  raf = 0;
  const goal = S.p * Math.PI * 2 + spin, col = cols[S.active];
  const ledDone = near(ledMat.color.r, col.r) && near(ledMat.color.g, col.g) && near(ledMat.color.b, col.b);
  if (!dirty && near(goal, angle) && near(cx, tx) && near(cy, ty) && ledDone) return;
  angle += (goal - angle) * 0.12; if (near(goal, angle)) angle = goal;
  cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
  loomi.rotation.y = angle;
  tilt.rotation.x = 0.28 + cx; tilt.rotation.z = -0.32 - cy * 0.6; tilt.rotation.y = cy;
  ledMat.color.lerp(col, 0.15); glow.color.copy(ledMat.color); glow2.color.copy(ledMat.color);
  renderer.render(scene, camera);
  if (!shown) { shown = true; canvas.classList.add('ready'); setTimeout(() => { still.hidden = true; }, 450); }
  dirty = !(near(goal, angle) && near(cx, tx) && near(cy, ty));
  wake();
}
new ResizeObserver(resize).observe(box);
resize();
