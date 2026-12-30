import {calculateAcidBase} from "./physiology-acidbase-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const ids=["abSodium","abChloride","abBicarbonate","abCO2","abCompensation"];
 function render(){
  const r=calculateAcidBase({sodium:+$("abSodium").value,chloride:+$("abChloride").value,bicarbonate:+$("abBicarbonate").value,paCO2:+$("abCO2").value,compensation:$("abCompensation").value});
  $("abSodiumValue").textContent=r.sodium+" mmol/L";$("abChlorideValue").textContent=r.chloride+" mmol/L";
  $("abBicarbonateValue").textContent=r.bicarbonate+" mmol/L";$("abCO2Value").textContent=r.paCO2+" mmHg";
  $("abPH").textContent=r.pH.toFixed(3);$("abState").textContent=r.state;
  $("abPrimary").textContent=r.primary;$("abGap").textContent=r.anionGap.toFixed(1)+" mmol/L";
  $("abGapStatus").textContent=r.anionGapStatus;
  $("abExpected").textContent=r.expectedCompensation===null?"—":r.expectedCompensation.toFixed(1)+(r.primary.includes("Metabolic acidosis")?" mmHg":r.primary.includes("Metabolic alkalosis")?" mmHg":" mmol/L");
  $("abCompStatus").textContent=r.compensationStatus;
  $("abInsight").textContent=r.mixed?"Both respiratory and metabolic variables point in the same direction, suggesting a mixed primary disturbance in this simplified classification.":r.expectedCompensation===null?"Move bicarbonate and PaCO₂ independently to explore how the metabolic and respiratory components influence pH.":"Compare the measured value with the expected compensation. Compensation rules are approximations; a mismatch can indicate an additional primary process.";
  $("abPHTrack").style.width=Math.max(0,Math.min(100,(r.pH-6.8)/.8*100))+"%";
 }
 ids.forEach(id=>$(id).addEventListener("input",render));render();
})();
