/** BioVerse Ecology 1.0 — simplified predator–prey and resource-limitation model. */
export function simulateEcosystem({initialPrey=80,initialPredators=18,resourceCapacity=140,predationPressure=55,steps=500}={}){
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const prey0=clamp(initialPrey,1,200,80),pred0=clamp(initialPredators,0,80,18),capacity=clamp(resourceCapacity,30,250,140),pressure=clamp(predationPressure,0,100,55),n=Math.round(clamp(steps,100,1000,500));
 let prey=prey0,predators=pred0;const dt=.02,preyGrowth=.8,predation=.003*(pressure/55),conversion=.12,predatorMortality=.2;
 const series=[{step:0,prey:Number(prey.toFixed(2)),predators:Number(predators.toFixed(2))}];
 let minPrey=prey,maxPrey=prey,minPredators=predators,maxPredators=predators;
 for(let i=1;i<=n;i++){
  const consumed=predation*prey*predators;
  const dPrey=preyGrowth*prey*(1-prey/capacity)-consumed;
  const dPredators=conversion*consumed-predatorMortality*predators;
  prey=clamp(prey+dt*dPrey,0,100000,0);predators=clamp(predators+dt*dPredators,0,100000,0);
  minPrey=Math.min(minPrey,prey);maxPrey=Math.max(maxPrey,prey);minPredators=Math.min(minPredators,predators);maxPredators=Math.max(maxPredators,predators);
  if(i%(n/20)===0)series.push({step:i,prey:Number(prey.toFixed(2)),predators:Number(predators.toFixed(2))});
 }
 const status=prey<1&&predators<1?"Both model populations have collapsed.":prey<1?"The modelled prey population has collapsed; predators decline without their food source.":predators<1?"Predators have disappeared from this run; prey are limited by resources.":"Both populations persist at the end of this model run.";
 return {initialPrey:prey0,initialPredators:pred0,resourceCapacity:capacity,predationPressure:pressure,steps:n,finalPrey:Number(prey.toFixed(1)),finalPredators:Number(predators.toFixed(1)),minPrey:Number(minPrey.toFixed(1)),maxPrey:Number(maxPrey.toFixed(1)),minPredators:Number(minPredators.toFixed(1)),maxPredators:Number(maxPredators.toFixed(1)),series,status,note:"Simplified deterministic teaching model with logistic prey growth and predator-dependent consumption. It omits age structure, seasonality, spatial refuges, disease, alternative prey, stochasticity and real species-specific parameters. The plotted values are model units, not field measurements."};
}

/** BioVerse Ecology 2.0 — trophic energy flow and nutrient recycling teaching model. */
export function simulateTrophicFlow({producerEnergy=10000,herbivoreEfficiency=10,carnivoreEfficiency=10,decompositionEfficiency=60,steps=12}={}){
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const input=clamp(producerEnergy,100,100000,10000),he=clamp(herbivoreEfficiency,1,30,10)/100,ce=clamp(carnivoreEfficiency,1,30,10)/100,de=clamp(decompositionEfficiency,0,100,60)/100,n=Math.round(clamp(steps,1,24,12));
 const producer=input,herbivore=producer*he,carnivore=herbivore*ce;
 const organicRemainder=(producer-herbivore)+(herbivore-carnivore)+carnivore;
 const recycled=organicRemainder*de;
 const unrecycled=organicRemainder-recycled;
 const levels=[{name:"Producers",energy:producer},{name:"Primary consumers",energy:herbivore},{name:"Secondary consumers",energy:carnivore}];
 const cycle=[];let available=recycled;
 for(let i=0;i<n;i++){const uptake=available*(.18);const returnFlow=uptake*de;cycle.push({step:i+1,available:Number(available.toFixed(1)),uptake:Number(uptake.toFixed(1)),returned:Number(returnFlow.toFixed(1))});available=available-uptake+returnFlow;}
 return {producerEnergy:input,herbivoreEfficiency:he*100,carnivoreEfficiency:ce*100,decompositionEfficiency:de*100,steps:n,levels,energyTransferredToHerbivores:Number(herbivore.toFixed(1)),energyTransferredToCarnivores:Number(carnivore.toFixed(1)),organicMatterAvailable:Number(organicRemainder.toFixed(1)),nutrientsReturnedToAvailablePool:Number(recycled.toFixed(1)),organicMatterNotRecycled:Number(unrecycled.toFixed(1)),cycle,tenPercentContext:"The often-taught ~10% transfer is a rough ecological generalisation, not a fixed law. Actual trophic transfer efficiency varies widely among ecosystems, organisms and food-web pathways.",note:"Energy flows through ecosystems and is ultimately dissipated as heat; decomposers recycle matter and nutrients, not energy. This static teaching budget does not model a real ecosystem, species, nutrient limitation, food-web complexity, respiration pathways or measured field efficiencies."};
}

