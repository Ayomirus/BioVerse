/** BioVerse 5.2 — testable neuronal signalling teaching engine. */
export const ACTION_POTENTIAL_PHASES = Object.freeze([
 Object.freeze({name:"Resting potential",voltage:-70,detail:"The neuron is polarised. K⁺ leak pathways and ion gradients contribute to the resting membrane potential; the Na⁺/K⁺ ATPase maintains these gradients over time.",channels:"Voltage-gated Na⁺: closed · Voltage-gated K⁺: closed"}),
 Object.freeze({name:"Threshold",voltage:-55,detail:"A sufficiently strong depolarising input brings the membrane to threshold. Voltage-gated Na⁺ channels begin opening, initiating positive feedback.",channels:"Voltage-gated Na⁺: opening · Voltage-gated K⁺: mostly closed"}),
 Object.freeze({name:"Depolarisation",voltage:30,detail:"Na⁺ enters through open voltage-gated channels, driving the membrane potential rapidly upward. Na⁺ channels then inactivate near the peak.",channels:"Voltage-gated Na⁺: open then inactivating · K⁺: opening"}),
 Object.freeze({name:"Repolarisation",voltage:-10,detail:"Na⁺ channels are inactivated while voltage-gated K⁺ channels are open. K⁺ efflux drives the membrane potential back toward negative values.",channels:"Voltage-gated Na⁺: inactivated · Voltage-gated K⁺: open"}),
 Object.freeze({name:"After-hyperpolarisation",voltage:-80,detail:"Some voltage-gated K⁺ channels close slowly, so continued K⁺ efflux briefly makes the membrane more negative than its resting level.",channels:"Voltage-gated Na⁺: recovering · Voltage-gated K⁺: closing slowly"}),
 Object.freeze({name:"Return to rest",voltage:-70,detail:"K⁺ channels close and the membrane returns toward its resting potential. The Na⁺/K⁺ ATPase maintains ion gradients; it does not by itself create the rapid repolarising phase.",channels:"Voltage-gated Na⁺: closed/reset · Voltage-gated K⁺: closed"})
]);
export function getActionPotentialPhase(index) {
 if (!Number.isInteger(index) || index<0 || index>=ACTION_POTENTIAL_PHASES.length) return null;
 return {...ACTION_POTENTIAL_PHASES[index]};
}
export function simulateChemicalSynapse({stimulus=70,receptorBlocked=false}={}) {
 const intensity=Math.max(0,Math.min(100,Number.isFinite(Number(stimulus))?Number(stimulus):0));
 const threshold=35, actionPotentialTriggered=intensity>=threshold;
 const calciumEntry=actionPotentialTriggered?Math.round(Math.min(100,((intensity-threshold)/(100-threshold))*100+25)):0;
 const vesicleRelease=actionPotentialTriggered?Math.max(1,Math.round(calciumEntry/12)):0;
 const transmitterReleased=vesicleRelease>0, blocked=Boolean(receptorBlocked), postsynapticResponse=transmitterReleased&&!blocked;
 let result,detail;
 if(!actionPotentialTriggered){result="No substantial transmitter release";detail="The stimulus is below the illustrative threshold for triggering a presynaptic action potential. Without that action potential, voltage-gated Ca²⁺ channels do not open sufficiently in this model to drive vesicle release.";}
 else if(blocked){result="Transmitter released — receptors blocked";detail="A presynaptic action potential opens voltage-gated Ca²⁺ channels. The model estimates "+vesicleRelease+" vesicle release unit(s), but blocked postsynaptic receptors prevent the modelled response.";}
 else{result="Postsynaptic response generated";detail="A presynaptic action potential opens voltage-gated Ca²⁺ channels; Ca²⁺ entry promotes vesicle fusion. The model estimates "+vesicleRelease+" vesicle release unit(s), and transmitter binding changes postsynaptic ion conductance.";}
 return {stimulus:intensity,threshold,actionPotentialTriggered,calciumEntry,vesicleRelease,transmitterReleased,receptorBlocked:blocked,postsynapticResponse,result,detail};
}

