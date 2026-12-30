(() => {
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const menu=$("#mobileMenu"),nav=$(".desktop-nav");
menu?.addEventListener("click",()=>{const open=nav?.classList.toggle("open")??false;menu.setAttribute("aria-expanded",String(open));});
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>nav?.classList.remove("open")));
const search=$("#topicSearch"),cards=$$(".topic-card"),tabs=$$(".filter-tab");let activeFilter="All";
function filterTopics(){const term=(search?.value||"").trim().toLowerCase();let visible=0;cards.forEach(card=>{const show=(activeFilter==="All"||card.dataset.category===activeFilter)&&(!term||(card.dataset.search+" "+card.textContent).toLowerCase().includes(term));card.hidden=!show;if(show)visible++;});const empty=$("#emptyState");if(empty)empty.hidden=visible!==0;}
search?.addEventListener("input",filterTopics);tabs.forEach(tab=>tab.addEventListener("click",()=>{activeFilter=tab.dataset.filter||"All";tabs.forEach(t=>t.classList.toggle("selected",t===tab));filterTopics();}));
document.addEventListener("keydown",e=>{if(e.key==="/"&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||"")){e.preventDefault();search?.focus();}if(e.key==="Escape"){search?.blur();nav?.classList.remove("open");}});
const baseChoices=$$(".base-choice"),baseFeedback=$("#basePairFeedback");
baseChoices.forEach(button=>button.addEventListener("click",()=>{
  const correct=button.dataset.base==="T";
  baseChoices.forEach(choice=>{choice.classList.toggle("correct",choice===button&&correct);choice.classList.toggle("incorrect",choice===button&&!correct);});
  if(baseFeedback)baseFeedback.textContent=correct?"Correct. Adenine pairs with thymine in DNA through two hydrogen bonds. In RNA, adenine pairs with uracil.":"Not quite. In DNA, adenine pairs with thymine (T). Guanine pairs with cytosine.";
}));
const parentOne=$("#parentOne"),parentTwo=$("#parentTwo"),crossButton=$("#calculateCross"),punnett=$("#punnettGrid"),crossSummary=$("#crossSummary"),inheritanceResult=$("#inheritanceResult");
function calculateCross(){
  if(!parentOne||!parentTwo||!punnett)return;
  const p1=[...parentOne.value],p2=[...parentTwo.value];
  const order=a=>a.sort((x,y)=>x===y?0:x===x.toUpperCase()?-1:1);
  const offspring=[];
  for(const a of p1)for(const b of p2)offspring.push(order([a,b]).join(""));
  const counts={AA:0,Aa:0,aa:0};offspring.forEach(g=>counts[g]++);
  const pct=n=>Math.round(n/4*100);
  punnett.replaceChildren();
  const blank=document.createElement("span");blank.className="punnett-head";blank.textContent="×";punnett.append(blank);
  p2.forEach(a=>{const h=document.createElement("span");h.className="punnett-head";h.textContent=a;punnett.append(h);});
  p1.forEach((a,i)=>{const h=document.createElement("span");h.className="punnett-head";h.textContent=a;punnett.append(h);for(let j=0;j<2;j++){const cell=document.createElement("span");cell.className="punnett-cell";cell.textContent=offspring[i*2+j];punnett.append(cell);}});
  const summary=parentOne.value+" × "+parentTwo.value;
  if(crossSummary)crossSummary.textContent=summary;
  if(inheritanceResult)inheritanceResult.textContent="Expected genotype proportions for "+summary+": "+pct(counts.AA)+"% AA, "+pct(counts.Aa)+"% Aa and "+pct(counts.aa)+"% aa. Assuming complete dominance, "+pct(counts.AA+counts.Aa)+"% are expected to show the dominant phenotype and "+pct(counts.aa)+"% the recessive phenotype.";
}
crossButton?.addEventListener("click",calculateCross);

