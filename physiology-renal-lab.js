import {calculateRenalHandling} from "./physiology-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const ids=["renalGFR","renalPlasma","renalSolute","renalSecretion","renalWater","renalADH"];
 function render(){
  const r=calculateRenalHandling({
   gfr:+$("renalGFR").value,plasmaConcentration:+$("renalPlasma").value,
   soluteReabsorption:+$("renalSolute").value,tubularSecretion:+$("renalSecretion").value,
   waterReabsorption:+$("renalWater").value,adhEffect:+$("renalADH").value
  });
  $("renalGFRValue").textContent=r.gfr+" mL/min";
  $("renalPlasmaValue").textContent=r.plasmaConcentration+" mg/dL";
  $("renalSoluteValue").textContent=r.soluteReabsorption.toFixed(1)+"%";
  $("renalSecretionValue").textContent=r.tubularSecretion.toFixed(1)+" mg/min";
  $("renalWaterValue").textContent=r.waterReabsorption.toFixed(2)+"%";
  $("renalADHValue").textContent=r.adhEffect+"%";
  $("renalFilteredLoad").textContent=r.filteredLoad.toFixed(2)+" mg/min";
  $("renalReabsorbed").textContent=r.reabsorbedLoad.toFixed(2)+" mg/min";
  $("renalSecreted").textContent=r.secretedLoad.toFixed(2)+" mg/min";
  $("renalExcretion").textContent=r.excretion.toFixed(2)+" mg/min";
  $("renalFractional").textContent=r.fractionalExcretion.toFixed(2)+"%";
  $("renalUrine").textContent=r.urineFlow.toFixed(2)+" L/day";
  $("renalFilteredWater").textContent=r.filteredWaterVolume.toFixed(1)+" L/day";
  $("renalReabsorbBar").style.width=r.soluteReabsorption+"%";
  $("renalWaterBar").style.width=r.waterReabsorption+"%";
  $("renalExcretionBar").style.width=Math.min(100,r.fractionalExcretion)+"%";
  $("renalReabsorbBarLabel").textContent=r.reabsorbedLoad.toFixed(1)+" mg/min reclaimed";
  $("renalWaterBarLabel").textContent=r.waterReabsorption.toFixed(2)+"% reabsorbed";
  $("renalInsight").textContent=r.tubularSecretion>0
   ?"Tubular secretion adds solute to the filtrate. Excretion can therefore exceed the filtered load for a secreted substance; the displayed fractional excretion may exceed 100%."
   :r.adhEffect>70
    ?"Higher ADH effect increases collecting-duct water conservation in this simplified model, reducing urine volume. Real concentration also requires the medullary osmotic gradient."
    :"Lower ADH effect reduces modelled water reabsorption and increases urine volume. Actual urine concentration also depends on the medullary osmotic gradient and tubular flow.";
 }
 ids.forEach(id=>$(id).addEventListener("input",render));
 render();
})();
