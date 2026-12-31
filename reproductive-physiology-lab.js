import {calculateHPGAxis,calculateOvarianCycle} from "./reproductive-physiology-engine.js";
(()=>{
 const $=id=>document.getElementById(id),fmt=(n)=>Number(n).toFixed(1);
 const axisIds=["reproGnRH","reproPituitary","reproGonad","reproInhibin"];
 function renderAxis(){
  const v=id=>Number($(id).value),r=calculateHPGAxis({gnrhDrive:v("reproGnRH"),pituitaryResponsiveness:v("reproPituitary"),gonadalCapacity:v("reproGonad"),inhibinFeedback:v("reproInhibin")});
  [["reproGnRHValue",v("reproGnRH")+"%"],["reproPituitaryValue",v("reproPituitary")+"%"],["reproGonadValue",v("reproGonad")+"%"],["reproInhibinValue",v("reproInhibin")+"%"],["reproLH",fmt(r.lh)+" index"],["reproFSH",fmt(r.fsh)+" index"],["reproE2",fmt(r.estradiol)+" index"],["reproP4",fmt(r.progesterone)+" index"],["reproT",fmt(r.testosterone)+" index"],["reproInhibinOut",fmt(r.inhibin)+" index"],["reproDrive",fmt(r.netDrive)+" index"]].forEach(([id,value])=>$(id).textContent=value);
  $("reproAxisInsight").textContent=r.interpretation;
 }
 axisIds.forEach(id=>$(id).addEventListener("input",renderAxis));
 $("reproReset").addEventListener("click",()=>{[65,100,100,60].forEach((v,i)=>$(axisIds[i]).value=v);renderAxis();});
 const cycleInputs=["cycleDay","cycleLength"];
 function renderCycle(){
  const length=Number($("cycleLength").value);$("cycleDay").max=String(length);
  if(Number($("cycleDay").value)>length)$("cycleDay").value=String(length);
  const r=calculateOvarianCycle({day:Number($("cycleDay").value),cycleLength:length});
  [["cycleDayValue",r.day],["cycleLengthValue",length+" days"],["cyclePhase",r.phase],["cycleOvulation","Day "+r.ovulationDay],["cycleStructure",r.phase==="Luteal"?r.corpusLuteum:r.follicle],["cycleFSH",fmt(r.fsh)+" index"],["cycleLH",fmt(r.lh)+" index"],["cycleE2",fmt(r.estradiol)+" index"],["cycleP4",fmt(r.progesterone)+" index"],["cycleFollicle",r.follicle],["cycleSurge",r.lhSurge?"LH surge represented":"No surge represented"],["cycleLuteum",r.corpusLuteum],["cycleEndometrium",r.endometrium],["cycleState",r.state],["cycleInsight",r.insight]].forEach(([id,value])=>$(id).textContent=value);
 }
 cycleInputs.forEach(id=>$(id).addEventListener("input",renderCycle));
 $("reproCycleReset").addEventListener("click",()=>{$("cycleDay").value="1";$("cycleLength").value="28";renderCycle();});
 renderAxis();renderCycle();
})();
