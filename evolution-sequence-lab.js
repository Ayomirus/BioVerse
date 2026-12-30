import {simulateSequenceDivergence} from "./evolution-sequence-engine.js";
(()=>{
 const $=id=>document.getElementById(id),ids=["evoSeqSites","evoSeqRate","evoSeqTime","evoSeqSeed"];
 const render=()=>{
  const r=simulateSequenceDivergence({sites:+$("evoSeqSites").value,substitutionRate:+$("evoSeqRate").value/1000,time:+$("evoSeqTime").value,seed:+$("evoSeqSeed").value});
  $("evoSeqSitesValue").textContent=r.sites.toLocaleString();
  $("evoSeqRateValue").textContent=(r.rate*1000).toFixed(2);
  $("evoSeqTimeValue").textContent=r.time.toFixed(1);
  $("evoSeqObserved").textContent=(r.pDistance*100).toFixed(2)+"%";
  $("evoSeqCorrected").textContent=r.saturated?"Not estimable":r.correctedDistance.toFixed(4)+" substitutions/site";
  $("evoSeqCounts").textContent=r.differences+" differing sites · "+r.transitions+" transitions · "+r.transversions+" transversions";
  $("evoSeqAncestor").textContent=r.ancestor;
  $("evoSeqOne").textContent=r.sequenceOne;
  $("evoSeqTwo").textContent=r.sequenceTwo;
  $("evoSeqInsight").textContent=r.saturated?"Observed divergence is at or beyond the model's 75% saturation boundary. The correction cannot recover a finite distance.":r.pDistance>.5?"Multiple substitutions can occur at the same site, so observed differences underestimate the number of historical substitutions. The model-based correction adjusts for this under its restrictive assumptions.":"The observed mismatch fraction is a raw sequence distance. The JC69 correction estimates hidden substitutions under equal-rate, equal-frequency assumptions.";
  $("evoSeqChart").innerHTML=Array.from({length:20},(_,i)=>{const p=.75*(1-Math.exp(-8*r.rate*r.time*(i/19)/3));return '<rect x="'+(8+i*25.2)+'" y="'+(112-p*112)+'" width="16" height="'+(p*112)+'" rx="2" />';}).join("");
 };
 ids.forEach(id=>$(id).addEventListener("input",render));$("evoSeqSeed").addEventListener("change",render);render();
})();
