/* BioVerse 9.0 — plant cell and photosynthesis laboratory */
(async()=>{
"use strict";
const $=id=>document.getElementById(id),mount=$("plantCellStage");
const descriptions={
wall:["Cell wall","A rigid extracellular layer made mainly of cellulose in plants. It provides mechanical support and helps resist osmotic swelling."],
membrane:["Plasma membrane","A selectively permeable phospholipid bilayer beneath the cell wall. Membrane proteins regulate transport, signalling and cellular exchange."],
vacuole:["Central vacuole","A large membrane-bound compartment containing cell sap. Its tonoplast regulates exchange, while turgor pressure helps support non-woody plant tissues."],
chloroplast:["Chloroplast","A photosynthetic organelle. Light reactions occur in thylakoid membranes; the Calvin cycle uses ATP and NADPH in the stroma to fix carbon."],
nucleus:["Nucleus","Contains most of the plant cell's DNA and coordinates gene expression. The nucleolus is involved in ribosome-subunit production."],
mitochondrion:["Mitochondrion","Carries out major steps of aerobic respiration and supplies ATP. Plant cells contain mitochondria as well as chloroplasts."]
};
const partObjects={};
function choose(key){const d=descriptions[key];Object.entries(partObjects).forEach(([name,objects])=>objects.forEach(obj=>{const meshes=obj.material?[obj]:(obj.children||[]);meshes.forEach(mesh=>{if(mesh.material)mesh.material.emissiveIntensity=name===key?1.05:(name==="wall"?.35:name==="membrane"?.5:name==="vacuole"?.25:name==="chloroplast"?.45:name==="nucleus"?.45:.35);});}));$("plantPartTitle").textContent=d[0];$("plantPartDescription").textContent=d[1];document.querySelectorAll("[data-plant-part]").forEach(b=>{const on=b.dataset.plantPart===key;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on));});}
if(mount){
 try{
  const THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js");
  const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(38,1,.1,100);camera.position.set(0,0,8.5);
  const root=new THREE.Group();scene.add(root);scene.add(new THREE.HemisphereLight(0xd9ffe9,0x1a2630,2));const keyLight=new THREE.PointLight(0x85e6bc,75,15);keyLight.position.set(3,4,5);scene.add(keyLight);const fill=new THREE.PointLight(0x8e9dff,40,12);fill.position.set(-4,-2,2);scene.add(fill);
  const mat=(color,extra={})=>new THREE.MeshPhysicalMaterial({color,roughness:.42,metalness:.02,clearcoat:.45,...extra});
  const wallMat=mat(0x9dbe72,{transparent:true,opacity:.25,side:THREE.DoubleSide,emissive:0x344c1e,emissiveIntensity:.35});
  const wall=new THREE.Mesh(new THREE.BoxGeometry(4.7,3.15,2.1),wallMat);root.add(wall);partObjects.wall=[wall];
  const membrane=new THREE.Mesh(new THREE.BoxGeometry(4.48,2.93,1.91),mat(0x5ccab3,{transparent:true,opacity:.12,side:THREE.DoubleSide,emissive:0x145347,emissiveIntensity:.5}));root.add(membrane);
  const vacMat=mat(0x75a8db,{transparent:true,opacity:.3,side:THREE.DoubleSide,emissive:0x203e6e,emissiveIntensity:.25});
  const vac=new THREE.Mesh(new THREE.BoxGeometry(2.65,1.78,1.32),vacMat);vac.position.set(.05,-.03,0);root.add(vac);
  const tonoplast=new THREE.Mesh(new THREE.BoxGeometry(2.72,1.84,1.37),mat(0x91c5e9,{transparent:true,opacity:.3,side:THREE.DoubleSide}));tonoplast.position.copy(vac.position);root.add(tonoplast);partObjects.vacuole=[vac,tonoplast];
  const chloroplastMat=mat(0x4da66a,{emissive:0x123f22,emissiveIntensity:.45}),thylakoidMat=mat(0x9ae17a,{emissive:0x326a35,emissiveIntensity:.45});
  const chloroplasts=[];
  const positions=[[-1.55,1.0,.25],[-.55,1.13,.5],[.7,1.12,.35],[1.6,.7,.1],[-1.65,-.75,.35],[-.75,-1.12,.2],[.75,-1.1,.3],[1.65,-.55,.2]];
  positions.forEach((p,i)=>{const g=new THREE.Group();g.position.set(...p);g.rotation.z=(i%2?-.5:.5);const body=new THREE.Mesh(new THREE.SphereGeometry(.28,24,18),chloroplastMat);body.scale.set(1.35,.68,.65);g.add(body);for(let j=0;j<5;j++){const disc=new THREE.Mesh(new THREE.CylinderGeometry(.095,.095,.035,16),thylakoidMat);disc.rotation.x=Math.PI/2;disc.position.set(-.18+j*.09,0,.02);g.add(disc);}root.add(g);chloroplasts.push(g);});partObjects.chloroplast=chloroplasts;
  const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.39,28,22),mat(0x957ad6,{emissive:0x453078,emissiveIntensity:.45}));nucleus.position.set(-1.45,-.05,.4);root.add(nucleus);
  const nucleolus=new THREE.Mesh(new THREE.SphereGeometry(.12,18,14),mat(0xe6b8f4));nucleolus.position.set(-1.32,.02,.7);root.add(nucleolus);partObjects.nucleus=[nucleus,nucleolus];
  const mitoMat=mat(0xd88d62,{emissive:0x63301c,emissiveIntensity:.35});
  [[-1.65,.15,-.45],[1.5,1.0,-.3],[1.65,-1,.3],[-.8,-1.25,-.5]].forEach(p=>{const g=new THREE.Group();g.position.set(...p);const b=new THREE.Mesh(new THREE.SphereGeometry(.16,20,14),mitoMat);b.scale.set(1.5,.7,.7);g.add(b);for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.TorusGeometry(.09,.012,5,16),mat(0xf2c08c));c.position.x=(i-1)*.07;g.add(c);}root.add(g);});
  const renderer=new THREE.WebGLRenderer({antialias:!matchMedia("(max-width:700px)").matches,alpha:true,powerPreference:"low-power"});renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.35));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.08;mount.append(renderer.domElement);renderer.domElement.className="plant-cell-canvas";renderer.domElement.setAttribute("role","img");renderer.domElement.setAttribute("aria-label","Interactive 3D plant cell showing cellulose cell wall, plasma membrane, central vacuole, chloroplasts, nucleus and mitochondria.");
  const resize=()=>{const w=Math.max(1,mount.clientWidth),h=Math.max(1,mount.clientHeight);renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();};const observer=new ResizeObserver(resize);observer.observe(mount);resize();
  const pointers=new Map();let drag=false,lx=0,ly=0,pinch=0,raf;
  renderer.domElement.addEventListener("pointerdown",e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});drag=pointers.size===1;if(pointers.size===2){const a=[...pointers.values()];pinch=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);}lx=e.clientX;ly=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);});
  renderer.domElement.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const a=[...pointers.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y);if(pinch)camera.position.z=Math.max(5.5,Math.min(13,camera.position.z-(d-pinch)*.03));pinch=d;return;}if(drag){root.rotation.y+=(e.clientX-lx)*.009;root.rotation.x+=(e.clientY-ly)*.007;lx=e.clientX;ly=e.clientY;}});
  const stop=e=>{pointers.delete(e.pointerId);drag=pointers.size===1;pinch=0;};renderer.domElement.addEventListener("pointerup",stop);renderer.domElement.addEventListener("pointercancel",stop);renderer.domElement.addEventListener("wheel",e=>{e.preventDefault();camera.position.z=Math.max(5.5,Math.min(13,camera.position.z+e.deltaY*.009));},{passive:false});
  $("plantCellReset").addEventListener("click",()=>{root.rotation.set(0,0,0);camera.position.set(0,0,8.5);});
  const animate=()=>{raf=requestAnimationFrame(animate);renderer.render(scene,camera);};animate();$("plantCellStatus").textContent="● INTERACTIVE 3D READY";addEventListener("pagehide",()=>{cancelAnimationFrame(raf);observer.disconnect();renderer.dispose();},{once:true});
 }catch(error){$("plantCellStatus").textContent="● 3D UNAVAILABLE";mount.innerHTML="<div class='plant-cell-fallback'><b>Plant cell structure</b><span>Cell wall · Plasma membrane · Central vacuole · Chloroplasts · Nucleus · Mitochondria</span><small>Photosynthesis experiment remains available below.</small></div>";}
}
document.querySelectorAll("[data-plant-part]").forEach(b=>b.addEventListener("click",()=>choose(b.dataset.plantPart)));choose("chloroplast");
const ids=["light","co2","water"];
function updatePhotosynthesis(){const light=Number($("light").value),co2=Number($("co2").value),water=Number($("water").value);$("plant-light-value").textContent=light+"%";$("plant-co2-value").textContent=co2+"%";$("plant-water-value").textContent=water+"%";const factors=[["light",light],["CO₂",co2],["water",water]].sort((a,b)=>a[1]-b[1]);const rate=Math.round(Math.min(light,co2,water));$("photosynthesisRate").textContent=rate+" / 100";$("photosynthesisBar").style.width=rate+"%";$("photosynthesisLimiter").textContent=factors[0][0]+" availability";$("photosynthesisFeedback").textContent=rate===0?"Photosynthesis is halted in this simplified model because a required input is absent.":rate<35?"The limiting input constrains the overall rate. Increasing a non-limiting input alone will have little effect.":rate<75?"Photosynthesis proceeds at a moderate relative rate. The lowest available input is the main constraint.":"The modelled conditions support a high relative photosynthetic rate. In real leaves, temperature, enzyme activity, stomatal behaviour and light saturation also matter.";}
ids.forEach(id=>$(id).addEventListener("input",updatePhotosynthesis));
$("photosynthesisReset").addEventListener("click",()=>{ $("light").value=75;$("co2").value=65;$("water").value=80;updatePhotosynthesis();});
updatePhotosynthesis();
})();