/** Representative transmitter/receptor teaching profiles, not exhaustive pharmacology. */
export const NEUROTRANSMITTERS = Object.freeze({
 glutamate:Object.freeze({label:"Glutamate",role:"Major excitatory transmitter in the CNS",ionotropic:"Usually excitatory through AMPA/NMDA-type cation conductance",metabotropic:"mGluR effects vary by receptor subtype and circuit",effect:1}),
 gaba:Object.freeze({label:"GABA",role:"Major inhibitory transmitter in the mature CNS",ionotropic:"GABA-A receptors commonly increase Cl⁻ conductance",metabotropic:"GABA-B receptors activate slower G-protein pathways",effect:-1}),
 acetylcholine:Object.freeze({label:"Acetylcholine",role:"Neuromuscular, autonomic and central signalling",ionotropic:"Nicotinic receptors are ligand-gated cation channels",metabotropic:"Muscarinic receptors act through G proteins; effects depend on subtype",effect:1}),
 dopamine:Object.freeze({label:"Dopamine",role:"Modulates motivation, movement and learning circuits",ionotropic:"No canonical ionotropic dopamine receptor",metabotropic:"D1-like and D2-like receptors have different intracellular effects",effect:0}),
 serotonin:Object.freeze({label:"Serotonin (5-HT)",role:"Modulates mood, sleep, appetite and sensory processing",ionotropic:"5-HT3 is a ligand-gated cation channel",metabotropic:"Most 5-HT receptor families are G-protein-coupled",effect:0})
});
export function describeTransmitter(name="glutamate",receptor="ionotropic") {
 const key=String(name).toLowerCase(),profile=NEUROTRANSMITTERS[key];
 if(!profile)return null;
 const mode=receptor==="metabotropic"?"metabotropic":"ionotropic";
 return {name:profile.label,role:profile.role,receptor:mode,mechanism:profile[mode],netEffect:profile.effect};
}

/** Qualitative temporal/spatial summation of excitatory and inhibitory inputs. */
export function calculateSummation({excitatory=2,inhibitory=0,temporalRate=1}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const e=clamp(excitatory,0,20),i=clamp(inhibitory,0,20),rate=clamp(temporalRate,0,10);
 const excitatoryDrive=e*(1+Math.min(rate,5)*.12),inhibitoryDrive=i*1.15;
 const netDrive=Number((excitatoryDrive-inhibitoryDrive).toFixed(2));
 return {excitatory:e,inhibitory:i,temporalRate:rate,excitatoryDrive:Number(excitatoryDrive.toFixed(2)),inhibitoryDrive:Number(inhibitoryDrive.toFixed(2)),netDrive,threshold:5,fires:netDrive>=5,interpretation:netDrive>=5?"Net depolarising input reaches the illustrative firing threshold.":netDrive>0?"Excitatory input dominates, but the illustrative threshold is not reached.":"Inhibitory input balances or outweighs excitation."};
}

/** Qualitative activity-dependent synaptic-strength change (bounded teaching index). */
export function simulatePlasticity({calcium=50,frequency=10,repetitions=5,initialStrength=50}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const ca=clamp(calcium,0,100),hz=clamp(frequency,0,100),n=clamp(repetitions,0,20),base=clamp(initialStrength,0,100);
 const delta=ca>=65&&hz>=30?Math.min(30,(ca-65)*.35+n*.55):ca>=25&&hz<30?-Math.min(20,(45-ca)*.2+n*.3):0;
 const strength=clamp(base+delta,0,100);
 return {calcium:ca,frequency:hz,repetitions:n,initialStrength:base,change:Number((strength-base).toFixed(1)),strength:Number(strength.toFixed(1)),state:delta>0?"LTP-like strengthening":delta<0?"LTD-like weakening":"Little lasting change in this simplified model",note:"Real plasticity depends on synapse type, timing, receptor composition, neuromodulators and cellular history; these thresholds are illustrative."};
}

/** Relative conduction teaching estimate; not a biophysical cable model. */
export function estimateConduction({diameter=1,myelinated=true,length=1}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const d=clamp(diameter,.1,20),l=clamp(length,.01,2);
 const velocity=(myelinated?5.5:0.8)*Math.sqrt(d);
 return {diameter:d,myelinated:Boolean(myelinated),length:l,relativeVelocity:Number(velocity.toFixed(2)),travelTimeMs:Number((l/velocity*1000).toFixed(1)),note:"Illustrative scaling only. Actual conduction depends on axon geometry, membrane properties, temperature and myelin organisation."};
}

