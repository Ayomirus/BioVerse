/* BioVerse 5.9 — interactive learning and memory experiment. */
import { simulateMemoryConsolidation } from "./learning-memory-engine.js";
(() => {
  const $=id=>document.getElementById(id);
  const ids=["memoryAttention","memoryNovelty","memoryPlasticity","memorySleep","memoryInterference","memoryCues"];
  if(!ids.every(id=>$(id))) return;
  const update=()=>{
    const r=simulateMemoryConsolidation({attention:+$("memoryAttention").value,novelty:+$("memoryNovelty").value,plasticity:+$("memoryPlasticity").value,sleep:+$("memorySleep").value,interference:+$("memoryInterference").value,retrievalCues:+$("memoryCues").value});
    const values=[r.attention,r.novelty,r.plasticity,r.sleep,r.interference,r.retrievalCues];
    ids.forEach((id,index)=>$(id+"Value").textContent=values[index]+"%");
    [["memoryEncoding",r.encoding],["memoryConsolidation",r.consolidation],["memoryRetrieval",r.retrieval]].forEach(([id,value])=>{$(id).textContent=value.toFixed(1)+" / 100";$(id+"Bar").style.width=value+"%";});
    $("memoryState").textContent=r.state;
    $("memoryDetail").textContent=r.stages.map(stage=>stage.name+": "+stage.detail).join(" ")+" "+r.note;
  };
  ids.forEach(id=>$(id).addEventListener("input",update));
  $("memoryReset")?.addEventListener("click",()=>{[70,55,65,70,25,60].forEach((v,i)=>$(ids[i]).value=v);update();});
  update();
})();
