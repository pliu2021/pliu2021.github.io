import * as T from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { GLTFExporter } from 'three/addons/exporters/GLTFExporter.js';
import { mergeGeometries, mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { readFileSync,writeFileSync } from 'node:fs';
import { sensors } from './sensors.mjs';
// Node polyfill used by the Three.js exporter (binary GLB, no textures).
globalThis.FileReader=class {readAsArrayBuffer(blob){blob.arrayBuffer().then(a=>{this.result=a;this.onloadend?.()})}readAsDataURL(blob){blob.arrayBuffer().then(a=>{this.result='data:'+blob.type+';base64,'+Buffer.from(a).toString('base64');this.onloadend?.()})}};
const args=process.argv.slice(2), base=readFileSync(args[0]??'/tmp/ix3-base.glb');
const gltf=await new GLTFLoader().parseAsync(base.buffer.slice(base.byteOffset,base.byteOffset+base.byteLength),'');
const car=new T.Group();car.name='Neue Klasse iX3';car.add(gltf.scene);car.updateMatrixWorld(true);
const shell=[];gltf.scene.traverse(o=>{if(o.isMesh&&/body|glazing|roof/i.test(o.name))shell.push(o)});
if(shell.length<3)throw new Error('Sculta shell parts not found: '+gltf.scene.children.map(x=>x.name));
const mat=(name,color,metalness=0,roughness=.4,emissive=0,emissiveIntensity=0)=>new T.MeshStandardMaterial({name,color,metalness,roughness,emissive,emissiveIntensity,side:T.DoubleSide});
const blue=shell.find(o=>/body/i.test(o.name)).material;blue.name='Ocean metallic paint';blue.color.setHex(0x345d83);blue.metalness=.50;blue.roughness=.32;
for(const o of shell)if(/roof/i.test(o.name))o.material=blue;
const black=mat('Gloss black trim',0x0b121a,.10,.34),seal=mat('Rubber panel seams',0x15222e,0,.68),
 alloy=mat('Diamond-cut aluminum',0xc6d1d8,.92,.19),rim=mat('Graphite wheel',0x242a34,.8,.28),chrome=mat('Satin chrome',0xb7c9da,.85,.18),
 lens=mat('Lamp smoked optic',0x080f19,.18,.23),white=mat('Daylight LED',0xf3fbff,.1,.19,0xcceeff,1.4),red=mat('Tail LED',0xc90816,.1,.26,0xc5000d,1.05),
 stripe=mat('Dark lower aero',0x202730,.18,.38),glass=mat('Panoramic roof glass',0x10232f,.55,.13),
 cam=mat('Camera lens',0x061625,.6,.045),lightBlue=mat('Roundel blue',0x2879d0,.22,.28),roundelWhite=mat('Roundel white',0xf4f6fa,.18,.24);
const V=(x,l,h)=>new T.Vector3(x,h,-l);
const ray=new T.Raycaster();ray.near=0;ray.far=14;
function project(start,direction,bias=.008,targets=shell){ray.set(start,direction);const hit=ray.intersectObjects(targets,false)[0];if(hit)return hit.point.clone().addScaledVector(direction,-bias);return null;}
const front=(x,h,b=.012)=>project(V(x,4,h),new T.Vector3(0,0,1),b)??V(x,2.31-.23*Math.abs(x),h);
const rear=(x,h,b=.012)=>project(V(x,-4,h),new T.Vector3(0,0,-1),b)??V(x,-2.30+.17*Math.abs(x),h);
function side(s,l,h,b=.008){
 const direction=new T.Vector3(-s,0,0);
 // At the swept screen and roof ends, snap out-of-envelope points onto the
 // nearest actual silhouette, rather than inventing a protruding panel.
 for(let k=0;k<=24;k++){const hit=project(V(s*3,l,h-k*.0045),direction,b);if(hit)return hit;}
 for(let k=1;k<=10;k++){const inside=l-Math.sign(l)*k*.015;const hit=project(V(s*3,inside,h),direction,b);if(hit)return hit;}
 return V(s*(h>1.10?.50:.86),l,Math.min(h,1.1));
}
const top=(x,l,b=.006)=>project(V(x,l,4),new T.Vector3(0,-1,0),b)??V(x,l,1.63);
function add(name,g,m){const o=new T.Mesh(g,m);o.name=name;car.add(o);return o}
function surface(name,poly,map,m,n=5){
 // Subdivide every planar triangle before ray-projecting it onto the loft;
 // this follows bumper curvature, unlike a flat decal plate.
 const vecs=poly.map(p=>new T.Vector2(...p));const tris=T.ShapeUtils.triangulateShape(vecs,[]);const positions=[],idx=[];
 for(const face of tris){const a=vecs[face[0]],b=vecs[face[1]],c=vecs[face[2]],id=[];
  for(let i=0;i<=n;i++){id[i]=[];for(let j=0;j<=n-i;j++){
    const u=i/n,w=j/n,p=a.clone().multiplyScalar(1-u-w).addScaledVector(b,u).addScaledVector(c,w);
    const v=map(p.x,p.y);id[i][j]=positions.length/3;positions.push(v.x,v.y,v.z);
  }}
  for(let i=0;i<n;i++)for(let j=0;j<n-i;j++){
    idx.push(id[i][j],id[i+1][j],id[i][j+1]);
    if(j<n-i-1)idx.push(id[i+1][j],id[i+1][j+1],id[i][j+1]);
  }
 }
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(positions,3));g.setIndex(idx);g.computeVertexNormals();return add(name,g,m)
}
function stroke(name,poly,map,r,m,closed=false){
 const pts=[];for(let i=0;i<poly.length-1;i++){const a=poly[i],b=poly[i+1],n=Math.max(2,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.045));for(let j=0;j<n;j++){const t=j/n;pts.push(map(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t))}}
 pts.push(map(...poly.at(-1)));if(closed)pts.push(pts[0].clone());
 const curve=new T.CatmullRomCurve3(pts,false,'centripetal');return add(name,new T.TubeGeometry(curve,Math.max(8,pts.length),r,5,false),m)
}
const mir=(s,poly)=>poly.map(([x,h])=>[s*x,h]);
function ellipse(cx,cy,rx,ry,n=32){return Array.from({length:n},(_,i)=>{const a=i*2*Math.PI/n;return[cx+rx*Math.cos(a),cy+ry*Math.sin(a)]})}
function ovalRect(cx,cy,w,h,r){const p=[];for(let k=0;k<4;k++){const a=k*Math.PI/2, x=cx+Math.cos(a+Math.PI/4)*(w/2-r)*Math.SQRT2,y=cy+Math.sin(a+Math.PI/4)*(h/2-r)*Math.SQRT2;for(let j=0;j<=6;j++){const t=a+j*Math.PI/12;p.push([x+r*Math.cos(t),y+r*Math.sin(t)])}}return p}
function bodyF(x,h){return front(x,h,.021)}
function bodyR(x,h){return rear(x,h,.021)}
// Signature Neue Klasse face: vertical paired kidneys, dark flush headlamps,
// slim slanted double signatures, lower angular air blades and central duct.
for(const s of [-1,1]){
 const S=s<0?'L':'R';
 const lamp=mir(s,[[.184,.969],[.43,.973],[.67,.991],[.80,.988],[.882,.953],[.848,.929],[.72,.877],[.51,.854],[.19,.858]]);
 surface('Headlight housing '+S,lamp,bodyF,lens,9);
 stroke('Headlight perimeter '+S,[...lamp,lamp[0]],(x,h)=>front(x,h,.026),.004,black);
 const inner=mir(s,[[.207,.944],[.54,.95],[.593,.934],[.567,.863],[.207,.869]]);
 stroke('Inner light surround '+S,[...inner,inner[0]],(x,h)=>front(x,h,.028),.003,chrome);
 for(let i=0;i<3;i++){stroke('Light horizontal '+S+i,mir(s,[[.234,.877+i*.005],[.49,.879+i*.005],[.59,.897+i*.005]]),(x,h)=>front(x,h,.030),.0025,chrome)}
 // Two white angled DRL chevrons in each light.
 for(const x of [.617,.801]){const shape=[[x-.028,.961],[x+.027,.965],[x-.027,.921],[x-.060,.882],[x-.084,.884],[x-.039,.937]];
 surface('DRL '+S+x,mir(s,shape),(a,b)=>front(a,b,.034),white,5)}
 const kidney=mir(s,[[.025,.923],[.047,.972],[.095,.99],[.151,.979],[.182,.944],[.181,.747],[.157,.705],[.065,.704],[.028,.746]]);
 surface('Kidney black '+S,kidney,(x,h)=>front(x,h,.030),black,8);
 stroke('Kidney surround '+S,[...kidney,kidney[0]],(x,h)=>front(x,h,.038),.012,black);
 const k2=mir(s,[[.037,.918],[.055,.961],[.096,.978],[.146,.965],[.167,.94],[.167,.754],[.146,.719],[.074,.719],[.042,.753]]);
 stroke('Kidney illuminated chrome '+S,[...k2,k2[0]],(x,h)=>front(x,h,.046),.0048,white);
 for(let i=0;i<4;i++){const x=.061+i*.027;stroke('Kidney grille rib '+S+i,mir(s,[[x,.76],[x,.90],[x,.94]]),(a,b)=>front(a,b,.034),.0022,rim)}
 // M-style lower intakes wrap toward the wheel.
 const inlet=mir(s,[[.025,.575],[.49,.58],[.62,.65],[.774,.69],[.825,.64],[.84,.43],[.75,.34],[.03,.33]]);
 surface('Lower intake '+S,inlet,(x,h)=>front(x,h,.019),black,10);
 const blade=mir(s,[[.52,.55],[.622,.633],[.76,.676],[.805,.637],[.71,.523],[.65,.357],[.533,.36]]);
 surface('Angled aero blade '+S,blade,(x,h)=>front(x,h,.028),stripe,8);
 const curtain=mir(s,[[.826,.635],[.850,.608],[.854,.44],[.843,.419],[.819,.45]]);
 surface('Air curtain '+S,curtain,(x,h)=>front(x,h,.024),lens,6);
 for(let i=0;i<5;i++){stroke('Cooling slat '+S+i,mir(s,[[.035,.365+i*.037],[.49,.365+i*.037],[.544,.385+i*.037]]),(x,h)=>front(x,h,.026),.005,rim)}
 stroke('Lower accent '+S,mir(s,[[.026,.321],[.5,.321],[.69,.325],[.80,.352]]),(x,h)=>front(x,h,.033),.009,stripe);
 // Hood crease, fender line. Use actual body curve, not a floating flat line.
 stroke('Hood cut '+S,[[s*.21,2.34],[s*.31,2.12],[s*.44,1.73],[s*.64,1.18]],(x,l)=>top(x,l,.003),.003,seal);
}
surface('Front center splitter',[[ -.028,.327],[.028,.327],[.028,.58],[-.028,.58]],(x,h)=>front(x,h,.04),stripe,6);
// Rear hatch, paired red slashed light strips and diffuser.
for(const s of [-1,1]){
 const S=s<0?'L':'R';
 const tail=mir(s,[[.105,1.089],[.18,1.125],[.69,1.147],[.833,1.124],[.852,1.021],[.19,1.012]]);
 surface('Rear lamp lens '+S,tail,bodyR,lens,11);
 stroke('Red lower signature '+S,mir(s,[[.148,1.032],[.36,1.032],[.68,1.051],[.823,1.05]]),(x,h)=>rear(x,h,.029),.006,red);
 for(let k=0;k<9;k++){const x=.20+k*.067;surface('Tail diagonal '+S+k,mir(s,[[x,1.047],[x+.023,1.047],[x+.058,1.116],[x+.035,1.116]]),(a,b)=>rear(a,b,.031),red,4)}
 surface('Tail corner '+S,mir(s,[[.824,1.043],[.846,1.106],[.866,1.036]]),(x,h)=>rear(x,h,.029),red,4);
 const lower=mir(s,[[0,.443],[.40,.446],[.66,.52],[.802,.44],[.87,.31],[.73,.27],[.02,.27]]);
 surface('Rear valance '+S,lower,(x,h)=>rear(x,h,.023),black,8);
 surface('Rear reflector recess '+S,mir(s,[[.81,.65],[.866,.63],[.874,.39],[.827,.37]]),(x,h)=>rear(x,h,.027),lens,5);
 stroke('Rear vertical reflector '+S,mir(s,[[.845,.41],[.84,.61]]),(x,h)=>rear(x,h,.036),.010,red);
 stroke('Tailgate seal '+S,mir(s,[[.735,1.155],[.738,.98],[.719,.83],[.646,.77],[.50,.756],[0,.756]]),(x,h)=>rear(x,h,.004),.004,seal);
 for(const x of [.24,.49]){surface('Diffuser blade '+S+x,mir(s,[[x,.30],[x+.023,.30],[x+.023,.423],[x,.408]]),(a,b)=>rear(a,b,.045),stripe,3)}
}
surface('Tailgate horizontal shadow band',[[-.792,.99],[-.72,.91],[.72,.91],[.792,.99],[.70,1.025],[-.70,1.025]],(x,h)=>rear(x,h,.009),black,12);
stroke('Rear roof brake bar' ,[[-.28,1.485],[.28,1.485]],(x,h)=>rear(x,h,.012),.009,red);
stroke('Rear wiper',[[-.05,1.185],[.02,1.20],[.34,1.20]],(x,h)=>rear(x,h,.016),.012,black);
// Side glazing, painted D-pillars, black B/C pillars, flush door handles,
// sill contour, panel gaps, charge door and painted wheel arch lips.
for(const s of [-1,1]){
 const S=s<0?'L':'R', sm=(l,h,b=.009)=>side(s,l,h,b);
 const dPillar=[[-1.91,1.105],[-1.83,1.26],[-1.65,1.43],[-1.42,1.53],[-1.21,1.56],[-1.32,1.40],[-1.46,1.30],[-1.62,1.21],[-1.84,1.12]];
 surface('Painted D pillar '+S,dPillar,(l,h)=>sm(l,h,.008),blue,10);
 stroke('A pillar '+S,[[1.10,1.125],[.92,1.276],[.72,1.413],[.53,1.526],[.44,1.563]],(l,h)=>sm(l,h,.016),.021,blue);
 for(const [n,p] of [['B',[[.10,1.075],[.061,1.587],[-.025,1.605],[-.076,1.074]]],['C',[[-.70,1.08],[-.77,1.602],[-.86,1.60],[-.835,1.093]]]])surface(n+' pillar '+S,p,(l,h)=>sm(l,h,.012),black,7);
 stroke('Top window seal '+S,[[1.10,1.14],[.92,1.29],[.64,1.45],[.43,1.57],[.11,1.60],[-.48,1.61],[-1.10,1.58],[-1.40,1.52],[-1.53,1.39],[-1.57,1.32]],(l,h)=>sm(l,h,.013),.008,black);
 stroke('Window lower line '+S,[[1.10,1.116],[.71,1.085],[.14,1.078],[-.46,1.087],[-1.04,1.10],[-1.42,1.15],[-1.58,1.24]],(l,h)=>sm(l,h,.011),.007,black);
 for(const [n,p] of [['front',[[1.064,1.123],[.975,.99],[.935,.80],[.964,.56],[.965,.324]]],['middle',[[.05,1.09],[.04,.89],[.02,.62],[0,.324]]],['rear',[[-.785,1.092],[-.927,.93],[-.979,.76],[-.974,.56],[-.943,.326]]]])stroke(n+' door seam '+S,p,(l,h)=>sm(l,h,.008),.0032,seal);
 stroke('Lower door seam '+S,[[.965,.324],[.45,.326],[0,.325],[-.45,.329],[-.943,.326]],(l,h)=>sm(l,h,.009),.003,seal);
 for(const l of [.255,-.66]){
  const handle=ovalRect(l,.992,.193,.040,.014);
  surface('Flush handle '+S+l,handle,(a,b)=>sm(a,b,.008),blue,5);
  stroke('Handle black contour '+S+l,[...handle,handle[0]],(a,b)=>sm(a,b,.01),.003,seal);
 }
 if(s===1){const flap=[[-1.56,1.017],[-1.71,1.013],[-1.775,.94],[-1.73,.871],[-1.57,.873],[-1.519,.93]];
 stroke('Charge flap seam',[...flap,flap[0]],(l,h)=>sm(l,h,.009),.003,seal)}
 for(const l of [1.449,-1.448]){
  const arch=[];for(let k=0;k<=40;k++){const a=Math.PI*.06+k*Math.PI*.88/40;arch.push([l+.44*Math.cos(a),.387+.44*Math.sin(a)])}
  stroke('Arch aperture lip '+S+l,arch,(a,b)=>sm(a,b,.008),.0065,seal);
 }
 // Mirrors: sculpted two-tone housing and forward-facing indicator; glass on rear face.
 const ball=(name,pos,scale,material)=>{const g=new T.SphereGeometry(1,32,18);g.scale(...scale);g.translate(...pos.toArray());return add(name,g,material)};
 ball('Mirror stalk '+S,V(s*.83,.83,1.113),[.14,.033,.049],black);
 ball('Mirror lower '+S,V(s*.992,.83,1.13),[.142,.055,.098],black);
 ball('Mirror blue cap '+S,V(s*.990,.84,1.157),[.139,.058,.099],blue);
 const mg=new T.SphereGeometry(1,32,16);mg.scale(.108,.047,.013);mg.translate(...V(s*.993,.735,1.141).toArray());add('Mirror silver glass '+S,mg,chrome);
}
// Panoramic roof with a smoothly fitted inset and fine body-colour surround.
const pano=[[-.48,-1.42],[.48,-1.42],[.56,-.92],[.56,-.22],[.47,.36],[-.47,.36],[-.56,-.22],[-.56,-.92]];
surface('Panoramic glass roof',pano,(x,l)=>top(x,l,.008),glass,12);
stroke('Rear spoiler top seam',[[-.48,-1.54],[-.25,-1.67],[0,-1.69],[.25,-1.67],[.48,-1.54]],(x,l)=>top(x,l,.009),.010,blue);
// Authentic-style diamond-cut 5 double-spokes, brakes, centre and tire grooves.
function axisDisc(name,x,l,h,r,depth,m){const g=new T.CylinderGeometry(r,r,depth,48);g.rotateZ(Math.PI/2);g.translate(...V(x,l,h).toArray());return add(name,g,m)}
function ring(name,x,l,h,r,t,m){const g=new T.TorusGeometry(r,t,6,64);g.rotateY(Math.PI/2);g.translate(...V(x,l,h).toArray());return add(name,g,m)}
function polar(r,a){return[r*Math.sin(a),r*Math.cos(a)]}
for(const s of [-1,1])for(const [l,cx] of [[1.449,.814],[-1.448,.8165]]){
 const n=(s<0?'L':'R')+l, x=s*(cx+.127), h=.387;
 axisDisc('Wheel rim face '+n,s*(cx+.105),l,h,.291,.045,rim);
 axisDisc('Brake rotor '+n,s*(cx+.131),l,h,.240,.009,black);
 ring('Brake ring '+n,s*(cx+.137),l,h,.220,.010,chrome);
 ring('Machined outer rim '+n,s*(cx+.135),l,h,.280,.008,alloy);
 const wm=(a,b)=>V(s*(cx+.142),l+a,h+b);
 for(let k=0;k<5;k++){
  const a=k*Math.PI*2/5;
  const points=[polar(.051,a-.24),polar(.152,a-.15),polar(.273,a-.31),polar(.283,a-.13),polar(.128,a+.12),polar(.283,a+.17),polar(.273,a+.32),polar(.052,a+.29)];
  surface('Forged Y spoke '+n+k,points,wm,rim,1);
  // Fine silver diamond-cut surfaces on each branch.
  for(const d of [-1,1])surface('Diamond machined spoke '+n+k+d,[polar(.11,a),polar(.276,a+d*.29),polar(.279,a+d*.11),polar(.15,a+d*.045)],wm,alloy,2);
 }
 axisDisc('Wheel centre '+n,s*(cx+.149),l,h,.070,.019,rim);
 for(let k=0;k<5;k++){const a=k*Math.PI*2/5;axisDisc('Lug '+n+k,s*(cx+.161),l+.049*Math.sin(a),h+.049*Math.cos(a),.009,.008,alloy)}
 // Shallow grooves are subtle rather than high-contrast rings.
 for(const dx of [-.055,0,.055])ring('Tire groove '+n+dx,s*cx+dx,l,h,.3875,.0018,seal);
 // Roundel in wheel centre.
 axisDisc('Roundel bezel '+n,s*(cx+.164),l,h,.035,.008,chrome);
 for(let k=0;k<4;k++){const poly=[[0,0],...Array.from({length:10},(_,i)=>polar(.028,k*Math.PI/2+i*Math.PI/18))];surface('Wheel badge quarter '+n+k,poly,(a,b)=>V(s*(cx+.169),l+a,h+b),k%2?lightBlue:roundelWhite,2)}
}

