"""Convert the cleaned owner-supplied Volvo 7900A OBJ+MTL into web glTF.
Usage: blender -b --python src/bus3d/convert-volvo.py -- /path/to/clean/model.obj
Source archive and raw OBJ stay private. All texture URIs are external, same-origin.
"""
import bpy, sys, math
from pathlib import Path
from mathutils import Vector, Matrix
root=Path(__file__).resolve().parents[2];arg=sys.argv[sys.argv.index('--')+1:];assert len(arg)==1
obj=Path(arg[0]).resolve();assert obj.suffix.lower()=='.obj'
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
bpy.ops.wm.obj_import(filepath=str(obj),forward_axis='NEGATIVE_Z',up_axis='Y',use_split_objects=False,use_split_groups=True)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH'];assert meshes
counts={o:len(o.data.polygons) for o in meshes};faces=sum(counts.values());protected=sum(n for n in counts.values() if n<300);dense=faces-protected;ratio=max(.30,min(.72,(235000-protected)/max(1,dense)))
print('source objects',len(meshes),'polygons',faces,'protected',protected,'dense ratio',ratio,flush=True)
# Preserve smaller detail groups (switches, lettering, fixtures, rails). Reduce
# dense components first, retaining material assignments, normals and UVs.
dense_objects=[o for o,n in counts.items() if n>=300]
for o in bpy.context.selected_objects:o.select_set(False)
for o in dense_objects:o.select_set(True)
bpy.context.view_layer.objects.active=dense_objects[0];bpy.ops.object.join()
dense_mesh=bpy.context.view_layer.objects.active
mod=dense_mesh.modifiers.new('Web optimization','DECIMATE');mod.decimate_type='COLLAPSE';mod.ratio=ratio
bpy.ops.object.modifier_apply(modifier=mod.name)
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
print('optimized polygons',sum(len(o.data.polygons) for o in meshes),flush=True)
# Center the complete vehicle and orient its longitudinal axis along X to match
# the existing studio's wide front-three-quarter default view, without changing
# relative geometry or material details.
pts=[o.matrix_world@Vector(v) for o in meshes for v in o.bound_box];lo=Vector([min(v[k] for v in pts) for k in range(3)]);hi=Vector([max(v[k] for v in pts) for k in range(3)]);center=(lo+hi)/2;center.z=lo.z
transform=Matrix.Rotation(math.pi/2,4,'Z')@Matrix.Translation(-center)
for o in meshes:o.matrix_world=transform@o.matrix_world
for o in list(bpy.context.selected_objects): o.select_set(False)
for o in meshes:o.select_set(True)
bpy.context.view_layer.objects.active=meshes[0];bpy.ops.object.join();bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
for i in bpy.data.images:
 if i.source=='FILE' and i.size[0]==0:raise ValueError(f'Cannot load map {i.name}')
# Preserve MTL colour, texture and opacity; use a modest physical clearcoat on
# blue-painted outer panels only (the source already defines these materials).
for m in bpy.data.materials:
 if m.name.startswith('_Color_I06') and m.use_nodes:
  shader=m.node_tree.nodes.get('Principled BSDF')
  if shader:
   shader.inputs['Roughness'].default_value=.32;shader.inputs['Coat Weight'].default_value=.2
out=root/'docs/assets/bus3d/volvo/volvo7900a.gltf';out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out), export_format='GLTF_SEPARATE',export_texture_dir='textures',export_apply=False,export_image_format='AUTO',export_texcoords=True,export_normals=True,export_materials='EXPORT',export_yup=True,export_animations=False)
