// Import from Skypack CDN (stable for modules)
import * as THREE from 'https://cdn.skypack.dev/three@0.132.2';
import { OrbitControls } from 'https://cdn.skypack.dev/three@0.132.2/examples/jsm/controls/OrbitControls.js';

// Scene, Camera, Renderer
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

// Orbit controls (mouse drag to rotate view)
const controls = new OrbitControls(camera, renderer.domElement);

// Light (Sun emits light)
const light = new THREE.PointLight(0xffffff, 2, 1000);
light.position.set(0, 0, 0);
scene.add(light);

// Sun
const sunGeometry = new THREE.SphereGeometry(5, 32, 32);
const sunMaterial = new THREE.MeshBasicMaterial({ 
  color: 0xffaa33,
  emissive: 0xff6600,
  emissiveIntensity: 0.5
});
const sun = new THREE.Mesh(sunGeometry, sunMaterial);
scene.add(sun);

// Sun glow effect
const sunGlowGeometry = new THREE.SphereGeometry(7, 32, 32);
const sunGlowMaterial = new THREE.MeshBasicMaterial({
  color: 0xffaa33,
  transparent: true,
  opacity: 0.3,
  blending: THREE.AdditiveBlending
});
const sunGlow = new THREE.Mesh(sunGlowGeometry, sunGlowMaterial);
scene.add(sunGlow);

// Sun outer glow
const sunOuterGlowGeometry = new THREE.SphereGeometry(10, 32, 32);
const sunOuterGlowMaterial = new THREE.MeshBasicMaterial({
  color: 0xff6600,
  transparent: true,
  opacity: 0.1,
  blending: THREE.AdditiveBlending
});
const sunOuterGlow = new THREE.Mesh(sunOuterGlowGeometry, sunOuterGlowMaterial);
scene.add(sunOuterGlow);

// Helper function to create orbit ring
function createOrbitRing(radius, color = 0x444444) {
  // Use a thicker ring and a brighter, bluish color for prominence (not full white)
  const ringGeometry = new THREE.RingGeometry(radius - 0.2, radius + 0.2, 128);
  const ringMaterial = new THREE.MeshBasicMaterial({ 
    color: color, 
    side: THREE.DoubleSide,
    transparent: true,
    opacity: 0.7 // More opaque for prominence
  });
  const ring = new THREE.Mesh(ringGeometry, ringMaterial);
  ring.rotation.x = -Math.PI / 2; // Rotate to be horizontal
  return ring;
}

// Mercury
const mercuryOrbit = new THREE.Object3D();
scene.add(mercuryOrbit);
scene.add(createOrbitRing(8));

const mercuryGeometry = new THREE.SphereGeometry(0.4, 32, 32);
const mercuryMaterial = new THREE.MeshStandardMaterial({ color: 0x8c7853 });
const mercury = new THREE.Mesh(mercuryGeometry, mercuryMaterial);
mercury.position.x = 8;
mercuryOrbit.add(mercury);

// Venus
const venusOrbit = new THREE.Object3D();
scene.add(venusOrbit);
scene.add(createOrbitRing(12));

const venusGeometry = new THREE.SphereGeometry(0.9, 32, 32);
const venusMaterial = new THREE.MeshStandardMaterial({ color: 0xffa500 });
const venus = new THREE.Mesh(venusGeometry, venusMaterial);
venus.position.x = 12;
venusOrbit.add(venus);

// Earth
const earthOrbit = new THREE.Object3D();
scene.add(earthOrbit);
scene.add(createOrbitRing(15));

const earthGeometry = new THREE.SphereGeometry(1, 32, 32);
const earthMaterial = new THREE.MeshStandardMaterial({ color: 0x0000ff });
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
earth.position.x = 15;
earthOrbit.add(earth);

// Mars
const marsOrbit = new THREE.Object3D();
scene.add(marsOrbit);
scene.add(createOrbitRing(20));

const marsGeometry = new THREE.SphereGeometry(0.7, 32, 32);
const marsMaterial = new THREE.MeshStandardMaterial({ color: 0xff4500 });
const mars = new THREE.Mesh(marsGeometry, marsMaterial);
mars.position.x = 20;
marsOrbit.add(mars);

