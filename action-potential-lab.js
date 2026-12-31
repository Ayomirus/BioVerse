/* BioVerse Neuroscience 6.0 — dynamic membrane action-potential experiment. */
import {simulateActionPotential} from "./action-potential-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const ids=["apStimulus","apDuration","apVoltagePlot","apPeak","apState","apPhase","apChannels","apInsight"];
 if(!ids.every(id=>$(id)))return;
 const fmt=n=>(n>0?"+":"")+n.toFixed(1)+" mV";
 function render(){
  const r=simulateActionPotential({stimulus:+$("apStimulus").value,duration:+$("apDuration").value});
  $("apStimulusValue").textContent=$("apStimulus").value+" µA/cm²";
  $("apDurationValue").textContent=$("apDuration").value+" ms";
  $("apPeak").textContent=fmt(r.peak);
  $("apState").textContent=r.fired?"Action potential generated":"No action potential";
  $("apPhase").textContent=r.phase;
  const last=r.trace[r.trace.length-1];
  $("apChannels").textContent="Na⁺ activation m "+last.m+" · Na⁺ inactivation h "+last.h+" · K⁺ activation n "+last.n;
  $("apInsight").textContent=r.fired?"The stimulus recruited regenerative Na⁺ current. Na⁺ channels then inactivate while delayed K⁺ conductance drives repolarisation.":"The stimulus did not recruit enough regenerative inward Na⁺ current to generate a full spike. Increase the pulse amplitude or duration.";
  const W=620,H=190,left=36,right=12,top=12,bottom=25;
  const x=t=>left+t/35*(W-left-right),y=v=>top+(45-v)/140*(H-top-bottom);
  const d=r.trace.map((p,i)=>(i?"L":"M")+x(p.time).toFixed(1)+" "+y(p.voltage).toFixed(1)).join(" ");
  $("apVoltagePlot").innerHTML='<path d="M'+left+' '+y(0)+' H'+(W-right)+' M'+left+' '+y(-70)+' H'+(W-right)+'" stroke="#31465c" stroke-dasharray="3 4" fill="none"/><path d="'+d+'" fill="none" stroke="#70e0c7" stroke-width="2.5" stroke-linecap="round"/><text x="4" y="'+(y(0)-4)+'" fill="#8ca1b8" font-size="10">0</text><text x="2" y="'+(y(-70)-4)+'" fill="#8ca1b8" font-size="10">−70</text><text x="'+left+'" y="'+(H-5)+'" fill="#8ca1b8" font-size="10">0 ms</text><text x="'+(W-right-34)+'" y="'+(H-5)+'" fill="#8ca1b8" font-size="10">35 ms</text>';
 }
 ["apStimulus","apDuration"].forEach(id=>$(id).addEventListener("input",render));
 $("apReset").addEventListener("click",()=>{$("apStimulus").value=12;$("apDuration").value=1.2;render();});
 render();
})();
