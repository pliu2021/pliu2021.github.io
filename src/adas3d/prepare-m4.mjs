import {readFileSync,writeFileSync,mkdtempSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
import {spawnSync} from 'node:child_process';
const pinned='https://raw.githubusercontent.com/lukaizj/car-mod-saas/2a4cbf3b06769d7dff84bfdd3d1f445ef672be1a/public/models/bmw-m4.optimized.glb';
const expected='9379539798ba1a3d79ebe52d52469778af6334e8261e834536d5cd4726c720a5';
const temp=mkdtempSync(join(tmpdir(),'m4-asset-'));
try{
 const input=process.argv[2]??join(temp,'m4-source.glb');
 if(!process.argv[2]){
   const response=await fetch(pinned);if(!response.ok)throw Error('Source download failed '+response.status);
   writeFileSync(input,Buffer.from(await response.arrayBuffer()));
 }
 const data=readFileSync(input);if(createHash('sha256').update(data).digest('hex')!==expected)throw Error('Licensed source hash did not match');
 const output=fileURLToPath(new URL('../../docs/assets/adas3d/vehicle.glb',import.meta.url));
 const executable=fileURLToPath(new URL('./node_modules/.bin/gltfpack',import.meta.url));
 const result=spawnSync(executable,['-i',input,'-o',output,'-cc','-ce','ext','-vpf','-vnf','-vtf','-kn','-km','-ke'],{stdio:'inherit'});
 if(result.status!==0)throw Error('GLB optimization failed');
}finally{rmSync(temp,{recursive:true,force:true})}
