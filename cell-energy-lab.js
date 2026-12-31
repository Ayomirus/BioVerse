/* BioVerse Cell Lab 2.5 — ATP supply experiment */
import {cellularEnergy} from "./cell-energy-engine.js";
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 if(!$("cellGlucose"))return;
 const keys=[["Glucose","cellGlucose"],["Oxygen","cellOxygen"],["Mitochondrial capacity","cellMitoCapacity"],["ATP demand","cellATPDemand"]];
 const render=()=>{
  const r=cellularEnergy({glucose:Number($("cellGlucose").value),oxygen:Number($("cellOxygen").value),mitochondrialCapacity:Number($("cellMitoCapacity").value),atpDemand:Number($("cellATPDemand").value)});
  keys.forEach(([name,id])=>{$(id+"Value").textContent=$(id).value+"%";});
  $("cellGlycolyticATP").textContent=r.glycolyticATP.toFixed(1);
  $("cellOxidativeATP").textContent=r.oxidativeATP.toFixed(1);
  $("cellATPSupply").textContent=r.totalATP.toFixed(1);
  $("cellATPBalance").textContent=(r.balance>=0?"+":"")+r.balance.toFixed(1);
  $("cellATPBalance").style.color=r.balance>=0?"#7ed9c7":"#e5a17e";
  $("cellATPPathway").textContent=r.dominantPathway;
  $("cellLactateTendency").textContent=Math.round(r.lactateTendency)+" / 100";
  $("cellATPBar").style.width=Math.min(100,r.efficiency)+"%";
  $("cellATPStatus").textContent=r.efficiency>=100?"Modelled supply meets demand":r.efficiency>=65?"Partial ATP supply":"Large modelled ATP shortfall";
  $("cellEnergyExplanation").textContent=r.explanation;
 };
 keys.forEach(([,id])=>$(id).addEventListener("input",render));
 $("cellEnergyReset").addEventListener("click",()=>{[["cellGlucose",75],["cellOxygen",90],["cellMitoCapacity",85],["cellATPDemand",55]].forEach(([id,v])=>$(id).value=v);render();});
 render();
})();