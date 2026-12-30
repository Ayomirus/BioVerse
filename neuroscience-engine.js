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
