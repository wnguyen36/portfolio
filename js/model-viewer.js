// model-viewer.js — interactive STL viewer for project pages.
// Loaded on demand by project.js, so pages without 3D models never
// download three.js. The "three" import is mapped in project.html.

import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { STLLoader } from "three/addons/loaders/STLLoader.js";

const VIEW_DIR = new THREE.Vector3(1, 0.75, 1.2).normalize();
const ZOOM_MIN = 0.5;
const ZOOM_MAX = 3;

// Renders the models ([{ src, label }]) into `stage`, one at a time.
export function mountViewer(stage) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const canvas = renderer.domElement;
  canvas.className = "model-viewer__canvas";
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "img");
  stage.appendChild(canvas);

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a8a8a, 2));
  const key = new THREE.DirectionalLight(0xffffff, 2);
  key.position.set(3, 5, 2);
  scene.add(key);

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 5000);
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.enableZoom = false; // keep the wheel free for page scrolling
  controls.autoRotate = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  controls.autoRotateSpeed = 1.5;
  controls.addEventListener("start", () => { controls.autoRotate = false; });
  // Sideways swipes rotate; vertical swipes still scroll the page on touch.
  canvas.style.touchAction = "pan-y";

  const loader = new STLLoader();
  const cache = new Map();
  let current = null;
  let request = 0;
  let zoom = 1;

  function render() {
    renderer.render(scene, camera);
  }

  // Places the camera so the whole model fits, whatever the stage's shape.
  function frame(direction) {
    if (!current) return;
    const halfV = THREE.MathUtils.degToRad(camera.fov / 2);
    const halfH = Math.atan(Math.tan(halfV) * camera.aspect);
    const distance = (current.userData.radius * 1.05) / Math.sin(Math.min(halfV, halfH));
    camera.position.copy(direction).multiplyScalar(distance / zoom);
    controls.update();
    render();
  }

  function resize() {
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    frame(camera.position.clone().normalize());
  }

  async function load(src) {
    if (cache.has(src)) return cache.get(src);
    const geometry = await loader.loadAsync(src);
    geometry.rotateX(-Math.PI / 2); // CAD files are Z-up, three.js is Y-up
    geometry.center();
    geometry.computeBoundingSphere();

    const group = new THREE.Group();
    group.add(new THREE.Mesh(geometry, new THREE.MeshStandardMaterial({
      color: 0xd4d4d4, roughness: 0.8, side: THREE.DoubleSide,
      polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
    })));
    group.add(new THREE.LineSegments(
      new THREE.EdgesGeometry(geometry, 30),
      new THREE.LineBasicMaterial({ color: 0x0a0a0a })
    ));
    group.userData.radius = geometry.boundingSphere.radius;
    cache.set(src, group);
    return group;
  }

  async function show(model) {
    const id = ++request;
    const group = await load(model.src);
    if (id !== request) return; // a newer selection won
    if (current) scene.remove(current);
    current = group;
    scene.add(group);
    canvas.setAttribute("aria-label", `3D model: ${model.label}. Use the left and right arrow keys to rotate.`);
    reset();
  }

  function reset() {
    zoom = 1;
    frame(VIEW_DIR);
  }

  function zoomBy(factor) {
    zoom = THREE.MathUtils.clamp(zoom * factor, ZOOM_MIN, ZOOM_MAX);
    frame(camera.position.clone().normalize());
  }

  canvas.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    controls.autoRotate = false;
    const angle = e.key === "ArrowLeft" ? -0.2 : 0.2;
    camera.position.applyAxisAngle(camera.up, angle);
    controls.update();
    render();
  });

  camera.position.copy(VIEW_DIR);
  new ResizeObserver(resize).observe(stage);

  // Only animate while the viewer is on screen.
  new IntersectionObserver(([entry]) => {
    renderer.setAnimationLoop(entry.isIntersecting ? () => { controls.update(); render(); } : null);
  }).observe(stage);

  return { show, reset, zoomBy, render, canvas };
}