/** Track transmitter availability through release, receptor binding and clearance. */
export function modelTransmitterClearance({released=10,reuptake=50,enzymaticBreakdown=20,diffusion=10}={}) {
 const clamp=(v)=>Math.max(0,Math.min(100,Number.isFinite(Number(v))?Number(v):0));
 const amount=clamp(released),r=clamp(reuptake),e=clamp(enzymaticBreakdown),d=clamp(diffusion);
 const total=r+e+d,scale=total>100?100/total:1;
 const removed=amount*Math.min(1,total/100),remaining=Number((amount-removed).toFixed(2));
 return {released:amount,reuptake:Number((r*scale).toFixed(1)),enzymaticBreakdown:Number((e*scale).toFixed(1)),diffusion:Number((d*scale).toFixed(1)),remaining,clearancePercent:Number((amount?removed/amount*100:0).toFixed(1)),note:"Clearance mechanisms vary by transmitter. For example, acetylcholine is enzymatically hydrolysed, while many transmitters are cleared substantially by transporters."};
}

/** Refractory-state explainer for the six-stage action-potential sequence. */
export function getRefractoryState(phaseIndex) {
 if(!Number.isInteger(phaseIndex)||phaseIndex<0||phaseIndex>5)return null;
 if(phaseIndex===2||phaseIndex===3)return {state:"Absolute refractory period",explanation:"Many voltage-gated Na⁺ channels are open or inactivated; another action potential cannot be initiated in the same membrane segment."};
 if(phaseIndex===4)return {state:"Relative refractory period",explanation:"Some Na⁺ channels have recovered, but elevated K⁺ conductance and hyperpolarisation mean a stronger-than-usual input may be required."};
 return {state:"Outside the main refractory interval",explanation:"The membrane is at rest or returning to rest; excitability depends on the current channel state and inputs."};
}

/** Hill-style receptor occupancy teaching curve; not a fitted drug-response model. */
export function simulateReceptorActivation({concentration=50,ec50=50,hill=1,receptorCount=100,efficacy=1}={}) {
 const clamp=(v,min,max,fallback=min)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
 const c=clamp(concentration,0,10000),ec=clamp(ec50,.001,10000,50),n=clamp(hill,.2,4,1),count=clamp(receptorCount,0,10000,100),eff=clamp(efficacy,0,1,1);
 const cn=Math.pow(c,n),en=Math.pow(ec,n),occupancy=cn+en===0?0:cn/(cn+en);
 return {concentration:c,ec50:ec,hill:n,receptorCount:count,efficacy:eff,occupancyPercent:Number((occupancy*100).toFixed(1)),activatedReceptors:Number((count*occupancy).toFixed(1)),relativeResponse:Number((occupancy*eff*100).toFixed(1)),interpretation:occupancy>=.8?"High receptor occupancy in this model.":occupancy>=.2?"Intermediate receptor occupancy in this model.":"Low receptor occupancy in this model.",note:"A simplified Hill equation illustrates saturable binding. Real receptor signalling can involve multiple binding sites, desensitisation, spare receptors and downstream amplification."};
}
export function simulateNeuralCircuit({sensoryInput=70,inhibition=35,threshold=50}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const sensory=clamp(sensoryInput,0,100),inh=clamp(inhibition,0,100),limit=clamp(threshold,1,100,50);
 const sensoryFires=sensory>=limit,interneuronDrive=sensoryFires?sensory*.72:0,interneuronFires=interneuronDrive>=limit;
 const motorDrive=Math.max(0,(sensoryFires?sensory*.9:0)-(interneuronFires?inh*.65:0)),motorFires=motorDrive>=limit;
 return {sensoryInput:sensory,inhibition:inh,threshold:limit,sensoryNeuron:sensoryFires?"fires":"silent",inhibitoryInterneuron:interneuronFires?"fires":"silent",motorNeuron:motorFires?"fires":"silent",sensoryFires,interneuronFires,motorFires,motorDrive:Number(motorDrive.toFixed(1)),interpretation:motorFires?"The sensory input drives the output neuron despite inhibitory feedback.":sensoryFires?"The sensory neuron is active, but inhibition or weak drive prevents the output neuron reaching threshold.":"The sensory input is below threshold, so the circuit remains quiet.",note:"A deliberately small threshold network. It omits membrane dynamics, synaptic delays, stochastic firing and real anatomical connectivity."};
}
export function simulateSensoryAdaptation({stimulus=70,elapsed=5,adaptationRate=.15}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const s=clamp(stimulus,0,100),t=clamp(elapsed,0,60),rate=clamp(adaptationRate,0,1),response=s*Math.exp(-rate*t);
 return {stimulus:s,elapsed:t,adaptationRate:rate,response:Number(response.toFixed(1)),fraction:Number((s?response/s:0).toFixed(3)),state:response>=s*.75?"Strong response":response>=s*.3?"Adapting response":"Reduced sustained response",note:"Illustrative exponential adaptation. Different sensory receptors adapt at different rates; some encode change while others continue signalling stimulus intensity."};
}