function numberPlate(name,map,height){
 const frame=ovalRect(0,height,.535,.124,.013),plate=ovalRect(0,height,.512,.106,.009);
 surface(name+' frame',frame,(x,h)=>map(x,h,.044),black,5);
 surface(name+' white plate',plate,(x,h)=>map(x,h,.049),roundelWhite,5);
 surface(name+' EU blue strip',[[-.248,height-.044],[-.20,height-.044],[-.20,height+.044],[-.248,height+.044]],(x,h)=>map(x,h,.051),lightBlue,3);
 const line=(n,points)=>stroke(name+n,points.map(([x,y])=>[x,y+height]),(x,h)=>map(x,h,.055),.0055,black);
 line(' i',[[-.108,-.034],[-.108,.014]]);line(' i dot',[[-.11,.031],[-.106,.031]]);
 line(' X1',[[-.067,-.033],[-.006,.032]]);line(' X2',[[-.067,.032],[-.006,-.033]]);
 line(' 3',[[.022,.032],[.074,.032],[.086,.008],[.057,0],[.086,-.013],[.076,-.033],[.022,-.033]]);
}
numberPlate('Front plate',(x,h,b)=>front(-x,h,b),.586);numberPlate('Rear plate',rear,.664);

function badge(name,map,cx,cy,r){surface(name+' surround',ellipse(cx,cy,r,r),map,chrome,5);const rr=r*.78;for(let k=0;k<4;k++){const pts=[[cx,cy],...Array.from({length:12},(_,i)=>{const a=k*Math.PI/2+i*Math.PI/22;return[cx+rr*Math.cos(a),cy+rr*Math.sin(a)]})];surface(name+' quarter '+k,pts,map,k%2?lightBlue:roundelWhite,4)}}
badge('Hood roundel',(x,l)=>top(x,l,.012),0,2.18,.042);
badge('Tailgate roundel',(x,h)=>rear(x,h,.036),0,1.091,.041);
// Visible lenses and marker mount positions: radars hidden behind bodywork.
// Small dark housings follow the customer's specified camera topology.
function optic(id,pos,dir,rad=.012){
 const p=new T.Vector3(...pos),d=new T.Vector3(...dir).normalize();
 for(const [n,r,depth,m,shift] of [['bezel',rad*1.35,.012,black,0],['lens',rad,.008,cam,.009]]){
 const g=new T.CylinderGeometry(r,r,depth,24);g.rotateX(Math.PI/2);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,0,1),d));g.translate(...p.clone().addScaledVector(d,shift).toArray());add(id+' '+n,g,m)
 }}
