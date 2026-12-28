import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Scale the studio to each vehicle, without changing its geometry or materials.
function studio(scene, model, size) {
  const length = Math.max(size.x, size.z);
  const background = new THREE.Color(0x101316);
  scene.background = background;
  scene.fog = new THREE.Fog(background, length * 3.48, length * 4.65);
  scene.environmentIntensity = .72;
  scene.add(new THREE.HemisphereLight(0xe4eeff, 0x41444c, .55));

  const key = new THREE.DirectionalLight(0xfff1de, 2.15);
  key.position.set(.5, 1.65, .85).multiplyScalar(length);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  const span = length * .82;
  Object.assign(key.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: .01, far: length * 4 });
  key.shadow.camera.updateProjectionMatrix();
  key.shadow.radius = 5;
  key.shadow.bias = -.00025;
  const rim = new THREE.DirectionalLight(0xb9dbff, 1.8);
  rim.position.set(-1, .7, -1.2);
  scene.add(key, rim);

  // One matte floor texture with a pool of light, fine joints and soft
  // underbody occlusion. The directional shadow above follows the real mesh.
  const surface = document.createElement('canvas');
  surface.width = surface.height = 1024;
  const ctx = surface.getContext('2d');
  ctx.translate(512, 512);
  const wash = ctx.createRadialGradient(0, 0, 64, 0, 0, 510);
  wash.addColorStop(0, '#636e78');
  wash.addColorStop(.42, '#404c57');
  wash.addColorStop(1, '#101316');
  ctx.fillStyle = wash;
  ctx.fillRect(-512, -512, 1024, 1024);
  ctx.strokeStyle = '#0a101833';
  for (let i = -480; i < 512; i += 64) {
    ctx.beginPath();
    ctx.moveTo(-512, i); ctx.lineTo(512, i);
    ctx.moveTo(i, -512); ctx.lineTo(i, 512);
    ctx.stroke();
  }
  ctx.save();
  ctx.scale(172 * size.x / length + 8, 172 * size.z / length + 8);
  const occlusion = ctx.createRadialGradient(0, 0, .35, 0, 0, 1);
  occlusion.addColorStop(0, '#000e');
  occlusion.addColorStop(.75, '#0009');
  occlusion.addColorStop(1, '#0000');
  ctx.fillStyle = occlusion;
  ctx.fillRect(-1, -1, 2, 2);
  ctx.restore();

  // Find actual tread contact patches, including the multiple axles on the
  // truck and bus. Collapse nearby vertices to one soft mark per texel cell.
  const scale = surface.width / (length * 3.6);
  const point = new THREE.Vector3();
  const patches = new Set();
  model.updateMatrixWorld(true);
  model.traverse(mesh => {
    if (!mesh.isMesh) return;
    const positions = mesh.geometry.attributes.position;
    for (let i = 0; i < positions.count; i++) {
      point.fromBufferAttribute(positions, i).applyMatrix4(mesh.matrixWorld);
      if (point.y > size.y * .022) continue;
      const x = Math.round(point.x * scale / 3) * 3;
      const z = Math.round(point.z * scale / 3) * 3;
      const cell = x * surface.width + z;
      if (patches.has(cell)) continue;
      patches.add(cell);
      const shade = ctx.createRadialGradient(x, z, 0, x, z, 9);
      shade.addColorStop(0, '#000b');
      shade.addColorStop(1, '#0000');
      ctx.fillStyle = shade;
      ctx.fillRect(x - 9, z - 9, 18, 18);
    }
  });
  const map = new THREE.CanvasTexture(surface);
  map.colorSpace = THREE.SRGBColorSpace;
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(length * 3.6, length * 3.6),
    new THREE.MeshBasicMaterial({ map, toneMapped: false }));
  floor.rotation.x = -Math.PI / 2;
  const shadow = new THREE.Mesh(floor.geometry, new THREE.ShadowMaterial({ opacity: .48 }));
  shadow.rotation.copy(floor.rotation);
  shadow.position.y = length * .0001;
  shadow.receiveShadow = true;
  scene.add(floor, shadow);
}

