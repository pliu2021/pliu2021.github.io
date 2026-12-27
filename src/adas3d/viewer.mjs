import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';
import { normalizeM4, placeM4Mounts } from './m4-mounts.mjs';
import { createSensorVolumes } from './sensor-volumes.mjs';

const mount=document.querySelector('[data-adas3d]');
if(mount) init(mount).catch(error=>{console.warn('3D preview unavailable:',error);mount.dataset.state='error';});
async function init(root){
  const host=root.querySelector('.adas3d-stage');
  const canvas=root.querySelector('canvas');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.05;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x0d1117);
  scene.fog=new THREE.FogExp2(0x0d1117,.028);
  // Procedural HDR environment: daylight-blue sky, darker surroundings and
  // two soft-box highlights instead of an overexposed white room.
  const pmrem=new THREE.PMREMGenerator(renderer);
  const W=512,H=256,pixels=new Float32Array(W*H*4);
  const gauss=(v,m,s)=>Math.exp(-(((v-m)/s)**2));
  const ang=(a,b)=>Math.atan2(Math.sin(a-b),Math.cos(a-b));
  for(let j=0;j<H;j++)for(let i=0;i<W;i++){
    const theta=(i/W)*2*Math.PI-Math.PI,phi=(.5-j/H)*Math.PI,up=Math.max(0,Math.sin(phi));
    const sky=.10+.36*Math.pow(up,.62),horizon=.10*gauss(phi,0,.24);
    const key=1.75*gauss(ang(theta,-.9),0,.57)*gauss(phi,.72,.28);
    const rim=1.02*gauss(ang(theta,2.1),0,.50)*gauss(phi,.35,.17);
    const k=(j*W+i)*4;
    pixels[k]=sky*.75+horizon+key+rim*.78;
    pixels[k+1]=sky*.91+horizon+key*.99+rim*.88;
    pixels[k+2]=sky*1.17+horizon*1.04+key*.96+rim;
    pixels[k+3]=1;
  }
  const skyTexture=new THREE.DataTexture(pixels,W,H,THREE.RGBAFormat,THREE.FloatType);
  skyTexture.mapping=THREE.EquirectangularReflectionMapping;skyTexture.needsUpdate=true;
  const env=pmrem.fromEquirectangular(skyTexture);
  scene.environment=env.texture;scene.environmentIntensity=1;
  skyTexture.dispose();pmrem.dispose();
  const camera=new THREE.PerspectiveCamera(36,1,.05,110);
  const controls=new OrbitControls(camera,canvas);
  const focus=new THREE.Vector3(0,.65,0);
  const perceptionFocus=new THREE.Vector3(0,.94,-.35);
  camera.position.set(4.7,2.05,-5.7);
  controls.target.copy(focus);
  controls.enableDamping=true;
  controls.dampingFactor=.075;
  controls.enablePan=false;
  controls.minPolarAngle=.16;
  controls.maxPolarAngle=Math.PI/2-.055;
  controls.minDistance=4.8;
  controls.maxDistance=36;
  controls.autoRotate=!reduce.matches;
  controls.autoRotateSpeed=.38;
  controls.update();
  controls.addEventListener('start',()=>{controls.autoRotate=false;transition=null;});
  reduce.addEventListener('change',()=>{if(reduce.matches)controls.autoRotate=false;});

  const hemisphere=new THREE.HemisphereLight(0xc9d9ed,0x293342,1.0);
  scene.add(hemisphere);
  const light=(color,intensity,pos)=>{const l=new THREE.DirectionalLight(color,intensity);l.position.set(...pos);scene.add(l);};
  light(0xffffff,2.15,[-5,8,-5]);light(0xc3dcff,1.25,[6,4,3]);light(0xf3e9db,.85,[-3,3,7]);
  const floor=new THREE.Mesh(new THREE.PlaneGeometry(126,126),new THREE.MeshBasicMaterial({color:0x131b24,toneMapped:false}));
  floor.rotation.x=-Math.PI/2; floor.position.y=-.026;scene.add(floor);
  const grid=new THREE.GridHelper(70,70,0x667789,0x344351);
  grid.material.transparent=true;grid.material.opacity=.26;grid.position.y=-.014;scene.add(grid);

  const stageRing=new THREE.Mesh(new THREE.RingGeometry(3.0,3.035,128),new THREE.MeshBasicMaterial({color:0x71899d,transparent:true,opacity:.30,side:THREE.DoubleSide,depthWrite:false,toneMapped:false}));stageRing.rotation.x=-Math.PI/2;stageRing.position.y=-.010;scene.add(stageRing);
  const stageDisc=new THREE.Mesh(new THREE.CircleGeometry(3,128),new THREE.MeshBasicMaterial({color:0x1a2530,toneMapped:false}));stageDisc.rotation.x=-Math.PI/2;stageDisc.position.y=-.021;scene.add(stageDisc);
  const shadowCanvas=document.createElement('canvas');shadowCanvas.width=128;shadowCanvas.height=128;
  const cx=shadowCanvas.getContext('2d');const grad=cx.createRadialGradient(64,64,5,64,64,62);
  grad.addColorStop(0,'rgba(0,0,0,.7)');grad.addColorStop(.42,'rgba(0,0,0,.36)');grad.addColorStop(1,'rgba(0,0,0,0)');
  cx.fillStyle=grad;cx.fillRect(0,0,128,128);
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(3.2,6.45),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(shadowCanvas),transparent:true,depthWrite:false,opacity:1}));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=-.007;scene.add(shadow);
  for(const x of [-.815,.815])for(const z of [-1.449,1.448]){
    const contact=new THREE.Mesh(new THREE.PlaneGeometry(.58,1.18),new THREE.MeshBasicMaterial({map:shadow.material.map,transparent:true,opacity:.76,depthWrite:false}));
    contact.rotation.x=-Math.PI/2;contact.position.set(x,-.004,z);scene.add(contact);
  }


  const modelPromise=new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(root.dataset.model);
  const gltf=await modelPromise;
  const {model,box}=normalizeM4(gltf.scene);
  // Preserve the artist's original M Performance livery and carbon maps.
  // Upgrade only the clearcoat lighting response; no geometry is modified.
  const converted=new Map();
  model.traverse(o=>{
    if(!o.isMesh||!o.material)return;
    const source=o.material,name=source.name??'';
    if(/Meshesbody151Mtl|Mesheslivery1Mtl/i.test(name)){
      if(!converted.has(source)){
        converted.set(source,new THREE.MeshPhysicalMaterial({
          name:source.name,color:source.color?.clone()??new THREE.Color(0xffffff),map:source.map,
          roughness:.25,metalness:/body151/i.test(name)?.30:.18,clearcoat:.85,clearcoatRoughness:.17,
          side:source.side,transparent:source.transparent,opacity:source.opacity,alphaTest:source.alphaTest
        }));
      }
      o.material=converted.get(source);
    }else if(/Meshesled111Mtl/i.test(name)){source.emissive=new THREE.Color(0xcbe5ff);source.emissiveIntensity=.32;}
    else if(/Meshesredlight1Mtl/i.test(name)){source.emissive=new THREE.Color(0x9b0011);source.emissiveIntensity=.20;}
  });
  model.updateMatrixWorld(true);
  const actualSensors=placeM4Mounts(model,box);
  root.dataset.mountCoordinates=JSON.stringify(actualSensors.map(s=>({id:s.id,p:s.p})));
  root.dataset.modelSize=JSON.stringify(box.getSize(new THREE.Vector3()).toArray());
  const coverage=createSensorVolumes(actualSensors),scan=coverage.group;scene.add(scan);
  root.dataset.sensorSource='m4-geometry';
  root.dataset.sensors=String(actualSensors.length);
  root.dataset.sensorVolumes=String(coverage.emitters.length);
  root.dataset.radar=String(actualSensors.filter(s=>s.type==='radar').length);
  root.dataset.camera=String(actualSensors.filter(s=>s.type==='camera'||s.type==='fisheye').length);
  root.dataset.optical=String(actualSensors.filter(s=>s.type==='camera').length);
  root.dataset.fisheye=String(actualSensors.filter(s=>s.type==='fisheye').length);
  // The authoring pass and gltfpack have already consolidated geometry by
  // material. Keep indexed, quantized buffers and node transforms intact;
  // baking transforms into integer attributes would corrupt tiny details.
  let triangles=0,drawMeshes=0,authoredParts=null;
  model.traverse(o=>{
    if(o.userData?.parts)authoredParts=o.userData.parts;
    if(!o.isMesh)return;
    const g=o.geometry;triangles+=(g.index?g.index.count:g.attributes.position.count)/3;
    drawMeshes++;
    const mats=Array.isArray(o.material)?o.material:[o.material];
    for(const material of mats){material.envMapIntensity=1.0;if(material.transparent)o.renderOrder=3;}
  });
  scene.add(model);
  root.dataset.parts=String(drawMeshes);root.dataset.triangles=String(triangles);root.dataset.drawMeshes=String(drawMeshes);
  root.dataset.state='ready';

  const buttons=[...root.querySelectorAll('[data-adas-mode]')];let current='studio';
  const sensorButtons=[...root.querySelectorAll('[data-adas-sensor-type]')];
  for(const button of sensorButtons)button.addEventListener('click',()=>{
    const enabled=button.getAttribute('aria-pressed')!=='true';
    button.setAttribute('aria-pressed',String(enabled));coverage.setTypeVisible(button.dataset.adasSensorType,enabled);
  });
  const poses={studio:[4.7,2.05,-5.7],front:[0,1.23,-6.5],rear:[0,1.24,6.5],top:[0,28.5,1.05],side:[7.3,1.9,0]};
  // A rear-right elevated view keeps the vehicle front towards the top
  // and makes the vertically separated coverage shells legible in 3D.
  const scanPoses={volume:[5.5,10.6,12.2],front:[0,5.6,-14],rear:[0,5.6,14],top:[0,28.5,1.05],side:[14,5.8,0]};
  let transition=null,poseName='studio';
  function pose(name){
    controls.autoRotate=false;poseName=name;root.dataset.adasView=name;resize();
    const target=new THREE.Vector3(...(current==='perception'?scanPoses[name]??scanPoses.volume:poses[name]??poses.studio));
    const targetFocus=current==='perception'?perceptionFocus:focus;
    if(reduce.matches){transition=null;camera.position.copy(target);controls.target.copy(targetFocus);controls.update();}
    else transition={start:performance.now(),from:camera.position.clone(),to:target,
      fromFocus:controls.target.clone(),toFocus:targetFocus.clone()};
  }
  function mode(name){
    current=name;scan.visible=name==='perception';stageRing.visible=!scan.visible;stageDisc.visible=!scan.visible;root.dataset.mode=name;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.adasMode===name)));
    if(name==='perception'){controls.autoRotate=false;coverage.update(performance.now(),reduce.matches);pose('volume');}
    else {pose('studio');}
  }
  buttons.forEach(b=>b.addEventListener('click',()=>mode(b.dataset.adasMode)));
  root.querySelectorAll('[data-adas-view]').forEach(b=>b.addEventListener('click',()=>pose(b.dataset.adasView)));
  root.querySelector('[data-adas-reset]').addEventListener('click',()=>{pose(current==='perception'?'volume':'studio');});
  canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();
    if(e.key==='Home'){pose(current==='perception'?'volume':'studio');return;}
    const v=camera.position.clone().sub(controls.target);const s=new THREE.Spherical().setFromVector3(v);
    if(e.key==='ArrowLeft')s.theta-=.17;if(e.key==='ArrowRight')s.theta+=.17;
    if(e.key==='ArrowUp')s.phi=Math.max(.16,s.phi-.12);if(e.key==='ArrowDown')s.phi=Math.min(Math.PI/2-.055,s.phi+.12);
    camera.position.copy(new THREE.Vector3().setFromSpherical(s).add(controls.target));controls.update();controls.autoRotate=false;
  });
  function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.fov=poseName==='top'?(w/h<1.28?35:31):current==='perception'?(w<h?48:w/h<1.4?44:38):w<h?50:w/h<1.4?43:31;camera.updateProjectionMatrix();renderer.render(scene,camera);}
  new ResizeObserver(resize).observe(host);resize();
  let active=true, raf=0, last=performance.now();
  function frame(t){raf=0;if(!active||document.hidden)return;
    const delta=Math.min((t-last)/1000,.05);last=t;
    if(transition){const u=Math.min((t-transition.start)/650,1);const smooth=u*u*(3-2*u);
      camera.position.copy(transition.from).lerp(transition.to,smooth);controls.target.copy(transition.fromFocus).lerp(transition.toFocus,smooth);if(u===1)transition=null;}
    if(scan.visible)coverage.update(t,reduce.matches);
    controls.update(delta);renderer.render(scene,camera);raf=requestAnimationFrame(frame);}
  function schedule(){if(active&&!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)schedule();else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'100px'}).observe(host);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else schedule();});
  renderer.render(scene,camera);schedule();
}
