/* BioVerse Genetics 3.3 — gene regulation experiment */
import {geneExpression} from "./gene-regulation-engine.js";
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const controls=["Activator","Chromatin","Methylation","Repressor"];
 if(!$( "geneActivator"))return;
 const render=()=>{
  const values={activator:Number($("geneActivator").value),chromatin:Number($("geneChromatin").value),methylation:Number($("geneMethylation").value),repressor:Number($("geneRepressor").value)};
  const r=geneExpression(values);
  controls.forEach(name=>{$("gene"+name+"Value").textContent=values[name]+"%";});
  $("geneExpressionValue").textContent=Math.round(r.expression)+"%";
  $("geneExpressionBar").style.width=r.expression+"%";
  $("geneExpressionState").textContent=r.state;
  $("geneAccessibility").textContent=Math.round(r.accessibility)+"%";
  $("geneExplanation").textContent=r.factors.join("; ")+".";
  $("geneMolecule").style.opacity=String(.25+r.expression/135);
  $("geneMolecule").style.transform="scaleY("+(.55+r.expression/220)+")";
 };
 controls.forEach(name=>$("gene"+name).addEventListener("input",render));
 $("geneRegulationReset").addEventListener("click",()=>{[["geneActivator",50],["geneChromatin",70],["geneMethylation",20],["geneRepressor",20]].forEach(([id,v])=>$(id).value=v);render();});
 render();
})();