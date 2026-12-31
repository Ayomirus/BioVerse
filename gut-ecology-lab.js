import {calculateBileAcidCycle,calculateMicrobialFermentation} from "./gut-ecology-engine.js";
const $=id=>document.getElementById(id);
const bile=["beSynthesis","beFat","beGallbladder","beIleum","beMicrobes"],micro=["mfFibre","mfStarch","mfProtein","mfTransit","mfCapacity"];
function update(){
 [...bile,...micro].forEach(id=>{const e=$(id),o=$(id+"Value");if(e&&o)o.textContent=e.value+"%";});
 const b=calculateBileAcidCycle({synthesis:+$("beSynthesis").value,mealFat:+$("beFat").value,gallbladder:+$("beGallbladder").value,ilealTransport:+$("beIleum").value,microbialConversion:+$("beMicrobes").value});
 [["release","beRelease"],["reabsorbed","beReabsorbed"],["portal","bePortal"],["secondary","beSecondary"],["fecal","beFecal"],["replacement","beReplacement"],["poolBalance","beBalance"],["synthesisDrive","beDrive"]].forEach(([k,id])=>$(id).textContent=b[k]+"%");$("beInsight").textContent=b.insight;
 const m=calculateMicrobialFermentation({fibre:+$("mfFibre").value,resistantStarch:+$("mfStarch").value,protein:+$("mfProtein").value,transit:+$("mfTransit").value,capacity:+$("mfCapacity").value});
 [["fermentable","mfFermentable"],["acetate","mfAcetate"],["propionate","mfPropionate"],["butyrate","mfButyrate"],["colonocyteFuel","mfFuel"],["gas","mfGas"],["proteinFermentation","mfProteinOut"],["acidification","mfAcid"]].forEach(([k,id])=>$(id).textContent=m[k]+"%");$("mfInsight").textContent=m.insight;
}
[...bile,...micro].forEach(id=>$(id)?.addEventListener("input",update));
[["beReset",bile,[55,65,75,85,45]],["mfReset",micro,[65,35,30,65,75]]].forEach(([button,ids,values])=>$(button)?.addEventListener("click",()=>{ids.forEach((id,i)=>$(id).value=values[i]);update();}));
update();
