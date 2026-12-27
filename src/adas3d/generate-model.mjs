import { writeFileSync } from 'node:fs';
// Photo-derived exterior proportions (metres), not manufacturer CAD.
// BMW press kit: 4.782 L × 1.895 W × 1.635 H, 2.897 wheelbase.
const out=['units("m")','smooth(48)'];
const v=a=>'('+a.map(n=>Number(n.toFixed(5))).join(',')+')';
const paint='mat("Deep ocean blue", color=(.095,.205,.39), metallic=.78, roughness=.23)';
const glass='mat("Solar tinted glazing", color=(.026,.061,.092), metallic=.50, roughness=.13)';
const black='mat("Satin black",color=(.027,.031,.038),metallic=.18,roughness=.38)';
const rubber='mat("Road tire",color=(.023,.024,.027),metallic=0,roughness=.84)';
const p=(name,expr,mat)=>out.push(name+' = '+expr+' | '+mat);
// Longitudinal stations: Sculta +Y is the nose. Width, floor, shoulder and hood/boot.
const body=[[-2.385,.57,.37,.79,.92],[-2.355,.72,.28,.96,1.04],[-2.22,.865,.235,1.045,1.123],[-2.06,.916,.226,1.092,1.152],[-1.8,.946,.226,1.114,1.168],[-1.45,.947,.224,1.105,1.157],[-1.11,.922,.224,1.079,1.13],[-.65,.91,.224,1.059,1.115],[-.10,.912,.224,1.047,1.109],[.50,.915,.224,1.044,1.112],[.91,.934,.225,1.058,1.13],[1.30,.947,.235,1.046,1.126],[1.49,.946,.24,1.015,1.082],[1.78,.924,.25,.981,1.046],[2.04,.895,.26,.963,1.04],[2.22,.871,.28,.951,1.025],[2.34,.802,.31,.925,1.003],[2.389,.67,.34,.905,.985]];
// Interpolate cross sections densely with cubic Hermite and clamp to avoid overshoot.
function dense(rows,step=.105){
 const r=[];for(let i=0;i<rows.length-1;i++){const a=rows[i],b=rows[i+1],pre=rows[Math.max(0,i-1)],post=rows[Math.min(rows.length-1,i+2)];const count=Math.max(1,Math.ceil((b[0]-a[0])/step));
 for(let k=0;k<count;k++){const t=k/count, dt=b[0]-a[0];r.push([a[0]+t*dt,...a.slice(1).map((x,j)=>{const y=b[j+1],m0=(y-pre[j+1])/(b[0]-pre[0])*dt,m1=(post[j+1]-x)/(post[0]-a[0])*dt;return Math.min(Math.max(x,y),Math.max(Math.min(x,y),(2*t**3-3*t*t+1)*x+(t**3-2*t*t+t)*m0+(-2*t**3+3*t*t)*y+(t**3-t*t)*m1))})]);}}r.push(rows.at(-1));return r;
}
function bodyRing(w,b,s,t){const d=s-b;const half=[[.0,b],[.48,b],[.72,b+.014],[.85,b+.043],[.922,b+.093],[.968,b+d*.28],[.966,b+d*.43],[.976,b+d*.61],[.994,b+d*.82],[1,s-.022],[.985,s+.018],[.945,s+.047],[.86,s+(t-s)*.73],[.72,t-.011],[.50,t-.004],[.25,t],[0,t]].map(([x,z])=>[x*w,z]);return [...half,...half.slice(1,-1).reverse().map(([x,z])=>[-x,z])]}
function loft(rows,ring){return 'loft(['+rows.map(row=>'('+(-row[0]).toFixed(5)+',['+ring(...row.slice(1)).map(v).join(',')+'])').reverse().join(',')+']) | rot(90,0,0)'}
let cut=loft(dense(body),bodyRing);
for(const [y,x] of [[1.449,.814],[-1.448,.8165]])for(const s of [-1,1])cut+=' | cut(cyl(.431,.51,axis=x,segs=72,at='+v([s*x,y,.387])+'))';
p('body',cut,paint);
// Long near-horizontal roof, swept front screen, short upright rear glass.
const cabin=[[-2.07,.66,1.04,1.12],[-1.93,.74,1.095,1.31],[-1.72,.759,1.10,1.473],[-1.49,.773,1.10,1.554],[-1.13,.784,1.09,1.605],[-.63,.786,1.075,1.625],[-.15,.783,1.07,1.63],[.28,.773,1.07,1.609],[.48,.752,1.08,1.57],[.69,.718,1.09,1.46],[.92,.687,1.105,1.31],[1.145,.625,1.115,1.165],[1.22,.56,1.11,1.13]];
function cabinRing(w,b,t){const h=t-b;const side=[[0,b],[.60,b],[.88,b],[1,b],[.995,b+.18*h],[.967,b+.40*h],[.925,b+.62*h],[.872,b+.80*h],[.79,b+.93*h],[.69,b+.98*h],[.50,t],[.26,t],[0,t]].map(([x,z])=>[x*w,z]);return [...side,...side.slice(1,-1).reverse().map(([x,z])=>[-x,z])]}
p('glazing',loft(dense(cabin,.10),cabinRing),glass);
// Body-colour roof skin with the glass roof inset added in the detailing step.
const roof=[[-1.72,.46,1.465,1.484],[-1.50,.61,1.533,1.574],[-1.13,.66,1.58,1.620],[-.63,.677,1.601,1.635],[-.15,.677,1.608,1.635],[.28,.64,1.59,1.619],[.48,.54,1.554,1.584],[.60,.40,1.516,1.53]];
p('roof',loft(dense(roof,.09),cabinRing),paint);
// Wheel radii and centres reference the 21-inch style from the photos.
for(const [s,n] of [[-1,'left'],[1,'right']]){
 for(const [j,y,x] of [[0,1.449,.814],[1,-1.448,.8165]]){
 const profile=[[0,-.116],[.265,-.116],[.292,-.125],[.335,-.123],[.369,-.102],[.384,-.067],[.387,.067],[.369,.102],[.335,.123],[.292,.125],[.265,.116],[0,.116]];
 p('tire_'+n+j,'revolve(['+profile.map(v).join(',')+'],segs=96) | rot(0,90,0) | move'+v([s*x,y,.387]),rubber);
 }
 p('sill_'+n,'box(.055,1.97,.077,at='+v([s*.875,.0,.271])+') | bevel(all,.019,segs=4)',black);
}
writeFileSync(new URL('./vehicle.sculta',import.meta.url),out.join('\n')+'\n');
