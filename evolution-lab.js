/* BioVerse 4.1 — population evolution experiment */
import { createEvolutionSimulation } from "./evolution-engine.js";
(() => {
  "use strict";
  const $=selector=>document.querySelector(selector);
  const panel=$("#evolutionLab");
  if(!panel)return;
  const simulation=createEvolutionSimulation({populationSize:120,seed:417});
  const environment=$("#evolutionEnvironment"),mechanism=$("#evolutionMechanism");
  const pressure=$("#selectionPressure"),mutation=$("#mutationRate");
  const render=(state=simulation.getState())=>{
    const dark=state.darkCount,light=state.lightCount,frequency=state.darkFrequency;
    $("#evolutionGeneration").textContent=String(state.generation).padStart(2,"0");
    $("#evolutionDarkCount").textContent=dark;
    $("#evolutionLightCount").textContent=light;
    $("#evolutionDarkFrequency").textContent=Math.round(frequency*100)+"%";
    $("#evolutionLightFrequency").textContent=Math.round((1-frequency)*100)+"%";
    $("#evolutionDarkBar").style.width=frequency*100+"%";
    $("#evolutionLightBar").style.width=(1-frequency)*100+"%";
    $("#evolutionPopulationCount").textContent=state.populationSize+" organisms";
    $("#evolutionPressureValue").textContent=pressure.value+"%";
    $("#evolutionMutationValue").textContent=mutation.value+"%";
    const svg=$("#evolutionPopulation");
    svg.setAttribute("class","evolution-population "+environment.value);
    svg.innerHTML=state.population.map((trait,index)=>{
      const col=index%12,row=Math.floor(index/12),x=28+col*43,y=28+row*39;
      return "<circle cx='"+x+"' cy='"+y+"' r='10' class='"+trait+"' aria-label='"+trait+" phenotype'></circle>";
    }).join("");
    const trace=$("#evolutionHistoryTrace");
    if(trace){
      const points=state.history.slice(-50);
      const coords=points.map((point,index)=>{
        const x=points.length===1?260:12+index/(points.length-1)*496;
        const y=112-point.darkFrequency*96;
        return x.toFixed(1)+","+y.toFixed(1);
      }).join(" ");
      trace.setAttribute("points",coords);
      const latest=points[points.length-1];
      $("#evolutionHistoryMarker").setAttribute("cx",points.length===1?260:508);
      $("#evolutionHistoryMarker").setAttribute("cy",112-latest.darkFrequency*96);
      $("#evolutionHistoryLabel").textContent="Dark phenotype frequency · "+Math.round(latest.darkFrequency*100)+"%";
    }
    const matching=environment.value==="dark"?dark:light,nonmatching=state.populationSize-matching;
    $("#evolutionFitness").textContent=mechanism.value==="selection"
      ?"Illustrative relative fitness — "+(environment.value==="dark"?"dark":"light")+" phenotype: 1.00; alternative: "+(1-Number(pressure.value)/100*.8).toFixed(2)
      :"Drift mode — equal expected fitness for both phenotypes.";
    $("#evolutionObservation").textContent=state.generation===0
      ?"A starting population has been created. Choose an environment and mechanism, then advance generations to observe how frequencies change."
      :mechanism.value==="selection"
        ?(matching>=nonmatching?"The locally matching phenotype is currently more common.":"The locally matching phenotype is currently less common.")+" Selection changes expected reproductive contribution; mutation and finite-population sampling can still affect the outcome."
        :"With equal expected fitness, frequency changes arise from finite-population sampling (genetic drift), not from the selected environment. Random changes can move either phenotype up or down.";
  };
  const settings=()=>({environment:environment.value,mechanism:mechanism.value,selectionPressure:Number(pressure.value),mutationRate:Number(mutation.value)});
  const advance=()=>render(simulation.advance(settings()));
  const bottleneck=()=>{
    const state=simulation.bottleneck(12);render(state);
    $("#evolutionObservation").textContent="A population bottleneck reduced the breeding population to 12 randomly sampled survivors. The next generation expands from this small gene pool, so phenotype frequencies may shift sharply by chance.";
    $("#evolutionPopulationCount").textContent="12 bottleneck survivors";
  };
  environment.addEventListener("change",()=>render());
  mechanism.addEventListener("change",()=>render());
  pressure.addEventListener("input",()=>render());
  mutation.addEventListener("input",()=>render());
  $("#evolutionNext")?.addEventListener("click",advance);
  $("#evolutionRunTen")?.addEventListener("click",()=>render(simulation.runGenerations(10,settings())));
  $("#evolutionBottleneck")?.addEventListener("click",bottleneck);
  $("#evolutionReset")?.addEventListener("click",()=>render(simulation.reset()));
  render();
})();
