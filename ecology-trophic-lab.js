import {simulateTrophicFlow} from "./ecology-engine.js";
(()=>{
 "use strict";const $=id=>document.getElementById(id);
 const render=()=>{const r=simulateTrophicFlow({producerEnergy:+$("ecoEnergy").value,herbivoreEfficiency:+$("ecoHerbivore").value,carnivoreEfficiency:+$("ecoCarnivore").value,decompositionEfficiency:+$("ecoDecompose").value});
 $("ecoEnergyValue").textContent=r.producerEnergy.toLocaleString();$("ecoHerbivoreValue").textContent=r.herbivoreEfficiency+"%";$("ecoCarnivoreValue").textContent=r.carnivoreEfficiency+"%";$("ecoDecomposeValue").textContent=r.decompositionEfficiency+"%";
 $("ecoProducerEnergy").textContent=r.levels[0].energy.toLocaleString();$("ecoHerbivoreEnergy").textContent=r.energyTransferredToHerbivores.toLocaleString();$("ecoCarnivoreEnergy").textContent=r.energyTransferredToCarnivores.toLocaleString();$("ecoNutrientsReturned").textContent=r.nutrientsReturnedToAvailablePool.toLocaleString();$("ecoOrganicWaste").textContent=r.organicMatterNotRecycled.toLocaleString();
 const max=Math.max(1,...r.levels.map(x=>x.energy));r.levels.forEach((level,i)=>{$("ecoTrophicBar"+i).style.width=(level.energy/max*100)+"%";$("ecoTrophicBar"+i).setAttribute("aria-valuenow",String(level.energy));});
 $("ecoTrophicNote").textContent=r.tenPercentContext;$("ecoCycleNote").textContent=r.note;
 };
 ["ecoEnergy","ecoHerbivore","ecoCarnivore","ecoDecompose"].forEach(id=>$(id)?.addEventListener("input",render));render();
})();
