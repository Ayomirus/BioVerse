import {simulateHorizontalGeneTransfer,getHorizontalTransferRoute} from "./microbiology-engine.js";
(()=>{
 "use strict";const $=id=>document.getElementById(id);
 const render=()=>{const r=simulateHorizontalGeneTransfer({donorPrevalence:+$("hgtDonors").value,environmentalDNA:+$("hgtDNA").value,phageTransferOpportunity:+$("hgtPhage").value,recipientPopulation:+$("hgtRecipients").value});
 $("hgtDonorsValue").textContent=r.donorPrevalence+"%";$("hgtDNAValue").textContent=r.environmentalDNA+"%";$("hgtPhageValue").textContent=r.phageTransferOpportunity+"%";$("hgtRecipientsValue").textContent=r.recipientPopulation.toLocaleString();
 $("hgtConjugation").textContent=r.routeProbabilities.conjugation+"%";$("hgtTransformation").textContent=r.routeProbabilities.transformation+"%";$("hgtTransduction").textContent=r.routeProbabilities.transduction+"%";$("hgtCombined").textContent=r.combinedTransferFraction+"%";$("hgtGained").textContent=r.illustrativeRecipientsGainingTrait.toLocaleString();
 $("hgtConjugationBar").style.width=r.routeShare.conjugation+"%";$("hgtTransformationBar").style.width=r.routeShare.transformation+"%";$("hgtTransductionBar").style.width=r.routeShare.transduction+"%";
 $("hgtResult").textContent=r.interpretation;$("hgtDetail").textContent=r.note;};
 ["hgtDonors","hgtDNA","hgtPhage","hgtRecipients"].forEach(id=>$(id)?.addEventListener("input",render));render();
 const stage=i=>{const r=getHorizontalTransferRoute(i);if(!r)return;document.querySelectorAll("[data-hgt-route]").forEach((b,n)=>{b.classList.toggle("active",n===i);b.setAttribute("aria-pressed",String(n===i));});$("hgtRouteTitle").textContent=r.title;$("hgtRouteDetail").textContent=r.detail;$("hgtRouteScene").dataset.route=r.id;};
 document.querySelectorAll("[data-hgt-route]").forEach(b=>b.addEventListener("click",()=>stage(Number(b.dataset.hgtRoute))));stage(0);
})();
