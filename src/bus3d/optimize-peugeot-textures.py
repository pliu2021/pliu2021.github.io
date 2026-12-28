"""Optimize the supplied car's separate RGB brake textures and deduplicate its identical reflector images."""
from pathlib import Path
from PIL import Image
import json, hashlib
base=Path(__file__).resolve().parents[2]/'docs/assets/car3d';p=base/'peugeot208.gltf';g=json.loads(p.read_text());seen={}
for image in g.get('images',[]):
 f=base/image['uri']; raw=f.read_bytes(); digest=hashlib.sha256(raw).hexdigest()
 if digest in seen:
  old=f; image['uri']=seen[digest];old.unlink();continue
 seen[digest]=image['uri']
 if f.name=='Carro_Freio.png':
  target=f.with_suffix('.jpg');Image.open(f).convert('RGB').save(target,quality=92,optimize=True,subsampling=0);f.unlink();image['uri']=str(target.relative_to(base));image['mimeType']='image/jpeg'
 elif f.name=='Carro_Freio_Disco.jpg':
  im=Image.open(f).convert('RGB');im.thumbnail((1024,1024),Image.Resampling.LANCZOS);im.save(f,quality=92,optimize=True,subsampling=0)
p.write_text(json.dumps(g,separators=(',',':'),ensure_ascii=False)+'\n')