const resolved=[];
for(const se of sensors){
 if(se.type==='radar'){resolved.push(se);continue;}
 let p=new T.Vector3(...se.p),dir=[0,0,se.heading===180?-1:1];
 if(se.id.startsWith('front-'))p=front(se.p[0],se.p[1],.004);
 else if(se.id==='rear-wide'||se.id==='tailgate-fisheye')p=rear(se.p[0],se.p[1],.009);
 else if(se.id==='grille-fisheye')p=front(0,se.p[1],.052);
 else if(se.id.startsWith('mirror-')){dir=[Math.sign(se.p[0]),0,0];}
 optic(se.id,p.toArray(),dir,se.type==='fisheye'?.011:.014);resolved.push({...se,p:p.toArray().map(n=>Number(n.toFixed(5)))});
}
// Merge the small trim and exterior components per material to keep the GLB
// compact and inexpensive to draw. Preserve smooth normals and indexed meshes.
car.updateMatrixWorld(true);const groups=new Map(),parts=[];
car.traverse(o=>{if(!o.isMesh)return;const g=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();g.applyMatrix4(o.matrixWorld);
 for(const a of Object.keys(g.attributes))if(!['position','normal'].includes(a))g.deleteAttribute(a);
 if(!g.attributes.normal)g.computeVertexNormals();
 const arr=groups.get(o.material)||[];arr.push(g);groups.set(o.material,arr);parts.push(o.name);
});
const final=new T.Group();final.name='iX3 exterior | photo-derived';
let triangles=0;
for(const [m,gs] of groups){const merged=mergeGeometries(gs,false);if(!merged)throw Error('merge '+m.name);
 const g=mergeVertices(merged,0.00005);triangles+=g.index.count/3;const obj=new T.Mesh(g,m);obj.name=m.name;final.add(obj);
}
final.userData={parts:parts.length,triangles,dimensions:[4.782,1.895,1.635],wheelbase:2.897,source:'photo-derived exterior',sensors:resolved};
const buf=await new GLTFExporter().parseAsync(final,{binary:true,onlyVisible:true});
writeFileSync(args[1]??'../../docs/assets/adas3d/vehicle.glb',Buffer.from(buf));
console.log(JSON.stringify({parts:parts.length,triangles,materials:groups.size,bytes:buf.byteLength}));