function release(scene) {
  const resources = new Set();
  scene.traverse(object => {
    if (object.shadow) resources.add(object.shadow);
    if (!object.geometry) return;
    resources.add(object.geometry);
    for (const material of [object.material].flat()) {
      resources.add(material);
      for (const value of Object.values(material)) if (value?.isTexture) resources.add(value);
    }
  });
  for (const resource of resources) resource.dispose();
}

export async function mountViewer(dialog, file, signal) {
  const stage = dialog.querySelector('.model-stage');
  const canvas = stage.querySelector('canvas');
  const progress = dialog.querySelector('progress');
  const scene = new THREE.Scene();
  const manager = new THREE.LoadingManager();
  let renderer, controls, environment, observer;
  signal.addEventListener('abort', () => {
    manager.abort();
    observer?.disconnect();
    controls?.dispose();
    release(scene);
    environment?.dispose();
    renderer?.dispose();
    renderer?.forceContextLoss();
  }, { once: true });

  // Fail before requesting the model if the device has no WebGL 2 support.
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = .95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  // Only the camera moves. Compute the shadow map once.
  renderer.shadowMap.autoUpdate = false;
  renderer.shadowMap.needsUpdate = true;

  // A glTF manifest is tiny compared with its external buffers. Count
  // completed resources for that format and bytes for standalone GLBs.
  const binary = new URL(file).pathname.endsWith('.glb');
  manager.onProgress = (_, done, total) => {
    if (!binary && !signal.aborted) progress.value = done / total;
  };
  const { scene: model } = await new GLTFLoader(manager).loadAsync(file, event => {
    if (binary && !signal.aborted && event.total) progress.value = event.loaded / event.total;
  });
  if (signal.aborted) { release(model); return; }

  const bounds = new THREE.Box3().setFromObject(model, true);
  const size = bounds.getSize(new THREE.Vector3());
  const length = Math.max(size.x, size.z);
  model.position.sub(bounds.getCenter(new THREE.Vector3()));
  model.position.y += size.y / 2;
  model.traverse(object => { if (object.isMesh) object.castShadow = true; });
  scene.add(model);
  studio(scene, model, size);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  try {
    environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
  } finally {
    room.dispose();
    pmrem.dispose();
  }

  // Match the orthographic Blender posters, including their viewing angle.
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, .01, length * 8);
  const focus = new THREE.Vector3(0, size.y / 2, 0);
  camera.position.set(19, 10, 27).setLength(length * 3).add(focus);
  controls = new OrbitControls(camera, canvas);
  controls.target.copy(focus);
  controls.enablePan = false;
  controls.minPolarAngle = .05;
  controls.maxPolarAngle = Math.PI / 2 - .05;
  controls.rotateSpeed = .65;
  controls.minZoom = .65;
  controls.maxZoom = 3.5;
  controls.update();
  controls.saveState();

  function frame() {
    if (dialog.open && !signal.aborted) renderer.render(scene, camera);
  }
  function resize() {
    if (!dialog.open || signal.aborted) return;
    const { clientWidth: w, clientHeight: h } = stage;
    if (!w || !h) return;
    const halfWidth = length * Math.max(.6075, .34 * w / h);
    const halfHeight = halfWidth * h / w;
    Object.assign(camera, { left: -halfWidth, right: halfWidth, top: halfHeight, bottom: -halfHeight });
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    frame();
  }
  const actions = {
    zoomIn: () => controls.dollyIn(.8),
    zoomOut: () => controls.dollyOut(.8),
    reset: () => controls.reset()
  };
  const keys = {
    ArrowLeft: () => controls.rotateLeft(.2), ArrowRight: () => controls.rotateLeft(-.2),
    ArrowUp: () => controls.rotateUp(.15), ArrowDown: () => controls.rotateUp(-.15),
    '+': actions.zoomIn, '=': actions.zoomIn, '-': actions.zoomOut, Home: actions.reset
  };
  canvas.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || !Object.hasOwn(keys, event.key)) return;
    event.preventDefault();
    keys[event.key]();
  }, { signal });
  for (const button of dialog.querySelectorAll('[data-action]')) {
    button.addEventListener('click', actions[button.dataset.action], { signal });
  }
  controls.addEventListener('change', frame);
  observer = new ResizeObserver(resize);
  observer.observe(stage);
  resize();
}
