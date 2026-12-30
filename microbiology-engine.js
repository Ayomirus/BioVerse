/** BioVerse Microbiology 1.0 — bounded conceptual microbial population models. */
export function simulateBacterialGrowth({initial=100,nutrients=75,hours=8}={}) {
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const n0=clamp(initial,1,1000000,100),food=clamp(nutrients,0,100,75),t=clamp(hours,0,48,0);
 const capacity=Math.max(n0,Math.round(n0*(1+food*39))),rate=.18*food/100;
 const population=Math.max(1,Math.min(capacity,Math.round(capacity/(1+((capacity-n0)/n0)*Math.exp(-rate*t)))));
 const fraction=population/capacity,phase=t===0?"Inoculation":fraction<.12?"Lag / early growth":fraction<.78?"Exponential growth":"Stationary approach";
 return {initial:n0,nutrients:food,hours:t,carryingCapacity:capacity,population,capacityFraction:Number(fraction.toFixed(4)),phase,note:"Logistic teaching model with nutrient-scaled carrying capacity. It omits death phase, waste accumulation, strain-specific kinetics and environmental interactions."};
}
export function simulateAntimicrobialSelection({population=100000,pressure=60,resistantFraction=5}={}) {
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const total=clamp(population,1,1e9,100000),drug=clamp(pressure,0,100),resistance=clamp(resistantFraction,0,100)/100;
 const susceptible=Math.round(total*(1-resistance)*Math.exp(-drug*.055)),resistant=Math.round(total*resistance*Math.exp(-drug*.006)),remaining=susceptible+resistant;
 const resistantShare=remaining?resistant/remaining*100:0;
 return {population:total,pressure:drug,resistantFraction:resistance*100,susceptible,resistant,totalRemaining:remaining,resistantShare:Number(resistantShare.toFixed(1)),selectionEnrichment:resistance>0&&remaining?Number((resistantShare/(resistance*100)).toFixed(2)):0,note:"One-step selection illustration, not a clinical efficacy model. It omits pharmacokinetics, mutation, horizontal gene transfer, tolerance, biofilms and immune clearance."};
}
export const VIRAL_REPLICATION_STAGES=Object.freeze([
 {title:"Attachment",label:"Host-cell surface",detail:"Viral surface proteins bind compatible molecules on the host-cell surface. Receptor compatibility helps determine host and tissue tropism."},
 {title:"Entry",label:"Membrane entry",detail:"The virus or its genome enters the cell. Enveloped viruses may fuse with a host membrane; other viruses can enter through endocytosis or other routes."},
 {title:"Uncoating",label:"Genome released",detail:"The viral genome becomes accessible to host-cell machinery or viral enzymes needed for replication and gene expression."},
 {title:"Genome replication and expression",label:"Viral components made",detail:"Viral genomes are copied and viral proteins are produced. The enzymes and cellular compartments involved depend on the virus genome type."},
 {title:"Assembly",label:"New particles assemble",detail:"New viral genomes and structural proteins are assembled into progeny particles. Some viruses acquire envelopes by budding through cellular membranes."},
 {title:"Release",label:"Progeny released",detail:"New particles leave by budding, exocytosis or cell lysis, depending on the virus. Released particles may infect susceptible cells."}
].map(Object.freeze));
export function getViralReplicationStage(index){return Number.isInteger(index)&&index>=0&&index<VIRAL_REPLICATION_STAGES.length?{...VIRAL_REPLICATION_STAGES[index]}:null;}
