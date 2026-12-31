import {interpretCodingVariant} from "./variant-interpretation-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const ids=["variantDNA","variantKind","variantPosition","variantBase","variantLength","variantRun","variantConsequence"];
 if(!ids.every(id=>$(id)))return;
 const render=()=>{try{
  const r=interpretCodingVariant($("variantDNA").value,{kind:$("variantKind").value,position:+$("variantPosition").value,base:$("variantBase").value,length:+$("variantLength").value});
  $("variantDNA").setAttribute("aria-invalid","false");
  $("variantConsequence").textContent=r.consequence;
  $("variantCodons").textContent=(r.originalCodon||"—")+" ("+r.originalAA+") → "+(r.alteredCodon||"—")+" ("+r.alteredAA+")";
  $("variantFrame").textContent=r.readingFrameChanged?"Reading frame shifted":"Reading frame preserved";
  $("variantProteinLength").textContent=r.proteinLength.reference+" → "+r.proteinLength.alternate+" amino acids";
  $("variantDetails").textContent=r.changedCodons.length?r.changedCodons.map(x=>"Codon "+x.index+": "+x.reference+" → "+x.alternate+" ("+x.referenceAA+" → "+x.alternateAA+")").join(" · "):"No translated codon difference detected.";
 }catch(e){$("variantDNA").setAttribute("aria-invalid","true");$("variantConsequence").textContent=e.message;$("variantCodons").textContent="—";$("variantDetails").textContent="Check the sequence and variant position.";}};
 $("variantRun").addEventListener("click",render);
 $("variantKind").addEventListener("change",()=>{$("variantBase").disabled=$("variantKind").value==="deletion";$("variantLength").disabled=$("variantKind").value==="substitution";render();});
 $("variantLength").addEventListener("change",render);$("variantDNA").addEventListener("change",render);$("variantPosition").addEventListener("change",render);$("variantBase").addEventListener("change",render);
 $("variantLength").disabled=$("variantKind").value==="substitution";render();
})();
