/* BioVerse 6.0 — integrated human physiology teaching laboratory */
(async()=>{
"use strict";
const $=id=>document.getElementById(id);
const mount=$("physiologyStage");
if(mount){
 let THREE;
 try{THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");}
 catch(firstError){
  try{THREE=await import("https://unpkg.com/three@0.170.0/build/three.module.js");}
  catch(error){$("physiologyStatus").textContent="● 3D LIBRARY UNAVAILABLE";mount.innerHTML="<div class='physiology-fallback'><b>Cardiorespiratory system</b><span>Heart → Pulmonary circulation → Lungs → Systemic circulation</span><small>The interactive physiology experiments remain available below.</small></div>";}
 }
 if(THREE){
  let renderer,raf,drag=false,lastX=0,lastY=0;
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(37,1,.1,100);
  camera.position.set(0,.15,9.5);
  const root=new THREE.Group();scene.add(root);
  scene.add(new THREE.HemisphereLight(0xd6eaff,0x172039,2.1));
  const light=new THREE.PointLight(0x64d9df,65,18);light.position.set(3,4,5);scene.add(light);
  const violet=new THREE.PointLight(0xa88cff,42,15);violet.position.set(-4,-2,3);scene.add(violet);
  const material=(color,emissive=0)=>new THREE.MeshStandardMaterial({color,roughness:.48,metalness:.02,emissive,emissiveIntensity:emissive?.25:0});
  const lungMat=material(0xc66b83,0x421522),heartMat=material(0xb64c5e,0x4b101c),arteryMat=material(0xe16d77,0x561722),veinMat=material(0x668bd5,0x172e60),airMat=material(0x78c9c4,0x164f4b),organMat=material(0xb0a1d8,0x3b315b);
  const ellipsoid=(x,y,z,sx,sy,sz,mat)=>{const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,22),mat);m.position.set(x,y,z);m.scale.set(sx,sy,sz);root.add(m);return m;};
  const tube=(points,r,mat)=>{const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const m=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(24,points.length*10),r,10,false),mat);root.add(m);return m;};
  // Trachea and paired main bronchi.
  tube([[0,2.55,.1],[0,2.1,.1],[0,1.6,.1],[0,1.05,.1]],.13,airMat);
  for(let k=0;k<7;k++){const y=2.42-k*.19;const ring=new THREE.Mesh(new THREE.TorusGeometry(.132,.018,7,28),material(0x9de0d9));ring.position.set(0,y,.1);root.add(ring);}
  tube([[0,1.08,.1],[-.38,.75,.1],[-.68,.25,.12],[-.82,-.35,.12]],.095,airMat);
  tube([[0,1.08,.1],[.38,.75,.1],[.68,.25,.12],[.82,-.35,.12]],.095,airMat);
  // Two lung fields and subtle lobe boundaries.
  ellipsoid(-1.05,.25,0,.76,1.28,.43,lungMat);ellipsoid(1.05,.25,0,.76,1.28,.43,lungMat);
  tube([[-1.65,.5,.38],[-1.15,.55,.4],[-.75,.4,.4]],.018,material(0xe8a0ae));
  tube([[.72,.55,.4],[1.18,.55,.4],[1.65,.5,.38]],.018,material(0xe8a0ae));
  tube([[.65,-.05,.4],[1.05,-.1,.4],[1.55,-.18,.35]],.018,material(0xe8a0ae));
  // Heart with a bevelled, recognisable profile.
  const shape=new THREE.Shape();
  shape.moveTo(0,-.58);shape.bezierCurveTo(-.18,-.38,-.92,.1,-.76,.68);shape.bezierCurveTo(-.64,1.12,.02,1.1,.22,.62);shape.bezierCurveTo(.55,1.05,1.02,.8,.88,.28);shape.bezierCurveTo(.76,-.12,.3,-.42,0,-.58);
  const geometry=new THREE.ExtrudeGeometry(shape,{depth:.34,bevelEnabled:true,bevelSegments:3,steps:1,bevelSize:.08,bevelThickness:.08,curveSegments:16});
  const heart=new THREE.Mesh(geometry,heartMat);heart.position.set(-.05,-1.55,.48);heart.scale.set(.8,.8,.8);root.add(heart);
  // Pulmonary vessels and systemic outflow/inflow.
  tube([[-.1,-.75,.65],[-.55,-.35,.6],[-.9,.15,.5],[-1.05,.65,.4]],.075,arteryMat);
  tube([[.1,-.75,.65],[.55,-.35,.6],[.9,.15,.5],[1.05,.65,.4]],.075,veinMat);
  tube([[.18,-1.15,.75],[.45,-.8,.85],[.65,-.15,.8],[.55,.65,.65],[.25,1.05,.5]],.095,arteryMat);
  tube([[-.22,-1.2,.75],[-.48,-.85,.85],[-.6,-.25,.8],[-.45,.55,.65],[-.2,1.05,.5]],.09,veinMat);
  // Kidney silhouettes: their placement indicates renal involvement, not exact anatomy.
  ellipsoid(-1.75,-1.75,-.05,.28,.43,.2,organMat);ellipsoid(1.75,-1.75,-.05,.28,.43,.2,organMat);
  tube([[-1.55,-1.55,.05],[-1.15,-1.65,.2],[-.45,-1.7,.35]],.035,arteryMat);
  tube([[1.55,-1.55,.05],[1.15,-1.65,.2],[.45,-1.7,.35]],.035,veinMat);
  const resize=()=>{const w=Math.max(1,mount.clientWidth),h=Math.max(1,mount.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};
  try{
   renderer=new THREE.WebGLRenderer({antialias:!matchMedia("(max-width:700px)").matches,alpha:true,powerPreference:"low-power"});
   renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;mount.append(renderer.domElement);renderer.domElement.className="physiology-canvas";renderer.domElement.setAttribute("role","img");renderer.domElement.setAttribute("aria-label","Schematic interactive 3D cardiorespiratory system showing lungs, trachea, heart, major vessels and kidneys.");
   const observer=new ResizeObserver(resize);observer.observe(mount);resize();
   const pointers=new Map();let pinch=0;
   renderer.domElement.addEventListener("pointerdown",e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});drag=pointers.size===1;if(pointers.size===2){const a=[...pointers.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);}lastX=e.clientX;lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
   renderer.domElement.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const a=[...pointers.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pinch)camera.position.z=Math.max(6,Math.min(14,camera.position.z-(d-pinch)*.025));pinch=d;return;}if(drag){root.rotation.y+=(e.clientX-lastX)*.009;root.rotation.x+=(e.clientY-lastY)*.007;lastX=e.clientX;lastY=e.clientY;}});
   const stop=e=>{pointers.delete(e.pointerId);drag=pointers.size===1;pinch=0;};renderer.domElement.addEventListener("pointerup",stop);renderer.domElement.addEventListener("pointercancel",stop);
   renderer.domElement.addEventListener("wheel",e=>{e.preventDefault();camera.position.z=Math.max(6,Math.min(14,camera.position.z+e.deltaY*.008));},{passive:false});
   $("physiologyResetView").addEventListener("click",()=>{root.rotation.set(0,0,0);camera.position.set(0,.15,9.5);});
   const animate=()=>{raf=requestAnimationFrame(animate);renderer.render(scene,camera);};animate();$("physiologyStatus").textContent="● INTERACTIVE 3D READY";
   addEventListener("pagehide",()=>{cancelAnimationFrame(raf);observer.disconnect();renderer.dispose();},{once:true});
  }catch(error){$("physiologyStatus").textContent="● 3D UNAVAILABLE";mount.innerHTML="<div class='physiology-fallback'><b>Cardiorespiratory system</b><span>Heart · Lungs · Major blood vessels · Kidneys</span><small>WebGL is unavailable in this browser session.</small></div>";}
 }
}
const controls=["activity","hydration","heat","glucose"];
const values={activity:0,hydration:80,heat:25,glucose:5.2};
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v));
const fmt=(n,d=0)=>Number(n).toFixed(d);
function update(){
 controls.forEach(key=>{values[key]=Number($(key).value);$("phys-"+key+"-value").textContent=key==="glucose"?fmt(values[key],1)+" mmol/L":fmt(values[key])+(key==="activity"||key==="hydration"||key==="heat"?"%":"");});
 const a=values.activity/100,h=values.hydration/100,t=values.heat/100,g=values.glucose;
 const hr=Math.round(68+82*a+Math.max(0,.75-h)*24+18*t);
 const stroke=clamp(72+18*a-22*(1-h)-8*t,42,105);
 const output=hr*stroke/1000;
 const vent=clamp(7.2+52*a+8*t,6,75);
 const demand=clamp(250+2350*a+230*t,220,3000);
 const sweat=clamp(0.08+1.25*a*t+.55*t,0.05,2.2);
 const adh=clamp(18+(1-h)*78+t*13,10,100);
 const renal=clamp(100-(1-h)*36-a*7,45,105);
 const insulin=clamp((g-3.5)*16+4,0,100),glucagon=clamp((6-g)*17+5,0,100);
 const temp=37+(.25*a)+(.42*t)-(.12*(h-.7));
 const set=(id,val)=>$(id).textContent=val;
 set("phys-heart-rate",hr+" bpm");set("phys-stroke",fmt(stroke)+" mL/beat");set("phys-cardiac-output",fmt(output,1)+" L/min");
 set("phys-ventilation",fmt(vent,1)+" L/min");set("phys-oxygen-demand",fmt(demand)+" mL O₂/min");
 set("phys-body-temp",fmt(temp,1)+" °C");set("phys-sweat",fmt(sweat,2)+" L/h");
 set("phys-adh",adh>=65?"High":"Moderate / low");set("phys-renal",fmt(renal)+"%");set("phys-insulin",insulin>45?"Increased":insulin<10?"Low":"Basal");set("phys-glucagon",glucagon>45?"Increased":glucagon<10?"Low":"Basal");
 const notes=[];
 if(a>.55)notes.push("Working muscles raise ATP demand. Sympathetic drive increases heart rate and contractility, while ventilation rises to support gas exchange and CO₂ removal.");
 else notes.push("At rest, cardiac output and ventilation are near baseline. Tissues continue to extract oxygen and produce carbon dioxide.");
 if(h<.5)notes.push("Reduced hydration lowers effective circulating volume. ADH release and renal water conservation increase; a lower stroke volume can provoke compensatory tachycardia.");
 else if(h>.8)notes.push("Hydration is relatively adequate, supporting circulating volume. The kidneys can excrete excess water as needed rather than conserving it strongly.");
 if(t>.55)notes.push("Heat promotes skin vasodilation and sweating. Evaporation removes heat, while fluid loss can challenge blood volume if water is not replaced.");
 if(g<4)notes.push("Low blood glucose favours glucagon signalling, promoting hepatic glycogen breakdown and glucose production.");
 else if(g>7)notes.push("Elevated blood glucose favours insulin secretion, promoting glucose uptake and storage in responsive tissues.");
 else notes.push("Glucose is within the usual fasting reference interval for many adults; insulin and glucagon still adjust continuously.");
 set("physiologyNarrative",notes.join(" "));
 const balance=clamp(100-Math.abs(temp-37)*25-Math.max(0,60-renal)*.45-Math.max(0,65-h*100)*.22,35,100);
 set("phys-homeostasis",Math.round(balance)+"/100");
 $("phys-homeostasis-bar").style.width=balance+"%";
}
controls.forEach(key=>$(key).addEventListener("input",update));
$("physiologyReset").addEventListener("click",()=>{Object.assign(values,{activity:0,hydration:80,heat:25,glucose:5.2});controls.forEach(key=>$(key).value=values[key]);update();});
update();
})();
