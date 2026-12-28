import assert from 'node:assert/strict';
import fs from 'node:fs';
import * as THREE from '../js/vendor/three/three.module.min.js';
import {createIsotypeOutline} from '../js/home-isotype-shape.js';
const model=JSON.parse(fs.readFileSync(new URL('../img/home-cinema/isotype-geometry.json',import.meta.url))),b=model.bounds,p={cx:(b[0]+b[2])/2,cy:(b[1]+b[3])/2,unit:(b[2]-b[0])/3.1};
const shape=createIsotypeOutline(model.loops[1],p);shape.holes=model.loops.filter(l=>l.area<0).map(l=>createIsotypeOutline(l,p,true));
for(const geometry of [new THREE.ShapeGeometry(shape,10),new THREE.ExtrudeGeometry(shape,{depth:.28,bevelEnabled:true,bevelThickness:.035,bevelSize:.01,bevelSegments:5,curveSegments:10})]){
 const mesh=new THREE.Mesh(geometry,new THREE.MeshBasicMaterial({side:THREE.DoubleSide}));mesh.updateMatrixWorld();
 for(const [x,y]of [[140,235],[170,240],[205,240],[240,240]]){const ray=new THREE.Raycaster(new THREE.Vector3((x-p.cx)/p.unit,(p.cy-y)/p.unit,5),new THREE.Vector3(0,0,-1));assert.equal(ray.intersectObject(mesh).length,0,`${geometry.type}: channel at ${x},${y} must remain open`);}
 for(const [x,y]of [[150,240],[184,240],[216,240],[250,240]]){const ray=new THREE.Raycaster(new THREE.Vector3((x-p.cx)/p.unit,(p.cy-y)/p.unit,5),new THREE.Vector3(0,0,-1));assert.ok(ray.intersectObject(mesh).length>0,`${geometry.type}: rising bar at ${x},${y} must remain solid`);}
 geometry.dispose();mesh.material.dispose();
}
console.log('All four channels are open and all four rising bars remain solid in the face and extruded mesh.');