const questions=[
{q:"Which organelle contains most of a eukaryotic cell's DNA?",a:["Ribosome","Nucleus","Golgi apparatus","Lysosome"],correct:1,why:"The nucleus houses most of a eukaryotic cell's genome. A small amount of DNA is also found in mitochondria (and in chloroplasts in plants)."},
{q:"Which process allows plants to convert light energy into chemical energy?",a:["Cellular respiration","Fermentation","Photosynthesis","Diffusion"],correct:2,why:"Photosynthesis uses light energy to build energy-rich organic molecules from carbon dioxide and water."},
{q:"What is the basic unit of heredity?",a:["Tissue","Gene","Organelle","Antibody"],correct:1,why:"A gene is a DNA sequence that contributes to a functional product, such as an RNA molecule or protein."},
{q:"Natural selection acts directly on differences in...",a:["Inherited traits that affect reproductive success","An individual's wishes","The age of the planet","Traits acquired only through practice"],correct:0,why:"When heritable variation affects survival or reproduction, variants can become more or less common across generations."},
{q:"Which part of a neuron usually receives signals from other cells?",a:["Axon terminal","Myelin sheath","Dendrites","Node of Ranvier"],correct:2,why:"Dendrites are branched neuronal extensions that commonly receive synaptic input and carry signals toward the cell body."},
{q:"What is the main role of the Golgi apparatus?",a:["Store DNA","Modify, sort and package cell products","Make ATP directly","Copy chromosomes"],correct:1,why:"The Golgi modifies and sorts proteins and lipids received largely from the endoplasmic reticulum, then packages them for transport."},
{q:"Which organelle contains enzymes that digest and recycle cell material?",a:["Lysosome","Nucleolus","Centriole","Ribosome"],correct:0,why:"Lysosomes contain digestive enzymes that break down material and help recycle worn-out cell components."},
{q:"Where are proteins assembled from amino acids?",a:["Cell membrane","Ribosome","Golgi cisterna","Lysosome"],correct:1,why:"Ribosomes read messenger RNA and link amino acids into polypeptide chains."}
];
let qi=0,score=0,answered=false;const questionText=$("#questionText"),answerList=$("#answerList"),feedback=$("#quizFeedback"),next=$("#quizNext");
function renderQuestion(){const q=questions[qi];answered=false;if(questionText)questionText.textContent=q.q;if(answerList){answerList.replaceChildren();q.a.forEach((answer,i)=>{const b=document.createElement("button");b.type="button";b.className="answer-option";b.textContent=answer;b.addEventListener("click",()=>chooseAnswer(i));answerList.append(b);});}if(feedback)feedback.textContent="";if(next){next.disabled=true;next.textContent=qi===questions.length-1?"See results →":"Next question →";}const count=$("#quizCount");if(count)count.textContent="QUESTION "+String(qi+1).padStart(2,"0")+" / 08";const progress=$("#quizProgress");if(progress)progress.style.width=((qi+1)/8*100)+"%";}
function chooseAnswer(i){if(answered)return;answered=true;const q=questions[qi];$$(".answer-option",answerList).forEach((b,j)=>{b.disabled=true;if(j===q.correct)b.classList.add("correct");else if(j===i)b.classList.add("incorrect");});const ok=i===q.correct;if(ok)score++;if(feedback)feedback.textContent=(ok?"Correct. ":"Not quite. ")+q.why;if(next)next.disabled=false;}
next?.addEventListener("click",()=>{if(!answered)return;if(qi<7){qi++;renderQuestion();}else{if(questionText)questionText.textContent="You scored "+score+" out of "+questions.length+".";if(answerList)answerList.replaceChildren();if(feedback)feedback.textContent=score===questions.length?"Excellent work — your curiosity is paying off.":"Keep exploring BioVerse and try again to strengthen your understanding.";next.textContent="Restart quiz →";next.disabled=false;next.onclick=()=>{qi=0;score=0;next.onclick=null;renderQuestion();};}});renderQuestion();
const year=$("#year");if(year)year.textContent=new Date().getFullYear();
const stage=$("#interactiveCell"),status=$("#modelStatus"),hint=$("#modelHint"),title=$("#organelleTitle"),description=$("#organelleDescription"),controls=$$(".organelle-button");
const info={
nucleus:{title:"Nucleus",description:"The cell's information centre. It contains most of the cell's DNA, packaged with proteins into chromatin."},
mitochondrion:{title:"Mitochondrion",description:"Mitochondria carry out key steps in aerobic cellular respiration and help supply ATP. Inspect the outer and inner membranes, intermembrane space, matrix, folded cristae, ATP-synthase teaching models and a mitochondrial-DNA nucleoid feature."},
membrane:{title:"Cell membrane",description:"A selectively permeable phospholipid bilayer with proteins. It regulates exchange and helps cells sense their surroundings."},
golgi:{title:"Golgi apparatus",description:"The Golgi modifies, sorts and packages proteins and lipids for delivery to their destinations."},
ribosome:{title:"Ribosomes",description:"Ribosomes translate messenger RNA into a chain of amino acids. Some float freely in the cytosol; others attach to the rough endoplasmic reticulum. They are molecular machines made of ribosomal RNA and proteins."},
golgi:{title:"Golgi apparatus",description:"The Golgi receives proteins and lipids from the endoplasmic reticulum, chemically modifies and sorts them, then packages them into vesicles for delivery to the membrane or other destinations."},
er:{title:"Endoplasmic reticulum",description:"The rough ER is studded with ribosomes and helps make and fold many proteins destined for membranes or secretion. The smooth ER makes lipids and helps with tasks such as detoxification and calcium storage."},
lysosome:{title:"Lysosome",description:"Lysosomes are membrane-bound compartments containing digestive enzymes. They break down worn-out cell parts and material taken into the cell, allowing useful building blocks to be recycled."}
};
let selectPart=()=>{};
function selectInfo(key){const item=info[key];if(!item)return;if(title)title.textContent=item.title;if(description)description.textContent=item.description;controls.forEach(b=>{const active=b.dataset.organelle===key;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});}
controls.forEach(b=>b.addEventListener("click",()=>selectPart(b.dataset.organelle)));selectInfo("nucleus");
function fallback(){if(status){status.textContent="● 2D MODEL";status.classList.add("fallback");}if(hint)hint.textContent="SELECT A STRUCTURE TO EXPLORE ITS FUNCTION";}
if(!stage)return;
import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js").then(async THREE=>{
const {createDetailedMitochondrion}=await import("./mitochondrion.js");
const {createDetailedOrganelleModels}=await import("./organelle-models.js");
let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:"default"});}catch(e){fallback();return;}
renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.7));renderer.setSize(stage.clientWidth,stage.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;renderer.domElement.className="cell-3d-canvas";renderer.domElement.setAttribute("role","img");renderer.domElement.setAttribute("aria-label","Rotatable three-dimensional animal cell. Drag to rotate, scroll to zoom and select organelles.");stage.append(renderer.domElement);stage.classList.add("webgl-ready");
const scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(34,stage.clientWidth/stage.clientHeight,.1,100);camera.position.set(0,0,8.3);const root=new THREE.Group();scene.add(root);
scene.add(new THREE.HemisphereLight(0x9bdfff,0x10152f,2));const key=new THREE.PointLight(0x65e9ff,75,15);key.position.set(3,4,5);scene.add(key);const violet=new THREE.PointLight(0xa17aff,55,12);violet.position.set(-4,-2,3);scene.add(violet);
const selectable=[],mat=(color,roughness=.38,metalness=.08,extra={})=>new THREE.MeshStandardMaterial({color,roughness,metalness,...extra});
const shellMat=new THREE.MeshPhysicalMaterial({color:0x2a9cb1,roughness:.28,metalness:.12,transparent:true,opacity:.22,side:THREE.DoubleSide,transmission:.18,thickness:.3,clearcoat:1,emissive:0x06313d,emissiveIntensity:.45});
const membrane=new THREE.Mesh(new THREE.SphereGeometry(2.05,64,48),shellMat);membrane.name="membrane";root.add(membrane);selectable.push(membrane);
root.add(new THREE.Mesh(new THREE.SphereGeometry(1.94,48,32),new THREE.MeshPhysicalMaterial({color:0x25608b,roughness:.5,transparent:true,opacity:.12,side:THREE.BackSide})));
root.add(new THREE.Mesh(new THREE.SphereGeometry(1.86,48,36),new THREE.MeshPhysicalMaterial({color:0x245a82,roughness:.5,transparent:true,opacity:.15,side:THREE.DoubleSide})));
const nucleusGroup=new THREE.Group();nucleusGroup.position.set(-.05,.05,.12);nucleusGroup.name="nucleus";root.add(nucleusGroup);
const nucleus=new THREE.Mesh(new THREE.SphereGeometry(.73,48,36),mat(0x8063cb,.3,.08,{emissive:0x302060,emissiveIntensity:.6}));nucleusGroup.add(nucleus);selectable.push(nucleus);
const nucleolus=new THREE.Mesh(new THREE.SphereGeometry(.23,32,24),mat(0xe5b7ff,.25,0,{emissive:0x7c43b5,emissiveIntensity:1.2}));nucleolus.position.set(.15,.12,.62);nucleusGroup.add(nucleolus);
const chromatin=mat(0xc6a6ff,.5,0,{emissive:0x4b2a88,emissiveIntensity:.5});
for(let i=0;i<7;i++){const curve=new THREE.CatmullRomCurve3(Array.from({length:16},(_,j)=>new THREE.Vector3(Math.sin(j*.72+i*1.9)*(.22+(i%3)*.07),Math.cos(j*.53+i)*(.22+(i%2)*.08),Math.sin(j*.41+i*2)*.32)));const strand=new THREE.Mesh(new THREE.TubeGeometry(curve,32,.018,5,false),chromatin);strand.position.set((i-3)*.035,0,.05);nucleusGroup.add(strand);}
const mitoMat=mat(0x36c6c6,.32,.12,{emissive:0x075c64,emissiveIntensity:.7});
const legacyMitoGroups=[];
function addMito(pos,rot,scale=1){const group=new THREE.Group();group.position.copy(pos);group.rotation.set(...rot);group.scale.setScalar(scale);group.name="mitochondrion";root.add(group);legacyMitoGroups.push(group);const body=new THREE.Mesh(new THREE.SphereGeometry(1,36,24),mitoMat);body.scale.set(.48,.2,.18);body.userData.part="mitochondrion";group.add(body);selectable.push(body);const crista=mat(0xa4fff0,.3,.1,{emissive:0x167f7c,emissiveIntensity:.7});for(let i=0;i<4;i++){const points=[];for(let j=0;j<=12;j++)points.push(new THREE.Vector3(-.32+j*.053,Math.sin(j*.9+i*.7)*.07,.13));group.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),20,.018,5,false),crista));}}
addMito(new THREE.Vector3(-1.1,.8,.55),[.1,.2,.4],1.1);addMito(new THREE.Vector3(1.15,-.72,.45),[.3,-.3,-.55],.95);addMito(new THREE.Vector3(1.25,.82,-.35),[.5,.4,.2],.78);
const detailedMito=createDetailedMitochondrion(THREE);detailedMito.group.position.set(-1.1,.8,.55);detailedMito.group.visible=false;root.add(detailedMito.group);
const detailedModels=createDetailedOrganelleModels(THREE);
Object.values(detailedModels).forEach(model=>root.add(model.group));
const golgi=new THREE.Group();golgi.position.set(-1.05,-.95,.45);golgi.name="golgi";root.add(golgi);const golgiMat=mat(0xb58bff,.36,.08,{emissive:0x402078,emissiveIntensity:.65});
for(let i=0;i<5;i++){const mesh=new THREE.Mesh(new THREE.TorusGeometry(.28+i*.055,.035,8,40,Math.PI*1.45),golgiMat);mesh.rotation.set(.4+i*.08,.1,i*.08);mesh.position.y=(i-2)*.11;golgi.add(mesh);if(i===2){mesh.userData.part="golgi";selectable.push(mesh);}}

