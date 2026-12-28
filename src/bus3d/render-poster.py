"""Generate fallback image of the supplied GLB, using Blender CPU Cycles.
Run: blender -b --python src/bus3d/render-poster.py
"""
import bpy
import math
import sys
from mathutils import Vector
from pathlib import Path
root=Path(__file__).resolve().parents[2]
kind=sys.argv[sys.argv.index('--')+1] if '--' in sys.argv else 'bus'
models={'bus':'docs/assets/bus3d/hydrogen-bus.glb','truck':'docs/assets/truck3d/efuel-truck.glb','car':'docs/assets/car3d/peugeot208.gltf'}
model=root/models[kind];poster=model.parent/'poster.png'
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
bpy.ops.import_scene.gltf(filepath=str(model))
meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
bbox=[o.matrix_world@Vector(v) for o in meshes for v in o.bound_box]
lo=Vector([min(v[k] for v in bbox) for k in range(3)])
hi=Vector([max(v[k] for v in bbox) for k in range(3)])
print("bounds",lo,hi,flush=True)
ctr=(lo+hi)/2
scale=max(hi.x-lo.x,hi.y-lo.y)/18.11 if kind!='bus' else 1
bpy.ops.mesh.primitive_plane_add(size=200, location=(ctr.x,ctr.y,lo.z-.035))
floor=bpy.context.object
mat=bpy.data.materials.new('Studio slate');mat.diffuse_color=(.055,.065,.078,1)
floor.data.materials.append(mat)
def point(obj,target):obj.rotation_euler=(Vector(target)-obj.location).to_track_quat('-Z','Y').to_euler()
bpy.ops.object.camera_add(location=(ctr.x+19*scale,ctr.y-27*scale,ctr.z+10*scale))
camera=bpy.context.object;point(camera,ctr);camera.data.type='ORTHO';camera.data.ortho_scale=22*scale
bpy.context.scene.camera=camera
def area(loc,power,size,col):
 if kind=='car':
  loc=ctr+(Vector(loc)-ctr)*scale;power*=scale**2;size*=scale
 bpy.ops.object.light_add(type='AREA',location=loc)
 o=bpy.context.object;o.data.energy=power;o.data.shape='DISK';o.data.size=size;o.data.color=col;point(o,ctr)
area((ctr.x+5,ctr.y-10,ctr.z+14),3500,14,(1,.94,.87))
area((ctr.x-8,ctr.y+6,ctr.z+10),5000,11,(.69,.83,1))
area((ctr.x+12,ctr.y+3,ctr.z+6),2200,9,(1,1,1))
scene=bpy.context.scene
scene.world.color=(.18,.18,.18)
scene.render.engine='CYCLES';scene.cycles.device='CPU';scene.cycles.samples=48
scene.cycles.use_denoising=False
if kind=='car': scene.cycles.samples=96
scene.render.resolution_x=1440;scene.render.resolution_y=810;scene.render.resolution_percentage=85
scene.render.image_settings.file_format='PNG';scene.render.filepath=str(poster)
bpy.ops.render.render(write_still=True)
