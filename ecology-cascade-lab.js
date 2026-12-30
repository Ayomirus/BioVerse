import {simulateTrophicCascade} from "./ecology-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const controls=[["ecoCascadeProducers","ecoCascadeProducersValue"],["ecoCascadeHerbivores","ecoCascadeHerbivoresValue"],["ecoCascadeMeso","ecoCascadeMesoValue"],["ecoCascadeApex","ecoCascadeApexValue"],["ecoCascadeHarvest","ecoCascadeHarvestValue"],["ecoCascadeCapacity","ecoCascadeCapacityValue"]];
 const names=[["producers","Producer"],["herbivores","Herbivore"],["mesopredators","Mesopredator"],["apexPredators","Apex predator"]];
 const render=()=>{
  const r=simulateTrophicCascade({initialProducers:+$("ecoCascadeProducers").value,initialHerbivores:+$("ecoCascadeHerbivores").value,initialMesopredators:+$("ecoCascadeMeso").value,initialApexPredators:+$("ecoCascadeApex").value,apexHarvest:+$("ecoCascadeHarvest").value,resourceCapacity:+$("ecoCascadeCapacity").value});
  controls.forEach(([id,out])=>$(out).textContent=$(id).value+(id==="ecoCascadeHarvest"?"%":""));
  names.forEach(([key,label])=>{$("ecoCascade"+key[0].toUpperCase()+key.slice(1)+"Final").textContent=r.final[key].toFixed(1);});
  const max=Math.max(1,...r.series.flatMap(x=>[x.producers,x.herbivores,x.mesopredators,x.apexPredators]));
  $("ecoCascadeChart").innerHTML=r.series.map((x,i)=>'<div class="eco-cascade-column" title="Step '+x.step+'">'+names.map(([key])=>'<i class="eco-cascade-'+key+'" style="height:'+Math.max(1,x[key]/max*100)+'%"></i>').join("")+'</div>').join("");
  $("ecoCascadeInsight").textContent=r.apexHarvest>45?"Strong apex-predator removal adds mortality at the top of this modelled food chain. Lower predation pressure can release mesopredators and herbivores, potentially increasing pressure on producers.":r.apexHarvest<10?"With little added apex-predator removal, the model shows the food chain under its baseline mortality assumptions.":"Intermediate harvest changes the balance of top-down control; follow all four trajectories rather than assuming one universal cascade response.";
 };
 controls.forEach(([id])=>$(id).addEventListener("input",render));render();
})();
