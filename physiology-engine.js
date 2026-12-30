/* BioVerse 6.1 — integrated physiology teaching calculations.
   Outputs are illustrative model estimates, not clinical predictions. */
const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));
const fixed=(value,digits=0)=>Number(value).toFixed(digits);

export function calculatePhysiology(input={}) {
  const activity=clamp(Number(input.activity??0),0,100)/100;
  const hydration=clamp(Number(input.hydration??80),20,100)/100;
  const heat=clamp(Number(input.heat??25),0,100)/100;
  const glucose=clamp(Number(input.glucose??5.2),2.5,12);
  const heartRate=Math.round(68+82*activity+Math.max(0,.75-hydration)*24+18*heat);
  const strokeVolume=clamp(72+18*activity-22*(1-hydration)-8*heat,42,105);
  const cardiacOutput=heartRate*strokeVolume/1000;
  const minuteVentilation=clamp(7.2+52*activity+8*heat,6,75);
  const oxygenDemand=clamp(250+2350*activity+230*heat,220,3000);
  const sweatRate=clamp(.08+1.25*activity*heat+.55*heat,.05,2.2);
  const adhResponse=clamp(18+(1-hydration)*78+heat*13,10,100);
  const renalPerfusion=clamp(100-(1-hydration)*36-activity*7,45,105);
  const insulinResponse=clamp((glucose-3.5)*16+4,0,100);
  const glucagonResponse=clamp((6-glucose)*17+5,0,100);
  const coreTemperature=37+.25*activity+.42*heat-.12*(hydration-.7);
  const notes=[];
  if(activity>.55)notes.push("Working muscles raise ATP demand. Sympathetic drive increases heart rate and contractility, while ventilation rises to support gas exchange and CO₂ removal.");
  else notes.push("At rest or during light activity, cardiac output and ventilation are near baseline. Tissues continue to extract oxygen and produce carbon dioxide.");
  if(hydration<.5)notes.push("Reduced hydration lowers effective circulating volume. ADH release and renal water conservation increase; a lower stroke volume can provoke compensatory tachycardia.");
  else if(hydration>.8)notes.push("Hydration is relatively adequate, supporting circulating volume. The kidneys can excrete excess water as needed rather than conserving it strongly.");
  if(heat>.55)notes.push("Heat promotes skin vasodilation and sweating. Evaporation removes heat, while fluid loss can challenge blood volume if water is not replaced.");
  if(glucose<4)notes.push("Low blood glucose favours glucagon signalling, promoting hepatic glycogen breakdown and glucose production.");
  else if(glucose>7)notes.push("Elevated blood glucose favours insulin secretion, promoting glucose uptake and storage in responsive tissues.");
  else notes.push("Glucose is within the usual fasting reference interval for many adults; insulin and glucagon still adjust continuously.");
  const homeostasisIndex=clamp(100-Math.abs(coreTemperature-37)*25-Math.max(0,60-renalPerfusion)*.45-Math.max(0,65-hydration*100)*.22,35,100);
  return Object.freeze({
    heartRate,strokeVolume,cardiacOutput,minuteVentilation,oxygenDemand,sweatRate,
    adhResponse,renalPerfusion,insulinResponse,glucagonResponse,coreTemperature,
    homeostasisIndex,narrative:notes.join(" "),
    labels:Object.freeze({
      adh:adhResponse>=65?"High":"Moderate / low",
      insulin:insulinResponse>45?"Increased":insulinResponse<10?"Low":"Basal",
      glucagon:glucagonResponse>45?"Increased":glucagonResponse<10?"Low":"Basal"
    })
  });
}

/** Physiology 6.3 — simplified renal filtration and tubular handling calculator. */
export function calculateRenalHandling({gfr=120,plasmaConcentration=100,soluteReabsorption=99,waterReabsorption=99,adhEffect=70}={}){
 const clamp=(v,a,b,d)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const filtration=clamp(gfr,10,180,120),concentration=clamp(plasmaConcentration,0,500,100),soluteFraction=clamp(soluteReabsorption,0,100,99)/100,waterFraction=clamp(waterReabsorption,0,100,99)/100,adh=clamp(adhEffect,0,100,70)/100;
 const filteredLoad=filtration*concentration/100,excretion=filteredLoad*(1-soluteFraction),fractionalExcretion=filteredLoad>0?excretion/filteredLoad*100:0;
 const baselineWaterFlow=filtration*1440/1000,adjustedWaterFraction=clamp(waterFraction+adh*.009,0,.999,waterFraction),urineFlow=baselineWaterFlow*(1-adjustedWaterFraction);
 const plasmaWaterVolume=filtration*1440/1000;
 return {gfr:filtration,plasmaConcentration:concentration,soluteReabsorption:soluteFraction*100,waterReabsorption:adjustedWaterFraction*100,adhEffect:adh*100,filteredLoad:+filteredLoad.toFixed(2),excretion:+excretion.toFixed(2),fractionalExcretion:+fractionalExcretion.toFixed(2),urineFlow:+urineFlow.toFixed(2),filteredWaterVolume:+plasmaWaterVolume.toFixed(1),note:"Simplified renal handling model. Filtered load equals GFR × plasma concentration; excretion is filtered load minus modelled tubular reabsorption. Water handling is an illustrative independent fraction with an ADH-associated adjustment. Real nephron physiology includes segment-specific transport, secretion, countercurrent multiplication, medullary gradients, hormonal interactions and autoregulation. This is not a kidney-function test or clinical estimate."};
}
