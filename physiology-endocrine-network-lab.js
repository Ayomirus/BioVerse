import {calculateEndocrineNetwork} from "./physiology-endocrine-network-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const inputs=["enTRH","enPituitary","enThyroid","enIodine","enStress","enCircadian","enAdrenal","enCalcium","enCalciumIntake","enRenal"];
 const val=id=>Number($(id).value),fmt=(n,d=0)=>Number(n).toFixed(d);
 function render(){
  const r=calculateEndocrineNetwork({hypothalamicDrive:val("enTRH"),pituitaryResponsiveness:val("enPituitary"),thyroidCapacity:val("enThyroid"),iodineAvailability:val("enIodine"),stressLoad:val("enStress"),circadianPhase:val("enCircadian"),adrenalCapacity:val("enAdrenal"),calcium:val("enCalcium"),calciumIntake:val("enCalciumIntake"),renalConservation:val("enRenal")});
  const pairs=[["enTRHValue",fmt(val("enTRH"))+"%"],["enPituitaryValue",fmt(val("enPituitary"))+"%"],["enThyroidValue",fmt(val("enThyroid"))+"%"],["enIodineValue",fmt(val("enIodine"))+"%"],["enStressValue",fmt(val("enStress"))+"%"],["enCircadianValue",fmt(val("enCircadian"))+"%"],["enAdrenalValue",fmt(val("enAdrenal"))+"%"],["enCalciumValue",fmt(val("enCalcium"),2)+" mmol/L"],["enCalciumIntakeValue",fmt(val("enCalciumIntake"))+"%"],["enRenalValue",fmt(val("enRenal"))+"%"],["enTSH",fmt(r.tsh)+" index"],["enThyroidOutput",fmt(r.thyroidOutput)+" index"],["enCRH",fmt(r.crh)+" index"],["enACTH",fmt(r.acth)+" index"],["enCortisol",fmt(r.cortisol)+" index"],["enPTH",fmt(r.pth)+" index"],["enCalcitonin",fmt(r.calcitonin)+" index"],["enRenalCalcium",fmt(r.renalCa)+" index"],["enAbsorbedCalcium",fmt(r.intestinalCa)+" index"],["enCalciumBalance",(r.calciumBalance>0?"+":"")+fmt(r.calciumBalance,2)+" index"]];
  pairs.forEach(([id,v])=>$(id).textContent=v);\n  window.dispatchEvent(new CustomEvent("bioverse:endocrine-signals",{detail:{cortisolSignal:r.cortisol,thyroidSignal:r.thyroidOutput}}));
  $("enThyroidInsight").textContent=r.thyroidResponse;$("enHPAInsight").textContent=r.hpaResponse;$("enCalciumInsight").textContent=r.calciumResponse;
  $("enThyroidFeedbackBar").style.width=Math.min(100,r.thyroidFeedback)+"%";
  $("enHPAFeedbackBar").style.width=Math.min(100,r.hpaFeedback)+"%";
  $("enCalciumBar").style.width=Math.min(100,Math.max(0,r.calcium/3.2*100))+"%";
 }
 inputs.forEach(id=>$(id).addEventListener("input",render));
 $("enReset").addEventListener("click",()=>{const d={enTRH:60,enPituitary:100,enThyroid:100,enIodine:100,enStress:25,enCircadian:50,enAdrenal:100,enCalcium:2.4,enCalciumIntake:60,enRenal:60};Object.entries(d).forEach(([id,v])=>$(id).value=v);render();});
 render();
})();