// Rough and smooth endoplasmic reticulum: folded membrane tubules around the nucleus.
const erGroup=new THREE.Group();erGroup.position.set(.7,.25,-.12);erGroup.name="er";root.add(erGroup);
const erMat=mat(0x4c9ee8,.38,.08,{emissive:0x123c70,emissiveIntensity:.7});
for(let i=0;i<6;i++){
 const points=[];
 for(let j=0;j<=28;j++){const t=j/28*Math.PI*1.55;points.push(new THREE.Vector3(Math.cos(t)*(.43+i*.055),Math.sin(t)*(.3+i*.045)+(i-2.5)*.08,Math.sin(t*1.8)*.08));}
 const tube=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),48,.035,7,false),erMat);erGroup.add(tube);
 if(i===2){tube.userData.part="er";selectable.push(tube);}
}
// Lysosomes: small enzyme-filled vesicles distributed through the cytoplasm.
const lysosomeMat=mat(0xe6a65c,.3,.04,{emissive:0x6d3210,emissiveIntensity:.65});
for(const p of [[.85,.95,.7],[-.65,-1.15,.3],[.65,-1.25,-.2]]){
 const lys=new THREE.Mesh(new THREE.SphereGeometry(.14,20,16),lysosomeMat);lys.position.set(...p);lys.userData.part="lysosome";root.add(lys);selectable.push(lys);
}
const riboMat=mat(0x69dbe4,.5,.02,{emissive:0x12515a,emissiveIntensity:.7});
for(let i=0;i<28;i++){const phi=Math.acos(2*(i+.5)/28-1),theta=Math.PI*(1+Math.sqrt(5))*i,p=new THREE.Vector3(Math.cos(theta)*Math.sin(phi),Math.sin(theta)*Math.sin(phi),Math.cos(phi)).multiplyScalar(1.35+(i%3)*.06);const bead=new THREE.Mesh(new THREE.SphereGeometry(.045+(i%3)*.008,12,10),riboMat);bead.position.copy(p);bead.userData.part="ribosome";root.add(bead);if(i%3===0)selectable.push(bead);}
const vesicleMat=mat(0x8bdde9,.22,.04,{emissive:0x1a6a83,emissiveIntensity:.6});
for(let i=0;i<9;i++){const phi=Math.acos(2*(i+.5)/9-1),theta=Math.PI*(1+Math.sqrt(5))*i,bead=new THREE.Mesh(new THREE.SphereGeometry(.09,16,12),vesicleMat);bead.position.set(Math.cos(theta)*Math.sin(phi)*1.68,Math.sin(theta)*Math.sin(phi)*1.68,Math.cos(phi)*1.68);root.add(bead);}
const ringMat=new THREE.MeshBasicMaterial({color:0x3d9db9,transparent:true,opacity:.2});for(let i=0;i<3;i++){const ring=new THREE.Mesh(new THREE.TorusGeometry(2.25+i*.12,.006,5,120),ringMat);ring.rotation.set(.5+i*.8,.3+i*.55,.2);root.add(ring);}
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let tx=-.12,ty=.25,drag=false,lastX=0,lastY=0,downX=0,downY=0,zoom=8.3,frame=0;const activePointers=new Map();let pinchStart=0,pinchZoom=8.3;
let focused=false,focusTarget=new THREE.Vector3(),animationMode="none",animationRunning=false;
const focusPoints={nucleus:new THREE.Vector3(-.05,.05,.12),mitochondrion:new THREE.Vector3(-1.1,.8,.55),membrane:new THREE.Vector3(1.65,.25,.1),golgi:new THREE.Vector3(-1.05,-.95,.45),ribosome:new THREE.Vector3(.9,.45,.85),er:new THREE.Vector3(.7,.25,-.12),lysosome:new THREE.Vector3(.85,.95,.7)};
function setSelected(key){if(!info[key])return;if(status)status.textContent="● DETAILED "+key.toUpperCase();membrane.material.emissiveIntensity=key==="membrane"?.9:.45;nucleus.scale.setScalar(key==="nucleus"?1.08:1);mitoMat.emissiveIntensity=key==="mitochondrion"?1.25:.7;golgiMat.emissiveIntensity=key==="golgi"?1.15:.65;erMat.emissiveIntensity=key==="er"?1.2:.7;lysosomeMat.emissiveIntensity=key==="lysosome"?1.2:.65;selectInfo(key);focusTarget.copy(focusPoints[key]||new THREE.Vector3());focused=true;legacyMitoGroups.forEach(g=>g.visible=key!=="mitochondrion");detailedMito.group.visible=key==="mitochondrion";Object.entries(detailedModels).forEach(([name,model])=>model.group.visible=name===key);zoom=key==="mitochondrion"?(stage.clientWidth/stage.clientHeight<1?6.2:4.65):4.65;const caption=document.querySelector("#processCaption");if(caption&&animationMode==="none")caption.textContent="Focused view: "+info[key].title+". Drag to inspect; choose Whole cell to return.";}
function resetCellView(){focused=false;if(status)status.textContent="● INTERACTIVE 3D";legacyMitoGroups.forEach(g=>g.visible=true);detailedMito.group.visible=false;Object.values(detailedModels).forEach(model=>model.group.visible=false);zoom=8.3;focusTarget.set(0,0,0);tx=-.12;ty=.25;root.rotation.set(0,0,0);animationMode="none";animationRunning=false;updateProcessUI();selectInfo("nucleus");controls.forEach(b=>{const active=b.dataset.organelle==="nucleus";b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});}
const resetButton=document.querySelector("#resetCellView"),playButton=document.querySelector("#toggleCellAnimation"),processTabs=[...document.querySelectorAll(".process-tab")],processCaption=document.querySelector("#processCaption");
function updateProcessUI(){processTabs.forEach(b=>b.classList.toggle("active",b.dataset.process===animationMode));if(playButton){playButton.textContent=animationRunning?"Ⅱ Pause process":"▶ Play process";playButton.setAttribute("aria-pressed",String(animationRunning));}if(processCaption){const messages={none:"Select an organelle to focus it, or choose a process to see a guided animation.",mitochondria:"ATP production: the cristae glow and ATP-synthase teaching models rotate to illustrate activity at the inner mitochondrial membrane. This is a schematic, not a molecular-scale simulation.",golgi:"Golgi packaging: cargo vesicles move from the Golgi stack toward a delivery destination. This is a simplified transport sequence.",er:"ER transport: cargo moves along the endoplasmic-reticulum network toward the Golgi. This is a simplified pathway."};processCaption.textContent=messages[animationMode]||messages.none;}}
function chooseProcess(mode){if(mode==="none"){animationMode="none";animationRunning=false;}else{animationMode=mode;animationRunning=true;const key=mode==="mitochondria"?"mitochondrion":mode;setSelected(key);}updateProcessUI();}
resetButton?.addEventListener("click",resetCellView);playButton?.addEventListener("click",()=>{if(animationMode==="none")chooseProcess("mitochondria");else{animationRunning=!animationRunning;updateProcessUI();}});processTabs.forEach(b=>b.addEventListener("click",()=>chooseProcess(b.dataset.process)));updateProcessUI();
const cargoMat=new THREE.MeshBasicMaterial({color:0xb7f8ff});const cargo=[];
for(let i=0;i<7;i++){const bead=new THREE.Mesh(new THREE.SphereGeometry(.055,12,10),cargoMat.clone());bead.visible=false;scene.add(bead);cargo.push(bead);}
function updateCargo(t){cargo.forEach((bead,i)=>{bead.visible=animationRunning&&animationMode!=="none"&&animationMode!=="mitochondria";if(!bead.visible)return;const phase=(t*.00035+i/ cargo.length)%1;if(animationMode==="mitochondria"){const a=phase*Math.PI*2;bead.position.set(-1.1+Math.cos(a)*.34,.8+Math.sin(a)*.18,.65+Math.sin(a*2)*.1);}else if(animationMode==="golgi"){const a=phase*Math.PI*1.7;bead.position.set(-1.05+Math.cos(a)*(.25+phase*.7),-.95+Math.sin(a)*(.18+phase*.35),.5+phase*.45);}else{const a=phase*Math.PI*1.5;bead.position.set(.7+Math.cos(a)*(.45+phase*.35),.25+Math.sin(a)*(.32+phase*.3),-.05+phase*.55);}});}
selectPart=setSelected;
const canvas=renderer.domElement;
canvas.addEventListener("pointerdown",e=>{if(e.pointerType==="mouse"&&e.button!==0)return;activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size===2){const pts=[...activePointers.values()];pinchStart=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);pinchZoom=zoom;drag=false;}else{drag=true;lastX=downX=e.clientX;lastY=downY=e.clientY;}canvas.setPointerCapture?.(e.pointerId);});
canvas.addEventListener("pointermove",e=>{if(activePointers.has(e.pointerId))activePointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(activePointers.size>=2){const pts=[...activePointers.values()],dist=Math.hypot(pts[0].x-pts[1].x,pts[0].y-pts[1].y);zoom=Math.max(5.1,Math.min(11,pinchZoom-(dist-pinchStart)*.018));return;}if(!drag)return;const dx=e.clientX-lastX,dy=e.clientY-lastY;lastX=e.clientX;lastY=e.clientY;ty+=dx*.008;tx=Math.max(-1.2,Math.min(1.2,tx+dy*.008));});
canvas.addEventListener("pointerup",e=>{activePointers.delete(e.pointerId);if(activePointers.size){drag=false;return;}if(!drag)return;drag=false;const moved=Math.abs(e.clientX-downX)+Math.abs(e.clientY-downY);if(moved<10){const rect=canvas.getBoundingClientRect();pointer.x=(e.clientX-rect.left)/rect.width*2-1;pointer.y=-((e.clientY-rect.top)/rect.height)*2+1;raycaster.setFromCamera(pointer,camera);const hit=raycaster.intersectObjects(selectable,false)[0];if(hit){const obj=hit.object;const part=obj===membrane?"membrane":obj.userData.part||(obj===nucleus?"nucleus":obj.parent?.name==="golgi"?"golgi":"mitochondrion");setSelected(part);}}});
canvas.addEventListener("pointercancel",e=>{activePointers.delete(e.pointerId);drag=false;});canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(5.1,Math.min(11,zoom+e.deltaY*.006));},{passive:false});canvas.addEventListener("dblclick",()=>{zoom=8.3;tx=-.12;ty=.25;});
canvas.tabIndex=0;canvas.addEventListener("keydown",e=>{if(e.key==="ArrowLeft")ty-=.12;if(e.key==="ArrowRight")ty+=.12;if(e.key==="ArrowUp")tx=Math.max(-1.2,tx-.12);if(e.key==="ArrowDown")tx=Math.min(1.2,tx+.12);if(e.key==="+"||e.key==="=")zoom=Math.max(5.1,zoom-.5);if(e.key==="-")zoom=Math.min(11,zoom+.5);});
const resize=new ResizeObserver(()=>{const w=stage.clientWidth,h=stage.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});resize.observe(stage);
function animate(){frame=requestAnimationFrame(animate);if(!drag&&!focused)ty+=.0015;root.rotation.x+=(tx-root.rotation.x)*.06;root.rotation.y+=(ty-root.rotation.y)*.06;camera.position.x+=(focusTarget.x-camera.position.x)*.045;camera.position.y+=(focusTarget.y-camera.position.y)*.045;camera.position.z+=(zoom-camera.position.z)*.08;camera.lookAt(focusTarget);nucleusGroup.rotation.y+=.0018;golgi.rotation.y+=.001;if(animationRunning){if(animationMode==="mitochondria"){mitoMat.emissiveIntensity=1.0+Math.sin(frame*.12)*.45;}else if(animationMode==="golgi"){golgi.rotation.z=Math.sin(frame*.035)*.18;}}else{mitoMat.emissiveIntensity=.7;golgi.rotation.z+=(0-golgi.rotation.z)*.08;}updateCargo(frame*16.67);detailedMito.update(frame*16.67,animationRunning&&animationMode==="mitochondria");
if(animationRunning&&animationMode==="golgi")detailedModels.golgi.group.rotation.z=Math.sin(frame*.035)*.12;else detailedModels.golgi.group.rotation.z+=(0-detailedModels.golgi.group.rotation.z)*.08;
if(animationRunning&&animationMode==="er")detailedModels.er.group.rotation.y=Math.sin(frame*.025)*.08;else detailedModels.er.group.rotation.y+=(0-detailedModels.er.group.rotation.y)*.08;
renderer.render(scene,camera);}animate();
if(status)status.textContent="● INTERACTIVE 3D";if(hint)hint.textContent="DRAG TO ROTATE · PINCH OR SCROLL TO ZOOM · TAP AN ORGANELLE";
window.addEventListener("pagehide",()=>{cancelAnimationFrame(frame);resize.disconnect();renderer.dispose();});
}).catch(error=>{console.error("BioVerse cell 3D module failed to load:",error);fallback();});
(async()=>{
  const mount=document.querySelector("#geneticsStage"),status=document.querySelector("#geneticsStatus");
  if(!mount)return;
  const report=(message,failed=false)=>{if(status){status.textContent=message;status.classList.toggle("fallback",failed);status.classList.toggle("genetics-status-error",failed);}};
  report("● STARTING GENETICS ENGINE");
  let geneticsLabInstance=null;
  try{
    const {createReplicationSimulation}=await import("./replication-engine.js?v=12.2.0");
function bindReplicationSimulator(){
    const input=document.querySelector("#replicationSequence");
    const start=document.querySelector("#replicationStart");
    const previous=document.querySelector("#replicationPrevious");
    const next=document.querySelector("#replicationNext");
    const runAll=document.querySelector("#replicationRunAll");
    const reset=document.querySelector("#replicationReset");
    const stage=document.querySelector("#replicationStage");
    const description=document.querySelector("#replicationDescription");
    const counter=document.querySelector("#replicationCounter");
    const progress=document.querySelector("#replicationProgress");
    const parental=document.querySelector("#replicationParental");
    const leading=document.querySelector("#replicationLeading");
    const lagging=document.querySelector("#replicationLagging");
    const machinery=document.querySelector("#replicationMachinery");
    const products=document.querySelector("#replicationProducts");
    if(!input||!start||!next||!stage)return;
    let simulation;
    const render=(state)=>{
      const step=simulation.getStep()+1,total=simulation.totalSteps;
      stage.textContent=state.stage;
      description.textContent=state.detail;
      if(geneticsLabInstance){const ratio=simulation.totalSteps>1?simulation.getStep()/(simulation.totalSteps-1):0;geneticsLabInstance.setProgress(ratio);}
      counter.textContent="STEP "+step+" / "+total;
      progress.style.width=(step/total*100)+"%";
      parental.textContent="3′ "+state.templateTop+" 5′\n5′ "+state.templateBottom+" 3′";
      const leadingSequence=state.leadingPrimer+state.leadingNew;
      leading.textContent=leadingSequence?"5′ "+leadingSequence+" 3′":"5′ — 3′";
      lagging.textContent=state.laggingFragments.length?state.laggingFragments.map((fragment,i)=>(i+1)+". "+(fragment.primer+fragment.dna)+(fragment.joined?"  ✓ sealed":"")).join("\n"):"No fragments synthesised yet.";
      machinery.textContent="Topoisomerase: "+(state.topoisomeraseRelaxed?"relaxed":"waiting")+" · Helicase: "+(state.opened===state.templateTop.length?"fork opened":"unwinding "+state.opened+"/"+state.templateTop.length)+" · SSB proteins: "+(state.ssbBound?"bound":"waiting")+" · Primase: "+(state.leadingPrimer?"active":"waiting")+" · DNA polymerase: "+(leadingSequence.length>state.leadingPrimer.length?"extending":"waiting")+" · Primer replacement: "+(state.primersReplaced?"complete":"pending")+" · Ligase: "+(state.ligated?"sealed":"pending");
      products.textContent=state.ligated?"Daughter A:\n3′ "+state.templateTop+" 5′\n5′ "+leadingSequence+" 3′\n\nDaughter B:\n5′ "+state.templateBottom+" 3′\n3′ "+state.templateTop+" 5′":"Products appear when replication is complete.";
      previous.disabled=step===1;
      next.disabled=step===total;
      runAll.disabled=step===total;
    };
    const load=()=>{
      try{simulation=createReplicationSimulation(input.value);input.setAttribute("aria-invalid","false");render(simulation.getState());}
      catch(error){simulation=null;input.setAttribute("aria-invalid","true");stage.textContent="Sequence not accepted";description.textContent=error.message;counter.textContent="CHECK INPUT";progress.style.width="0%";leading.textContent="5′ — 3′";lagging.textContent="No fragments synthesised yet.";products.textContent="Products appear when replication is complete.";previous.disabled=true;next.disabled=true;runAll.disabled=true;}
    };
    start.addEventListener("click",()=>{load();if(simulation)document.querySelector(".genetics-mode[data-genetics-mode=\"replication\"]")?.click();});
    next.addEventListener("click",()=>{if(simulation)render(simulation.next());});
    previous?.addEventListener("click",()=>{if(simulation)render(simulation.previous());});
    runAll?.addEventListener("click",()=>{if(simulation)render(simulation.runAll());});
    reset?.addEventListener("click",()=>{if(simulation){input.value=simulation.template;render(simulation.reset());}});
    input.addEventListener("keydown",event=>{if(event.key==="Enter"){event.preventDefault();load();document.querySelector(".genetics-mode[data-genetics-mode=\"replication\"]")?.click();}});
    load();
  }
    bindReplicationSimulator();
    report("● LOADING THREE.JS RENDERER");
    let THREE=null;
    const rendererSources=[
      "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js",
      "https://unpkg.com/three@0.170.0/build/three.module.js"
    ];
    let rendererLoadError=null;
    for(const source of rendererSources){
      try{
        report("● CONNECTING TO 3D ENGINE");
        THREE=await import(source);
        break;
      }catch(error){
        rendererLoadError=error;
        console.warn("BioVerse: Three.js source unavailable:",source,error);
      }
    }
    if(!THREE)throw new Error("Both 3D engine sources failed. Check the connection and reload. "+(rendererLoadError?.message||""));
    const {createGeneticsLab}=await import("./genetics-lab.js?v=12.2.0");
    let attempts=0;
    const start=()=>{
      if(!mount.isConnected)return;
      const width=mount.clientWidth,height=mount.clientHeight;
      if((width<10||height<10)&&attempts++<60){requestAnimationFrame(start);return;}
      if(width<10||height<10){report("● 3D STAGE HAS NO SIZE — refresh the page",true);return;}
      try{
        const lab=createGeneticsLab(THREE,mount);
        if(lab){geneticsLabInstance=lab;window.bioVerseGeneticsLab=lab;report("● INTERACTIVE 3D READY");window.addEventListener("pagehide",()=>lab.dispose(),{once:true});}
        else report("● WEBGL UNAVAILABLE ON THIS DEVICE",true);
      }catch(error){console.error("Genetics model initialization failed:",error);report("● GENETICS MODEL ERROR — "+(error?.message||"initialization failed"),true);}
    };
    requestAnimationFrame(start);
  }catch(error){console.error("Genetics module loading failed:",error);report("● GENETICS MODULE FAILED TO LOAD — "+(error?.message||"network or module error"),true);}
})();

