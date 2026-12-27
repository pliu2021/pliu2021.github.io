import { writeFileSync } from 'node:fs';
// Original generic electric fastback; metres. Sculta's Z-up car points toward +Y.
const out = ['units("m")','smooth(48)'];
const material = (name,color,metallic=0,roughness=.45,extra='') => ` | mat("${name}", color=(${color}), metallic=${metallic}, roughness=${roughness}${extra})`;
const body = material('Mineral titanium','0.49,0.54,0.61',.86,.24);
const glass = material('Smoked glass','0.045,0.075,0.10',.64,.12);
const black = material('Satin carbon','0.075,0.085,0.098',.25,.4);
const rubber = material('Performance rubber','0.035,0.039,0.043',0,.82);
const alloy = material('Machined alloy','0.65,0.7,0.74',.92,.21);
const rimBlack = material('Graphite alloy','0.12,0.14,0.17',.78,.27);
const head = material('LED white','0.87,0.95,1',.1,.19,', emissive=(0.65,0.85,1), emissive_strength=1.1');
const tail = material('LED red','0.72,0.035,0.025',.1,.21,', emissive=(1,0.07,0.025), emissive_strength=2.5');
const orange = material('Ceramic orange','0.94,0.22,0.045',.2,.35);
const p=(n,e,m)=>out.push(n+' = '+e+m);
const vec=a=>'('+a.map(v=>Number(v.toFixed(5))).join(',')+')';
const loft=sections=>'loft(['+sections.map(([y,w,b,t])=>{
 // Same 16 vertex profile for every station, from lower face to softly sloped shoulders.
 const ring=[[-.70,b],[-.89,b+.03],[-.97,b+.11],[-1,b+.26],[-.985,t-.12],[-.94,t-.04],[-.76,t-.005],[-.44,t],[.44,t],[.76,t-.005],[.94,t-.04],[.985,t-.12],[1,b+.26],[.97,b+.11],[.89,b+.03],[.70,b]];
 return '('+(-y).toFixed(4)+',['+ring.map(([x,h])=>vec([x*w,h])).reverse().join(',')+'])'
}).reverse().join(',')+']) | rot(90,0,0)';
const bodyStations=[[-2.25,.60,.29,.69],[-2.20,.76,.26,.77],[-2.05,.86,.23,.90],[-1.85,.94,.24,.99],[-1.53,.975,.24,1.04],[-1.15,.975,.23,1.02],[-.7,.955,.23,1.00],[0,.94,.23,1.01],[.75,.95,.23,1.005],[1.28,.985,.24,.96],[1.63,.98,.25,.89],[1.98,.92,.28,.74],[2.25,.82,.32,.66],[2.33,.68,.37,.63]];
let cut='';
for(const y of [-1.40,1.43])for(const x of [-.93,.93])cut+=` | cut(cyl(0.422,0.58,axis=x,segs=64,at=(${x},${y},0.37)))`;
p('body',loft(bodyStations)+cut,body);
const cabinStations=[[-1.4,.51,.89,1.00],[-1.25,.68,.94,1.12],[-.96,.79,.96,1.29],[-.58,.81,.97,1.49],[-.18,.78,.97,1.57],[.28,.76,.98,1.56],[.62,.73,.98,1.46],[.93,.69,.97,1.32],[1.18,.64,.92,1.16],[1.33,.55,.88,1.02]];
// Profile bottom must stay below top, custom profile avoids degenerate small ends.
const canopy=sections=>'loft(['+sections.map(([y,w,b,t])=>{
 const h=t-b; const ring=[[-1,b],[-.99,b+h*.3],[-.90,b+h*.68],[-.80,b+h*.88],[-.61,b+h*.985],[-.30,t],[.30,t],[.61,b+h*.985],[.80,b+h*.88],[.90,b+h*.68],[.99,b+h*.3],[1,b]];
 return '('+(-y).toFixed(4)+',['+ring.map(([x,z])=>vec([x*w,z])).reverse().join(',')+'])'
}).reverse().join(',')+']) | rot(90,0,0)';
p('canopy',canopy(cabinStations),glass);
p('roof',canopy([[-.58,.46,1.47,1.50],[-.18,.55,1.545,1.585],[.28,.54,1.54,1.58],[.62,.42,1.42,1.47]]),body);
const box=(x,y,z,at)=>`box(${x},${y},${z},at=${vec(at)})`;
const tube=(pts,r)=>`tube([${pts.map(vec).join(',')}],r=${r})`;
for(const s of [-1,1]){
 const S=s===-1?'L':'R';
 p('side_skirt_'+S,box(.075,1.90,.075,[s*.95,.02,.29])+' | bevel(all,0.016,segs=3)',black);
 p('side_window_trim_'+S,tube(cabinStations.map(([y,w,b,t])=>[s*w*.997,y,b+(t-b)*.09]),.012),body);
 p('pillar_'+S,tube([[s*.79,-.14,1.01],[s*.78,-.14,1.21],[s*.64,-.14,1.53]],.025),black);
 p('beltline_'+S,tube([[s*.85,1.43,.97],[s*.947,.88,.93],[s*.93,0,.92],[s*.945,-.85,.94],[s*.83,-1.61,.91]],.012),black);
 for(const [i,y] of [0.42,-.49].entries()){
   p('door_handle_'+S+i,box(.020,.19,.04,[s*.956,y,.86])+' | bevel(all,0.008,segs=3)',alloy);
 }
 p('mirror_stalk_'+S,tube([[s*.67,0.87,1.15],[s*.92,.92,1.10]],.026),black);
 p('mirror_'+S,`sphere(1,segs=32,rings=16) | scale(.15,.105,.068) | move(${s*1.04},.91,1.12)`,body);
 p('mirror_glass_'+S,box(.13,.009,.052,[s*1.04,.813,1.12])+' | bevel(all,.003,segs=2)',alloy);
 p('headlamp_'+S,tube([[s*.38,2.31,.631],[s*.62,2.28,.653],[s*.79,2.14,.694],[s*.85,1.98,.735]],.022),head);
 p('headlamp_lower_'+S,tube([[s*.38,2.325,.58],[s*.63,2.28,.61],[s*.77,2.17,.648]],.011),head);
 p('tailbar_'+S,tube([[s*.10,-2.235,.71],[s*.56,-2.245,.73],[s*.78,-2.14,.77]],.026),tail);
 p('side_sensor_'+S,box(.025,.16,.09,[s*.965,1.03,.82])+' | bevel(all,.008,segs=2)',black);
 for(const [j,y] of [-1.4,1.43].entries()){
   const id=S+j, x=s*.955, z=.37;
   const prof=[[0,-.116],[.283,-.116],[.325,-.115],[.352,-.099],[.369,-.067],[.371,.067],[.352,.099],[.325,.115],[.283,.116],[0,.116]];
   p('tire_'+id,`revolve([${prof.map(vec).join(',')}],segs=64) | rot(0,90,0) | move(${x},${y},${z})`,rubber);
   p('rim_'+id,`cyl(.278,.09,axis=x,segs=64,at=(${x+s*.083},${y},${z}))`,rimBlack);
   p('rim_ring_'+id,`torus(.267,.014,segs=64,rings=12) | rot(0,90,0) | move(${x+s*.134},${y},${z})`,alloy);
   p('brake_'+id,`cyl(.217,.012,axis=x,segs=48,at=(${x+s*.121},${y},${z}))`,black);
   p('caliper_'+id,box(.03,.065,.17,[x+s*.137,y+.175,z])+' | bevel(all,.008,segs=2)',orange);
   for(let k=0;k<10;k++){
      const a=k*Math.PI*2/10, deg=k*36;
      p('spoke_'+id+'_'+k,`box(.022,.035,.223) | bevel(all,.005,segs=2) | rot(${deg},0,0) | move(${(x+s*.153).toFixed(4)},${(y-.131*Math.sin(a)).toFixed(4)},${(z+.131*Math.cos(a)).toFixed(4)})`,alloy)
   }
   p('hub_'+id,`cyl(.073,.035,axis=x,segs=32,at=(${x+s*.154},${y},${z}))`,rimBlack);
   for(let k=0;k<5;k++){const a=k*Math.PI*2/5;p('lug_'+id+'_'+k,`cyl(.013,.012,axis=x,segs=8,at=(${x+s*.177},${y+.044*Math.sin(a)},${z+.044*Math.cos(a)}))`,alloy)}
 }
}
p('front_lower_lip',box(1.40,.11,.055,[0,2.24,.335])+' | bevel(all,.012,segs=3)',black);
p('front_intake',box(1.19,.06,.105,[0,2.306,.49])+' | bevel(all,.017,segs=4)',black);
for(let i=0;i<8;i++)p('front_grille_'+i,box(.012,.065,.092,[-.49+i*.14,2.345,.485]),rimBlack);
p('front_radar',box(.285,.06,.12,[0,2.32,.56])+' | bevel(all,.015,segs=3)',glass);
p('rear_diffuser',box(1.20,.076,.105,[0,-2.22,.37])+' | bevel(all,.014,segs=3)',black);
for(let i=0;i<5;i++)p('rear_fin_'+i,box(.025,.19,.067,[-.42+i*.21,-2.18,.32]),black);
p('front_camera',box(.17,.13,.06,[0,1.01,1.28])+' | bevel(all,.015,segs=3)',black);
p('rear_camera',box(.11,.04,.055,[0,-2.253,.66])+' | bevel(all,.008,segs=3)',black);
writeFileSync(new URL('./vehicle.sculta',import.meta.url),out.join('\n')+'\n');
