/* BioVerse 4.0 — population evolution experiment
   A simplified haploid teaching model for selection, drift and mutation. */
(() => {
  "use strict";
  const $=selector=>document.querySelector(selector);
  const panel=$("#evolutionLab");
  if(!panel)return;
  const SIZE=120;
  let population=[],generation=0,seed=417;
  const random=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const countDark=()=>population.reduce((sum,trait)=>sum+(trait==="dark"),0);
  const pct=value=>Math.round(value/SIZE*100);
  const environment=$("#evolutionEnvironment"),mechanism=$("#evolutionMechanism");
  const pressure=$("#selectionPressure"),mutation=$("#mutationRate");
  const render=()=>{
    const dark=countDark(),light=population.length-dark,frequency=dark/population.length;
    $("#evolutionGeneration").textContent=String(generation).padStart(2,"0");
    $("#evolutionDarkCount").textContent=dark;
    $("#evolutionLightCount").textContent=light;
    $("#evolutionDarkFrequency").textContent=Math.round(frequency*100)+"%";
    $("#evolutionLightFrequency").textContent=Math.round((1-frequency)*100)+"%";
    $("#evolutionDarkBar").style.width=frequency*100+"%";
    $("#evolutionLightBar").style.width=(1-frequency)*100+"%";
    $("#evolutionPopulationCount").textContent=population.length+" organisms";
    $("#evolutionPressureValue").textContent=pressure.value+"%";
    $("#evolutionMutationValue").textContent=mutation.value+"%";
    const svg=$("#evolutionPopulation");
    svg.setAttribute("class","evolution-population "+environment.value);
    svg.innerHTML=population.map((trait,index)=>{
      const col=index%12,row=Math.floor(index/12);
      const x=28+col*43,y=28+row*39;
      return "<circle cx='"+x+"' cy='"+y+"' r='10' class='"+trait+"' aria-label='"+trait+" phenotype'></circle>";
    }).join("");
    const isDark=environment.value==="dark";
    const matching=isDark?dark:light,nonmatching=population.length-matching;
    $("#evolutionFitness").textContent=mechanism.value==="selection"
      ? "Illustrative relative fitness — "+(isDark?"dark":"light")+" phenotype: 1.00; alternative: "+(1-Number(pressure.value)/100*.8).toFixed(2)
      : "Drift mode — equal expected fitness for both phenotypes.";
    $("#evolutionObservation").textContent=generation===0
      ? "A starting population has been created. Choose an environment and mechanism, then advance generations to observe how frequencies change."
      : mechanism.value==="selection"
        ? (matching>=nonmatching?"The locally matching phenotype is currently more common.":"The locally matching phenotype is currently less common.")+" Selection changes expected reproductive contribution; mutation and finite-population sampling can still affect the outcome."
        : "With equal expected fitness, frequency changes arise from finite-population sampling (genetic drift), not from the selected environment. Random changes can move either phenotype up or down.";
  };
  const reset=()=>{
    seed=417;generation=0;population=Array.from({length:SIZE},()=>random()<.5?"dark":"light");
    render();
  };
  const advance=()=>{
    const isSelection=mechanism.value==="selection";
    const darkFavoured=environment.value==="dark";
    const strength=Number(pressure.value)/100;
    const mutationRate=Number(mutation.value)/100;
    const weights=population.map(trait=>{
      if(!isSelection)return 1;
      const matches=(trait==="dark")===darkFavoured;
      return matches?1:1-strength*.8;
    });
    const total=weights.reduce((sum,value)=>sum+value,0);
    const next=[];
    for(let i=0;i<SIZE;i++){
      let pick=random()*total,index=0;
      while(index<weights.length-1&&pick>weights[index]){pick-=weights[index];index++;}
      let trait=population[index];
      if(random()<mutationRate)trait=trait==="dark"?"light":"dark";
      next.push(trait);
    }
    population=next;generation++;render();
  };
  const bottleneck=()=>{
    const shuffled=population.slice();
    for(let i=shuffled.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[shuffled[i],shuffled[j]]=[shuffled[j],shuffled[i]];}
    population=shuffled.slice(0,12);
    render();
    $("#evolutionObservation").textContent="A population bottleneck reduced the breeding population to 12 sampled survivors. The next generation expands from this small gene pool, so allele frequencies may shift sharply by chance.";
    $("#evolutionPopulationCount").textContent="12 bottleneck survivors";
  };
  environment.addEventListener("change",render);
  mechanism.addEventListener("change",render);
  pressure.addEventListener("input",render);
  mutation.addEventListener("input",render);
  $("#evolutionNext")?.addEventListener("click",advance);
  $("#evolutionRunTen")?.addEventListener("click",()=>{for(let i=0;i<10;i++)advance();});
  $("#evolutionBottleneck")?.addEventListener("click",bottleneck);
  $("#evolutionReset")?.addEventListener("click",reset);
  reset();
})();
