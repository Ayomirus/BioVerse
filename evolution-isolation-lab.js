import {simulateReproductiveIsolation} from "./evolution-isolation-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const inputs=[["evoContact","evoContactValue"],["evoTemporal","evoTemporalValue"],["evoHabitat","evoHabitatValue"],["evoBehaviour","evoBehaviourValue"],["evoMechanical","evoMechanicalValue"],["evoGametic","evoGameticValue"],["evoHybridSurvival","evoHybridSurvivalValue"],["evoHybridFertility","evoHybridFertilityValue"]];
 const render=()=>{
  const v=Object.fromEntries(inputs.map(([id])=>({evoContact:"baselineContact",evoTemporal:"temporalCompatibility",evoHabitat:"habitatOverlap",evoBehaviour:"behaviouralCompatibility",evoMechanical:"mechanicalCompatibility",evoGametic:"gameticCompatibility",evoHybridSurvival:"hybridSurvival",evoHybridFertility:"hybridFertility"}[id])).map((key,i)=>[key,+$(inputs[i][0]).value/100]));
  const r=simulateReproductiveIsolation(v);
  inputs.forEach(([id,out])=>$(out).textContent=$(id).value+"%");
  $("evoPrezygoticValue").textContent=(r.prezygoticCompatibility*100).toFixed(2)+"%";
  $("evoPostzygoticValue").textContent=(r.postzygoticCompatibility*100).toFixed(2)+"%";
  $("evoGeneFlowValue").textContent=(r.effectiveGeneFlow*100).toFixed(3)+"%";
  $("evoBarrierRows").innerHTML=r.barriers.map(b=>"<div><span>"+b.name+"<small>"+b.stage+"</small></span><b>"+(b.pass*100).toFixed(0)+"%</b><i><em style='width:"+(b.pass*100)+"%'></em></i></div>").join("");
  $("evoIsolationInsight").textContent=r.effectiveGeneFlow<.01?"The combined barriers leave very little gene flow in this illustrative pathway. This alone does not establish that speciation is complete.":r.effectiveGeneFlow<.25?"Several barriers reduce potential gene flow, but some successful exchange remains in this model.":"The model retains substantial potential gene flow; the selected barriers are incomplete.";
 };
 inputs.forEach(([id])=>$(id).addEventListener("input",render));render();
})();
