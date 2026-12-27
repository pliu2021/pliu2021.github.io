import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { sensors } from './sensors.mjs';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const mount=document.querySelector('[data-adas3d]');
if(mount) init(mount).catch(error=>{console.warn('3D preview unavailable:',error);mount.dataset.state='error';});
async function init(root){
  const host=root.querySelector('.adas3d-stage');
  const canvas=root.querySelector('canvas');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'});
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=.98;
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0x0d1117);
  scene.fog=new THREE.FogExp2(0x0d1117,.028);
  const pmrem=new THREE.PMREMGenerator(renderer);
  const room=new RoomEnvironment();
  const env=pmrem.fromScene(room,.018);
  scene.environment=env.texture;
  scene.environmentIntensity=.95;
  room.dispose();pmrem.dispose();
  const camera=new THREE.PerspectiveCamera(36,1,.05,110);
  const controls=new OrbitControls(camera,canvas);
  const focus=new THREE.Vector3(0,.78,0);
  camera.position.set(4.7,2.38,-5.7);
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
  light(0xffffff,2.25,[-5,8,-5]);light(0xb9d7ff,1.15,[6,4,3]);light(0xf3e9db,1.1,[-3,3,7]);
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


  const scan=new THREE.Group();scan.visible=false;scene.add(scan);
  const colors={camera:0x68baff,radar:0xff9a55,fisheye:0x66e0c3};
  const pulses=[];
  const fan=(sensor)=>{
    const [x,mountY,z]=sensor.p,heading=THREE.MathUtils.degToRad(sensor.heading),
      angle=THREE.MathUtils.degToRad(sensor.spread),radius=sensor.reach,color=colors[sensor.type];
    const y=.023,vertices=[x,y,z],edge=[],ix=[],segments=48;
    for(let i=0;i<=segments;i++){
      const a=heading-angle/2+angle*i/segments;const pt=[x+Math.sin(a)*radius,y,z+Math.cos(a)*radius];
      vertices.push(...pt);edge.push(new THREE.Vector3(...pt));if(i<segments)ix.push(0,i+1,i+2);
    }
    const geometry=new THREE.BufferGeometry();geometry.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));geometry.setIndex(ix);
    const mat=new THREE.MeshBasicMaterial({color,transparent:true,opacity:sensor.type==='radar'?.115:.095,side:THREE.DoubleSide,depthWrite:false,fog:false,toneMapped:false,blending:THREE.AdditiveBlending});
    const mesh=new THREE.Mesh(geometry,mat);mesh.renderOrder=1;scan.add(mesh);
    const outline=new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(x,y,z),...edge,new THREE.Vector3(x,y,z)]),
      new THREE.LineBasicMaterial({color,transparent:true,opacity:.75,depthWrite:false,fog:false,toneMapped:false}));scan.add(outline);
    for(const f of [.33,.66]){const points=[];for(let i=0;i<=40;i++){const a=heading-angle/2+angle*i/40;points.push(new THREE.Vector3(x+Math.sin(a)*radius*f,y,z+Math.cos(a)*radius*f));}
      scan.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(points),new THREE.LineBasicMaterial({color,transparent:true,opacity:.38,depthWrite:false,fog:false,toneMapped:false})));
    }
    const pulsePoints=[];for(let i=0;i<=40;i++){const a=heading-angle/2+angle*i/40;pulsePoints.push(new THREE.Vector3(Math.sin(a),0,Math.cos(a)));}
    const pulse=new THREE.Line(new THREE.BufferGeometry().setFromPoints(pulsePoints),new THREE.LineBasicMaterial({color,transparent:true,opacity:.55,depthWrite:false,fog:false,toneMapped:false}));
    pulse.position.set(x,.029,z);scan.add(pulse);pulses.push({pulse,radius,delay:pulses.length*.071});
    const dot=new THREE.Mesh(new THREE.SphereGeometry(sensor.id.includes('tele')?.034:.044,14,10),new THREE.MeshBasicMaterial({color,depthTest:false}));
    dot.position.set(x,mountY,z);dot.renderOrder=4;dot.name=sensor.id;scan.add(dot);
    const line=new THREE.Line(new THREE.BufferGeometry().setFromPoints([dot.position,new THREE.Vector3(x,.045,z)]),new THREE.LineBasicMaterial({color,transparent:true,opacity:.66,depthWrite:false}));scan.add(line);
  };

  root.dataset.sensors=String(sensors.length);
  root.dataset.radar=String(sensors.filter(s=>s.type==='radar').length);
  root.dataset.camera=String(sensors.filter(s=>s.type==='camera'||s.type==='fisheye').length);

  const modelPromise=new GLTFLoader().loadAsync(root.dataset.model);
  const gltf=await modelPromise;
  const model=gltf.scene;model.updateMatrixWorld(true);
  const actualSensors=model.children[0]?.userData?.sensors??model.userData?.sensors??sensors;actualSensors.forEach(fan);
  // Merge opaque geometry by material to greatly reduce draw calls.
  const byMaterial=new Map();
  model.traverse(o=>{if(!o.isMesh||Array.isArray(o.material))return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
    for(const attr of Object.keys(g.attributes))if(!['position','normal','uv'].includes(attr))g.deleteAttribute(attr);
    if(!g.attributes.normal)g.computeVertexNormals();
    if(!g.attributes.uv)g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(g.attributes.position.count*2),2));
    const set=byMaterial.get(o.material)||[];set.push(g);byMaterial.set(o.material,set);
  });
  const car=new THREE.Group();let triangles=0;
  for(const [material,geos] of byMaterial){const merged=mergeGeometries(geos,false);if(!merged)throw Error('Geometry merge failed');triangles+=merged.attributes.position.count/3;
    material.envMapIntensity=1.08;
    car.add(new THREE.Mesh(merged,material));geos.forEach(g=>g.dispose());}
  scene.add(car);
  root.dataset.parts=String(model.children[0]?.userData?.parts??model.userData?.parts??model.children.length);root.dataset.triangles=String(triangles);root.dataset.drawMeshes=String(car.children.length);
  root.dataset.state='ready';

  const buttons=[...root.querySelectorAll('[data-adas-mode]')];let current='studio';
  const poses={studio:[4.7,2.38,-5.7],front:[0,1.42,-6.5],rear:[0,1.43,6.5],top:[0,28.5,1.05],side:[7.3,1.9,0]};
  let transition=null,poseName='studio';
  function pose(name){
    controls.autoRotate=false;poseName=name;resize();
    const target=new THREE.Vector3(...poses[name]);
    if(reduce.matches){camera.position.copy(target);controls.target.copy(focus);controls.update();}
    else transition={start:performance.now(),from:camera.position.clone(),to:target};
  }
  function mode(name){
    current=name;scan.visible=name==='perception';stageRing.visible=!scan.visible;stageDisc.visible=!scan.visible;root.dataset.mode=name;
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.adasMode===name)));
    if(name==='perception'){controls.autoRotate=false;pose('top');}
    else {pose('studio');}
  }
  buttons.forEach(b=>b.addEventListener('click',()=>mode(b.dataset.adasMode)));
  root.querySelectorAll('[data-adas-view]').forEach(b=>b.addEventListener('click',()=>pose(b.dataset.adasView)));
  root.querySelector('[data-adas-reset]').addEventListener('click',()=>{pose(current==='perception'?'top':'studio');});
  canvas.addEventListener('keydown',e=>{if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key))return;e.preventDefault();
    if(e.key==='Home'){pose('studio');return;}
    const v=camera.position.clone().sub(controls.target);const s=new THREE.Spherical().setFromVector3(v);
    if(e.key==='ArrowLeft')s.theta-=.17;if(e.key==='ArrowRight')s.theta+=.17;
    if(e.key==='ArrowUp')s.phi=Math.max(.16,s.phi-.12);if(e.key==='ArrowDown')s.phi=Math.min(Math.PI/2-.055,s.phi+.12);
    camera.position.copy(new THREE.Vector3().setFromSpherical(s).add(controls.target));controls.update();controls.autoRotate=false;
  });
  function resize(){const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;
    camera.fov=poseName==='top'?31:w<h?50:w/h<1.4?43:31;camera.updateProjectionMatrix();renderer.render(scene,camera);}
  new ResizeObserver(resize).observe(host);resize();
  let active=true, raf=0, last=performance.now();
  function frame(t){raf=0;if(!active||document.hidden)return;
    const delta=Math.min((t-last)/1000,.05);last=t;
    if(transition){const u=Math.min((t-transition.start)/650,1);const smooth=u*u*(3-2*u);
      camera.position.copy(transition.from).lerp(transition.to,smooth);if(u===1)transition=null;}
    if(scan.visible&&!reduce.matches){for(const {pulse,radius,delay} of pulses){const phase=(t*.00043+delay)%1;pulse.scale.setScalar(Math.max(.05,phase*radius));pulse.material.opacity=(1-phase)*.55;}}
    controls.update(delta);renderer.render(scene,camera);raf=requestAnimationFrame(frame);}
  function schedule(){if(active&&!document.hidden&&!raf){last=performance.now();raf=requestAnimationFrame(frame);}}
  new IntersectionObserver(([entry])=>{active=entry.isIntersecting;if(active)schedule();else if(raf){cancelAnimationFrame(raf);raf=0;}},{rootMargin:'100px'}).observe(host);
  document.addEventListener('visibilitychange',()=>{if(document.hidden&&raf){cancelAnimationFrame(raf);raf=0;}else schedule();});
  renderer.render(scene,camera);schedule();
}
