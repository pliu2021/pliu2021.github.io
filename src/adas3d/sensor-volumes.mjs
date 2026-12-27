import * as THREE from 'three';

// These are deliberately visual-only elevation profiles, not measured or
// calibrated sensor specifications. Mount and heading come from model metadata.
// All geometry is in the individual sensor's local frame; the apex is (0,0,0).
export const volumeColors={camera:0x70bfff,radar:0xff9358,fisheye:0x66e0c3};
const ORIGIN=new THREE.Vector3();
const rad=THREE.MathUtils.degToRad;
const point=(x,y,z)=>new THREE.Vector3(x,y,z);

function meshGeometry(vertices,indices){
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices.flatMap(p=>p.toArray()),3));
  g.setIndex(indices);g.computeBoundingSphere();return g;
}
function linesGeometry(paths){
  const vertices=[];
  for(const path of paths)for(let i=1;i<path.length;i++)vertices.push(...path[i-1].toArray(),...path[i].toArray());
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(vertices,3));
  g.computeBoundingSphere();return g;
}
function samples(fn,n){return Array.from({length:n+1},(_,i)=>fn(i/n));}
function scaledPath(path,s){return path.map(p=>p.clone().multiplyScalar(s));}
function surfaceMaterial(color,opacity){
  return new THREE.MeshBasicMaterial({color,transparent:true,opacity,side:THREE.DoubleSide,
    depthWrite:false,forceSinglePass:true,fog:false,toneMapped:false});
}
function lineMaterial(color,opacity){
  return new THREE.LineBasicMaterial({color,transparent:true,opacity,depthWrite:false,fog:false,toneMapped:false});
}

// Build a regular sampled cap parameterization, its four curved boundary
// edges, and subtle interior lines. Used for radar lobes and camera frusta.
function gridCap(project,nu,nv){
  const vertices=[],ix=[];
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)vertices.push(project(2*i/nu-1,2*j/nv-1));
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){
    const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;
    ix.push(a,b,d,a,d,c);
  }
  const boundary=[
    ...samples(t=>project(-1+2*t,-1),nu),
    ...samples(t=>project(1,-1+2*t),nv).slice(1),
    ...samples(t=>project(1-2*t,1),nu).slice(1),
    ...samples(t=>project(-1,1-2*t),nv).slice(1)
  ];
  return {
    cap:meshGeometry(vertices,ix),boundary,
    rays:[project(-1,-1),project(1,-1),project(1,1),project(-1,1)],
    cross:[samples(t=>project(-1+2*t,0),nu),samples(t=>project(0,-1+2*t),nv)]
  };
}
function radarProfile(sensor){
  const horizontal=rad(Math.min(170,sensor.spread)*.5);
  const vertical=rad(sensor.id.includes('mrr')?10:15);
  return gridCap((u,v)=>{const a=u*horizontal,e=v*vertical,r=sensor.reach;
    return point(r*Math.sin(a)*Math.cos(e),r*Math.sin(e),r*Math.cos(a)*Math.cos(e));
  },24,5);
}
function cameraProfile(sensor){
  const h=rad(Math.min(165,sensor.spread)*.5),v=rad(sensor.id.includes('tele')?12:26);
  // A true rectangular pyramidal view, not another azimuth fan. Keep the
  // old display reach as the maximum diagonal distance, for a compact scene.
  const tanH=Math.tan(h),tanV=Math.tan(v);
  const z=sensor.reach/Math.hypot(1,tanH,tanV);
  return gridCap((u,w)=>point(u*z*tanH,w*z*tanV,z),1,1);
}
function fisheyeProfile(sensor){
  // Elliptical spherical cap, nearly a hemisphere in azimuth, so the lens'
  // peripheral field is visibly different from the two rectangular cameras.
  const half=rad(Math.min(179,sensor.spread)*.5),r=sensor.reach,vertical=.72;
  const project=(t,a)=>{const polar=t*half;return point(r*Math.sin(polar)*Math.cos(a),
    r*vertical*Math.sin(polar)*Math.sin(a),r*Math.cos(polar));};
  const az=48,rings=9,vertices=[project(0,0)],ix=[];
  for(let k=1;k<=rings;k++)for(let i=0;i<az;i++)vertices.push(project(k/rings,2*Math.PI*i/az));
  for(let i=0;i<az;i++)ix.push(0,1+i,1+(i+1)%az);
  for(let k=1;k<rings;k++)for(let i=0;i<az;i++){
    const a=1+(k-1)*az+i,b=1+(k-1)*az+(i+1)%az,c=a+az,d=b+az;ix.push(a,c,d,a,d,b);
  }
  const boundary=samples(t=>project(1,t*Math.PI*2),az);
  const rays=[0,.25,.5,.75].map(t=>project(1,t*Math.PI*2));
  const cross=[
    samples(t=>project(Math.abs(2*t-1),t<.5?Math.PI:0),24),
    samples(t=>project(Math.abs(2*t-1),t<.5?1.5*Math.PI:.5*Math.PI),24)
  ];
  return {cap:meshGeometry(vertices,ix),boundary,rays,cross};
}
function shellGeometry(boundary){
  // Fan of triangles joining the actual optical/radar center to the cap rim.
  // This is a closed volumetric boundary, not a projected plane.
  const vertices=[ORIGIN,...boundary],ix=[];
  for(let i=1;i<vertices.length-1;i++)ix.push(0,i,i+1);
  return meshGeometry(vertices,ix);
}

