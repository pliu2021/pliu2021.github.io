"""Optimize the Volvo web conversion's external image/geometry resources.
Preserve geometry bytes, split bufferViews into sub-6MiB assets, retain original
texture RGB/alpha (JPEG quality 90 for opaque photographic textures, lossless PNG
for transparent and tiny detail textures), and deduplicate exact texture bytes.
"""
from pathlib import Path
from PIL import Image
import hashlib, json, io
base=Path(__file__).resolve().parents[2]/'docs/assets/bus3d/volvo';p=base/'volvo7900a.gltf';g=json.loads(p.read_text());assert len(g['buffers'])==1
old=base/g['buffers'][0]['uri'];data=old.read_bytes();assert len(data)==g['buffers'][0]['byteLength']
limit=6*1024*1024;chunks=[bytearray()]
for view in sorted(g['bufferViews'],key=lambda x:x.get('byteOffset',0)):
 offset=view.get('byteOffset',0);length=view['byteLength'];payload=data[offset:offset+length];assert len(payload)==length
 buf=chunks[-1];padding=(-len(buf))%4
 if len(buf)+padding+length>limit and len(buf): chunks.append(bytearray());buf=chunks[-1];padding=0
 assert length<=limit;buf.extend(bytes(padding));view['buffer']=len(chunks)-1;view['byteOffset']=len(buf);buf.extend(payload)
new=[]
for i,buf in enumerate(chunks,1):
 buf.extend(bytes((-len(buf))%4));name=f'volvo7900a-{i}.bin';(base/name).write_bytes(buf);new.append({'uri':name,'byteLength':len(buf)})
g['buffers']=new;old.unlink()
# Optimize all unique same-origin source textures. Retain high-quality sign
# and interior detail up to 2048px, plus exact alpha for glass/pictograms.
source_paths={i['uri'] for i in g.get('images',[])};resolved={};seen={}
for uri in sorted(source_paths):
 f=base/uri;im=Image.open(f);im.load();alpha='A' in im.getbands() or 'transparency' in im.info
 if max(im.size)>2048: im.thumbnail((2048,2048),Image.Resampling.LANCZOS)
 stream=io.BytesIO()
 if alpha or max(im.size)<128:
  im=im.convert('RGBA' if alpha else 'RGB');im.save(stream,format='PNG',optimize=True);ext='png';mime='image/png'
 else:
  im=im.convert('RGB');im.save(stream,format='JPEG',quality=90,optimize=True,subsampling=0);ext='jpg';mime='image/jpeg'
 blob=stream.getvalue();digest=hashlib.sha256(blob).hexdigest();name=f'textures/map-{digest[:12]}.{ext}'
 if digest not in seen:(base/name).write_bytes(blob);seen[digest]=name
 resolved[uri]=(name,mime)
for i in g.get('images',[]):i['uri'],i['mimeType']=resolved[i['uri']]
# Keep the manifest's image entries unique, so displayed transfer-size accounting
# counts the actual distinct files, not multiple references to the same URL.
unique=[];by_uri={};remap={}
for i,img in enumerate(g['images']):
 if img['uri'] not in by_uri:by_uri[img['uri']]=len(unique);unique.append(img)
 remap[i]=by_uri[img['uri']]
for tex in g['textures']:
 assert 'source' in tex;tex['source']=remap[tex['source']]
g['images']=unique
for uri in source_paths:
 if uri not in seen.values():(base/uri).unlink()
p.write_text(json.dumps(g,separators=(',',':'),ensure_ascii=False)+'\n')
all_refs={b['uri'] for b in g['buffers']} | {i['uri'] for i in g.get('images',[])}
print('geometry',len(new),'unique textures',len(seen),'payload',p.stat().st_size+sum((base/r).stat().st_size for r in all_refs))
