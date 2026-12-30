/* BioVerse 4.1 — deterministic population evolution teaching engine.
   Haploid two-phenotype model: selection, genetic drift, mutation and bottlenecks.
   This is a conceptual model, not a complete population-genetics simulator. */

const clamp=(value,min,max)=>Math.max(min,Math.min(max,value));

export function createEvolutionSimulation(options={}) {
  const populationSize=clamp(Math.floor(Number(options.populationSize)||120),12,2000);
  const initialDarkFrequency=clamp(Number(options.initialDarkFrequency??0.5),0,1);
  const initialSeed=(Number(options.seed)||417)>>>0;
  let seed=initialSeed;
  let generation=0;
  let population=[];
  let history=[];

  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const frequency=()=>population.length?population.filter(x=>x==="dark").length/population.length:0;
  const copy=()=>({generation,population:population.slice(),darkCount:population.filter(x=>x==="dark").length,lightCount:population.filter(x=>x==="light").length,populationSize:population.length,darkFrequency:frequency(),history:history.map(point=>({...point}))});
  const reset=()=>{
    seed=initialSeed;generation=0;
    population=Array.from({length:populationSize},()=>random()<initialDarkFrequency?"dark":"light");
    history=[{generation,darkFrequency:frequency(),event:"start"}];
    return copy();
  };
  const advance=(settings={})=>{
    const environment=settings.environment==="light"?"light":"dark";
    const mechanism=settings.mechanism==="drift"?"drift":"selection";
    const pressure=clamp(Number(settings.selectionPressure??50),0,100)/100;
    const mutation=clamp(Number(settings.mutationRate??0),0,100)/100;
    const weights=population.map(trait=>{
      if(mechanism==="drift")return 1;
      const matches=trait===environment;
      return matches?1:1-pressure*.8;
    });
    const total=weights.reduce((sum,value)=>sum+value,0);
    const next=[];
    for(let i=0;i<populationSize;i++){
      let pick=random()*total,index=0;
      while(index<weights.length-1&&pick>=weights[index]){pick-=weights[index];index++;}
      let trait=population[index];
      if(random()<mutation)trait=trait==="dark"?"light":"dark";
      next.push(trait);
    }
    population=next;generation++;
    history.push({generation,darkFrequency:frequency(),event:"generation"});
    if(history.length>500)history=history.slice(-500);
    return copy();
  };
  const bottleneck=(survivors=12)=>{
    const count=clamp(Math.floor(Number(survivors)||12),2,population.length);
    const sampled=population.slice();
    for(let i=sampled.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[sampled[i],sampled[j]]=[sampled[j],sampled[i]];}
    population=sampled.slice(0,count);
    history.push({generation,darkFrequency:frequency(),event:"bottleneck"});
    if(history.length>500)history=history.slice(-500);
    return copy();
  };
  reset();
  return Object.freeze({getState:copy,advance,bottleneck,reset,runGenerations(count,settings){const steps=clamp(Math.floor(Number(count)||1),1,1000);let state=copy();for(let i=0;i<steps;i++)state=advance(settings);return state;}});
}
