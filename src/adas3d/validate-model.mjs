import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {createSensorVolumes} from './sensor-volumes.mjs';
import {sensors} from './sensors.mjs';
const binary=readFileSync(new URL('../../docs/assets/adas3d/vehicle.glb',import.meta.url));
assert.equal(binary.toString('ascii',0,4),'glTF');const size=binary.readUInt32LE(12);const gltf=JSON.parse(binary.toString('utf8',20,20+size));
assert.equal(gltf.asset.extras.title,'BMW M4 Competition M Package');
assert(gltf.asset.extras.license.includes('CC-BY-4.0'));
assert(gltf.asset.extras.source.includes('5c0a2dafb1ad408d9fc9eeef9aee531b'));
assert(gltf.extensionsUsed.includes('EXT_meshopt_compression'));assert.equal(gltf.images.length,9);
assert.equal(createHash('sha256').update(binary).digest('hex'),'dcc59d6bef863b3e566047ce10cdb9d4d70bd62166c99a48514cefbdf6e5a3d1');
const tris=gltf.meshes.reduce((sum,m)=>sum+m.primitives.reduce((t,p)=>t+gltf.accessors[p.indices].count/3,0),0);assert.equal(tris,205001);
assert.equal(sensors.length,12);assert.equal(sensors.filter(s=>s.type==='radar').length,5);
const coverage=createSensorVolumes(sensors);assert.equal(coverage.emitters.length,12);coverage.setTypeVisible('radar',false);assert.equal(coverage.categories.get('radar').filter(n=>n.visible).length,0);
for(const [i,m] of coverage.group.children.entries()){assert(m.position.toArray().every((n,j)=>n===sensors[i].p[j]));const p=m.children[0].geometry.attributes.position;assert.equal(p.getX(0),0);assert.equal(p.getY(0),0);assert.equal(p.getZ(0),0);}
console.log(JSON.stringify({status:'PASS',sourceTitle:gltf.asset.extras.title,license:gltf.asset.extras.license,triangles:tris,textures:gltf.images.length,bytes:binary.length,emitters:coverage.emitters.length}));
