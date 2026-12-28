"""Convert the owner-supplied Peugeot OBJ/MTL and images to self-hosted glTF.
Usage: blender -b --python src/bus3d/convert-peugeot.py -- /path/to/2021Peugeot208_obj/*.obj
External, same-origin texture URLs avoid blob: dependencies in the website CSP.
"""
import bpy
import sys
from pathlib import Path
from mathutils import Vector
root=Path(__file__).resolve().parents[2]
args=sys.argv[sys.argv.index('--')+1:]
assert len(args)==1
obj=Path(args[0]).resolve(); assert obj.suffix.lower()=='.obj'
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.wm.obj_import(filepath=str(obj),forward_axis='NEGATIVE_Z',up_axis='Y')
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
assert meshes
bbox=[o.matrix_world@Vector(v) for o in meshes for v in o.bound_box]
lo=Vector([min(v[k] for v in bbox) for k in range(3)]); hi=Vector([max(v[k] for v in bbox) for k in range(3)])
print('bounds',list(lo),list(hi),'objects',len(meshes),'polygons',sum(len(o.data.polygons) for o in meshes),flush=True)
# Preserve mesh, UV, normals and original material assignments. OBJ is converted,
# not substituted with procedurally generated geometry. Reuse existing textures.
# Retain a high-detail model while reducing the original 470k faces to a
# practical web payload. Collapse preserves material assignment and UV seams.
for o in meshes:
 bpy.context.view_layer.objects.active=o
 mod=o.modifiers.new('Web geometry optimization','DECIMATE');mod.decimate_type='COLLAPSE';mod.ratio=.36
 bpy.ops.object.modifier_apply(modifier=mod.name)
print('optimized polygons',sum(len(o.data.polygons) for o in meshes),flush=True)
for image in bpy.data.images:
 if image.source=='FILE' and image.size[0]==0: raise ValueError(f'Could not load {image.name}')
for m in bpy.data.materials:
 if not m.use_nodes: continue
 shader=m.node_tree.nodes.get('Principled BSDF')
 if not shader: continue
 name=m.name.lower()
 if 'pintura' in name:
  shader.inputs['Roughness'].default_value=.27
  shader.inputs['Coat Weight'].default_value=.24
 elif 'cromado' in name or 'espelho' in name:
  shader.inputs['Metallic'].default_value=.9
  shader.inputs['Roughness'].default_value=.18
 elif 'vidro' in name:
  shader.inputs['Roughness'].default_value=.14
out=root/'docs/assets/car3d/peugeot208.gltf';out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLTF_SEPARATE',export_texture_dir='textures',export_apply=False,export_image_format='AUTO',export_texcoords=True,export_normals=True,export_materials='EXPORT',export_yup=True,export_animations=False)
