"""Quantize positions to normalized signed 16-bit and normals to normalized signed
8-bit vertex attributes (KHR_mesh_quantization). Uniform node scale restores the
physical size, keeping max component position error below 0.15 mm. Every index,
UV coordinate, material and existing texture URI is preserved.
"""
from pathlib import Path
import json, numpy as np
base=Path(__file__).resolve().parents[2]/'docs/assets/bus3d/volvo';p=base/'volvo7900a.gltf';g=json.loads(p.read_bytes());old=[base/b['uri'] for b in g['buffers']];data=[f.read_bytes() for f in old];assert len(g['nodes'])==1 and not any(k in g['nodes'][0] for k in ['matrix','scale','rotation','translation'])
attrs={}
for mesh in g['meshes']:
 for primitive in mesh['primitives']:
  for name,id in primitive['attributes'].items():attrs[id]=name
scale=max(abs(x) for i,a in enumerate(g['accessors']) if attrs.get(i)=='POSITION' for x in a['min']+a['max']);assert scale<10
chunks=[bytearray()];limit=6*1024*1024;used={}
for i,a in enumerate(g['accessors']):
 view=g['bufferViews'][a['bufferView']];assert a.get('byteOffset',0)==0 and a['bufferView'] not in used;used[a['bufferView']]=True
 payload=data[view['buffer']][view.get('byteOffset',0):view.get('byteOffset',0)+view['byteLength']];assert len(payload)==view['byteLength'];key=attrs.get(i)
 if key in ['POSITION','NORMAL']:
  assert a['componentType']==5126 and a['type']=='VEC3';arr=np.frombuffer(payload,dtype='<f4').reshape(-1,3); assert len(arr)==a['count']
  if key=='POSITION':
   quantized=np.rint(np.clip(arr/scale,-1,1)*32767).astype('<i2');assert np.abs(arr-quantized.astype('f4')*(scale/32767)).max()<.00015;packed=np.zeros((len(arr),4),dtype='<i2');packed[:,:3]=quantized;payload=packed.tobytes();view['byteStride']=8;a['componentType']=5122;a['min']=quantized.min(axis=0).tolist();a['max']=quantized.max(axis=0).tolist()
  else:
   quantized=np.rint(np.clip(arr,-1,1)*127).astype('i1');packed=np.zeros((len(arr),4),dtype='i1');packed[:,:3]=quantized;payload=packed.tobytes();view['byteStride']=4;a['componentType']=5120
  a['normalized']=True
 buf=chunks[-1];padding=(-len(buf))%4
 if len(buf)+padding+len(payload)>limit and len(buf):chunks.append(bytearray());buf=chunks[-1];padding=0
 assert len(payload)<=limit;buf.extend(bytes(padding));view['buffer']=len(chunks)-1;view['byteOffset']=len(buf);view['byteLength']=len(payload);buf.extend(payload)
new=[]
for i,buf in enumerate(chunks,1):
 buf.extend(bytes((-len(buf))%4));name=f'volvo7900a-q{i}.bin';(base/name).write_bytes(buf);new.append({'uri':name,'byteLength':len(buf)})
g['buffers']=new;g['nodes'][0]['scale']=[scale]*3
g.setdefault('extensionsUsed',[]).append('KHR_mesh_quantization');g.setdefault('extensionsRequired',[]).append('KHR_mesh_quantization');p.write_text(json.dumps(g,separators=(',',':'),ensure_ascii=False)+'\n')
for f in old:f.unlink()
print('Quantization scale',scale,'buffer sizes',new,'total',sum(b['byteLength'] for b in new))
