import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// Loomi « anneau » : modèle exporté de Blender (img/loomi.glb).
// La face avant (NFC, jauge, liseré intérieur) regarde vers +Z, le dos en tissu vers -Z.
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

const key = new THREE.DirectionalLight(0xfff1e6, 2.0); key.position.set(-3, 5, 4); key.castShadow = true;
key.shadow.mapSize.set(2048, 2048); key.shadow.radius = 6; key.shadow.camera.near = 1; key.shadow.camera.far = 15;
Object.assign(key.shadow.camera, { left: -3, right: 3, top: 3, bottom: -3 });
scene.add(key);
scene.add(new THREE.HemisphereLight(0xfff3e6, 0xfce0e5, 0.6));

// Sol invisible qui reçoit l'ombre
const ground = new THREE.Mesh(new THREE.PlaneGeometry(12, 12), new THREE.ShadowMaterial({ opacity: 0.12 }));
ground.rotation.x = -Math.PI / 2; ground.position.y = -1; ground.receiveShadow = true; scene.add(ground);

const tilt = new THREE.Group(); scene.add(tilt);
const loomi = new THREE.Group(); tilt.add(loomi);
const glow = new THREE.PointLight(0x4F8BFF, 3, 4, 1.6); glow.position.set(0, 0, 1.2); loomi.add(glow);
const leds = [];

// Couleur de chaque fonctionnalité. Le défilement, la légende et le halo sont gérés dans
// index.html (ils marchent aussi sans la 3D) : on lit leur état dans window.loomiFeat.
const S = window.loomiFeat;
const cols = S.feats.map(f => new THREE.Color(f.css));
const led = cols[S.active].clone();
const still = document.getElementById('loomi-still');
let raf = 0, shown = false, ready = false;
const wake = () => { if (ready && !raf) raf = requestAnimationFrame(tick); };

new GLTFLoader().load(new URL('../img/loomi.glb', import.meta.url).href, gltf => {
  const model = gltf.scene;
  model.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true;
    const mats = Array.isArray(o.material) ? o.material : [o.material];
    mats.forEach(m => {
      // Liserés lumineux : couleur pilotée par le défilement, sans saturer vers le blanc
      if (/^LED_/i.test(m.name)) { m.toneMapped = false; m.emissiveIntensity = 1; leds.push(m); }
    });
  });
  // On centre l'objet et on le ramène à une hauteur de 2 unités, posé sur le sol
  const b = new THREE.Box3().setFromObject(model), size = b.getSize(new THREE.Vector3()), c = b.getCenter(new THREE.Vector3());
  const k = 2 / size.y;
  model.scale.setScalar(k);
  model.position.set(-c.x * k, -c.y * k, -c.z * k);
  loomi.add(model);
  ready = true; dirty = true; resize();
}, undefined, () => { /* l'image fixe reste affichée */ });

function resize() {
  const w = box.clientWidth, h = box.clientHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  const narrow = w / h < 1;
  camera.position.set(0, narrow ? 2.4 : 2.1, narrow ? 10.5 : 8.6);
  camera.lookAt(0, 0, 0);
  camera.updateProjectionMatrix();
  dirty = true; wake();
}

// Au repos, l'objet est vu de trois quarts : on voit la face (NFC, jauge, liseré intérieur)
// et le liseré extérieur sur la tranche.
const REST = -0.55;
// Rotation : un tour complet entre deux fonctionnalités. L'objet marque une pause de face sur
// chacune (on voit alors la couleur allumée), et la couleur change quand il montre son dos.
const ease = t => { t = Math.min(1, Math.max(0, (t - 0.18) / 0.64)); return t * t * t * (t * (t * 6 - 15) + 10); };
const turn = f => { const i = Math.floor(f); return (i + ease(f - i)) * Math.PI * 2; };

let angle = REST, dirty = true;
S.onChange = () => { dirty = true; wake(); };
// Micro-interactions : l'objet suit la souris et se fait tourner à la main
const lb = document.getElementById('loomi-box');
lb.classList.add('is-3d');
let tx = 0, ty = 0, cx = 0, cy = 0, spin = 0, drag = null;
lb.addEventListener('pointermove', e => {
  const r = lb.getBoundingClientRect();
  tx = ((e.clientY - r.top) / r.height - 0.5) * 0.2; ty = ((e.clientX - r.left) / r.width - 0.5) * 0.3;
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
  const goal = REST + turn(S.f) + spin, col = cols[S.active];
  const ledDone = near(led.r, col.r) && near(led.g, col.g) && near(led.b, col.b);
  if (!dirty && near(goal, angle) && near(cx, tx) && near(cy, ty) && ledDone) return;
  angle += (goal - angle) * 0.12; if (near(goal, angle)) angle = goal;
  cx += (tx - cx) * 0.08; cy += (ty - cy) * 0.08;
  loomi.rotation.y = angle;
  tilt.rotation.x = 0.06 + cx; tilt.rotation.y = cy;
  led.lerp(col, 0.15);
  leds.forEach(m => { m.color.copy(led).multiplyScalar(0.15); m.emissive.copy(led); });
  glow.color.copy(led);
  renderer.render(scene, camera);
  if (!shown) { shown = true; canvas.classList.add('ready'); setTimeout(() => { still.hidden = true; }, 450); }
  dirty = !(near(goal, angle) && near(cx, tx) && near(cy, ty) && ledDone);
  wake();
}
new ResizeObserver(resize).observe(box);
