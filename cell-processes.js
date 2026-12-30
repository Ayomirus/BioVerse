/* BioVerse 3.3 — interactive cell-process experiments */
(() => {
  "use strict";
  const $ = (selector, root=document) => root.querySelector(selector);
  const transport = $("#transportExperiment");
  if (transport) {
    const mode=$("#transportMode"), outside=$("#outsideConcentration"), inside=$("#insideConcentration"), atp=$("#transportATP");
    const sync=()=>{ $("#outsideValue").textContent=outside.value+"%"; $("#insideValue").textContent=inside.value+"%"; $("#outsideFill").style.width=outside.value+"%"; $("#insideFill").style.width=inside.value+"%"; };
    const run=()=>{
      const out=Number(outside.value), inn=Number(inside.value), difference=Math.abs(out-inn), selected=mode.value;
      let heading="", explanation="", amount=0;
      if(selected==="osmosis"){
        heading=difference?(out<inn?"Water moves from outside to inside":"Water moves from inside to outside"):"Dynamic equilibrium";
        amount=difference;
        explanation=difference?"The membrane is treated as permeable to water but not to the modelled solute. Water moves toward the side with higher solute concentration (lower water potential).":"Both sides have equal modelled solute concentration, so there is no net osmosis. Water molecules still move in both directions.";
      }else if(selected==="active"){
        if(!atp.checked){heading="Transport paused — ATP required";explanation="The pump cannot move solute against its concentration gradient without an energy input. Restore ATP availability and run the experiment again.";}
        else{heading="ATP-powered transport: "+(out<inn?"outside → inside":out>inn?"inside → outside":"pump can establish a gradient");amount=difference?Math.max(8,Math.round(difference*.45)):12;explanation="The modelled carrier uses energy from ATP hydrolysis to move solute against its concentration gradient. Real pumps have specific substrates, stoichiometries and conformational cycles.";}
      }else{
        amount=Math.round(difference*(selected==="simple"?.55:.34));
        heading=difference?(selected==="simple"?"Net diffusion: ":"Facilitated diffusion: ")+(out>inn?"outside → inside":"inside → outside"):"Dynamic equilibrium";
        explanation=selected==="simple"?"Net solute movement is down its concentration gradient through the lipid bilayer. This simplified mode represents permeant molecules such as small non-polar molecules; ions and most polar solutes need proteins.":"A selective channel or carrier provides a pathway down the concentration gradient. The model caps the rate to represent finite transport capacity; no ATP is directly required.";
      }
      $("#transportResult").textContent=heading;
      $("#transportDetail").textContent=explanation+(amount?" Illustrative relative flux: "+amount+" units.":"");
    };
    [mode,outside,inside,atp].forEach(control=>control.addEventListener("change",sync));
    $("#runTransport")?.addEventListener("click",run);
    $("#resetTransport")?.addEventListener("click",()=>{mode.value="simple";outside.value="80";inside.value="20";atp.checked=true;sync();$("#transportResult").textContent="Ready to investigate";$("#transportDetail").textContent="Choose a transport mechanism, adjust the concentrations and run the experiment.";});
    sync();
  }
  const respiration=$("#respirationExperiment");
  if(respiration){
    const glucose=$("#glucoseCount"),oxygen=$("#oxygenAvailability");
    const sync=()=>{$("#glucoseValue").textContent=glucose.value+(Number(glucose.value)===1?" glucose":" glucose molecules");};
    const run=()=>{
      const count=Number(glucose.value);
      if(oxygen.value==="available"){
        $("#respirationResult").textContent="Estimated yield: "+count*30+"–"+count*32+" ATP";
        $("#respirationDetail").textContent="With oxygen available, glycolysis is followed by pyruvate oxidation, the citric acid cycle and oxidative phosphorylation. Oxygen is the terminal electron acceptor at the end of the mitochondrial electron-transport chain.";
        $("#respirationStages").innerHTML="<li class='process-done'><b>Glycolysis</b><span>Net 2 ATP per glucose; pyruvate and NADH are produced in the cytosol.</span></li><li class='process-done'><b>Pyruvate oxidation</b><span>Pyruvate is converted to acetyl-CoA; CO₂ and NADH are produced.</span></li><li class='process-done'><b>Citric acid cycle</b><span>Acetyl-CoA is oxidised; reduced electron carriers and a small amount of ATP/GTP are generated.</span></li><li class='process-done'><b>Oxidative phosphorylation</b><span>The electron-transport chain builds a proton gradient that drives ATP synthase.</span></li>";
      }else{
        $("#respirationResult").textContent="Net yield: approximately "+count*2+" ATP";
        $("#respirationDetail").textContent="Without oxygen, the mitochondrial electron-transport chain cannot sustain oxidative phosphorylation. Human cells can regenerate NAD⁺ by converting pyruvate to lactate, allowing glycolysis to continue. Fermentation itself adds no extra ATP.";
        $("#respirationStages").innerHTML="<li class='process-done'><b>Glycolysis</b><span>Net 2 ATP per glucose by substrate-level phosphorylation; pyruvate and NADH are produced.</span></li><li class='process-paused'><b>Pyruvate oxidation</b><span>Not sustained through the aerobic pathway in this model.</span></li><li class='process-paused'><b>Citric acid cycle</b><span>Oxidative metabolism slows/stops when NAD⁺ and FAD cannot be efficiently regenerated by the respiratory chain.</span></li><li class='process-paused'><b>Fermentation (human-cell example)</b><span>Pyruvate is reduced to lactate, regenerating NAD⁺. This supports glycolysis but produces no additional ATP.</span></li>";
      }
    };
    glucose.addEventListener("input",sync);
    $("#runRespiration")?.addEventListener("click",run);
    $("#resetRespiration")?.addEventListener("click",()=>{glucose.value="1";oxygen.value="available";sync();$("#respirationResult").textContent="Ready to investigate";$("#respirationDetail").textContent="Set glucose availability and oxygen conditions, then run cellular respiration.";$ ("#respirationStages").innerHTML="<li><b>Glycolysis</b><span>Occurs in the cytosol.</span></li><li><b>Pyruvate oxidation</b><span>Links glycolysis to the citric acid cycle when aerobic metabolism proceeds.</span></li><li><b>Citric acid cycle</b><span>Occurs in the mitochondrial matrix in eukaryotic cells.</span></li><li><b>Oxidative phosphorylation</b><span>Uses the inner mitochondrial membrane and ATP synthase.</span></li>";});
    sync();
  }
})();