/** BioVerse Ecology 2.1 — four-level trophic cascade teaching model. */
export function simulateTrophicCascade({initialProducers=100,initialHerbivores=30,initialMesopredators=8,initialApexPredators=3,resourceCapacity=180,apexHarvest=0,steps=600}={}){
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const P=clamp(initialProducers,5,300,100),H=clamp(initialHerbivores,0,120,30),M=clamp(initialMesopredators,0,60,8),A=clamp(initialApexPredators,0,40,3),K=clamp(resourceCapacity,40,400,180),harvest=clamp(apexHarvest,0,100)/100,n=Math.round(clamp(steps,100,1200,600));
 let p=P,h=H,m=M,a=A;const dt=.02,series=[{step:0,producers:p,herbivores:h,mesopredators:m,apexPredators:a}];
 const min={p,h,m,a},max={p,h,m,a};
 for(let i=1;i<=n;i++){
  const plantIntake=.012*p*h/(1+.01*p),herbivoreIntake=.018*h*m/(1+.02*h),mesoIntake=.014*m*a/(1+.02*m);
  const dp=.8*p*(1-p/K)-plantIntake;
  const dh=.35*plantIntake-herbivoreIntake-.12*h;
  const dm=.28*herbivoreIntake-mesoIntake-.10*m;
  const da=.22*mesoIntake-(.08+.35*harvest)*a;
  p=clamp(p+dt*dp,0,100000,0);h=clamp(h+dt*dh,0,100000,0);m=clamp(m+dt*dm,0,100000,0);a=clamp(a+dt*da,0,100000,0);
  min.p=Math.min(min.p,p);min.h=Math.min(min.h,h);min.m=Math.min(min.m,m);min.a=Math.min(min.a,a);max.p=Math.max(max.p,p);max.h=Math.max(max.h,h);max.m=Math.max(max.m,m);max.a=Math.max(max.a,a);
  if(i%(n/24)===0)series.push({step:i,producers:+p.toFixed(2),herbivores:+h.toFixed(2),mesopredators:+m.toFixed(2),apexPredators:+a.toFixed(2)});
 }
 return {initial:{producers:P,herbivores:H,mesopredators:M,apexPredators:A},resourceCapacity:K,apexHarvest:harvest*100,final:{producers:+p.toFixed(2),herbivores:+h.toFixed(2),mesopredators:+m.toFixed(2),apexPredators:+a.toFixed(2)},ranges:{producers:[+min.p.toFixed(2),+max.p.toFixed(2)],herbivores:[+min.h.toFixed(2),+max.h.toFixed(2)],mesopredators:[+min.m.toFixed(2),+max.m.toFixed(2)],apexPredators:[+min.a.toFixed(2),+max.a.toFixed(2)]},series,note:"Four-level deterministic teaching model: logistic producer growth, consumer intake, trophic conversion and mortality. Apex harvest is an added mortality pressure. The model omits spatial structure, seasonality, omnivory, alternative prey, disease, nutrient feedback and species-specific parameters; it is not calibrated to a real ecosystem or a management forecast."};
}

/** Ecology 2.2: symmetric two-species interaction model.
 * Positive alpha = competition; negative alpha = reciprocal facilitation. */
