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
