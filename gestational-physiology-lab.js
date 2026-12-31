import {calculateGestation} from "./gestational-physiology-engine.js";
(()=>{
 const $=id=>document.getElementById(id),fmt=n=>Number(n).toFixed(0);
 const bar=(id,value)=>$(id).style.width=Math.max(0,Math.min(100,Number(value)))+"%";
 function render(){
  const r=calculateGestation(Number($("gestationWeek").value));
  $("gestationWeekValue").textContent=r.week+" weeks";
  $("gestationProgress").style.width=((r.week-4)/36*100)+"%";
  $("gestationTrimester").textContent=r.trimester+" trimester";
  $("gestationStage").textContent=r.stage;
  $("gestationPlacenta").textContent=r.placentalState;
  $("gestationFetalTitle").textContent=r.title;
  $("gestationFetalDetail").textContent=r.detail;
  $("gestationMilestone").textContent=r.milestone;
  [["Hcg",r.hcg],["Prog",r.progesterone],["Hpl",r.hpl],["Est",r.estrogen]].forEach(([key,val])=>{bar("gestation"+key+"Bar",val);$("gestation"+key).textContent=fmt(val)+"/100";});
  [["Volume",r.bloodVolume],["CO",r.cardiacOutput],["HR",r.heartRate],["GFR",r.gfr]].forEach(([key,val])=>{bar("gestation"+key+"Bar",val/50*100);$("gestation"+key).textContent="+"+fmt(val)+(key==="HR"?" bpm":"%");});
  $("gestationMaternalTitle").textContent=r.week<12?"Early circulatory adaptation":r.week<28?"Expanding maternal circulation":"High-demand late gestation";
  $("gestationMaternalDetail").textContent="Illustrative change from a non-pregnant baseline: blood volume, cardiac output and GFR rise; systemic vascular resistance generally falls, while resting heart rate increases.";
  $("gestationInsight").textContent=r.insight;
 }
 $("gestationWeek").addEventListener("input",render);
 $("gestationReset").addEventListener("click",()=>{$("gestationWeek").value="20";render();});
 render();
})();