(async()=>{
 try{
  const {transcribeCodingDNA,translateRNA,compareMutation}=await import("./molecular-processes.js?v=12.2.0");
  const $=s=>document.querySelector(s);
  const transcriptionInput=$("#transcriptionDNA"),transcribe=$("#runTranscription"),rnaOut=$("#transcriptionRNA"),transDetail=$("#transcriptionDetail");
  const transcriptionPrevious=$("#transcriptionPrevious"),transcriptionNext=$("#transcriptionNext"),transcriptionComplete=$("#transcriptionComplete"),transcriptionReset=$("#transcriptionReset"),transcriptionStage=$("#transcriptionStage");
  let transcriptionResult=null,transcriptionCursor=0;
  const renderTranscription=()=>{if(!transcriptionResult)return;const steps=transcriptionResult.steps;$("#transcriptionSteps").innerHTML=steps.map((step,i)=>"<li"+(i<transcriptionCursor?' class="completed"':i===transcriptionCursor?' class="current"':"")+">"+step.name+"</li>").join("");rnaOut.textContent=transcriptionCursor>=3?transcriptionResult.mRNA:"RNA chain appears during elongation (stage 3).";if(transcriptionStage){const step=steps[transcriptionCursor-1];transcriptionStage.textContent=transcriptionCursor===0?"Initiation: transcription factors and RNA polymerase recognise the promoter; no RNA chain has been made yet.":step?step.name+": "+step.detail:"";}transcriptionPrevious.disabled=transcriptionCursor===0;transcriptionNext.disabled=transcriptionCursor>=steps.length;transcriptionComplete.disabled=transcriptionCursor>=steps.length;window.bioVerseGeneticsLab?.setProgress(transcriptionCursor/steps.length);};

  const translationInput=$("#translationRNA"),translate=$("#runTranslation"),codonOut=$("#translationCodons"),proteinOut=$("#translationProtein"),translationDetail=$("#translationDetail");
  const translationPrevious=$("#translationPrevious"),translationNext=$("#translationNext"),translationComplete=$("#translationComplete"),translationReset=$("#translationReset"),translationStage=$("#translationStage");
  let translationResult=null,translationCursor=0;
  const renderTranslation=()=>{if(!translationResult)return;const codons=translationResult.codons;const shown=codons.slice(0,translationCursor);codonOut.textContent=shown.length?shown.map(c=>c.triplet+" → "+c.amino+(c.anticodon?" [tRNA "+c.anticodon+"; "+c.site+"]":" ["+c.site+"]")).join(" · "):"No codons decoded yet. Initiator tRNA is positioned at the P site.";proteinOut.textContent=formatProtein(shown.filter(c=>c.amino!=="STOP").map(c=>c.amino));if(translationStage){const current=codons[translationCursor-1];translationStage.textContent=translationCursor===0?"Initiation: the small ribosomal subunit positions the mRNA; initiator tRNA pairs with AUG in the P site.":current?("Codon "+current.index+" ("+current.triplet+"): "+current.event):translationResult.message;}translationPrevious.disabled=translationCursor===0;translationNext.disabled=translationCursor>=codons.length;translationComplete.disabled=translationCursor>=codons.length;window.bioVerseGeneticsLab?.setProgress(codons.length?translationCursor/codons.length:0);};

  const mutationInput=$("#mutationDNA"),mutationRun=$("#runMutation");
  const formatProtein=p=>p.length?p.join("–"):"No peptide produced";
  const transcribeNow=()=>{try{transcriptionResult=transcribeCodingDNA(transcriptionInput.value);transcriptionCursor=0;window.bioVerseGeneticsLab?.setMode("transcription");transcriptionInput.setAttribute("aria-invalid","false");transDetail.textContent="Template strand (3′→5′): "+transcriptionResult.templateDNA+". "+transcriptionResult.steps[2].detail;translationInput.value=transcriptionResult.mRNA;renderTranscription();}catch(e){transcriptionResult=null;transcriptionInput.setAttribute("aria-invalid","true");transDetail.textContent=e.message;}};
  const translateNow=()=>{try{translationResult=translateRNA(translationInput.value);translationCursor=0;window.bioVerseGeneticsLab?.setMode("translation");translationInput.setAttribute("aria-invalid","false");translationDetail.textContent=translationResult.message+" tRNA anticodons are shown antiparallel to codons; the model summarises A-site entry, P-site peptide transfer and E-site exit.";renderTranslation();}catch(e){translationResult=null;translationInput.setAttribute("aria-invalid","true");translationDetail.textContent=e.message;}};
  const mutateNow=()=>{try{const result=compareMutation(mutationInput.value,{kind:$("#mutationKind").value,position:Number($("#mutationPosition").value),base:$("#mutationBase").value});mutationInput.setAttribute("aria-invalid","false");$("#mutationOutput").textContent=result.mutated;$("#mutationBefore").textContent=formatProtein(result.before.protein);$("#mutationAfter").textContent=formatProtein(result.after.protein);$("#mutationEffect").textContent=result.effect;}catch(e){mutationInput.setAttribute("aria-invalid","true");$("#mutationEffect").textContent=e.message;}};
  transcribe?.addEventListener("click",transcribeNow);
  transcriptionPrevious?.addEventListener("click",()=>{transcriptionCursor=Math.max(0,transcriptionCursor-1);renderTranscription();});
  transcriptionNext?.addEventListener("click",()=>{transcriptionCursor=Math.min(transcriptionResult?.steps.length||0,transcriptionCursor+1);renderTranscription();});
  transcriptionComplete?.addEventListener("click",()=>{transcriptionCursor=transcriptionResult?.steps.length||0;renderTranscription();});
  transcriptionReset?.addEventListener("click",()=>{transcriptionCursor=0;renderTranscription();});
  translate?.addEventListener("click",translateNow);
  translationPrevious?.addEventListener("click",()=>{translationCursor=Math.max(0,translationCursor-1);renderTranslation();});
  translationNext?.addEventListener("click",()=>{translationCursor=Math.min(translationResult?.codons.length||0,translationCursor+1);renderTranslation();});
  translationComplete?.addEventListener("click",()=>{translationCursor=translationResult?.codons.length||0;renderTranslation();});
  translationReset?.addEventListener("click",()=>{translationCursor=0;renderTranslation();});
  mutationRun?.addEventListener("click",()=>{window.bioVerseGeneticsLab?.setMode("translation");window.bioVerseGeneticsLab?.setProgress(1);mutateNow();});
  transcriptionInput?.addEventListener("keydown",e=>{if(e.key==="Enter")transcribeNow();});
  translationInput?.addEventListener("keydown",e=>{if(e.key==="Enter")translateNow();});
  transcribeNow();translateNow();mutateNow();
 }catch(error){console.error("BioVerse molecular process engine failed:",error);}
})();
})();