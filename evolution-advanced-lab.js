import {simulateAlleleDynamics,simulatePopulationDivergence} from "./evolution-advanced-engine.js";
(()=>{
 "use strict";const $=id=>document.getElementById(id);
 const allele=()=>{const r=simulateAlleleDynamics({populationSize:+$("evoPopSize").value,generations:60,initialA:+$("evoInitialA").value/100,selectionCoefficient:+$("evoSelection").value/100,dominance:+$("evoDominance").value/100,forwardMutation:+$("evoMutation").value/10000,reverseMutation:+$("evoReverseMutation").value/10000,migrationRate:+$("evoMigration").value/100,sourceA:+$("evoSource").value/100,seed:721});return r;};
 const draw=(id,history,key,color)=>{const svg=$(id);if(!svg)return;const points=history.map((v,i)=>{const x=12+i/(history.length-1||1)*496,y=112-v[key]*96;return x.toFixed(1)+","+y.toFixed(1)}).join(" ");svg.setAttribute("points",points);svg.style.stroke=color;};
 const renderAlleles=()=>{const r=allele(),f=r.final,obs=f.genotypeFrequencies,p=f.p,q=f.q;
  [["evoPopSize","evoPopSizeValue",v=>Number(v).toLocaleString()],["evoInitialA","evoInitialAValue",v=>v+"%"],["evoSelection","evoSelectionValue",v=>v+"%"],["evoDominance","evoDominanceValue",v=>v+"%"],["evoMutation","evoMutationValue",v=>(v/100).toFixed(2)+"%"],["evoReverseMutation","evoReverseMutationValue",v=>(v/100).toFixed(2)+"%"],["evoMigration","evoMigrationValue",v=>v+"%"],["evoSource","evoSourceValue",v=>v+"%"]].forEach(([id,out,fmt])=>$(out).textContent=fmt($(id).value));
  $("evoFinalA").textContent=(p*100).toFixed(1)+"%";$("evoFinalB").textContent=(q*100).toFixed(1)+"%";
  $("evoGenotypeAA").textContent=(obs.AA*100).toFixed(1)+"%";$("evoGenotypeAa").textContent=(obs.Aa*100).toFixed(1)+"%";$("evoGenotypeaa").textContent=(obs.aa*100).toFixed(1)+"%";
  $("evoHWExpected").textContent=(p*p*100).toFixed(1)+"% / "+(2*p*q*100).toFixed(1)+"% / "+(q*q*100).toFixed(1)+"%";
  draw("evoAlleleTrace",r.history,"p","#69d8c8");
  $("evoAlleleInsight").textContent="After 60 generations, allele A is "+(p*100).toFixed(1)+"% and allele a is "+(q*100).toFixed(1)+"%. Observed genotype proportions reflect finite-population sampling; the Hardy–Weinberg values shown are the random-mating expectation at the final allele frequency.";
 };
 const renderDivergence=()=>{const r=simulatePopulationDivergence({populationSize:+$("evoDivSize").value,generations:80,initialA:+$("evoDivStart").value/100,selection:+$("evoDivSelection").value/100,seed:882});$("evoDivSizeValue").textContent=Number($("evoDivSize").value).toLocaleString();$("evoDivStartValue").textContent=$("evoDivStart").value+"%";$("evoDivSelectionValue").textContent=$("evoDivSelection").value+"%";$("evoPopOne").textContent=(r.final.populationOne*100).toFixed(1)+"%";$("evoPopTwo").textContent=(r.final.populationTwo*100).toFixed(1)+"%";$("evoDivDistance").textContent=r.final.divergencePercent.toFixed(1)+" percentage points";draw("evoDivergenceOne",r.history,"populationOne","#67d8c8");draw("evoDivergenceTwo",r.history,"populationTwo","#b79bff");$("evoDivergenceNote").textContent=r.note;};
 ["evoPopSize","evoInitialA","evoSelection","evoDominance","evoMutation","evoReverseMutation","evoMigration","evoSource"].forEach(id=>$(id)?.addEventListener("input",renderAlleles));
 ["evoDivSize","evoDivStart","evoDivSelection"].forEach(id=>$(id)?.addEventListener("input",renderDivergence));
 renderAlleles();renderDivergence();
})();
