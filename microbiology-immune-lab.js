import {simulateImmuneResponse,getImmuneResponseStage} from "./microbiology-engine.js";
(()=>{
 "use strict";const $=id=>document.getElementById(id);
 const render=()=>{const r=simulateImmuneResponse({pathogenLoad:+$("immuneLoad").value,barrierIntegrity:+$("immuneBarrier").value,priorExposure:+$("immuneMemory").value});
 $("immuneLoadValue").textContent=r.pathogenLoad+"%";$("immuneBarrierValue").textContent=r.barrierIntegrity+"%";$("immuneMemoryValue").textContent=r.priorExposure+"%";
 $("immuneEntry").textContent=r.entryPressure+"%";$("immuneInnate").textContent=r.innateActivation+"%";$("immuneAdaptive").textContent=r.adaptiveActivation+"%";$("immuneOnset").textContent=r.estimatedOnsetHours+" h";
 $("immuneEntryBar").style.width=r.entryPressure+"%";$("immuneInnateBar").style.width=r.innateActivation+"%";$("immuneAdaptiveBar").style.width=r.adaptiveActivation+"%";
 $("immuneResult").textContent=r.interpretation;$("immuneDetail").textContent="Combined illustrative response index: "+r.responseBalance+"%. "+r.note;};
 ["immuneLoad","immuneBarrier","immuneMemory"].forEach(id=>$(id)?.addEventListener("input",render));render();
 const showStage=i=>{const s=getImmuneResponseStage(i);if(!s)return;document.querySelectorAll("[data-immune-stage]").forEach((b,n)=>{b.classList.toggle("active",n===i);b.setAttribute("aria-pressed",String(n===i));});$("immuneStageTitle").textContent=s.title;$("immuneStageTime").textContent=s.time;$("immuneStageDetail").textContent=s.detail;$("immuneStageScene").dataset.stage=String(i);};
 document.querySelectorAll("[data-immune-stage]").forEach(b=>b.addEventListener("click",()=>showStage(Number(b.dataset.immuneStage))));showStage(0);
})();
