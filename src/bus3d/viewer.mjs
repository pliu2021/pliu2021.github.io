import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

export async function mountBusViewer(dialog) {
  const stage = dialog.querySelector('.bus-stage');
  const canvas = stage.querySelector('canvas');
  let renderer, controls, environment, observer;
  let disposed = false;
  try {
    renderer = new THREE.WebGLRenderer({canvas, antialias: true, alpha: false, powerPreference: 'high-performance'});
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x161b22);
    const pmrem = new THREE.PMREMGenerator(renderer);
    const room = new RoomEnvironment();
    environment = pmrem.fromScene(room, .04);
    scene.environment = environment.texture;
    room.dispose(); pmrem.dispose();
    const camera = new THREE.PerspectiveCamera(36, 1, .05, 200);
    const gltf = await new GLTFLoader().loadAsync(dialog.dataset.model);
    const model = gltf.scene;
    model.updateMatrixWorld(true);
    const initialBounds = new THREE.Box3().setFromObject(model);
    const center = initialBounds.getCenter(new THREE.Vector3());
    const size = initialBounds.getSize(new THREE.Vector3());
    // Recenter only for the studio display; the original supplied file and geometry remain intact.
    model.position.sub(center);
    model.position.y += size.y / 2;
    model.updateMatrixWorld(true);
    scene.add(model);
    const focus = new THREE.Vector3(0, size.y * .52, 0);
    const groundCanvas=document.createElement('canvas');
    groundCanvas.width=groundCanvas.height=128;
    const ctx=groundCanvas.getContext('2d');
    const gradient=ctx.createRadialGradient(64,64,5,64,64,64);
    gradient.addColorStop(0,'rgba(0,0,0,.7)');gradient.addColorStop(.55,'rgba(0,0,0,.29)');gradient.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=gradient;ctx.fillRect(0,0,128,128);
    const shadowTex=new THREE.CanvasTexture(groundCanvas);
    const shadow=new THREE.Mesh(new THREE.PlaneGeometry(size.x*1.35,size.z*2.7),new THREE.MeshBasicMaterial({map:shadowTex,transparent:true,opacity:.85,depthWrite:false}));
    shadow.rotation.x=-Math.PI/2;shadow.position.y=-.018;scene.add(shadow);
    const fill=new THREE.HemisphereLight(0xe4eeff,0x44444a,.65);scene.add(fill);
    const light=(color,intensity,position)=>{const l=new THREE.DirectionalLight(color,intensity);l.position.set(...position);scene.add(l)};
    light(0xfff0de,2,[10,20,14]);light(0xa6c8ff,1.3,[-8,10,-10]);
    controls = new OrbitControls(camera, canvas);
    controls.target.copy(focus);
    controls.enablePan=false;
    controls.enableDamping=false;
    controls.minPolarAngle=.08;
    controls.maxPolarAngle=Math.PI/2+.03;
    const direction=new THREE.Vector3(1,.43,1.48).normalize();
    let previousSize=null;
    let initialized=false;
    function frame() {
      if (disposed || !dialog.open) return;
      renderer.render(scene,camera);
    }
    function resize() {
      if(disposed||!dialog.open)return;
      const w=Math.max(1,stage.clientWidth),h=Math.max(1,stage.clientHeight);
      const oldAspect=camera.aspect;camera.aspect=w/h;
      const halfFov=THREE.MathUtils.degToRad(camera.fov/2);
      const horizontal=Math.atan(Math.tan(halfFov)*camera.aspect);
      const box = new THREE.Box3().setFromObject(model);
      const corners=[];
      for(const x of [box.min.x,box.max.x])for(const y of [box.min.y,box.max.y])for(const z of [box.min.z,box.max.z])corners.push(new THREE.Vector3(x,y,z).sub(focus));
      const right=new THREE.Vector3().crossVectors(new THREE.Vector3(0,1,0),direction).normalize();
      const up=new THREE.Vector3().crossVectors(direction,right).normalize();
      const required=Math.max(...corners.map(v=>v.dot(direction)+Math.max(Math.abs(v.dot(right))/Math.tan(horizontal),Math.abs(v.dot(up))/Math.tan(halfFov))))*1.18;
      controls.minDistance=Math.max(3,required*.38);controls.maxDistance=required*3;
      if(!initialized || (previousSize!==null&&Math.abs(oldAspect-camera.aspect)>.15)){
        camera.position.copy(focus).addScaledVector(direction,required);controls.target.copy(focus);initialized=true;
      }
      previousSize=[w,h];
      camera.updateProjectionMatrix();renderer.setSize(w,h,false);controls.update();frame();
    }
    controls.addEventListener('change',frame);
    observer = new ResizeObserver(resize);observer.observe(stage);
    canvas.addEventListener('webglcontextlost',event=>{event.preventDefault();dialog.dataset.state='error';});
    // The first successful render is the readiness signal, not only a file download.
    if(dialog.open)resize();
    dialog.dataset.state='ready';
    dialog.dataset.triangles=String(model.children.reduce((sum,o)=>sum+(o.isMesh?(o.geometry.index?.count||o.geometry.attributes.position.count)/3:0),0));
    return {resume:resize};
  } catch(error) {
    disposed=true;observer?.disconnect();controls?.dispose();environment?.dispose();renderer?.dispose();
    throw error;
  }
}
