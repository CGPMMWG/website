import * as THREE from './vendor/three/three.module.min.js';

/** Preserve the official cutouts exactly; only the outer circular arcs are interpolated. */
export function createIsotypeOutline(loop,{cx,cy,unit},isHole=false){
 const points=loop.points.map(([x,y])=>new THREE.Vector2((x-cx)/unit,(cy-y)/unit));
 if(points[0].distanceTo(points.at(-1))<.0001)points.pop();
 const path=isHole?new THREE.Path():new THREE.Shape(),n=points.length;
 path.moveTo(points[0].x,points[0].y);
 if(isHole){for(let i=1;i<n;i++)path.lineTo(points[i].x,points[i].y);path.closePath();return path;}
 const tangents=points.map((p,i)=>{const before=points[(i+n-1)%n],after=points[(i+1)%n],a=p.clone().sub(before),b=after.clone().sub(p),limit=Math.min(a.length(),b.length())*.4;if(a.normalize().dot(b.normalize())<=.8)return new THREE.Vector2();const t=after.clone().sub(before).multiplyScalar(1/6);if(t.length()>limit)t.setLength(limit);return t;});
 for(let i=0;i<n;i++){const j=(i+1)%n,a=points[i].clone().add(tangents[i]),b=points[j].clone().sub(tangents[j]);path.bezierCurveTo(a.x,a.y,b.x,b.y,points[j].x,points[j].y);}
 return path;
}
