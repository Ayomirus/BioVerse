/** BioVerse Evolution 4.5 — reproductive isolation teaching calculator.
 * Sequential encounter/fertilisation/survival/fertility gates; not a speciation test. */
const clamp=(v,d=1)=>Math.max(0,Math.min(1,Number.isFinite(Number(v))?Number(v):d));
export function simulateReproductiveIsolation(options={}){
 const migration=clamp(options.baselineContact,.5),temporal=clamp(options.temporalCompatibility,1),habitat=clamp(options.habitatOverlap,1),behaviour=clamp(options.behaviouralCompatibility,1),mechanical=clamp(options.mechanicalCompatibility,1),gametic=clamp(options.gameticCompatibility,1),hybridSurvival=clamp(options.hybridSurvival,1),hybridFertility=clamp(options.hybridFertility,1);
 const prezygotic=temporal*habitat*behaviour*mechanical*gametic;
 const postzygotic=hybridSurvival*hybridFertility;
 const effectiveGeneFlow=migration*prezygotic*postzygotic;
 const barriers=[
  {name:"Temporal isolation",stage:"Prezygotic",pass:temporal},
  {name:"Habitat isolation",stage:"Prezygotic",pass:habitat},
  {name:"Behavioural isolation",stage:"Prezygotic",pass:behaviour},
  {name:"Mechanical isolation",stage:"Prezygotic",pass:mechanical},
  {name:"Gametic isolation",stage:"Prezygotic",pass:gametic},
  {name:"Hybrid survival",stage:"Postzygotic",pass:hybridSurvival},
  {name:"Hybrid fertility",stage:"Postzygotic",pass:hybridFertility}
 ];
 return {baselineContact:migration,prezygoticCompatibility:prezygotic,postzygoticCompatibility:postzygotic,effectiveGeneFlow,barriers,note:"This calculator treats each supplied value as a conditional pass-through fraction and multiplies sequential gates. It illustrates how barriers can reduce gene flow; it does not estimate real mating rates, hybrid fitness, population divergence or the completion of speciation. Reproductive isolation is often partial, asymmetric, context-dependent and genetically complex."};
}
