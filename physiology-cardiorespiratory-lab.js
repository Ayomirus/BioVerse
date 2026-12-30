import {calculateCardiacMechanics,calculatePulmonaryGasExchange} from "./physiology-cardiorespiratory-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const cardiacIds=["cvHR","cvEDV","cvContractility","cvAfterload","cvSVR","cvCompliance"];
 const respiratoryIds=["respTV","respRate","respDeadSpace","respFiO2","respAagradient","respHb","respPH","respTemp"];
 const value=(id)=>Number($(id).value);
 let linkedCardiacOutput=5.2;
 function renderCardiac(){
  const r=calculateCardiacMechanics({heartRate:value("cvHR"),endDiastolicVolume:value("cvEDV"),contractility:value("cvContractility"),afterload:value("cvAfterload"),vascularResistance:value("cvSVR"),arterialCompliance:value("cvCompliance")});
  const set=(id,v)=>$(id).textContent=v;
  set("cvHRValue",r.heartRate+" bpm");set("cvEDVValue",r.endDiastolicVolume+" mL");set("cvContractilityValue",r.contractility+"%");set("cvAfterloadValue",r.afterload+" mmHg");set("cvSVRValue",r.vascularResistance+" dyn·s·cm⁻⁵");set("cvComplianceValue",r.arterialCompliance.toFixed(1)+" mL/mmHg");
  set("cvESV",r.endSystolicVolume+" mL");set("cvSV",r.strokeVolume+" mL/beat");set("cvEF",r.ejectionFraction+"%");set("cvCO",r.cardiacOutput.toFixed(2)+" L/min");set("cvMAP",r.meanArterialPressure+" mmHg");set("cvBP",Math.round(r.systolicPressure)+"/"+Math.round(r.diastolicPressure)+" mmHg");set("cvPulsePressure",r.pulsePressure+" mmHg");
  set("cvCycle",r.cycleDuration.toFixed(2)+" s");set("cvSystole",r.systoleDuration.toFixed(2)+" s");set("cvDiastole",r.diastoleDuration.toFixed(2)+" s");set("cvInsight",r.insight);
  $("cvEjectionBar").style.width=Math.max(0,Math.min(100,r.ejectionFraction))+"%";
  linkedCardiacOutput=r.cardiacOutput;
  window.dispatchEvent(new CustomEvent("bioverse:cardiac-output",{detail:{cardiacOutput:linkedCardiacOutput}}));
 }
 function renderRespiratory(){
  const r=calculatePulmonaryGasExchange({tidalVolume:value("respTV"),respiratoryRate:value("respRate"),deadSpace:value("respDeadSpace"),fiO2:value("respFiO2"),aaGradient:value("respAagradient"),haemoglobin:value("respHb"),pH:value("respPH"),temperature:value("respTemp"),cardiacOutput:linkedCardiacOutput});
  const set=(id,v)=>$(id).textContent=v;
  set("respTVValue",r.tidalVolume+" mL");set("respRateValue",r.respiratoryRate+" /min");set("respDeadSpaceValue",r.deadSpace+" mL");set("respFiO2Value",r.fiO2+"%");set("respAagradientValue",r.aaGradient+" mmHg");set("respHbValue",r.haemoglobin+" g/dL");set("respPHValue",r.pH.toFixed(2));set("respTempValue",r.temperature.toFixed(1)+" °C");
  set("respVA",r.alveolarVentilation.toFixed(2)+" L/min");set("respPaCO2",r.paCO2+" mmHg");set("respPAO2",r.alveolarO2+" mmHg");set("respPaO2",r.arterialO2+" mmHg");set("respSat",r.saturation+"%");set("respP50",r.p50+" mmHg");set("respContent",r.oxygenContent.toFixed(2)+" mL O₂/dL");set("respDelivery",r.oxygenDelivery.toFixed(1)+" mL O₂/min");set("respLinkedCO",r.cardiacOutput.toFixed(2)+" L/min");
  $("respSatBar").style.width=Math.max(0,Math.min(100,r.saturation))+"%";set("respInsight",r.insight);
 }
 cardiacIds.forEach(id=>$(id).addEventListener("input",renderCardiac));
 respiratoryIds.forEach(id=>$(id).addEventListener("input",renderRespiratory));
 window.addEventListener("bioverse:cardiac-output",e=>{if(Number.isFinite(e.detail?.cardiacOutput)){linkedCardiacOutput=e.detail.cardiacOutput;renderRespiratory();}});
 $("cvReset").addEventListener("click",()=>{const defaults={cvHR:72,cvEDV:120,cvContractility:60,cvAfterload:90,cvSVR:1200,cvCompliance:1.8};Object.entries(defaults).forEach(([id,v])=>$(id).value=v);renderCardiac();});
 $("respReset").addEventListener("click",()=>{const defaults={respTV:500,respRate:12,respDeadSpace:150,respFiO2:21,respAagradient:10,respHb:15,respPH:7.4,respTemp:37};Object.entries(defaults).forEach(([id,v])=>$(id).value=v);renderRespiratory();});
 renderCardiac();renderRespiratory();
})();