/** Stretch-reflex teaching model: spindle afferent, spinal integration and reciprocal inhibition. */
export function simulateStretchReflex({stretch=65,descendingDrive=0,spinalInhibition=15,threshold=35}={}) {
 const clamp=(v,min,max,fallback=min)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
 const s=clamp(stretch,0,100),drive=clamp(descendingDrive,0,100),inh=clamp(spinalInhibition,0,100),limit=clamp(threshold,1,100,35);
 const afferent=s>=limit,afferentDrive=afferent?(s-limit)/(100-limit)*100+20:0;
 const alphaDrive=Math.max(0,afferentDrive*.78+drive*.35-inh*.55);
 const motor=afferent&&alphaDrive>=22,force=motor?Math.min(100,Math.round((alphaDrive-12)*1.18)):0;
 const antagonistInhibited=afferent&&s>=limit;
 return {stretch:s,descendingDrive:drive,spinalInhibition:inh,threshold:limit,afferentFires:afferent,afferentDrive:Number(afferentDrive.toFixed(1)),alphaMotorFires:motor,alphaMotorDrive:Number(alphaDrive.toFixed(1)),muscleForce:force,antagonistInhibited,stages:[{name:"Muscle spindle",state:afferent?"Afferent active":"Below threshold"},{name:"Spinal integration",state:afferent?"Excitatory input reaches spinal cord":"No substantial afferent volley"},{name:"Alpha motor neuron",state:motor?"Motor output":"No motor discharge"},{name:"Effector muscle",state:force?"Contraction":"No modelled contraction"}],interpretation:motor?"Stretch-sensitive afferents recruit the homonymous motor pool; the antagonist pathway is inhibited in this simplified reciprocal-inhibition circuit.":"The afferent or spinal motor drive is insufficient to recruit the muscle in this model.",note:"Teaching-level stretch-reflex model. Real reflex gain depends on spindle dynamics, Ia afferent firing, synaptic circuitry, motoneuron excitability, muscle mechanics and descending control; this is not a clinical reflex test."};
}

/** Ordered motor-unit recruitment teaching model (size principle, not EMG). */
export function simulateMotorRecruitment({command=55,fatigue=0}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const c=clamp(command,0,100),f=clamp(fatigue,0,100);
 const units=[{name:"Small · slow",threshold:15,capacity:22},{name:"Medium · fast fatigue-resistant",threshold:38,capacity:33},{name:"Large · fast fatigable",threshold:68,capacity:45}];
 const recruited=units.filter(u=>c>=u.threshold);
 const rawForce=recruited.reduce((sum,u)=>sum+u.capacity,0);
 const force=Math.round(rawForce*(1-f*.006));
 return {command:c,fatigue:f,recruited:recruited.length,totalUnits:units.length,units:units.map(u=>({name:u.name,threshold:u.threshold,recruited:c>=u.threshold,capacity:u.capacity})),forcePercent:Math.max(0,Math.min(100,force)),interpretation:recruited.length===0?"Drive is below the recruitment threshold of the first motor unit.":recruited.length===1?"Low-threshold small motor units are active; force is graded by recruitment and firing rate.":recruited.length===2?"Additional medium-threshold motor units are recruited as neural drive rises.":"High drive recruits the full illustrative pool, including large, high-threshold units.",note:"Illustrates orderly recruitment broadly associated with the size principle. Motor-unit thresholds and force capacities are invented teaching values; real force also depends strongly on discharge rate, muscle length, contraction velocity and fatigue."};
}


