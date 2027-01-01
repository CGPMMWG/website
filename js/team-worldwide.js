/* Team-only globe. WebGL shader/projection/routes retained from the supplied Worldwide HTML. */
(()=>{
 const instances=new Map();
 function mount(root){
  const stage=root.querySelector('[data-worldwide-stage]'),fallbackImage=stage.querySelector('.tmw-fallback'),media=matchMedia('(prefers-reduced-motion:reduce)'),base=root.dataset.worldwideBase;
  const abort=new AbortController(),listen=(target,event,handler,options={})=>target.addEventListener(event,handler,{...options,signal:abort.signal});
  let disposed=false,loaded=false,renderer=null,loadObserver,revealObserver;
  const hints={es:{running:'Globo terráqueo interactivo. Arrastrá para girar. Hacé clic para pausar la rotación.',paused:'Globo terráqueo interactivo en pausa. Arrastrá para girar. Hacé clic para reanudar.'},en:{running:'Interactive globe. Drag to rotate. Click to pause rotation.',paused:'Interactive globe paused. Drag to rotate. Click to resume.'}};
  const lang=()=>document.documentElement.lang==='en'?'en':'es';
  root.dataset.worldwideState='waiting';
  function showFallback(){if(disposed)return;renderer?.stop();root.dataset.worldwideState='fallback';fallbackImage.hidden=false;stage.querySelectorAll('canvas').forEach(c=>c.remove());stage.removeAttribute('data-globe-ready');stage.removeAttribute('aria-pressed');stage.removeAttribute('aria-describedby');stage.setAttribute('role','img');stage.setAttribute('aria-label',fallbackImage.alt);stage.tabIndex=-1;stage.style.cursor='default';}
  if(!media.matches)root.classList.add('tmw-motion-ready');
  if('IntersectionObserver'in window){revealObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('tmw-entered');revealObserver.unobserve(e.target);}}),{threshold:.12,rootMargin:'0px 0px -8% 0px'});root.querySelectorAll('.tmw-reveal').forEach(e=>revealObserver.observe(e));}
  else root.querySelectorAll('.tmw-reveal').forEach(e=>e.classList.add('tmw-entered'));
  async function load(){
   if(loaded||disposed)return;loaded=true;loadObserver?.disconnect();root.dataset.worldwideState='loading';
   try{renderer=initRenderer();}catch{showFallback();}
  }
  function initRenderer(){
   const earth=document.createElement('canvas'),tracks=document.createElement('canvas');for(const canvas of [earth,tracks])canvas.setAttribute('aria-hidden','true');
   const gl=earth.getContext('webgl',{alpha:true,premultipliedAlpha:false,antialias:false}),pen=tracks.getContext('2d');if(!gl||!pen){showFallback();return null;}
   const program=gl.createProgram();
function shader(type,src){
 const sh=gl.createShader(type);gl.shaderSource(sh,src);gl.compileShader(sh);
 if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh));
 gl.attachShader(program,sh);
}
shader(gl.VERTEX_SHADER,'attribute vec2 a;varying vec2 q;void main(){gl_Position=vec4(a,0.,1.);q=a/.808;}');
shader(gl.FRAGMENT_SHADER,`
precision highp float;
varying vec2 q;
uniform sampler2D surface;
uniform float lon, tilt, zoom;
void main(){
 vec2 coord=q/zoom;float d=length(coord);float sun=pow(max(0.,dot(normalize(coord+vec2(.0001)),vec2(-.6,.8))),10.);
 if(d>1.){float e=d-1.;gl_FragColor=vec4(.07+.4*sun,.34+.5*sun,1.,(.48+.52*sun)*(.93*exp(-e*106.)+.42*exp(-e*17.)));return;}
 vec3 v=vec3(coord,sqrt(max(0.,1.-d*d)));
 
 vec3 p=vec3(v.x,v.y*cos(tilt)+v.z*sin(tilt),v.z*cos(tilt)-v.y*sin(tilt));
 vec2 uv=vec2(fract(.5+(atan(p.x,p.z)+lon)/6.2831853),.5-asin(clamp(p.y,-1.,1.))/3.14159265);
 vec3 albedo=texture2D(surface,uv).rgb;
 float l=max(dot(v,normalize(vec3(-.5,.75,.45))),0.);
 float f=1.-v.z;
 float city=smoothstep(.21,.71,albedo.r);
 vec3 col=albedo*vec3(.65,1.06,1.36)*(.6+.64*l)+vec3(.003,.015,.05)+l*l*vec3(.02,.13,.33);
 col=mix(col,vec3(1.,.83,.54)*(.5+albedo.r),city*.86);
 col+=vec3(.04,.26,.8)*pow(f,3.)+vec3(.28,.63,.94)*pow(f,12.);
 col+=vec3(.2,.47,.61)*sun*pow(f,2.);
 col+=vec3(.13,.035,.36)*pow(f,2.)*max(0.,v.x);
 gl_FragColor=vec4(col,1.);
}`);
gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error('Globe program unavailable');
gl.useProgram(program);
gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const a=gl.getAttribLocation(program,'a'),lng=gl.getUniformLocation(program,'lon');
gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
const tex=gl.createTexture(),img=new Image(),pi=Math.PI;
const routes=[[[-58,-34],[-74,40]],[[-58,-34],[-4,40]],[[-58,-34],[-70,-33]],[[-58,-34],[-46,-23]],[[-46,-23],[12,49]],[[-74,40],[-1,51]],[[12,49],[55,25]],[[55,25],[104,1]],[[104,1],[139,36]],[[104,1],[151,-34]],[[139,36],[-122,38]],[[-122,38],[-99,19]],[[-99,19],[-77,-12]],[[-77,-12],[-58,-34]],[[18,-34],[55,25]],[[18,-34],[-46,-23]]];
function unit([x,y]){const anchors={"-1,51":[305,75],"-58,-34":[190,245],"-74,40":[164,103],"-4,40":[300,102],"-70,-33":[174,244],"-46,-23":[205,224],"12,49":[333,86],"55,25":[407,134],"104,1":[489,182],"139,36":[558,103],"151,-34":[566,244],"-122,38":[69,104],"-99,19":[112,140],"-77,-12":[156,203],"18,-34":[334,239]};const [u,v]=anchors[[x,y]];x=(u/650-.5)*pi*2;y=(.5-v/325)*pi;return [Math.sin(x)*Math.cos(y),Math.sin(y),Math.cos(x)*Math.cos(y)]}
const lines=routes.map(([s,e])=>Array.from({length:91},(_,i)=>{
 const k=i/90,b=unit(e),v=unit(s).map((a,j)=>a*(1-k)+b[j]*k),r=(1+.17*Math.sin(pi*k))/Math.hypot(...v);return v.map(x=>x*r)
}));

   const zLoc=gl.getUniformLocation(program,'zoom'),tLoc=gl.getUniformLocation(program,'tilt');
   let zoom=1,angle=-1.16,tilt=-.25,time=0,active=false,paused=media.matches,id=0,last=0,ready=false,until=0,vx=0,vy=0,gesture=null,drawCount=0;
   const clamp=(n,min,max)=>Math.min(max,Math.max(min,n));
   const syncLabel=()=>{if(!ready)return;stage.setAttribute('aria-pressed',String(paused));stage.setAttribute('aria-label',hints[lang()][paused?'paused':'running']);root.dataset.worldwidePaused=String(paused);};
   function render(){if(!ready||disposed)return;draw();drawCount++;stage.dataset.globeFrames=String(drawCount);}
   function draw(){gl.uniform1f(zLoc,zoom);gl.uniform1f(tLoc,tilt);
 const cs=Math.cos(angle),sn=Math.sin(angle),ct=Math.cos(tilt),st=Math.sin(tilt);
 gl.uniform1f(lng,angle);gl.drawArrays(gl.TRIANGLES,0,3);
 const w=tracks.width,R=w*.404*zoom;pen.setTransform(R,0,0,R,w/2,w/2);pen.clearRect(-2,-2,4,4);
 function project([x,y,z]){
  const X=x*cs-z*sn,Z=x*sn+z*cs,Y=y*ct-Z*st;
  return (y*st+Z*ct<0&&X*X+Y*Y<1)?null:[X,-Y]
 }
 function light(p,r){if(!p)return;let [x,y]=p;
 const g=pen.createRadialGradient(x,y,0,x,y,r*5);g.addColorStop(0,'#fff');g.addColorStop(.19,'#68eeff');g.addColorStop(.28,'#089dff99');g.addColorStop(1,'#007aff00');pen.fillStyle=g;pen.fillRect(x-5*r,y-5*r,r*10,r*10)}
 lines.forEach((line,i)=>{
 const pts=line.map(project);if(!pts[0]&&!pts[90])return;let prev=false;pen.beginPath();
 for(const p of pts){if(p)(prev?pen.lineTo(...p):pen.moveTo(...p));prev=!!p}
 pen.lineWidth=.003/Math.sqrt(zoom);pen.strokeStyle=i%3?'#70caff95':'#9fa3ff95';pen.stroke();
 if(i===0&&pts[0]){pen.beginPath();pen.arc(...pts[0],.022+.049*(time%2)/2,0,2*pi);pen.strokeStyle='rgba(93,224,255,'+(1-time%2/2)+')';pen.stroke()} light(pts[0],i===0?.018:.008);light(pts[90],.008);
 const k=((time/4+i*.357)%1)*90,j=Math.floor(k),b=pts[j+1];if(pts[j]&&b)light(pts[j].map((v,l)=>v+(b[l]-v)*(k-j)),.009);
 });
}

   function resize(){if(!ready||disposed)return;const width=stage.clientWidth;if(!width)return;const n=Math.min(width<500?1050:1600,Math.round(width*Math.min(devicePixelRatio||1,width<500?1.6:2)));if(n!==tracks.width){earth.width=earth.height=tracks.width=tracks.height=n;gl.viewport(0,0,n,n);}render();}
   function frame(now){
    if(!active||document.hidden||disposed||!ready){id=0;return;}
    if(now-last>=32){const dt=last?Math.min(.075,(now-last)/1000):0;last=now;if(!paused)time+=dt;
     if(!gesture){angle+=dt*(vx+(!paused&&now>until?.039:0));tilt=clamp(tilt+dt*vy,-1.3,1.3);vx*=Math.exp(-3.8*dt);vy*=Math.exp(-3.8*dt);}
     render();
    }
    if(!paused||Math.hypot(vx,vy)>.005)id=requestAnimationFrame(frame);else id=0;
   }
   function stop(){cancelAnimationFrame(id);id=0;last=0;}
   function play(){stop();if(ready&&active&&!document.hidden&&!disposed&&(!paused||Math.hypot(vx,vy)>.005))id=requestAnimationFrame(frame);}
   function toggle(){paused=!paused;vx=vy=0;until=0;syncLabel();render();play();}
   function down(e){if(!ready||e.button!==0||gesture)return;until=performance.now()+3800;vx=vy=0;gesture={id:e.pointerId,type:e.pointerType,startX:e.clientX,startY:e.clientY,x:e.clientX,y:e.clientY,t:e.timeStamp,claimed:e.pointerType!=='touch',moved:false};if(gesture.claimed)stage.setPointerCapture(e.pointerId);}
   function move(e){const a=gesture;if(!a||a.id!==e.pointerId||!ready)return;const totalX=e.clientX-a.startX,totalY=e.clientY-a.startY;
    if(a.type==='touch'&&!a.claimed){if(Math.abs(totalY)>8&&Math.abs(totalY)>Math.abs(totalX)*1.15){gesture=null;vx=vy=0;play();return;}if(Math.abs(totalX)<8)return;a.claimed=true;stage.setPointerCapture(e.pointerId);}
    const k=2.65/stage.clientWidth/zoom,dx=(a.x-e.clientX)*k,dy=(e.clientY-a.y)*k;angle+=dx;tilt=clamp(tilt+dy,-1.3,1.3);
    if(!paused&&!media.matches){const rate=1000/Math.max(10,e.timeStamp-a.t);vx=clamp(dx*rate,-3,3);vy=clamp(dy*rate,-2,2);}
    a.x=e.clientX;a.y=e.clientY;a.t=e.timeStamp;a.moved=Math.hypot(totalX,totalY)>5;render();
   }
   function up(e,canceled=false){const a=gesture;if(!a||a.id!==e.pointerId)return;gesture=null;if(canceled||e.timeStamp-a.t>85)vx=vy=0;until=performance.now()+3800;if(stage.hasPointerCapture(e.pointerId))stage.releasePointerCapture(e.pointerId);if(!canceled&&!a.moved&&Math.hypot(e.clientX-a.startX,e.clientY-a.startY)<5)toggle();else play();}
   listen(stage,'pointerdown',down);listen(stage,'pointermove',move);listen(stage,'pointerup',e=>up(e));listen(stage,'pointercancel',e=>up(e,true));listen(stage,'lostpointercapture',e=>up(e,true));
   listen(stage,'click',e=>{if(e.detail===0&&ready)toggle();});
   listen(stage,'keydown',e=>{if(!ready)return;if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)toggle();return;}const index=['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].indexOf(e.key);if(index<0)return;e.preventDefault();until=performance.now()+3800;vx=vy=0;if(index===4){angle=-1.16;tilt=-.25;}else{angle+=[.16,-.16,0,0][index];tilt=clamp(tilt+[0,0,-.15,.15][index],-1.3,1.3);}render();});
   let sizeObserver,visibilityObserver;
   img.onload=()=>{if(disposed)return;try{gl.bindTexture(gl.TEXTURE_2D,tex);for(const k of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,k,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,img);if(gl.getError()!==gl.NO_ERROR)throw Error('Texture upload failed');stage.append(earth,tracks);fallbackImage.hidden=true;ready=true;root.dataset.worldwideState='ready';stage.setAttribute('data-globe-ready','');stage.tabIndex=0;stage.setAttribute('role','button');stage.setAttribute('aria-describedby','team-worldwide-help');syncLabel();resize();
    if('ResizeObserver'in window){sizeObserver=new ResizeObserver(resize);sizeObserver.observe(stage);}else listen(window,'resize',resize,{passive:true});if('IntersectionObserver'in window){visibilityObserver=new IntersectionObserver(entries=>{active=entries[0].isIntersecting;play();},{threshold:.02});visibilityObserver.observe(stage);}else active=true;play();
   }catch{showFallback();}};
   img.onerror=showFallback;
   listen(earth,'webglcontextlost',e=>{e.preventDefault();ready=false;stop();showFallback();});
   listen(document,'visibilitychange',play);listen(media,'change',()=>{paused=media.matches;vx=vy=0;syncLabel();render();play();if(media.matches)root.querySelectorAll('.tmw-reveal').forEach(n=>n.classList.add('tmw-entered'));});
   img.src=base+'img/team/worldwide/earth-night.webp';
   return {stop,labels:syncLabel,dispose(){ready=false;stop();sizeObserver?.disconnect();visibilityObserver?.disconnect();img.onload=img.onerror=null;gl.deleteTexture(tex);gl.deleteProgram(program);}};
  }
  if('IntersectionObserver'in window){loadObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))load();},{rootMargin:'450px 0px',threshold:0});loadObserver.observe(root);}else load();
  return {labels:()=>renderer?.labels(),dispose(){disposed=true;abort.abort();loadObserver?.disconnect();revealObserver?.disconnect();renderer?.dispose();}};
 }
 function scan(){for(const [root,instance]of instances)if(!root.isConnected){instance.dispose();instances.delete(root);}document.querySelectorAll('[data-team-worldwide]').forEach(root=>{if(!instances.has(root))instances.set(root,mount(root));else instances.get(root).labels();});}
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',scan);else scan();
 new MutationObserver(()=>requestAnimationFrame(scan)).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
})();
