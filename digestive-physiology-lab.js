import {calculateDigestion,calculateHepaticMetabolism} from "./digestive-physiology-engine.js";
(()=>{
 const $=id=>document.getElementById(id),set=(id,v)=>{$(id).textContent=v;};
 const digestionInputs=["digestCarbs","digestProtein","digestFat","digestPancreas","digestBile","digestTransit"];
 const liverInputs=["liverInsulin","liverGlucagon","liverGlycogen","liverSubstrate"];
 function renderDigestion(){
  const [carbs,protein,fat,pancreas,bile,transit]=digestionInputs.map(id=>Number($(id).value));
  const r=calculateDigestion({carbs,protein,fat,pancreas,bile,transit});
  set("digestCarbsValue",carbs+" g");set("digestProteinValue",protein+" g");set("digestFatValue",fat+" g");
  set("digestPancreasValue",pancreas+"%");set("digestBileValue",bile+"%");set("digestTransitValue",transit+"%");
  set("digestAbsCarbs",r.absorbedCarbs+" g");set("digestAbsProtein",r.absorbedProtein+" g");set("digestAbsFat",r.absorbedFat+" g");
  set("digestRemainCarbs",r.remainingCarbs+" g");set("digestRemainProtein",r.remainingProtein+" g");set("digestRemainFat",r.remainingFat+" g");
  set("digestPortalGlucose",r.portalGlucose+" g eq.");set("digestFatEfficiency",r.fatEfficiency+"%");set("digestLimitation",r.limitation);set("digestInsight",r.insight);
 }
 function renderLiver(){
  const [insulin,glucagon,glycogen,substrate]=liverInputs.map(id=>Number($(id).value));
  const r=calculateHepaticMetabolism({insulin,glucagon,glycogen,substrate});
  set("liverInsulinValue",insulin+"%");set("liverGlucagonValue",glucagon+"%");set("liverGlycogenValue",glycogen+"%");set("liverSubstrateValue",substrate+"%");
  set("liverGlycogenesis",r.glycogenesis+"/100");set("liverGlycogenolysis",r.glycogenolysis+"/100");set("liverGluconeogenesis",r.gluconeogenesis+"/100");
  set("liverFatOxidation",r.fatOxidation+"/100");set("liverKetones",r.ketones+"/100");set("liverNetGlucose",r.netGlucose+"/100");
  set("liverDominant",r.dominant);set("liverMode",r.mode);set("liverReserve",r.reserve);set("liverInsight",r.insight);
 }
 digestionInputs.forEach(id=>$(id).addEventListener("input",renderDigestion));
 liverInputs.forEach(id=>$(id).addEventListener("input",renderLiver));
 $("digestReset").addEventListener("click",()=>{[60,30,25,100,100,100].forEach((v,i)=>$(digestionInputs[i]).value=v);renderDigestion();});
 $("liverReset").addEventListener("click",()=>{[70,30,65,60].forEach((v,i)=>$(liverInputs[i]).value=v);renderLiver();});
 renderDigestion();renderLiver();
})();