/** Neuromuscular-junction teaching model from motor-nerve impulse to end-plate response. */
export function simulateNeuromuscularJunction({nerveImpulse=80,calciumEntry=75,receptorBlock=0,acetylcholinesterase=65}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const nerve=clamp(nerveImpulse,0,100),ca=clamp(calciumEntry,0,100),block=clamp(receptorBlock,0,100),ache=clamp(acetylcholinesterase,0,100);
 const nerveActive=nerve>=30,release=nerveActive?nerve/100*ca/100*100:0;
 const available=release*(1-ache/160),effective=available*(1-block/100);
 const endPlate=effective>=18,margin=Math.max(0,effective-18);
 return {nerveImpulse:nerve,calciumEntry:ca,receptorBlock:block,acetylcholinesterase:ache,nerveActive,relativeAChRelease:Number(release.toFixed(1)),relativeAChAvailability:Number(available.toFixed(1)),endPlateDrive:Number(effective.toFixed(1)),endPlatePotential:endPlate, muscleActionPotential:endPlate&&margin>=8,interpretation:!nerveActive?"The motor-nerve input is below the illustrative release threshold.":!endPlate?"ACh is released, but the end-plate drive does not reach the modelled threshold; receptor blockade or reduced release can weaken transmission.":"ACh activates nicotinic receptors, producing an end-plate depolarisation that reaches the modelled muscle action-potential threshold.",note:"Conceptual neuromuscular-junction model. ACh release is calcium-dependent; acetylcholinesterase terminates ACh signalling. The values are dimensionless teaching indices, not measured end-plate potentials or drug-response estimates."};
}

/** Skeletal-muscle excitation–contraction coupling teaching model. */
export function simulateExcitationContraction({muscleImpulse=true,calciumRelease=70,atpAvailability=80,blocker=0}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const ca=clamp(calciumRelease,0,100),atp=clamp(atpAvailability,0,100),block=clamp(blocker,0,100),impulse=Boolean(muscleImpulse);
 const cytosolicCa=impulse?ca*(1-block/100):0;
 const troponinActivation=cytosolicCa/100;
 const crossBridgeCapacity=troponinActivation*(.35+.65*atp/100);
 const force=Math.round(crossBridgeCapacity*100);
 const relaxationPossible=atp>=10;
 return {muscleImpulse:impulse,calciumRelease:ca,atpAvailability:atp,blocker:block,cytosolicCalciumIndex:Number(cytosolicCa.toFixed(1)),troponinActivationPercent:Number((troponinActivation*100).toFixed(1)),crossBridgeCapacityPercent:Number((crossBridgeCapacity*100).toFixed(1)),forcePercent:force,contraction:force>=10,relaxationPossible,interpretation:!impulse?"Without a muscle action potential, the model does not trigger sarcoplasmic-reticulum Ca²⁺ release.":force<10?"Calcium-dependent activation is too low to produce appreciable modelled force.":"Ca²⁺ binds troponin, shifts tropomyosin and permits actin–myosin cross-bridge cycling; ATP supports cross-bridge cycling and Ca²⁺ reuptake.",note:"Simplified skeletal-muscle excitation–contraction coupling. Real force depends on sarcomere length, calcium transients, myosin kinetics, motor-unit activity, fibre type and metabolic state. ATP is required for cross-bridge cycling and relaxation; this is not a quantitative muscle model."};
}