// Jupiter
const jupiterOrbit = new THREE.Object3D();
scene.add(jupiterOrbit);
scene.add(createOrbitRing(28));

const jupiterGeometry = new THREE.SphereGeometry(2.5, 32, 32);
const jupiterMaterial = new THREE.MeshStandardMaterial({ color: 0xd8ca9d });
const jupiter = new THREE.Mesh(jupiterGeometry, jupiterMaterial);
jupiter.position.x = 28;
jupiterOrbit.add(jupiter);

// Saturn
const saturnOrbit = new THREE.Object3D();
scene.add(saturnOrbit);
scene.add(createOrbitRing(35));

const saturnGeometry = new THREE.SphereGeometry(2, 32, 32);
const saturnMaterial = new THREE.MeshStandardMaterial({ color: 0xfad5a5 });
const saturn = new THREE.Mesh(saturnGeometry, saturnMaterial);
saturn.position.x = 35;
saturnOrbit.add(saturn);

// Saturn's rings
const saturnRingGeometry = new THREE.RingGeometry(2.5, 4, 64);
const saturnRingMaterial = new THREE.MeshBasicMaterial({ 
  color: 0xc0c0c0, 
  side: THREE.DoubleSide,
  transparent: true,
  opacity: 0.6
});
const saturnRings = new THREE.Mesh(saturnRingGeometry, saturnRingMaterial);
saturnRings.rotation.x = -Math.PI / 2;
saturn.add(saturnRings);

// Uranus
const uranusOrbit = new THREE.Object3D();
scene.add(uranusOrbit);
scene.add(createOrbitRing(42));

const uranusGeometry = new THREE.SphereGeometry(1.5, 32, 32);
const uranusMaterial = new THREE.MeshStandardMaterial({ color: 0x4fd0e7 });
const uranus = new THREE.Mesh(uranusGeometry, uranusMaterial);
uranus.position.x = 42;
uranusOrbit.add(uranus);

// Neptune
const neptuneOrbit = new THREE.Object3D();
scene.add(neptuneOrbit);
scene.add(createOrbitRing(48));

const neptuneGeometry = new THREE.SphereGeometry(1.4, 32, 32);
const neptuneMaterial = new THREE.MeshStandardMaterial({ color: 0x4b70dd });
const neptune = new THREE.Mesh(neptuneGeometry, neptuneMaterial);
neptune.position.x = 48;
neptuneOrbit.add(neptune);

// Camera position
camera.position.z = 80;

// Add star field
function addStars() {
  const starGeometry = new THREE.BufferGeometry();
  const starCount = 5000;
  const starVertices = [];
  for (let i = 0; i < starCount; i++) {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;
    starVertices.push(x, y, z);
  }
  starGeometry.setAttribute('position', new THREE.Float32BufferAttribute(starVertices, 3));
  const starMaterial = new THREE.PointsMaterial({ color: 0xffffff, size: 1 });
  const stars = new THREE.Points(starGeometry, starMaterial);
  scene.add(stars);
}
addStars();

// Resize handler
window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

// Animate loop
function animate() {
  requestAnimationFrame(animate);

  sun.rotation.y += 0.002;
  sunGlow.rotation.y += 0.002;
  sunOuterGlow.rotation.y += 0.002;
  
  // Planet orbit speeds (relative to Earth)
  mercuryOrbit.rotation.y += 0.04; // Fastest
  venusOrbit.rotation.y += 0.015;
  earthOrbit.rotation.y += 0.01;
  marsOrbit.rotation.y += 0.008;
  jupiterOrbit.rotation.y += 0.002;
  saturnOrbit.rotation.y += 0.0009;
  uranusOrbit.rotation.y += 0.0004;
  neptuneOrbit.rotation.y += 0.0001; // Slowest

  // Planet rotation speeds
  mercury.rotation.y += 0.004;
  venus.rotation.y += 0.002;
  earth.rotation.y += 0.02;
  mars.rotation.y += 0.018;
  jupiter.rotation.y += 0.04;
  saturn.rotation.y += 0.038;
  uranus.rotation.y += 0.03;
  neptune.rotation.y += 0.032;

  controls.update();
  renderer.render(scene, camera);
}

animate();
