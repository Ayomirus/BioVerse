/* BioVerse 12.0 — qualitative cell-cycle checkpoint teaching model */
(() => {
  "use strict";
  const $=id=>document.getElementById(id);
  const inputs=["cycleNutrients","cycleGrowth","cycleDamage","cycleReplication","cycleSpindle"];
  const update=()=>{
    const nutrients=+$("cycleNutrients").value,growth=+$("cycleGrowth").value,damage=+$("cycleDamage").value;
    const replicated=$("cycleReplication").checked,attached=$("cycleSpindle").checked;
    $("cycleNutrientsValue").textContent=nutrients+"%";$("cycleGrowthValue").textContent=growth+"%";$("cycleDamageValue").textContent=damage+"%";
    const g1=nutrients>=35&&growth>=35&&damage<55;
    const g2=replicated&&damage<55;
    const m=attached&&g2;
    const set=(id,ok,wait=false)=>{$(id).textContent=ok?"PASS":wait?"WAIT":"HOLD";$(id).className=ok?"checkpoint-pass":"checkpoint-hold";};
    set("g1Gate",g1);set("g2Gate",g2);set("mGate",m,false);
    $("g1Reason").textContent=damage>=55?"DNA damage activates a pause response.":nutrients<35?"Nutrients are insufficient in this simplified model.":growth<35?"Growth-factor signalling is too low.":"Growth conditions support progression.";
    $("g2Reason").textContent=!replicated?"DNA replication is not complete.":damage>=55?"DNA damage must be repaired before mitosis.":"Replication is complete and damage is below the model threshold.";
    $("mReason").textContent=!g2?"The G2/M gate has not passed.":!attached?"Unattached kinetochores keep the spindle checkpoint active.":"The model's chromosome-attachment condition is satisfied.";
    $("cycleDecision").textContent=!g1?"G1 checkpoint: progression is paused.":!g2?"G2 checkpoint: do not enter mitosis yet.":!m?"Spindle checkpoint: sister chromatids must remain together.":"All three modelled gates are satisfied; mitotic progression is permitted.";
    $("cycleExplanation").textContent=!g1?"The cell integrates growth-factor signalling, nutrient/energy status and DNA-damage information. Cyclin–CDK activity is restrained when conditions are unsuitable.":!g2?"The G2/M control prevents entry into mitosis when replication is incomplete or DNA damage remains. DNA-damage signalling can inhibit CDKs through regulators such as p53 and p21.":!m?"The spindle-assembly checkpoint monitors kinetochore attachment and tension. Unattached kinetochores sustain inhibitory signalling that restrains APC/C–Cdc20 and separase activation.":"This is a simplified pass condition. In cells, cyclin–CDK activity and checkpoint pathways coordinate progression; passing a checkpoint is not a guarantee of successful division.";
  };
  inputs.forEach(id=>$(id).addEventListener(id.startsWith("cycle")&&["cycleReplication","cycleSpindle"].includes(id)?"change":"input",update));
  $("cycleReset").addEventListener("click",()=>{$("cycleNutrients").value=80;$("cycleGrowth").value=80;$("cycleDamage").value=0;$("cycleReplication").checked=true;$("cycleSpindle").checked=false;update();});
  update();
})();