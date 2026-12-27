import * as THREE from 'three';
import { sensors as referenceLayout } from './sensors.mjs';
// Retain the owner's illustrative layout, remapped onto the licensed M4 mesh.
// These are geometric display anchors, not a factory M4 sensor specification.
export function normalizeM4(scene){
 const group=new THREE.Group();group.name='M4 Competition';group.add(scene);
 scene.rotation.y=Math.PI;group.updateMatrixWorld(true);
 let box=new THREE.Box3().setFromObject(group),size=box.getSize(new THREE.Vector3()),center=box.getCenter(new THREE.Vector3());
 const scale=4.79/size.z;group.scale.setScalar(scale);group.position.set(-center.x*scale,-box.min.y*scale,-center.z*scale);
 group.updateMatrixWorld(true);box=new THREE.Box3().setFromObject(group);
 return {model:group,box,scale};
}
export function placeM4Mounts(model,box){
 const mesh=[],windows=[];model.traverse(o=>{if(!o.isMesh)return;mesh.push(o);if(/windows/i.test(o.material?.name??''))windows.push(o);});
 const ray=new THREE.Raycaster();ray.near=0;ray.far=6;
 const size=box.getSize(new THREE.Vector3()),half= size.z/2,above=size.y;
 const point=(start,dir,objects,bias)=>{ray.set(start,dir);const hit=ray.intersectObjects(objects,false)[0];return hit?hit.point.clone().addScaledVector(dir,-bias):null;};
 function longitudinal(x,y,front,objects=mesh,bias=.016){
   const z=front?-(half+.7):half+.7,dir=new THREE.Vector3(0,0,front?1:-1);
   return point(new THREE.Vector3(x,y,z),dir,objects,bias);
 }
 // Mirrors are the upper outboard geometry; find their actual center by
 // examining the vertices of the real licensed surface in vehicle coordinates.
 function mirror(side){
  const v=new THREE.Vector3(),outer=[];let max=0;
  for(const o of mesh){const a=o.geometry.getAttribute('position');for(let i=0;i<a.count;i++){v.fromBufferAttribute(a,i).applyMatrix4(o.matrixWorld);if(v.y<above*.61||v.y>above*.89||v.z>-.02||v.z< -1.6)continue;const width=v.x*side;if(width<.88)continue;if(width>max){max=width;}outer.push(v.clone());}}
  const edge=outer.filter(p=>p.x*side>max-.055);
  if(edge.length){const center=edge.reduce((sum,p)=>sum.add(p),new THREE.Vector3()).divideScalar(edge.length);
    const dir=new THREE.Vector3(-side,0,0);
    return point(new THREE.Vector3(side*(size.x/2+.5),center.y-.014,center.z),dir,mesh,.016)??center;}
  return new THREE.Vector3(side*(size.x/2-.025),above*.75,-.57);
 }
 const anchors={};const val=(p,f)=>p??new THREE.Vector3(...f);
 for(const side of [-1,1]){
  const n=side===-1?'left':'right';
  anchors['front-'+n+'-srr']=val(longitudinal(side*.80,.55,true,mesh,-.025),[side*.80,.55,-2.16]);
  anchors['rear-'+n+'-srr']=val(longitudinal(side*.80,.59,false,mesh,-.025),[side*.80,.59,2.16]);
  anchors['mirror-'+n+'-fisheye']=mirror(side);
 }
 anchors['front-right-mrr']=val(longitudinal(.13,.74,true,mesh,-.012),[.13,.74,-half+.03]);
 anchors['grille-fisheye']=val(longitudinal(0,.82,true,mesh,.022),[0,.82,-half]);
 anchors['tailgate-fisheye']=val(longitudinal(0,.76,false,mesh,.022),[0,.76,half]);
 for(const [id,x,front] of [['front-wide',-.047,true],['front-tele',.047,true],['rear-wide',0,false]]){
  let p=null;for(const fraction of [.91,.88,.85,.82]){p=longitudinal(x,above*fraction,front,windows,.017);if(p)break;}
  anchors[id]=val(p,[x,above*.88,front?-.27:.85]);
 }
 return referenceLayout.map(s=>({...s,p:anchors[s.id].toArray().map(n=>Number(n.toFixed(5)))}));
}