/** Axonal excitability and propagation teaching model; not a Hodgkin–Huxley simulation. */
export function simulateAxonExcitability({stimulus=70,intervalMs=10,myelinated=true,diameter=1,lengthCm=10}={}) {
 const clamp=(v,min,max,fallback=min)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
 const input=clamp(stimulus,0,100),interval=clamp(intervalMs,0,50),diam=clamp(diameter,.1,10,1),length=clamp(lengthCm,1,100,10);
 const absolute=interval<1,relative=!absolute&&interval<4;
 const threshold=absolute?100:relative?Math.min(100,55+(4-interval)*11.25):55;
 const fired=!absolute&&input>=threshold;
 const velocity=(myelinated?55:1.2)*Math.sqrt(diam);
 const travelTimeMs=length/100/velocity*1000;
 const nodes=myelinated?Math.max(2,Math.round(length/1.2)):0;
 return {stimulus:input,intervalMs:interval,myelinated:Boolean(myelinated),diameter:diam,lengthCm:length,threshold,absoluteRefractory:absolute,relativeRefractory:relative,actionPotential:fired,amplitudeMv:fired?100:0,conductionVelocityMs:Number(velocity.toFixed(2)),travelTimeMs:Number(travelTimeMs.toFixed(2)),conductionMode:myelinated?"Saltatory conduction: regeneration at nodes of Ranvier":"Continuous conduction: neighbouring membrane regions regenerate the signal",nodesOfRanvier:nodes,interpretation:absolute?"Absolute refractory period: Na⁺ channels in the recently active segment have not recovered from inactivation, so a second action potential cannot be initiated there.":relative?"Relative refractory period: some Na⁺ channels have recovered, but elevated K⁺ conductance means a stronger stimulus is needed.":fired?"Threshold is reached. The action potential is all-or-none; its amplitude is not graded by stimulus strength once threshold is crossed.":"The stimulus remains below threshold, so this segment does not generate an action potential.",note:"Teaching estimate only. Refractory windows, threshold shift, axon diameter and conduction speeds are illustrative. This is not a Hodgkin–Huxley ionic-current model or a calibrated cable simulation; actual conduction depends on geometry, temperature and membrane/channel properties."};
}


/** Postsynaptic integration teaching model: spatial and temporal summation of EPSPs/IPSPs. */
export function simulateSynapticIntegration({excitatoryInputs=3,inhibitoryInputs=1,temporalFrequency=50}={}) {
 const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
 const exc=clamp(excitatoryInputs,0,8),inh=clamp(inhibitoryInputs,0,8),freq=clamp(temporalFrequency,0,100);
 const pulses=1+Math.round(freq/25);
 const singleEPSP=2.5,singleIPSP=3;
 const temporalGain=1+0.35*(pulses-1);
 const spatialEPSP=exc*singleEPSP;
 const temporalEPSP=spatialEPSP*(temporalGain-1);
 const inhibitoryPotential=inh*singleIPSP;
 const netChange=spatialEPSP+temporalEPSP-inhibitoryPotential;
 const membranePotential=Math.max(-80,Math.min(30,-70+netChange));
 const fired=membranePotential>=-55;
 return {excitatoryInputs:exc,inhibitoryInputs:inh,temporalFrequency:freq,temporalPulses:pulses,restingPotentialMv:-70,singleEPSP, singleIPSP,spatialEPSPMv:Number(spatialEPSP.toFixed(1)),temporalSummationMv:Number(temporalEPSP.toFixed(1)),inhibitorySummationMv:Number(inhibitoryPotential.toFixed(1)),netChangeMv:Number(netChange.toFixed(1)),membranePotentialMv:Number(membranePotential.toFixed(1)),thresholdMv:-55,thresholdReached:fired,postsynapticActionPotential:fired,interpretation:fired?"The combined excitatory drive depolarises the modelled postsynaptic membrane to threshold. In a real neuron, an action potential is initiated at the axon initial segment if local conditions reach threshold.":netChange>0?"Excitatory inputs depolarise the membrane, but the combined drive remains below threshold.":"Inhibitory input balances or outweighs excitation, keeping the membrane below firing threshold.",note:"Qualitative summation model. EPSP/IPSP amplitudes, linear addition and temporal gain are illustrative; real synaptic potentials depend on receptor conductance, reversal potentials, dendritic cable properties, timing and nonlinear interactions. The model does not solve multicompartment neuronal dynamics."};
}
