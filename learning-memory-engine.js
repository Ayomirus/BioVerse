/** BioVerse 5.9 — learning and memory consolidation teaching model. */
const clamp=(value,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(value))?Number(value):min));
/**
 * Relative indices illustrate distinct contributions to memory formation.
 * This is not a model of an individual's memory, cognition or sleep need.
 */
export function simulateMemoryConsolidation({attention=70,novelty=55,plasticity=65,sleep=70,interference=25,retrievalCues=60}={}) {
  const a=clamp(attention,0,100),n=clamp(novelty,0,100),p=clamp(plasticity,0,100),s=clamp(sleep,0,100),i=clamp(interference,0,100),c=clamp(retrievalCues,0,100);
  const encoding=Number((a*.55+n*.2+p*.25).toFixed(1));
  const consolidation=Number((encoding*(.35+.65*s/100)*(1-.35*i/100)).toFixed(1));
  const retrieval=Number((consolidation*(.4+.6*c/100)).toFixed(1));
  const state=consolidation>=70?"Stronger consolidation conditions in this model":consolidation>=40?"Intermediate consolidation conditions":"Weaker consolidation conditions";
  return {attention:a,novelty:n,plasticity:p,sleep:s,interference:i,retrievalCues:c,encoding,consolidation,retrieval,state,stages:[
    {name:"Encoding",value:encoding,detail:"Attention, novelty and synaptic plasticity contribute to forming an initial representation."},
    {name:"Consolidation",value:consolidation,detail:"Offline reactivation and systems-level reorganisation can stabilise memories; sleep supports several forms of consolidation."},
    {name:"Retrieval",value:retrieval,detail:"A stored representation is more accessible when useful cues overlap with information encoded earlier."}
  ],note:"Relative teaching indices only. Human memory is distributed and reconstructive; consolidation depends on memory type, brain networks, timing, emotion and many biological factors. Sleep is not a single scalar, and this model does not predict memory performance or prescribe sleep."};
}
