// 1. Smooth Scroll (Lenis)
const lenis = new Lenis();
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

// 2. Three.js Liquid Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#canvas3d'), alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Create a Liquid Sphere (TorusKnot with Shaders vibe)
const geometry = new THREE.TorusKnotGeometry(2, 0.6, 150, 20);
const material = new THREE.MeshPhysicalMaterial({
    color: 0x00FFFF, wireframe: true, transmission: 0.5, thickness: 1
});
const mesh = new THREE.Mesh(geometry, material);
scene.add(mesh);

camera.position.z = 6;

function animate3D() {
    requestAnimationFrame(animate3D);
    mesh.rotation.y += 0.005;
    mesh.rotation.z += 0.002;
    // Mouse Interaction with Mesh
    mesh.position.x = gsap.utils.interpolate(mesh.position.x, mouse.x * 2, 0.1);
    mesh.position.y = gsap.utils.interpolate(mesh.position.y, mouse.y * 2, 0.1);
    renderer.render(scene, camera);
}

// 3. Interactions
let mouse = { x: 0, y: 0 };
window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) - 0.5;
    mouse.y = -(e.clientY / window.innerHeight) + 0.5;
    gsap.to(".cursor", { x: e.clientX, y: e.clientY, duration: 0.2 });
});

// 4. GSAP Entrance
gsap.from(".reveal-text", {
    y: 200, opacity: 0, duration: 1.5, stagger: 0.3, ease: "power4.out"
});

animate3D();