export function createSensorVolumes(sensors){
  const group=new THREE.Group(),emitters=[],categories=new Map();
  group.name='Sensor coverage volumes';group.visible=false;
  for(const [index,sensor] of sensors.entries()){
    if(!Array.isArray(sensor.p)||sensor.p.length!==3||!sensor.p.every(Number.isFinite)||
        !Number.isFinite(sensor.heading)||!Number.isFinite(sensor.reach)||sensor.reach<=0||
        !Number.isFinite(sensor.spread)||sensor.spread<=0)continue;
    const color=volumeColors[sensor.type];if(color===undefined)continue;
    const profile=sensor.type==='radar'?radarProfile(sensor):sensor.type==='camera'?cameraProfile(sensor):fisheyeProfile(sensor);
    const mount=new THREE.Group();mount.name=sensor.id;
    mount.position.fromArray(sensor.p);mount.rotation.y=rad(sensor.heading);
    mount.userData={sensorId:sensor.id,type:sensor.type,position:[...sensor.p],heading:sensor.heading};
    group.add(mount);
    if(!categories.has(sensor.type))categories.set(sensor.type,[]);
    categories.get(sensor.type).push(mount);

    const shape=surfaceMaterial(color,sensor.type==='radar'?.085:.067);
    mount.add(new THREE.Mesh(shellGeometry(profile.boundary),shape));
    const cap=new THREE.Mesh(profile.cap,surfaceMaterial(color,.047));mount.add(cap);
    const paths=[profile.boundary,...profile.rays.map(p=>[ORIGIN,p])];
    const boundaryLines=new THREE.LineSegments(linesGeometry(paths),lineMaterial(color,.56));mount.add(boundaryLines);
    // Faint 3D range contours and curves in the distant cap.
    const softPaths=[...profile.cross,...[.34,.68].map(t=>scaledPath(profile.boundary,t))];
    mount.add(new THREE.LineSegments(linesGeometry(softPaths),lineMaterial(color,.15)));

    // The animation is a moving cross-section through the volume. Scale is
    // relative to the same exact sensor position, never a world/ground offset.
    const sweep=new THREE.Group();mount.add(sweep);
    const sweepMat=surfaceMaterial(color,.075);
    const sweepFace=new THREE.Mesh(profile.cap,sweepMat);sweep.add(sweepFace);
    const sweepLineMat=lineMaterial(color,.7);
    sweep.add(new THREE.LineSegments(linesGeometry([profile.boundary,...profile.cross]),sweepLineMat));
    sweep.scale.setScalar(.52);
    emitters.push({sweep,sweepMat,sweepLineMat,phase:(index*.137)%1,period:sensor.type==='radar'?1500:sensor.type==='camera'?2700:2200});

    // Tiny embedded locator (one per sensor, not a ground projection).
    // Behind-panel radar mounts are still identifiable in perception mode.
    const dot=new THREE.Mesh(new THREE.SphereGeometry(sensor.id.includes('tele') ? .031 : .043,14,9),
      new THREE.MeshBasicMaterial({color,depthTest:false,depthWrite:false,toneMapped:false}));
    dot.renderOrder=9;mount.add(dot);
    const rim=new THREE.Mesh(new THREE.RingGeometry(.052,.063,24),
      new THREE.MeshBasicMaterial({color,transparent:true,opacity:.8,depthTest:false,depthWrite:false,
        side:THREE.DoubleSide,toneMapped:false}));
    rim.renderOrder=8;mount.add(rim);
  }
  return {
    group,emitters,categories,
    setTypeVisible(type,visible){for(const mount of categories.get(type)??[])mount.visible=visible;},
    update(t,reduceMotion){
      for(const {sweep,sweepMat,sweepLineMat,phase,period} of emitters){
        const p=reduceMotion ? .48 : (t/period+phase)%1;
        sweep.scale.setScalar(.055+p*.945);
        const fade=reduceMotion ? .35 : Math.sin(Math.PI*p)**.7;
        sweepMat.opacity=.075*fade;sweepLineMat.opacity=.76*fade;
      }
    }
  };
}
