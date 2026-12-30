// BioVerse 3.0 — interactive Genetics Laboratory
// Educational 3D models are schematic, not atomic-resolution molecular structures.
export function createGeneticsLab(THREE, mount) {
  if (!mount) return null;
  const compactScreen = window.matchMedia("(max-width: 700px)").matches;
  let renderer;
  try { renderer = new THREE.WebGLRenderer({antialias:!compactScreen,alpha:true,powerPreference:compactScreen?"low-power":"default"}); }
  catch (error) { mount.dataset.state="fallback"; return null; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,compactScreen?1.25:1.5));
  renderer.setSize(mount.clientWidth,mount.clientHeight);
  renderer.outputColorSpace=THREE.SRGBColorSpace;
  renderer.toneMapping=THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure=1.18;
  renderer.domElement.className="genetics-canvas";
  renderer.domElement.setAttribute("role","img");
  renderer.domElement.setAttribute("aria-label","Interactive 3D DNA and genetics model. Drag to rotate and pinch to zoom.");
  mount.append(renderer.domElement);
  const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(36,mount.clientWidth/mount.clientHeight,.1,100);
  camera.position.set(0,0,7.2);
  scene.add(new THREE.HemisphereLight(0xb8e8ff,0x15152d,2));
  const key=new THREE.PointLight(0x55e8ed,70,16);key.position.set(3,4,5);scene.add(key);
  const fill=new THREE.PointLight(0xa67bff,55,14);fill.position.set(-4,-2,3);scene.add(fill);
  const root=new THREE.Group();scene.add(root);
  const dnaModel=new THREE.Group();root.add(dnaModel);
  const mat=(color,emissive=0)=>new THREE.MeshStandardMaterial({color,roughness:.34,metalness:.05,emissive,emissiveIntensity:emissive?0.35:0});
  const blue=mat(0x55c9ed,0x0b4259),violet=mat(0xb28aff,0x3c1d6c),aMat=mat(0x5ee4c1,0x124d3e),tMat=mat(0xf3c36d,0x69451a),gMat=mat(0x78a8ff,0x203e79),cMat=mat(0xf18cbd,0x642344),rnaMat=mat(0xffc36f,0x75420e);
  const spheres=[];
  function strand(points,material,r=.035){const curve=new THREE.CatmullRomCurve3(points);const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(40,points.length*3),r,8,false),material);dnaModel.add(mesh);return mesh;}
  function bead(pos,material,r=.055){const m=new THREE.Mesh(new THREE.SphereGeometry(r,16,12),material);m.position.copy(pos);dnaModel.add(m);spheres.push(m);return m;}
  const basePairs=[];
  for(let i=0;i<=64;i++){
    const y=(i/64-.5)*4.8,theta=i/64*Math.PI*5.5;
    const p1=new THREE.Vector3(Math.cos(theta)*.72,y,Math.sin(theta)*.72);
    const p2=new THREE.Vector3(-Math.cos(theta)*.72,y,-Math.sin(theta)*.72);
    if(i%2===0){basePairs.push([p1,p2]);}
  }
  strand(basePairs.map(p=>p[0]),blue,.045);
  strand(basePairs.map(p=>p[1]),violet,.045);
  basePairs.forEach(([p1,p2],i)=>{
    const pair=i%4===0?[[aMat,tMat],[gMat,cMat]][Math.floor(i/4)%2]:[[gMat,cMat],[aMat,tMat]][Math.floor(i/4)%2];
    const m=new THREE.Mesh(new THREE.CylinderGeometry(.018,.018,p1.distanceTo(p2),8),pair[0]);
    m.position.copy(p1).add(p2).multiplyScalar(.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),p2.clone().sub(p1).normalize());
    dnaModel.add(m);
    bead(p1,pair[0],.055);bead(p2,pair[1],.055);
  });
  const haloMat=new THREE.MeshBasicMaterial({color:0x5bdce9,transparent:true,opacity:.12});
  const halo=new THREE.Mesh(new THREE.TorusGeometry(1.25,.012,6,100),haloMat);halo.rotation.x=Math.PI/2;dnaModel.add(halo);
  const replication=new THREE.Group();root.add(replication);
  const forkMat=mat(0xffd47a,0x704515),replicationBeads=[];
  for(let i=0;i<9;i++){
    const y=-1.65+i*.19;
    const left=new THREE.Mesh(new THREE.SphereGeometry(.045,12,8),forkMat);left.position.set(-.85-i*.035,y,.1);replication.add(left);replicationBeads.push(left);
    const right=left.clone();right.position.x=-left.position.x;replication.add(right);replicationBeads.push(right);
  }
  const rna=new THREE.Group();root.add(rna);
  const rnaPoints=[];for(let i=0;i<28;i++){const t=i/27*Math.PI*2.5;rnaPoints.push(new THREE.Vector3(.9+Math.cos(t)*.22,-1.7+i*.12,.2+Math.sin(t)*.22));}
  const rnaStrand=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(rnaPoints),70,.04,8,false),rnaMat);rna.add(rnaStrand);
  const rnaBases=[];
  for(let i=0;i<12;i++){const base=new THREE.Mesh(new THREE.SphereGeometry(.05,12,10),[aMat,tMat,gMat,cMat][i%4]);base.position.set(.9+Math.cos(i*.58)*.22,-1.7+i*.19,.2+Math.sin(i*.58)*.22);rna.add(base);rnaBases.push(base);}
  const ribosome=new THREE.Group();root.add(ribosome);
  const upper=new THREE.Mesh(new THREE.SphereGeometry(.52,28,20),mat(0x55c9d0,0x174e5c));upper.scale.set(1.2,.55,.8);upper.position.set(.15,-.5,.35);ribosome.add(upper);
  const lower=new THREE.Mesh(new THREE.SphereGeometry(.38,24,18),mat(0x9a83ef,0x39296c));lower.scale.set(1.15,.55,.8);lower.position.set(.12,-.95,.35);ribosome.add(lower);
  const peptide= new THREE.Group();root.add(peptide);
  const aminoAcids=[];
  for(let i=0;i<8;i++){const aa=new THREE.Mesh(new THREE.SphereGeometry(.075,14,10),[aMat,tMat,gMat,cMat][i%4]);aa.position.set(.35+i*.12,.1+i*.15,.45+Math.sin(i)*.08);peptide.add(aa);aminoAcids.push(aa);}
  const chromosome=new THREE.Group();root.add(chromosome);
  const chromMat=mat(0xa78cff,0x38236f),centroMat=mat(0x6be4d6,0x15534e);
  for(const side of [-1,1]){
    const pts=[];for(let i=0;i<=48;i++){const t=i/48*Math.PI*2;pts.push(new THREE.Vector3(side*.24+Math.cos(t)*(.11+Math.abs(Math.sin(t))*.055),Math.sin(t)*1.05,Math.sin(t*2)*.08));}
    const chromatid=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),90,.085,10,false),chromMat);chromosome.add(chromatid);
    for(const y of [-1.02,1.02]){const cap=new THREE.Mesh(new THREE.SphereGeometry(.09,14,10),centroMat);cap.position.set(side*.24,y,0);chromosome.add(cap);}
  }
  const centromere=new THREE.Mesh(new THREE.SphereGeometry(.2,20,14),centroMat);centromere.scale.set(1,.7,.8);chromosome.add(centromere);
  const modes={
    chromosome:{title:"Chromosome packaging",caption:"A chromosome is one long DNA molecule associated with proteins. When replicated, it consists of two sister chromatids joined at a centromere.",show:"The X-shaped teaching model represents a replicated chromosome; real chromosomes vary in shape and are not always X-shaped.",focus:7.2},
    dna:{title:"DNA structure",caption:"DNA is a double helix made from two antiparallel nucleotide strands. A pairs with T; G pairs with C.",show:"The paired strands store genetic information in the sequence of their bases.",focus:7.2},
    replication:{title:"DNA replication",caption:"The double helix is unwound and each original strand acts as a template. Each daughter DNA molecule contains one old and one newly made strand.",show:"Replication is semiconservative and uses complementary base pairing.",focus:7.2},
    transcription:{title:"Transcription",caption:"RNA polymerase uses one DNA strand as a template to synthesize an RNA molecule. In RNA, uracil (U) replaces thymine (T).",show:"In eukaryotes, primary transcripts are processed before mature mRNA is exported.",focus:7.2},
    translation:{title:"Translation",caption:"A ribosome reads mRNA codons and links amino acids into a polypeptide. Transfer RNAs help match codons with amino acids.",show:"The genetic code maps mRNA codons to amino acids; a start codon establishes the reading frame.",focus:7.2}
  };
  let mode="dna",playing=false,frame=0,processProgress=0,zoom=7.2,rotX=.08,rotY=.2,drag=false,lastX=0,lastY=0;
  const buttons=[...document.querySelectorAll(".genetics-mode")];
  const title=document.querySelector("#geneticsModeTitle"),caption=document.querySelector("#geneticsCaption"),detail=document.querySelector("#geneticsDetail");
  const play=document.querySelector("#geneticsPlay"),progressBar=document.querySelector("#geneticsProgress"),processStep=document.querySelector("#geneticsProcessStep");
  const processLabels={replication:["Helicase opens the double helix","Primers establish starting points","DNA polymerase extends complementary strands","Two semi-conservative DNA molecules form"],transcription:["RNA polymerase binds the DNA template","The DNA locally unwinds","RNA nucleotides pair with the template","The RNA transcript is released"],translation:["The ribosome binds the mRNA","A start codon sets the reading frame","tRNAs deliver matching amino acids","A polypeptide chain is extended"]};
  function updateProcessReadout(){if(progressBar)progressBar.style.width=(processProgress*100)+"%";if(processStep){const labels=processLabels[mode];processStep.textContent=labels?labels[Math.min(labels.length-1,Math.floor(processProgress*labels.length))]:"Explore the model · press play to rotate";}}
  function setMode(next){if(!modes[next])return;mode=next;playing=false;if(play){play.textContent="▶ Play animation";play.setAttribute("aria-pressed","false");}processProgress=0;updateProcessReadout();replicationBeads.forEach(m=>m.scale.setScalar(1));rnaBases.forEach(m=>m.visible=true);aminoAcids.forEach(m=>m.visible=true);buttons.forEach(b=>{const active=b.dataset.geneticsMode===mode;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active));});if(title)title.textContent=modes[mode].title;if(caption)caption.textContent=modes[mode].caption;if(detail)detail.textContent=modes[mode].show;dnaModel.visible=mode!=="chromosome"&&mode!=="translation";replication.visible=mode==="replication";rna.visible=mode==="transcription";ribosome.visible=mode==="translation";peptide.visible=mode==="translation";chromosome.visible=mode==="chromosome";root.rotation.set(.08,.2,0);rotX=.08;rotY=.2;}
  buttons.forEach(b=>b.addEventListener("click",()=>setMode(b.dataset.geneticsMode)));
  play?.addEventListener("click",()=>{playing=!playing;if(playing&&processProgress>=.99)processProgress=0;play.textContent=playing?"Ⅱ Pause animation":"▶ Play animation";play.setAttribute("aria-pressed",String(playing));updateProcessReadout();});
  const canvas=renderer.domElement;
  canvas.tabIndex=0;canvas.setAttribute("aria-label","3D genetics model. Drag to rotate, use arrow keys to rotate, plus and minus to zoom, and Space to play or pause.");
  canvas.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"){rotY-=.12;e.preventDefault();}else if(e.key==="ArrowRight"){rotY+=.12;e.preventDefault();}else if(e.key==="ArrowUp"){rotX=Math.max(-1.1,rotX-.12);e.preventDefault();}else if(e.key==="ArrowDown"){rotX=Math.min(1.1,rotX+.12);e.preventDefault();}else if(e.key==="+"||e.key==="="){zoom=Math.max(5,zoom-.5);e.preventDefault();}else if(e.key==="-"){zoom=Math.min(10,zoom+.5);e.preventDefault();}else if(e.key===" "){e.preventDefault();play?.click();}});
  const pointers=new Map();let pinchDistance=0,pinchZoom=zoom;
  canvas.addEventListener("pointerdown",e=>{pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});canvas.setPointerCapture?.(e.pointerId);if(pointers.size===1){drag=true;lastX=e.clientX;lastY=e.clientY;}if(pointers.size===2){drag=false;const p=[...pointers.values()];pinchDistance=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);pinchZoom=zoom;}});
  canvas.addEventListener("pointermove",e=>{if(!pointers.has(e.pointerId))return;const old=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointers.size===2){const p=[...pointers.values()];zoom=Math.max(5,Math.min(10,pinchZoom-(Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)-pinchDistance)*.018));}else if(drag){rotY+=(e.clientX-lastX)*.008;rotX=Math.max(-1.1,Math.min(1.1,rotX+(e.clientY-lastY)*.008));lastX=e.clientX;lastY=e.clientY;}});
  const release=e=>{pointers.delete(e.pointerId);drag=false;if(pointers.size===1){const p=[...pointers.values()][0];lastX=p.x;lastY=p.y;drag=true;}};canvas.addEventListener("pointerup",release);canvas.addEventListener("pointercancel",release);
  canvas.addEventListener("wheel",e=>{e.preventDefault();zoom=Math.max(5,Math.min(10,zoom+e.deltaY*.006));},{passive:false});
  const resize=new ResizeObserver(()=>{const w=mount.clientWidth,h=mount.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);});resize.observe(mount);
  function animate(){frame=requestAnimationFrame(animate);if(playing){processProgress=(processProgress+.0035)%1;if(mode==="dna")root.rotation.y+=.008;if(mode==="chromosome")chromosome.rotation.y+=.006;if(mode==="replication"){replication.rotation.y=Math.sin(frame*.018)*.12;replicationBeads.forEach((m,i)=>{m.scale.setScalar(processProgress>(i/replicationBeads.length)?1:.12);});}if(mode==="transcription"){rna.position.x=Math.sin(frame*.025)*.2;rnaBases.forEach((m,i)=>{m.visible=processProgress>(i/rnaBases.length);});}if(mode==="translation"){peptide.position.y=Math.sin(frame*.03)*.12;aminoAcids.forEach((m,i)=>{m.visible=processProgress>(i/aminoAcids.length);});}updateProcessReadout();}root.rotation.x+=(rotX-root.rotation.x)*.08;root.rotation.y+=(rotY-root.rotation.y)*.08;camera.position.z+=(zoom-camera.position.z)*.08;camera.lookAt(0,0,0);renderer.render(scene,camera);}
  setMode("dna");animate();
  mount.dataset.state="ready";
  return {setMode,dispose(){cancelAnimationFrame(frame);resize.disconnect();renderer.dispose();}};
}
