/* BioVerse 5.0 — interactive neuron, action potential and synapse models */
(async () => {
  "use strict";
  const $=selector=>document.querySelector(selector);
  const mount=$("#neuronStage");
  if(mount){
    let THREE;
    try { THREE=await import("https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"); }
    catch(firstError) {
      try { THREE=await import("https://unpkg.com/three@0.170.0/build/three.module.js"); }
      catch(error) { $("#neuronStatus").textContent="● 3D LIBRARY UNAVAILABLE — INTERACTIVE EXPERIMENTS REMAIN"; $("#neuronStatus").classList.add("fallback"); mount.innerHTML="<div class='neuron-fallback' role='img' aria-label='Neuron diagram fallback'><b>Neuron structure</b><span>Dendrites → Cell body → Myelinated axon → Axon terminals</span><small>3D rendering requires WebGL and the Three.js library.</small></div>"; }
    }
    if(THREE){
    let renderer,frame=0,signalActive=false,signalProgress=0,dragging=false,lastX=0,lastY=0;
    const scene=new THREE.Scene();
    const camera=new THREE.PerspectiveCamera(38,1,.1,100);
    camera.position.set(0,0,mount.clientWidth/mount.clientHeight<1.5?10.5:8.4);
    const root=new THREE.Group();scene.add(root);
    scene.add(new THREE.HemisphereLight(0xb9eaff,0x172037,2));
    const key=new THREE.PointLight(0x62e6dc,65,15);key.position.set(2,4,5);scene.add(key);
    const fill=new THREE.PointLight(0xa98bff,42,13);fill.position.set(-4,-2,2);scene.add(fill);
    const mat=(color,emissive=0)=>new THREE.MeshStandardMaterial({color,roughness:.38,metalness:.04,emissive,emissiveIntensity:emissive?.35:0});
    const somaMat=mat(0x9a86e8,0x34236b),dendriteMat=mat(0x70b9e9,0x123c5d),axonMat=mat(0x61d8cf,0x124e4b),myelinMat=mat(0xd6c8a2,0x51432b),terminalMat=mat(0x9c88ed,0x3b286d),nucleusMat=mat(0xd9baff,0x684c9c);
    const sphere=(radius,material,position,scale=[1,1,1])=>{const mesh=new THREE.Mesh(new THREE.SphereGeometry(radius,24,18),material);mesh.position.set(...position);mesh.scale.set(...scale);root.add(mesh);return mesh;};
    const tube=(points,radius,material)=>{const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,Math.max(24,points.length*10),radius,9,false),material);root.add(mesh);return mesh;};
    sphere(.7,somaMat,[-1.2,0,0],[1,.9,.82]);
    sphere(.25,nucleusMat,[-1.2,.02,.1],[1,.95,.9]);
    const dendrites=[
      [[-1.7,.32,0],[-2.15,.65,.02],[-2.65,.88,.1],[-3.05,1.25,.05]],
      [[-1.75,.12,.1],[-2.35,.15,.2],[-2.8,.42,.25],[-3.25,.48,.2]],
      [[-1.72,-.25,0],[-2.25,-.55,.1],[-2.7,-.85,.1],[-3.12,-1.2,.08]],
      [[-1.35,.62,-.05],[-1.55,1.05,-.1],[-1.48,1.45,-.05]],
      [[-1.28,-.62,-.05],[-1.35,-1.08,-.12],[-1.15,-1.45,-.1]],
      [[-.85,.42,-.05],[-.6,.82,-.15],[-.3,1.08,-.12]]
    ];
    dendrites.forEach((points,index)=>{
      tube(points,.075,dendriteMat);
      const p=points[2],end=points[3]||points[2];
      tube([p,[p[0]+(end[0]-p[0])*.35,p[1]+(end[1]-p[1])*.35,p[2]+.08],[end[0]-.12,end[1]+(index%2?-.22:.22),end[2]+.1]],.035,dendriteMat);
    });
    tube([[-.55,0,0],[.2,0,0],[1.2,.02,0],[2.2,.02,0],[3.35,.02,0]],.075,axonMat);
    for(let i=0;i<5;i++){
      const x=-.15+i*.72;
      const sheath=new THREE.Mesh(new THREE.CapsuleGeometry(.17,.52,5,12),myelinMat);
      sheath.rotation.z=-Math.PI/2;sheath.position.set(x,0,0);root.add(sheath);
      const node=new THREE.Mesh(new THREE.TorusGeometry(.09,.025,8,16),axonMat);node.rotation.y=Math.PI/2;node.position.set(x+.38,0,0);root.add(node);
    }
    const terminals=[
      [[3.35,.02,0],[3.75,.28,.02],[4.1,.52,.05]],
      [[3.35,.02,0],[3.82,-.05,.04],[4.2,-.32,.05]],
      [[3.35,.02,0],[3.72,.18,-.2],[4.0,.25,-.4]]
    ];
    terminals.forEach(points=>{tube(points,.045,terminalMat);const end=points[points.length-1];sphere(.12,terminalMat,end);});
    const signal=sphere(.105,mat(0xffd37d,0x8c5018),[-.52,0,.1]);
    const resize=()=>{
      const width=Math.max(1,mount.clientWidth),height=Math.max(1,mount.clientHeight);
      renderer.setSize(width,height,false);camera.aspect=width/height;camera.updateProjectionMatrix();
    };
    try{
      renderer=new THREE.WebGLRenderer({antialias:!window.matchMedia("(max-width:700px)").matches,alpha:true,powerPreference:"low-power"});
      renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.35));renderer.setSize(mount.clientWidth,mount.clientHeight);
      renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.1;
      renderer.domElement.className="neuron-canvas";renderer.domElement.setAttribute("role","img");renderer.domElement.setAttribute("aria-label","Interactive 3D neuron showing dendrites, cell body, axon, myelin sheath, nodes of Ranvier and axon terminals.");
      mount.append(renderer.domElement);const observer=new ResizeObserver(resize);observer.observe(mount);resize();
      const animate=()=>{
        frame=requestAnimationFrame(animate);
        if(signalActive){signalProgress+=.006;if(signalProgress>=1){signalProgress=0;signalActive=false;$("#neuronSignal")?.setAttribute("aria-pressed","false");$("#neuronSignal").textContent="▶ Send impulse";}signal.position.x=-.52+signalProgress*3.85;signal.visible=signalActive;}
        else signal.visible=false;
        root.rotation.y+=(dragging?0:0-root.rotation.y)*.012;
        renderer.render(scene,camera);
      };
      animate();$("#neuronStatus").textContent="● INTERACTIVE 3D READY";
      const activePointers=new Map();let pinchDistance=0;
      renderer.domElement.addEventListener("pointerdown",event=>{activePointers.set(event.pointerId,{x:event.clientX,y:event.clientY});dragging=activePointers.size===1;if(activePointers.size===2){const points=[...activePointers.values()];pinchDistance=Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y);}lastX=event.clientX;lastY=event.clientY;renderer.domElement.setPointerCapture(event.pointerId);});
      renderer.domElement.addEventListener("pointermove",event=>{
        if(!activePointers.has(event.pointerId))return;
        activePointers.set(event.pointerId,{x:event.clientX,y:event.clientY});
        if(activePointers.size===2){const points=[...activePointers.values()],distance=Math.hypot(points[0].x-points[1].x,points[0].y-points[1].y);if(pinchDistance)camera.position.z=Math.max(5,Math.min(13,camera.position.z-(distance-pinchDistance)*.025));pinchDistance=distance;return;}
        if(!dragging)return;root.rotation.y+=(event.clientX-lastX)*.009;root.rotation.x+=(event.clientY-lastY)*.006;lastX=event.clientX;lastY=event.clientY;
      });
      const stop=event=>{activePointers.delete(event.pointerId);dragging=activePointers.size===1;pinchDistance=0;};renderer.domElement.addEventListener("pointerup",stop);renderer.domElement.addEventListener("pointercancel",stop);
      renderer.domElement.addEventListener("wheel",event=>{event.preventDefault();camera.position.z=Math.max(5,Math.min(12,camera.position.z+event.deltaY*.008));},{passive:false});
      $("#neuronSignal")?.addEventListener("click",()=>{signalProgress=0;signalActive=!signalActive;$("#neuronSignal").setAttribute("aria-pressed",String(signalActive));$("#neuronSignal").textContent=signalActive?"■ Stop impulse":"▶ Send impulse";});
      $("#neuronResetView")?.addEventListener("click",()=>{root.rotation.set(0,0,0);camera.position.set(0,0,mount.clientWidth/mount.clientHeight<1.5?10.5:8.4);camera.lookAt(0,0,0);});
      window.addEventListener("pagehide",()=>{cancelAnimationFrame(frame);observer.disconnect();renderer.dispose();},{once:true});
    }catch(error){$("#neuronStatus").textContent="● 3D UNAVAILABLE — INTERACTIVE DIAGRAMS REMAIN";$("#neuronStatus").classList.add("fallback");mount.innerHTML="<div class='neuron-fallback' role='img' aria-label='Neuron diagram fallback'><b>Neuron structure</b><span>Dendrites → Cell body → Myelinated axon → Axon terminals</span><small>Try a browser with WebGL enabled for the interactive 3D model.</small></div>";}
    }
  }

  const phases=[
    {name:"Resting potential",voltage:-70,detail:"The neuron is polarised. K⁺ leak pathways and ion gradients contribute to the resting membrane potential; the Na⁺/K⁺ ATPase maintains these gradients over time.",channels:"Voltage-gated Na⁺: closed · Voltage-gated K⁺: closed"},
    {name:"Threshold",voltage:-55,detail:"A sufficiently strong depolarising input brings the membrane to threshold. Voltage-gated Na⁺ channels begin opening, initiating positive feedback.",channels:"Voltage-gated Na⁺: opening · Voltage-gated K⁺: mostly closed"},
    {name:"Depolarisation",voltage:30,detail:"Na⁺ enters through open voltage-gated channels, driving the membrane potential rapidly upward. Na⁺ channels then inactivate near the peak.",channels:"Voltage-gated Na⁺: open then inactivating · K⁺: opening"},
    {name:"Repolarisation",voltage:-10,detail:"Na⁺ channels are inactivated while voltage-gated K⁺ channels are open. K⁺ efflux drives the membrane potential back toward negative values.",channels:"Voltage-gated Na⁺: inactivated · Voltage-gated K⁺: open"},
    {name:"After-hyperpolarisation",voltage:-80,detail:"Some voltage-gated K⁺ channels close slowly, so continued K⁺ efflux briefly makes the membrane more negative than its resting level.",channels:"Voltage-gated Na⁺: recovering · Voltage-gated K⁺: closing slowly"},
    {name:"Return to rest",voltage:-70,detail:"K⁺ channels close and the membrane returns toward its resting potential. The Na⁺/K⁺ ATPase maintains ion gradients; it does not by itself create the rapid repolarising phase.",channels:"Voltage-gated Na⁺: closed/reset · Voltage-gated K⁺: closed"}
  ];
  let phase=0;
  const renderPhase=()=>{
    const current=phases[phase];
    $("#actionPotentialPhase").textContent=current.name;$("#actionPotentialVoltage").textContent=current.voltage+" mV";
    $("#actionPotentialDetail").textContent=current.detail;$("#actionPotentialChannels").textContent=current.channels;
    const x=24+phase*62,y=118-(current.voltage+90)*1.05;
    $("#actionPotentialMarker").setAttribute("cx",x);$("#actionPotentialMarker").setAttribute("cy",Math.max(18,Math.min(128,y)));
    $("#actionPotentialStep").textContent="PHASE "+(phase+1)+" / "+phases.length;
    $("#actionPotentialPrevious").disabled=phase===0;$("#actionPotentialNext").disabled=phase===phases.length-1;
  };
  $("#actionPotentialNext")?.addEventListener("click",()=>{phase=Math.min(phases.length-1,phase+1);renderPhase();});
  $("#actionPotentialPrevious")?.addEventListener("click",()=>{phase=Math.max(0,phase-1);renderPhase();});
  $("#actionPotentialReset")?.addEventListener("click",()=>{phase=0;renderPhase();});
  renderPhase();

  $("#synapseStimulus")?.addEventListener("input",event=>{$("#synapseStimulusValue").textContent=event.target.value+"%";});
  $("#runSynapse")?.addEventListener("click",()=>{
    const stimulus=Number($("#synapseStimulus").value),blocked=$("#synapseBlocker").checked;
    if(stimulus<35){$("#synapseResult").textContent="No substantial transmitter release";$("#synapseDetail").textContent="The stimulus is below the illustrative threshold for triggering a presynaptic action potential and calcium-dependent vesicle release in this simplified model.";}
    else if(blocked){$("#synapseResult").textContent="Transmitter released — receptors blocked";$("#synapseDetail").textContent="An arriving action potential opens presynaptic voltage-gated Ca²⁺ channels. Ca²⁺ entry promotes vesicle fusion and neurotransmitter release, but the postsynaptic receptor blocker prevents the modelled response.";}
    else{$("#synapseResult").textContent="Postsynaptic response generated";$("#synapseDetail").textContent="An action potential reaches the terminal, Ca²⁺ enters, synaptic vesicles fuse and release neurotransmitter. Transmitter binds postsynaptic receptors, changing ion conductance and producing a postsynaptic potential.";}
  });
})();