export function simulateSpeciesInteractions({speciesA=45,speciesB=45,interaction=40,growth=50,steps=500}={}){
 const clamp=(x,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(x))?Number(x):d));
 const initialA=clamp(speciesA,0,150),initialB=clamp(speciesB,0,150),alpha=clamp(interaction,-80,150)/100,r=clamp(growth,1,100)/100,n=Math.round(clamp(steps,100,1000));
 let a=initialA,b=initialB;const history=[{step:0,a,b}],dt=.04,K=100;
 for(let i=1;i<=n;i++){const da=r*a*(1-(a+alpha*b)/K),db=r*b*(1-(b+alpha*a)/K);a=clamp(a+dt*da,0,500);b=clamp(b+dt*db,0,500);if(i%(n/40)===0)history.push({step:i,a:+a.toFixed(2),b:+b.toFixed(2)});}
 return {initial:{a:initialA,b:initialB},final:{a:+a.toFixed(2),b:+b.toFixed(2)},interaction:alpha,history,note:"Symmetric two-species Lotka–Volterra-style competition/facilitation model with logistic self-limitation. Positive interaction coefficients represent competition; negative values represent reciprocal facilitation. This abstraction omits asymmetric effects, spatial structure, resource identity, environmental variation and species-specific calibration. It is not a field prediction."};
}

/** Ecology 2.2 — Lotka–Volterra competition and mutualism teaching models. */
const bound=(v,lo,hi,def)=>Math.max(lo,Math.min(hi,Number.isFinite(Number(v))?Number(v):def));
export function simulateSpeciesInteractions({interaction="competition",speciesA=45,speciesB=35,growthA=.8,growthB=.7,capacityA=100,capacityB=100,interactionStrength=0.5,steps=600}={}){
 const mode=interaction==="mutualism"?"mutualism":"competition";let a=bound(speciesA,0,200,45),b=bound(speciesB,0,200,35);const ra=bound(growthA,.05,2,.8),rb=bound(growthB,.05,2,.7),ka=bound(capacityA,20,300,100),kb=bound(capacityB,20,300,100),alpha=bound(interactionStrength,0,2,.5),n=Math.round(bound(steps,100,1200,600)),dt=.02,history=[{step:0,a,b}];let minA=a,maxA=a,minB=b,maxB=b;
 for(let i=1;i<=n;i++){
  const da=mode==="competition"?ra*a*(1-(a+alpha*b)/ka):ra*a*(1-a/ka)+ra*alpha*a*b/ka;
  const db=mode==="competition"?rb*b*(1-(b+alpha*a)/kb):rb*b*(1-b/kb)+rb*alpha*a*b/kb;
  a=bound(a+dt*da,0,100000,0);b=bound(b+dt*db,0,100000,0);minA=Math.min(minA,a);maxA=Math.max(maxA,a);minB=Math.min(minB,b);maxB=Math.max(maxB,b);
  if(i%(n/30)===0)history.push({step:i,a:+a.toFixed(2),b:+b.toFixed(2)});
 }
 return {interaction:mode,initial:{a:bound(speciesA,0,200,45),b:bound(speciesB,0,200,35)},parameters:{growthA:ra,growthB:rb,capacityA:ka,capacityB:kb,interactionStrength:alpha},final:{a:+a.toFixed(2),b:+b.toFixed(2)},ranges:{a:[+minA.toFixed(2),+maxA.toFixed(2)],b:[+minB.toFixed(2),+maxB.toFixed(2)]},history,note:mode==="competition"?"Lotka–Volterra competition form with symmetric interaction coefficient alpha applied to the competitor's density. Real competition coefficients are species- and context-specific; this simplified model omits spatial structure, resource partitioning, evolution and environmental variability.":"Illustrative density-dependent mutualism extension. Positive reciprocal interaction terms are capped indirectly by logistic self-limitation, but real mutualisms can saturate, become costly or turn exploitative. This is not a universal mutualism law or a calibrated field model."};
}
