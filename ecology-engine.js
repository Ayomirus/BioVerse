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
