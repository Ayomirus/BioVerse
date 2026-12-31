import {calculateGastricSecretion,calculatePancreaticMotility,calculateGutHormones,calculateFedFastIntegration} from "./gastrointestinal-physiology-engine.js";
const $=id=>document.getElementById(id);
const ranges=["giMeal","giGastrin","giHistamine","giACh","giSoma","giBuffer","pmAcid","pmSecretin","pmCCK","pmVagal","pmTransit","pmFibre","ghFat","ghProtein","ghCarbs","ghAcid","ghGlucose","ffHours","ffCarbs","ffInsulin","ffGlucagon","ffRenal","ffGlycogen","ffSCFA"];
function update(){
 ranges.forEach(id=>{const e=$(id),o=$(id+"Value");if(e&&o)o.textContent=id==="ffHours"?e.value+" h":e.value+"%";});
 const g=calculateGastricSecretion({meal:+$("giMeal").value,gastrin:+$("giGastrin").value,histamine:+$("giHistamine").value,acetylcholine:+$("giACh").value,somatostatin:+$("giSoma").value,buffer:+$("giBuffer").value});
 [["acid","giAcidOut"],["effective","giEffective"],["ph","giPH"],["stimulation","giStim"],["inhibition","giInhibit"]].forEach(([k,id])=>$(id).textContent=g[k]+(k==="ph"?"":"%"));$("giInsight").textContent=g.insight;
 const p=calculatePancreaticMotility({acidLoad:+$("pmAcid").value,secretin:+$("pmSecretin").value,cck:+$("pmCCK").value,vagal:+$("pmVagal").value,transit:+$("pmTransit").value,fibre:+$("pmFibre").value});
 [["bicarbonate","pmBicarbOut"],["enzymes","pmEnzymeOut"],["neutralisation","pmNeutral"],["emptying","pmEmptyingOut"],["motility","pmMotilityOut"],["residence","pmResidence"],["enzymeDelivery","pmDelivery"]].forEach(([k,id])=>$(id).textContent=p[k]+"%");$("pmInsight").textContent=p.insight;
 const h=calculateGutHormones({fat:+$("ghFat").value,protein:+$("ghProtein").value,carbs:+$("ghCarbs").value,duodenalAcid:+$("ghAcid").value,glucose:+$("ghGlucose").value});
 [["gastrin","ghGastrinOut"],["secretin","ghSecretinOut"],["cck","ghCCKOut"],["gip","ghGIPOut"],["glp1","ghGLP1Out"],["insulinSupport","ghInsulin"],["gastricBrake","ghBrake"]].forEach(([k,id])=>$(id).textContent=h[k]+"%");$("ghInsight").textContent=h.insight;
 const f=calculateFedFastIntegration({hours:+$("ffHours").value,carbs:+$("ffCarbs").value,insulin:+$("ffInsulin").value,glucagon:+$("ffGlucagon").value,renalContribution:+$("ffRenal").value,glycogen:+$("ffGlycogen").value,scfa:+$("ffSCFA").value});
 [["state","ffState"],["glycogenesis","ffGlycogenesis"],["glycogenolysis","ffGlycogenolysis"],["hepaticGNG","ffHepatic"],["renalGNG","ffRenalOut"],["ketones","ffKetones"],["lipolysis","ffLipolysis"],["colonFuel","ffColon"],["glucoseSupport","ffGlucose"]].forEach(([k,id])=>$(id).textContent=typeof f[k]==="number"?f[k]+"%":f[k]);$("ffInsight").textContent=f.insight;
}
ranges.forEach(id=>$(id)?.addEventListener("input",update));
[["giReset",["giMeal","giGastrin","giHistamine","giACh","giSoma","giBuffer"],[65,65,70,60,35,60]],["pmReset",["pmAcid","pmSecretin","pmCCK","pmVagal","pmTransit","pmFibre"],[70,70,70,45,60,50]],["ghReset",["ghFat","ghProtein","ghCarbs","ghAcid","ghGlucose"],[65,50,60,65,65]],["ffReset",["ffHours","ffCarbs","ffInsulin","ffGlucagon","ffRenal","ffGlycogen","ffSCFA"],[2,65,75,30,20,70,55]]].forEach(([button,ids,values])=>$(button)?.addEventListener("click",()=>{ids.forEach((id,i)=>$(id).value=values[i]);update();}));
update();
