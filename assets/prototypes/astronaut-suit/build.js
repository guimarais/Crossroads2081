// Baku / Psychoscript. Start in an empty session; dimensions below are millimetres.
const {default:bpy} = await import('bpy');
const {Vector} = await import('mathutils');
const initial = await ba.scene.inspect({});
function linear(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
function material(name, hex, roughness=0.36, metallic=0) {
  const m=D.materials.new(name); m.use_nodes=true;
  const rgb=[1,3,5].map(i=>linear(parseInt(hex.slice(i,i+2),16)));
  m.diffuse_color=[...rgb,1];
  const p=m.node_tree.nodes.get('Principled BSDF');
  p.inputs.get('Base Color').default_value=[...rgb,1];
  p.inputs.get('Roughness').default_value=roughness;
  p.inputs.get('Metallic').default_value=metallic; return m;
}
const white=material('Shell • porcelain white','#F5F7F9');
const cyan=material('Crossroads • cyan #00AFD0','#00AFD0');
const orange=material('Crossroads • orange #F6A000','#F6A000');
const navy=material('Crossroads • navy #062346','#062346');
const joint=material('Flexible seals • slate','#34475A',0.56);
const visor=material('Visor • polished dark navy','#062346',0.13,0.42);
const suit=D.collections.new('ASTRONAUT • editable components'); C.scene.collection.children.link(suit);
const root=D.objects.new('Astronaut • 25 mm including helmet',null); suit.objects.link(root); root.scale=[0.001,0.001,0.001];
root['study']='Static visual prototype; no articulation or manufacturing validation';
function finish(ob,name,mat) {
  ob.name=name; ob.data.materials.append(mat);
  for(const col of Array.from(ob.users_collection)) col.objects.unlink(ob);
  suit.objects.link(ob); ob.parent=root; return ob;
}
function sphere(name,loc,scale,mat) {
  bpy.ops.mesh.primitive_uv_sphere_add({segments:48,ring_count:24,radius:1,location:loc});
  const ob=finish(C.object,name,mat); ob.scale=scale; ob.data.shade_smooth(); return ob;
}
function box(name,loc,dims,r,mat) {
  bpy.ops.mesh.primitive_cube_add({size:1,location:loc});
  const ob=finish(C.object,name,mat); ob.scale=dims;
  bpy.ops.object.transform_apply({location:false,rotation:false,scale:true});
  const b=ob.modifiers.new('Soft molded edges','BEVEL'); b.width=r; b.segments=5;
  const n=ob.modifiers.new('Weighted corner normals','WEIGHTED_NORMAL');
  return ob;
}
function cylinder(name,loc,radius,depth,mat,rot=[0,0,0]) {
  bpy.ops.mesh.primitive_cylinder_add({vertices:48,radius,depth,location:loc,rotation:rot});
  const ob=finish(C.object,name,mat); const b=ob.modifiers.new('Rounded rim','BEVEL'); b.width=0.09; b.segments=3; ob.data.shade_smooth(); return ob;
}
function tube(name,pts,radius,mat) {
  const curve=D.curves.new(name,'CURVE'); curve.dimensions='3D'; curve.bevel_depth=radius; curve.bevel_resolution=4;
  const sp=curve.splines.new('POLY'); sp.points.add(pts.length-1);
  pts.forEach((p,i)=>{sp.points[i].co=[...p,1];});
  const ob=D.objects.new(name,curve); suit.objects.link(ob); ob.parent=root; curve.materials.append(mat); return ob;
}
// Core, life support and neck.
box('Torso • rounded pressure shell',[0,0,15.75],[6.9,4.35,6.1],1.3,white);
box('Waist • flexible seal',[0,0,12.65],[5.9,3.8,1.3],0.5,joint);
box('Pelvis • shell',[0,0,11.65],[5.6,3.9,2.4],0.9,white);
box('Belt • cyan',[0,-0.02,12.5],[6.12,4.0,0.58],0.25,cyan);
box('Belt buckle • orange',[0,-2.14,12.5],[0.8,0.28,0.62],0.12,orange);
box('Backpack • navy gasket',[0,2.05,15.6],[5.6,1.0,5.6],0.7,navy);
box('Backpack • life support',[0,2.85,15.7],[5.25,1.9,5.3],0.7,white);
box('Backpack • cyan stripe',[0,3.82,16.9],[4.3,0.13,0.55],0.06,cyan);
box('Backpack • orange service latch',[0,3.88,14.4],[0.85,0.18,0.6],0.1,orange);
for(let i=0;i<3;i++) box('Backpack vent '+(i+1),[0,3.82,15.1+i*0.38],[2.5,0.12,0.13],0.05,navy);
cylinder('Collar • navy neck ring',[0,0,18.55],2.08,0.52,navy);
cylinder('Collar • white lip',[0,0,18.88],2.25,0.3,white);
// Helmet and two layered curved faceplate patches; front faces -Y.
sphere('Helmet • rounded shell',[0,0,21.7],[3.25,2.85,3.3],white);
function faceplate(name,rx,ry,rz,aMax,bMax,mat) {
  const verts=[], faces=[], nu=48,nv=30;
  for(let j=0;j<=nv;j++) {const b=-bMax+2*bMax*j/nv;
    for(let i=0;i<=nu;i++){const a=-aMax+2*aMax*i/nu; verts.push([rx*Math.sin(a)*Math.cos(b),-ry*Math.cos(a)*Math.cos(b),21.7+rz*Math.sin(b)]);}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const k=j*(nu+1)+i; faces.push([k,k+1,k+nu+2,k+nu+1]);}
  const mesh=D.meshes.new(name); mesh.from_pydata(verts,[],faces); mesh.update();
  const ob=D.objects.new(name,mesh); suit.objects.link(ob); ob.parent=root; mesh.materials.append(mat); mesh.shade_smooth(); return ob;
}
faceplate('Helmet • inset navy faceplate gasket',3.31,2.91,3.36,1.13,0.83,navy);
faceplate('Visor • curved dark navy lens',3.34,2.94,3.39,1.04,0.73,visor);
for(const side of [-1,1]) {
  const tag=side<0?'L':'R';
  cylinder('Helmet '+tag+' • ear seal',[side*3.13,0,21.6],0.9,0.32,joint,[0,Math.PI/2,0]);
  cylinder('Helmet '+tag+' • ear cap',[side*3.34,0,21.6],0.72,0.24,white,[0,Math.PI/2,0]);
  cylinder('Helmet '+tag+' • cyan inset',[side*3.48,0,21.6],0.38,0.06,cyan,[0,Math.PI/2,0]);
  sphere('Shoulder '+tag+' • seal',[side*3.55,0,17.1],[1.35,1.6,1.4],joint);
  sphere('Shoulder '+tag+' • shell',[side*4.05,0,16.85],[1.52,1.75,1.85],white);
  const upper=box('Upper arm '+tag,[side*4.65,0,15.2],[2.3,2.85,3.3],0.85,white); upper.rotation_euler=[0,side*-0.17,0];
  const band=cylinder('Upper arm '+tag+' • cyan band',[side*4.52,0,14.85],1.4,0.52,cyan); band.rotation_euler=[0,side*-0.17,0]; band.scale=[1.06,1.06,1.1];
  sphere('Elbow '+tag+' • flexible seal',[side*5.0,0,13.45],[1.05,1.25,1.1],joint);
  const fore=box('Forearm '+tag,[side*5.18,-0.16,12.0],[2.25,2.65,2.85],0.7,white); fore.rotation_euler=[-0.1,side*-0.08,0];
  box('Forearm '+tag+' • orange fitting',[side*5.18,-1.51,12.15],[0.7,0.14,0.65],0.12,orange);
  cylinder('Wrist '+tag+' • navy cuff',[side*5.3,-0.26,10.5],0.96,0.45,navy);
  box('Glove '+tag+' • mitten',[side*5.32,-0.34,9.58],[1.9,2.0,1.9],0.65,white);
  sphere('Glove '+tag+' • thumb',[side*4.52,-0.86,9.65],[0.52,0.62,0.8],white);
  sphere('Hip '+tag+' • seal',[side*1.65,0,10.5],[1.5,1.65,1.35],joint);
  box('Thigh '+tag,[side*1.73,0,8.85],[2.8,3.25,3.65],0.9,white);
  sphere('Knee '+tag+' • flexible seal',[side*1.78,-0.02,6.7],[1.28,1.44,1.15],joint);
  box('Kneepad '+tag,[side*1.78,-1.45,6.7],[1.8,0.55,1.55],0.43,navy);
  box('Shin '+tag,[side*1.82,0,4.8],[2.65,2.95,3.0],0.75,white);
  box('Shin '+tag+' • cyan band',[side*1.82,0,3.95],[2.72,3.02,0.52],0.24,cyan);
  cylinder('Ankle '+tag+' • seal',[side*1.82,0,3.05],1.12,0.55,navy);
  box('Boot '+tag+' • sole',[side*1.85,-0.63,0.43],[3.25,4.65,0.86],0.28,navy);
  box('Boot '+tag+' • shell',[side*1.85,-0.54,1.75],[3.1,4.35,2.65],0.85,white);
  box('Boot '+tag+' • toe guard',[side*1.85,-2.49,1.2],[2.75,0.5,1.05],0.3,white);
}
box('Chest • navy inset',[0,-2.14,16.0],[4.9,0.32,3.9],0.55,navy);
box('Chest • control plate',[0,-2.4,16.05],[4.55,0.48,3.6],0.5,white);
for(const side of [-1,1]) box('Chest latch '+side,[side*1.73,-2.69,14.83],[0.47,0.21,0.6],0.12,orange);
// Four quarter paths, with the upper-right path orange, follow the selected open-junction mark.
for(const sx of [-1,1])for(const sz of [-1,1]) {
  const pts=[]; for(let i=0;i<=20;i++){const t=Math.PI/2*i/20; pts.push([sx*(0.78-0.62*Math.cos(t)),-2.665,16.55+sz*(0.78-0.62*Math.sin(t))]);}
  tube('Chest emblem • quadrant '+sx+','+sz,pts,0.12,sx===1&&sz===1?orange:cyan);
}
const font=D.curves.new('2081 identification','FONT'); font.body='2081'; font.align_x='CENTER'; font.size=0.48; font.extrude=0.006;
const text=D.objects.new('Chest • 2081',font); suit.objects.link(text); text.parent=root; text.location=[0,-2.666,15.15]; text.rotation_euler=[Math.PI/2,0,0]; font.materials.append(navy);
// Studio uses metre dimensions, separate from the scaled model root.
const ground=material('Studio • pale slate','#CBD6E1',0.67);
bpy.ops.mesh.primitive_plane_add({size:200,location:[0,0,-0.00006]}); C.object.name='STUDIO • ground'; C.object.data.materials.append(ground);
const world=D.worlds.new('Studio ambient'); C.scene.world=world; world.use_nodes=true;
world.node_tree.nodes.get('Background').inputs.get('Color').default_value=[0.42,0.5,0.62,1]; world.node_tree.nodes.get('Background').inputs.get('Strength').default_value=0.35;
function aim(ob,p){ob.rotation_euler=Vector(p).sub(ob.location).to_track_quat('-Z','Y').to_euler();}
function area(name,loc,power,size){const d=D.lights.new(name,'AREA'); d.energy=power; d.shape='DISK'; d.size=size;const o=D.objects.new(name,d);C.scene.collection.objects.link(o);o.location=loc;aim(o,[0,0,0.014]);return o;}
area('Key • large softbox',[-0.035,-0.045,0.055],0.075,0.04);
area('Fill • softbox',[0.04,-0.02,0.03],0.04,0.035);
area('Rim • overhead',[0.015,0.035,0.047],0.11,0.03);
function camera(name,loc){const d=D.cameras.new(name);d.type='ORTHO';d.ortho_scale=0.032;d.clip_start=0.0001;d.clip_end=10;const o=D.objects.new(name,d);C.scene.collection.objects.link(o);o.location=loc;aim(o,[0,0,0.0126]);return o;}
const front=camera('CAM • front three-quarter',[0.036,-0.075,0.035]);
const rear=camera('CAM • rear three-quarter',[-0.04,0.075,0.033]);
C.scene.camera=front; C.scene.unit_settings.system='METRIC'; C.scene.unit_settings.length_unit='MILLIMETERS';
C.scene.render.engine='CYCLES'; C.scene.cycles.samples=48; C.scene.cycles.use_denoising=true; C.scene.cycles.device='GPU';
C.scene.render.resolution_x=1100; C.scene.render.resolution_y=1300; C.scene.render.resolution_percentage=100;
C.scene.view_settings.view_transform='Standard'; C.scene.view_settings.exposure=-2.0; C.scene.render.image_settings.file_format='PNG';
C.view_layer.update();
const health=await ba.scene.validate({});
await ba.session.save({path:params.out+'/astronaut-suit.blend'});
const a=await ba.render.frame({path:params.out+'/astronaut-front.png',camera:front.name,attach:'small'});
const b=await ba.render.frame({path:params.out+'/astronaut-rear.png',camera:rear.name,attach:'small'});
return {objects:suit.objects.length,height_mm:25,health,front:a,rear:b};
