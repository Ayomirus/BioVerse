/* BioVerse 5.3 — interactive neuron, action potential and synapse models */
import { ACTION_POTENTIAL_PHASES, getActionPotentialPhase, simulateChemicalSynapse, describeTransmitter, calculateSummation, simulatePlasticity, estimateConduction, getRefractoryState, modelTransmitterClearance, simulateReceptorActivation, simulateNeuralCircuit, simulateSensoryAdaptation, simulateStretchReflex, simulateMotorRecruitment, simulateNeuromuscularJunction, simulateExcitationContraction, simulateAxonExcitability, simulateSynapticIntegration } from "./neuroscience-engine.js";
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

  const phases=ACTION_POTENTIAL_PHASES;
  let phase=0;
  const renderPhase=()=>{
    const current=getActionPotentialPhase(phase);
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

  const updateTransmitter=()=>{const p=describeTransmitter($("#neuroTransmitter").value,$("#neuroReceptor").value);if(!p)return;$("#neuroTransmitterName").textContent=p.name;$("#neuroTransmitterRole").textContent=p.role;$("#neuroTransmitterMechanism").textContent=p.mechanism;};
  $("#neuroTransmitter")?.addEventListener("change",updateTransmitter);$("#neuroReceptor")?.addEventListener("change",updateTransmitter);updateTransmitter();
  const updatePlasticity=()=>{const r=simulatePlasticity({calcium:Number($("#plasticityCalcium").value),frequency:Number($("#plasticityFrequency").value),repetitions:Number($("#plasticityRepetitions").value)});$("#plasticityCalciumValue").textContent=r.calcium+"%";$("#plasticityFrequencyValue").textContent=r.frequency+"%";$("#plasticityRepetitionsValue").textContent=r.repetitions;$("#plasticityStrength").textContent=r.strength.toFixed(1)+" / 100";$("#plasticityStrengthBar").style.width=r.strength+"%";$("#plasticityState").textContent=r.state;$("#plasticityDetail").textContent=r.note;};
  ["#plasticityCalcium","#plasticityFrequency","#plasticityRepetitions"].forEach(id=>$(id)?.addEventListener("input",updatePlasticity));updatePlasticity();
  const updateSummation=()=>{const r=calculateSummation({excitatory:Number($("#neuroExcitatory").value),inhibitory:Number($("#neuroInhibitory").value),temporalRate:Number($("#neuroTemporal").value)});$("#neuroExcitatoryValue").textContent=r.excitatory;$("#neuroInhibitoryValue").textContent=r.inhibitory;$("#neuroTemporalValue").textContent=r.temporalRate;$("#neuroSummationResult").textContent=r.fires?"Threshold reached — action potential likely":"Threshold not reached";$("#neuroSummationDetail").textContent=r.interpretation+" Net drive: "+r.netDrive+" (illustrative threshold: "+r.threshold+").";};
  ["#neuroExcitatory","#neuroInhibitory","#neuroTemporal"].forEach(id=>$(id)?.addEventListener("input",updateSummation));updateSummation();
  const updateConduction=()=>{const r=estimateConduction({diameter:Number($("#neuroAxonDiameter").value),myelinated:$("#neuroMyelinated").checked});$("#neuroAxonDiameterValue").textContent=r.diameter.toFixed(1)+" μm";$("#neuroConductionVelocity").textContent=r.relativeVelocity+" relative units";$("#neuroConductionDetail").textContent="Estimated travel time across 1 m: "+r.travelTimeMs.toFixed(1)+" ms. "+r.note;};
  $("#neuroAxonDiameter")?.addEventListener("input",updateConduction);$("#neuroMyelinated")?.addEventListener("change",updateConduction);updateConduction();
  const updateRefractory=()=>{const r=getRefractoryState(phase);$("#neuroRefractoryState").textContent=r.state;$("#neuroRefractoryDetail").textContent=r.explanation;};
  ["#actionPotentialNext","#actionPotentialPrevious","#actionPotentialReset"].forEach(id=>$(id)?.addEventListener("click",updateRefractory));updateRefractory();


  const updateClearance=()=>{const reuptake=Number($("#neuroReuptake").value),breakdown=Number($("#neuroBreakdown").value),diffusion=Number($("#neuroDiffusion").value);const r=modelTransmitterClearance({released:10,reuptake,enzymaticBreakdown:breakdown,diffusion});$("#neuroReuptakeValue").textContent=r.reuptake+"%";$("#neuroBreakdownValue").textContent=r.enzymaticBreakdown+"%";$("#neuroDiffusionValue").textContent=r.diffusion+"%";$("#neuroRemaining").textContent=r.remaining.toFixed(1)+" / 10 units";$("#neuroRemainingBar").style.width=(r.remaining*10)+"%";$("#neuroClearanceSummary").textContent=r.clearancePercent.toFixed(1)+"% cleared";$("#neuroClearanceDetail").textContent=r.note;};
  ["#neuroReuptake","#neuroBreakdown","#neuroDiffusion"].forEach(id=>$(id)?.addEventListener("input",updateClearance));updateClearance();


  const updateReceptor=()=>{const r=simulateReceptorActivation({concentration:Number($("#neuroLigand").value),ec50:Number($("#neuroEC50").value),efficacy:Number($("#neuroEfficacy").value)/100});$("#neuroLigandValue").textContent=r.concentration;$("#neuroEC50Value").textContent=r.ec50;$("#neuroEfficacyValue").textContent=Math.round(r.efficacy*100)+"%";$("#neuroOccupancy").textContent=r.occupancyPercent.toFixed(1)+"%";$("#neuroOccupancyBar").style.width=r.occupancyPercent+"%";$("#neuroReceptorState").textContent=r.interpretation;$("#neuroReceptorDetail").textContent=r.activatedReceptors.toFixed(1)+" of "+r.receptorCount+" receptors occupied; relative response "+r.relativeResponse.toFixed(1)+"%. "+r.note;};
  ["#neuroLigand","#neuroEC50","#neuroEfficacy"].forEach(id=>$(id)?.addEventListener("input",updateReceptor));updateReceptor();
  const updateCircuit=()=>{const r=simulateNeuralCircuit({sensoryInput:Number($("#circuitInput").value),inhibition:Number($("#circuitInhibition").value)});$("#circuitInputValue").textContent=r.sensoryInput+"%";$("#circuitInhibitionValue").textContent=r.inhibition+"%";$("#circuitSensoryState").textContent=r.sensoryNeuron.toUpperCase();$("#circuitInterneuronState").textContent=r.inhibitoryInterneuron.toUpperCase();$("#circuitMotorState").textContent=r.motorNeuron.toUpperCase();[["#circuitSensoryState",r.sensoryFires],["#circuitInterneuronState",r.interneuronFires],["#circuitMotorState",r.motorFires]].forEach(([id,on])=>$(id).classList.toggle("active",on));$("#circuitResult").textContent=r.motorFires?"Output neuron fires":"Output neuron remains below threshold";$("#circuitDetail").textContent=r.interpretation+" Output drive: "+r.motorDrive+". "+r.note;};
  ["#circuitInput","#circuitInhibition"].forEach(id=>$(id)?.addEventListener("input",updateCircuit));updateCircuit();
  const updateSensory=()=>{const r=simulateSensoryAdaptation({stimulus:Number($("#sensoryStimulus").value),elapsed:Number($("#sensoryElapsed").value)});$("#sensoryStimulusValue").textContent=r.stimulus+"%";$("#sensoryElapsedValue").textContent=r.elapsed+" s";$("#sensoryResponse").textContent=r.response.toFixed(1)+" / 100";$("#sensoryResponseBar").style.width=r.fraction*100+"%";$("#sensoryState").textContent=r.state;$("#sensoryDetail").textContent=r.note;};
  ["#sensoryStimulus","#sensoryElapsed"].forEach(id=>$(id)?.addEventListener("input",updateSensory));updateSensory();


  const updateReflex=()=>{const r=simulateStretchReflex({stretch:Number($("#reflexStretch").value),descendingDrive:Number($("#reflexDrive").value),spinalInhibition:Number($("#reflexInhibition").value)});$("#reflexStretchValue").textContent=r.stretch+"%";$("#reflexDriveValue").textContent=r.descendingDrive+"%";$("#reflexInhibitionValue").textContent=r.spinalInhibition+"%";[["#reflexSpindle",r.afferentFires],["#reflexSpinal",r.afferentFires],["#reflexMotor",r.alphaMotorFires],["#reflexMuscle",r.muscleForce>0]].forEach(([id,on])=>$(id).classList.toggle("active",on));$("#reflexResult").textContent=r.muscleForce+"% modelled muscle force";$("#reflexDetail").textContent=r.interpretation+" Afferent drive: "+r.afferentDrive+"; motor drive: "+r.alphaMotorDrive+". "+r.note;};
  ["#reflexStretch","#reflexDrive","#reflexInhibition"].forEach(id=>$(id)?.addEventListener("input",updateReflex));updateReflex();
  const updateMotor=()=>{const r=simulateMotorRecruitment({command:Number($("#motorCommand").value),fatigue:Number($("#motorFatigue").value)});$("#motorCommandValue").textContent=r.command+"%";$("#motorFatigueValue").textContent=r.fatigue+"%";r.units.forEach((u,i)=>$("#motorUnit"+["One","Two","Three"][i]).classList.toggle("active",u.recruited));$("#motorForce").textContent=r.forcePercent+"%";$("#motorForceBar").style.width=r.forcePercent+"%";$("#motorRecruitmentResult").textContent=r.recruited+" of 3 motor-unit groups recruited";$("#motorRecruitmentDetail").textContent=r.interpretation+" "+r.note;};
  ["#motorCommand","#motorFatigue"].forEach(id=>$(id)?.addEventListener("input",updateMotor));updateMotor();


  const updateNMJ=()=>{const r=simulateNeuromuscularJunction({nerveImpulse:Number($("#nmjNerve").value),calciumEntry:Number($("#nmjCalcium").value),receptorBlock:Number($("#nmjBlock").value),acetylcholinesterase:Number($("#nmjAche").value)});$("#nmjNerveValue").textContent=r.nerveImpulse+"%";$("#nmjCalciumValue").textContent=r.calciumEntry+"%";$("#nmjBlockValue").textContent=r.receptorBlock+"%";$("#nmjAcheValue").textContent=r.acetylcholinesterase+"%";[["#nmjAxon",r.nerveActive],["#nmjACh",r.relativeAChRelease>0],["#nmjReceptor",r.endPlatePotential],["#nmjEndplate",r.muscleActionPotential]].forEach(([id,on])=>$(id).classList.toggle("active",on));$("#nmjResult").textContent=r.muscleActionPotential?"Muscle action potential triggered":r.endPlatePotential?"End-plate depolarisation":"Transmission below threshold";$("#nmjDetail").textContent=r.interpretation+" Relative ACh availability: "+r.relativeAChAvailability+"; end-plate drive: "+r.endPlateDrive+". "+r.note;};
  ["#nmjNerve","#nmjCalcium","#nmjBlock","#nmjAche"].forEach(id=>$(id)?.addEventListener("input",updateNMJ));updateNMJ();
  const updateEC=()=>{const r=simulateExcitationContraction({muscleImpulse:$("#ecMuscleImpulse").checked,calciumRelease:Number($("#ecCalcium").value),atpAvailability:Number($("#ecATP").value),blocker:Number($("#ecBlock").value)});$("#ecCalciumValue").textContent=r.calciumRelease+"%";$("#ecATPValue").textContent=r.atpAvailability+"%";$("#ecBlockValue").textContent=r.blocker+"%";[["#ecCalmodulin",r.cytosolicCalciumIndex>0],["#ecTroponin",r.troponinActivationPercent>=10],["#ecCrossbridge",r.contraction]].forEach(([id,on])=>$(id).classList.toggle("active",on));$("#ecForce").textContent=r.forcePercent+"%";$("#ecForceBar").style.width=r.forcePercent+"%";$("#ecResult").textContent=r.contraction?"Cross-bridge cycling supports contraction":"Little or no modelled contraction";$("#ecDetail").textContent=r.interpretation+" Troponin activation: "+r.troponinActivationPercent+"%; cross-bridge capacity: "+r.crossBridgeCapacityPercent+"%. "+r.note;};
  ["#ecMuscleImpulse","#ecCalcium","#ecATP","#ecBlock"].forEach(id=>$(id)?.addEventListener("input",updateEC));updateEC();


  const updateAxon=()=>{const r=simulateAxonExcitability({stimulus:Number($("#axonStimulus").value),intervalMs:Number($("#axonInterval").value),myelinated:$("#axonMyelinated").checked});$("#axonStimulusValue").textContent=r.stimulus+"%";$("#axonIntervalValue").textContent=r.intervalMs.toFixed(1)+" ms";$("#axonThreshold").textContent=r.threshold.toFixed(0)+"%";$("#axonThresholdBar").style.width=r.threshold+"%";$("#axonSignal").textContent=r.actionPotential?"ACTION POTENTIAL":"NO ACTION POTENTIAL";$("#axonSignal").classList.toggle("active",r.actionPotential);$("#axonTravel").textContent=r.conductionVelocityMs+" m/s · "+r.travelTimeMs+" ms";$("#axonMode").textContent=r.conductionMode;$("#axonDetail").textContent=r.interpretation+" "+r.note;};
  ["#axonStimulus","#axonInterval","#axonMyelinated"].forEach(id=>$(id)?.addEventListener("input",updateAxon));updateAxon();


  const updateIntegration=()=>{const r=simulateSynapticIntegration({excitatoryInputs:Number($("#integrationExc").value),inhibitoryInputs:Number($("#integrationInh").value),temporalFrequency:Number($("#integrationFrequency").value)});$("#integrationExcValue").textContent=r.excitatoryInputs;$("#integrationInhValue").textContent=r.inhibitoryInputs;$("#integrationFrequencyValue").textContent=r.temporalFrequency+"%";$("#integrationSpatial").textContent="+"+r.spatialEPSPMv.toFixed(1)+" mV";$("#integrationTemporal").textContent="+"+r.temporalSummationMv.toFixed(1)+" mV";$("#integrationInhibitory").textContent="−"+r.inhibitorySummationMv.toFixed(1)+" mV";$("#integrationVoltage").textContent=r.membranePotentialMv.toFixed(1)+" mV";$("#integrationVoltageBar").style.width=Math.max(0,Math.min(100,(r.membranePotentialMv+80)/110*100))+"%";$("#integrationThreshold").textContent=r.thresholdReached?"THRESHOLD REACHED":"BELOW THRESHOLD";$("#integrationThreshold").classList.toggle("active",r.thresholdReached);$("#integrationResult").textContent=r.postsynapticActionPotential?"Postsynaptic action potential initiated":"No postsynaptic action potential";$("#integrationDetail").textContent=r.interpretation+" "+r.note;};
  ["#integrationExc","#integrationInh","#integrationFrequency"].forEach(id=>$(id)?.addEventListener("input",updateIntegration));updateIntegration();

  $("#synapseStimulus")?.addEventListener("input",event=>{$("#synapseStimulusValue").textContent=event.target.value+"%";});
  $("#runSynapse")?.addEventListener("click",()=>{
    const result=simulateChemicalSynapse({stimulus:Number($("#synapseStimulus").value),receptorBlocked:$("#synapseBlocker").checked});
    $("#synapseResult").textContent=result.result;
    $("#synapseDetail").textContent=result.detail;
  });
})();
