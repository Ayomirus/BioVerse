import {simulateEcosystem} from "./ecology-engine.js";
(()=>{
 "use strict";const $=id=>document.getElementById(id);
 const render=()=>{const r=simulateEcosystem({initialPrey:+$("ecoPrey").value,initialPredators:+$("ecoPredators").value,resourceCapacity:+$("ecoCapacity").value,predationPressure:+$("ecoPredation").value});
 $("ecoPreyValue").textContent=r.initialPrey;$("ecoPredatorsValue").textContent=r.initialPredators;$("ecoCapacityValue").textContent=r.resourceCapacity;$("ecoPredationValue").textContent=r.predationPressure+"%";
 $("ecoPreyFinal").textContent=r.finalPrey;$("ecoPredatorsFinal").textContent=r.finalPredators;$("ecoPreyRange").textContent=r.minPrey+"–"+r.maxPrey;$("ecoPredatorRange").textContent=r.minPredators+"–"+r.maxPredators;
 $("ecoStatus").textContent=r.status;$("ecoNote").textContent=r.note;
 const chart=$("ecoChart");chart.replaceChildren();const maximum=Math.max(1,...r.series.flatMap(p=>[p.prey,p.predators]));
 r.series.forEach((point,index)=>{const column=document.createElement("div");column.className="eco-chart-column";column.setAttribute("aria-label","Step "+point.step+": prey "+point.prey+", predators "+point.predators);
 const prey=document.createElement("i");prey.className="eco-bar eco-prey";prey.style.height=(point.prey/maximum*100)+"%";
 const predator=document.createElement("i");predator.className="eco-bar eco-predator";predator.style.height=(point.predators/maximum*100)+"%";
 const label=document.createElement("span");label.textContent=index%4===0?String(point.step):"";column.append(prey,predator,label);chart.append(column);});
 };
 ["ecoPrey","ecoPredators","ecoCapacity","ecoPredation"].forEach(id=>$(id)?.addEventListener("input",render));render();
})();
