"""Pack the converted glTF's unchanged bufferViews into independently fetched small buffers.
This preserves all geometry and attributes byte-for-byte, with 4-byte alignment.
Run after texture optimization. No decoder or CSP changes required.
"""
from pathlib import Path
import json
base=Path(__file__).resolve().parents[2]/'docs/assets/car3d';p=base/'peugeot208.gltf';g=json.loads(p.read_text());assert len(g['buffers'])==1
old=base/g['buffers'][0]['uri'];data=old.read_bytes();assert len(data)==g['buffers'][0]['byteLength']
limit=6*1024*1024;chunks=[bytearray()]
for view in sorted(g['bufferViews'],key=lambda x:x.get('byteOffset',0)):
 offset=view.get('byteOffset',0);length=view['byteLength'];payload=data[offset:offset+length];assert len(payload)==length
 buf=chunks[-1];padding=(-len(buf))%4
 if len(buf)+padding+length>limit and len(buf): chunks.append(bytearray());buf=chunks[-1];padding=0
 assert length<=limit;buf.extend(bytes(padding));view['buffer']=len(chunks)-1;view['byteOffset']=len(buf);buf.extend(payload)
new=[]
for i,buf in enumerate(chunks,1):
 buf.extend(bytes((-len(buf))%4));name=f'peugeot208-{i}.bin';(base/name).write_bytes(buf);new.append({'uri':name,'byteLength':len(buf)})
g['buffers']=new;p.write_text(json.dumps(g,separators=(',',':'),ensure_ascii=False)+'\n');old.unlink()
print(new)
