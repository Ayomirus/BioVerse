import {calculateGlucoseHomeostasis} from "./physiology-endocrine-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const ids=["endoGlucose","endoBeta","endoSensitivity","endoGlucagon","endoExercise","endoCarbs"];
 let endocrineSignals={cortisolSignal:23.6,thyroidSignal:68.4};\n const read=id=>Number($(id).value);
 const fmt=(n,d=1)=>Number(n).toFixed(d);
 function render(){
  const r=calculateGlucoseHomeostasis({glucose:read("endoGlucose"),betaCellFunction:read("endoBeta"),insulinSensitivity:read("endoSensitivity"),glucagon:read("endoGlucagon"),exercise:read("endoExercise"),carbohydrateLoad:read("endoCarbs"),...endocrineSignals});
  const set=(id,v)=>{$(id).textContent=v;};
  set("endoGlucoseValue",fmt(r.glucose,1)+" mmol/L");set("endoBetaValue",r.betaCellFunction+"%");set("endoSensitivityValue",r.insulinSensitivity+"%");set("endoGlucagonValue",r.glucagon+"%");set("endoExerciseValue",r.exercise+"%");set("endoCarbsValue",r.carbohydrateLoad+"%");
  set("endoInsulin",fmt(r.insulin,2)+" a.u.");set("endoHepatic",fmt(r.hepaticOutput,3)+" flux units/h");set("endoUptake",fmt(r.peripheralUptake,3)+" flux units/h");set("endoMeal",fmt(r.mealAppearance,3)+" flux units/h");set("endoNet", (r.netFlux>0?"+":"")+fmt(r.netFlux,3)+" flux units/h");set("endoNext",fmt(r.glucose30,2)+" mmol/L");set("endoInsight",r.interpretation);\n  set("endoNetworkState","Linked cortisol "+fmt(r.cortisolSignal,1)+" · thyroid "+fmt(r.thyroidSignal,1)+" (indices)");
  const magnitude=Math.min(100,Math.abs(r.netFlux)*100);
  $("endoBalanceBar").style.width=magnitude+"%";
  $("endoBalanceBar").style.transform=r.netFlux<0?"scaleX(-1)":"none";
  $("endoBalanceState").textContent=r.netFlux>.03?"Net glucose appearance":r.netFlux<-.03?"Net glucose utilisation":"Near balance";
 }
 ids.forEach(id=>$(id).addEventListener("input",render));
 $("endoReset").addEventListener("click",()=>{const d={endoGlucose:5.2,endoBeta:100,endoSensitivity:100,endoGlucagon:50,endoExercise:20,endoCarbs:0};Object.entries(d).forEach(([id,v])=>$(id).value=v);render();});
 render();
})();
