import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Loomi « anneau » en 3D temps réel. Le modèle (img/loomi.glb) sort de Blender avec ses matières
// « cuites » en textures : maille du dos, grain de la coque, ombres douces. Les liserés lumineux
// prennent ici la couleur de la fonctionnalité affichée.
const canvas = document.getElementById('loomi3d');
const box = document.getElementById('loomi-box');
const still = document.getElementById('loomi-still');
const S = window.loomiFeat;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NeutralToneMapping; // même rendu que Blender (Khronos PBR Neutral)
renderer.toneMappingExposure = 1.0;

const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.9;
const key = new THREE.DirectionalLight(0xfff4ea, 1.4); key.position.set(-0.6, 0.9, 0.8); scene.add(key);

// Caméra placée comme dans Blender : vue de trois quarts, légèrement plongeante
const camera = new THREE.PerspectiveCamera(26, 1, 0.01, 10);
const pivot = new THREE.Group(); scene.add(pivot);
const tilt = new THREE.Group(); pivot.add(tilt);
const spinG = new THREE.Group(); tilt.add(spinG);

// Lumière colorée dans le trou : la LED intérieure éclaire la bague
const holeLight = new THREE.PointLight(0x4F8BFF, 0.06, 0.16, 2);
const cols = S.feats.map(f => new THREE.Color(f.css));
const col = cols[S.active].clone();
const leds = [];
let H = 0.175, ready = false, raf = 0, angle = 0, spin = 0, drag = null, tx = 0, ty = 0, cx = 0, cy = 0, dirty = true, visible = true;

// Ombre douce sous l'objet (dégradé, moins coûteux qu'une vraie ombre)
function blobShadow(w, d) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  const r = g.createRadialGradient(128, 128, 0, 128, 128, 128);
  r.addColorStop(0, 'rgba(30,22,22,0.45)'); r.addColorStop(0.5, 'rgba(30,22,22,0.16)'); r.addColorStop(1, 'rgba(30,22,22,0)');
  g.fillStyle = r; g.fillRect(0, 0, 256, 256);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c), transparent: true, depthWrite: false, toneMapped: false }));
  m.rotation.x = -Math.PI / 2; return m;
}

new GLTFLoader().load(new URL('../img/loomi.glb', import.meta.url).href, gltf => {
  const model = gltf.scene;
  model.traverse(o => {
    if (!o.isMesh) return;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach(m => {
      if (m.map) m.map.anisotropy = renderer.capabilities.getMaxAnisotropy();
      // Liserés : couleur exacte de la fonctionnalité, sans passer par le tone mapping qui la délave
      if (/LED_/i.test(m.name)) { m.emissiveIntensity = 1.15; m.toneMapped = false; m.color.set(0x000000); leds.push(m); }
    });
  });
  // Centre vertical de l'objet à l'origine ; l'axe de rotation reste celui de Blender
  const b = new THREE.Box3().setFromObject(model), c = b.getCenter(new THREE.Vector3());
  H = b.max.y - b.min.y;
  model.position.y = -c.y;
  spinG.add(model);
  holeLight.position.set(0, 0, 0.012); spinG.add(holeLight);
  // L'ombre tourne avec l'objet : allongée dans sa largeur, étroite dans son épaisseur
  const W = b.max.x - b.min.x, D = b.max.z - b.min.z;
  const sh = blobShadow(W * 1.25, D * 1.9); sh.position.set(0, -H / 2 - 0.001, (b.min.z + b.max.z) / 2); spinG.add(sh);
  // Envoie les textures et compile les shaders tout de suite (pendant le préchargement),
  // pour éviter un à-coup au premier affichage de la section
  model.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(m => ['map', 'normalMap'].forEach(k => m[k] && renderer.initTexture(m[k]))); });
  renderer.compile(scene, camera);
  ready = true; resize();
}, undefined, () => { /* l'image fixe reste affichée */ });

