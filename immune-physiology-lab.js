import {calculateImmuneResponse,calculateVaccineMemory} from "./immune-physiology-engine.js";
(()=>{
 const $=id=>document.getElementById(id),put=(id,v)=>{$(id).textContent=v;};
 const immuneIds=["ipPathogen","ipBarrier","ipInnate","ipPresentation","ipAdaptive","ipMemory","ipTime"];
 const vaccineIds=["vaccineDose","vaccineAdjuvant","vaccineDelay","vaccineExposure"];
 function renderImmune(){
  const [pathogen,barrier,innate,presentation,adaptive,memory,day]=immuneIds.map(id=>Number($(id).value));
  const r=calculateImmuneResponse({pathogen,barrier,innate,presentation,adaptive,memory,day});
  [pathogen,barrier,innate,presentation,adaptive,memory].forEach((v,i)=>put(immuneIds[i]+"Value",v+"%"));
  put("ipTimeValue","Day "+day);
  for(const [id,v] of Object.entries({ipEntry:r.entry,ipPhagocytes:r.phagocytes,ipNK:r.nk,ipAPC:r.apc,ipTcells:r.tCells,ipAntibodies:r.antibodies,ipInflammation:r.inflammation,ipComplement:r.complement,ipResidual:r.residual}))put(id,v+"/150");
  put("ipInsight",r.insight);
 }
 function renderVaccine(){
  const [dose,adjuvant,days,challenge]=vaccineIds.map(id=>Number($(id).value));
  const r=calculateVaccineMemory({dose,adjuvant,days,challenge});
  put("vaccineDoseValue",dose+"%");put("vaccineAdjuvantValue",adjuvant+"%");put("vaccineDelayValue",days+" days");put("vaccineExposureValue",challenge+"%");
  put("vaccinePriming",r.priming+"/100");put("vaccineMemory",r.memory+"/100");put("vaccineRecall",r.recall+"/150");put("vaccineAntibody",r.antibody+"/150");put("vaccineAdvantage",r.advantage+"%");put("vaccineStatus",r.status);put("vaccineInsight",r.insight);
 }
 immuneIds.forEach(id=>$(id).addEventListener("input",renderImmune));
 vaccineIds.forEach(id=>$(id).addEventListener("input",renderVaccine));
 $("immunePhysReset").addEventListener("click",()=>{[65,85,75,80,75,20,3].forEach((v,i)=>$(immuneIds[i]).value=v);renderImmune();});
 $("vaccineReset").addEventListener("click",()=>{[70,60,28,65].forEach((v,i)=>$(vaccineIds[i]).value=v);renderVaccine();});
 renderImmune();renderVaccine();
})();