function resize() {
  const w = box.clientWidth, h = box.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  // L'objet garde la même taille relative, en portrait comme en paysage
  const fit = Math.min(1, camera.aspect);
  camera.fov = 2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(11.5)) / fit) * 180 / Math.PI;
  const target = new THREE.Vector3(0.005, -0.0025, 0);
  camera.position.set(0.40, 0.065, 0.47);
  camera.lookAt(target);
  camera.updateProjectionMatrix();
  dirty = true; wake();
}

// Un tour complet entre deux fonctionnalités, avec une pause de trois quarts sur chacune :
// la couleur change pendant que l'objet montre son dos.
const ease = t => { t = Math.min(1, Math.max(0, (t - 0.1) / 0.8)); return t * t * (3 - 2 * t); };
const turn = f => { const i = Math.floor(f); return (i + ease(f - i)) * Math.PI * 2; };
angle = turn(S.f);

const wake = () => { if (ready && visible && !raf) raf = requestAnimationFrame(tick); };
S.onChange = () => { dirty = true; wake(); };
// On ne dessine que quand la section est à l'écran
new IntersectionObserver(es => { visible = es.some(e => e.isIntersecting); wake(); }).observe(box);

// L'objet suit légèrement la souris et se fait tourner à la main
box.classList.add('is-3d');
box.addEventListener('pointermove', e => {
  const r = box.getBoundingClientRect();
  tx = ((e.clientY - r.top) / r.height - 0.5) * 0.18; ty = ((e.clientX - r.left) / r.width - 0.5) * 0.3;
  if (drag) spin = drag.s + (e.clientX - drag.x) / 90;
  dirty = true; wake();
});
box.addEventListener('pointerleave', () => { tx = ty = 0; dirty = true; wake(); });
box.addEventListener('pointerdown', e => { drag = { x: e.clientX, s: spin }; box.classList.add('drag'); box.setPointerCapture(e.pointerId); });
const end = () => { drag = null; box.classList.remove('drag'); };
box.addEventListener('pointerup', end); box.addEventListener('pointercancel', end);

const near = (a, b, e = 1e-4) => Math.abs(a - b) < e;
let shown = false, last = 0, slow = 0, pr = renderer.getPixelRatio();
const damp = (k, dt) => 1 - Math.exp(-k * dt);
function tick(now) {
  raf = 0;
  const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60; last = now;
  const goal = turn(S.f) + spin, target = cols[S.active];
  const colDone = near(col.r, target.r, 2e-3) && near(col.g, target.g, 2e-3) && near(col.b, target.b, 2e-3);
  if (!dirty && near(goal, angle) && near(cx, tx) && near(cy, ty) && colDone) { last = 0; return; }
  angle += (goal - angle) * damp(9, dt); if (near(goal, angle)) angle = goal;
  cx += (tx - cx) * damp(5, dt); cy += (ty - cy) * damp(5, dt);
  col.lerp(target, damp(8, dt));
  spinG.rotation.y = angle;
  tilt.rotation.x = cx; tilt.rotation.y = cy;
  leds.forEach(m => m.emissive.copy(col));
  holeLight.color.copy(col);
  renderer.render(scene, camera);
  // Si l'appareil n'arrive pas à suivre (moins de ~40 images/s pendant l'animation),
  // on baisse un peu la définition pour garder une rotation fluide
  slow = dt > 0.025 ? slow + 1 : Math.max(0, slow - 1);
  if (shown && slow > 30 && pr > 1) { pr = Math.max(1, pr - 0.5); renderer.setPixelRatio(pr); slow = 0; resize(); }
  if (!shown) { shown = true; canvas.classList.add('ready'); setTimeout(() => { still.hidden = true; }, 450); }
  dirty = !(near(goal, angle) && near(cx, tx) && near(cy, ty) && colDone);
  wake();
}
new ResizeObserver(resize).observe(box);
