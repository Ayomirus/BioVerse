/** BioVerse Evolution 4.2 — diploid population genetics teaching models.
 * Wright–Fisher-style finite population sampling; illustrative viability selection,
 * mutation and migration. Not a species-specific predictive model. */
const clamp=(v,min,max,fallback=min)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
function makeRng(seed=417){let state=(Number(seed)||417)>>>0;return()=>{state=(state*1664525+1013904223)>>>0;return state/4294967296;};}
function binomial(n,p,rng){let count=0;for(let i=0;i<n;i++)if(rng()<p)count++;return count;}
function sampleGenotypes(n,p,rng){const aa=binomial(n,p*p,rng),hetero=binomial(n-aa,2*p*(1-p)/(1-p*p||1),rng);return {AA:aa,Aa:hetero,aa:n-aa-hetero};}
function summarize(generation,counts,event="generation"){const N=counts.AA+counts.Aa+counts.aa;const p=N?(2*counts.AA+counts.Aa)/(2*N):0;return {generation,AA:counts.AA,Aa:counts.Aa,aa:counts.aa,p:Number(p.toFixed(5)),q:Number((1-p).toFixed(5)),genotypeFrequencies:{AA:N?counts.AA/N:0,Aa:N?counts.Aa/N:0,aa:N?counts.aa/N:0},event};}
export function simulateAlleleDynamics(options={}){
 const N=Math.round(clamp(options.populationSize,20,5000,500)),generations=Math.round(clamp(options.generations,1,250,40)),p0=clamp(options.initialA,0,1,.5),s=clamp(options.selectionCoefficient,0,1,.2),h=clamp(options.dominance,0,1,.5),u=clamp(options.forwardMutation,0,.05,.001),v=clamp(options.reverseMutation,0,.05,.0001),m=clamp(options.migrationRate,0,1,0),source=clamp(options.sourceA,0,1,.5),rng=makeRng(options.seed);
 let counts=sampleGenotypes(N,p0,rng),history=[summarize(0,counts,"start")];
 for(let generation=1;generation<=generations;generation++){
  const total=counts.AA+counts.Aa+counts.aa;
  const fAA=counts.AA/total,fAa=counts.Aa/total,faa=counts.aa/total;
  const wAA=1,wAa=1-h*s,waa=1-s,mean=fAA*wAA+fAa*wAa+faa*waa;
  let p=mean?(fAA*wAA+.5*fAa*wAa)/mean:p0;
  p=p*(1-u)+(1-p)*v;
  p=(1-m)*p+m*source;
  const next=sampleGenotypes(N,p,rng);counts=next;
  history.push(summarize(generation,counts));
 }
 const last=history[history.length-1];
 return {populationSize:N,generations,initialA:p0,selectionCoefficient:s,dominance:h,forwardMutation:u,reverseMutation:v,migrationRate:m,sourceA:source,final: last,history,hardyWeinberg:"Under random mating, before selection and other forces, genotype frequencies are p², 2pq and q². Selection, mutation, migration and finite-population sampling can shift allele frequencies; genotype proportions may approach Hardy–Weinberg proportions after random union of gametes.",note:"A single autosomal diploid locus with two alleles, viability selection, reversible mutation, optional migration and Wright–Fisher-style finite sampling. Assumes non-overlapping generations, random mating and no linkage, age structure, sex differences or genotype-dependent fertility. Parameters are illustrative, not empirical estimates."};
}
export function simulatePopulationDivergence(options={}){
 const N=Math.round(clamp(options.populationSize,20,3000,300)),generations=Math.round(clamp(options.generations,1,200,60)),start=clamp(options.initialA,0,1,.5),s=clamp(options.selection,0,1,.25),seed=(Number(options.seed)||9127)>>>0;
 const rng1=makeRng(seed),rng2=makeRng(seed^0x9e3779b9);
 let p1=start,p2=start;const history=[{generation:0,populationOne:p1,populationTwo:p2,divergence:0}];
 for(let g=1;g<=generations;g++){
  // Each population experiences selection favouring opposite alleles.
  const q1=1-p1,q2=1-p2,h=.5;
  const mean1=p1*p1+2*p1*q1*(1-h*s)+q1*q1*(1-s);
  const mean2=p2*p2*(1-s)+2*p2*q2*(1-h*s)+q2*q2;
  const selected1=mean1?(p1*p1+p1*q1*(1-h*s))/mean1:p1;
  const selected2=mean2?(p2*p2*(1-s)+p2*q2*(1-h*s))/mean2:p2;
  p1=binomial(2*N,selected1,rng1)/(2*N);
  p2=binomial(2*N,selected2,rng2)/(2*N);
  history.push({generation:g,populationOne:p1,populationTwo:p2,divergence:Math.abs(p1-p2)});
 }
 const last=history[history.length-1];
 return {populationSize:N,generations,initialA:start,selection:s,final:{...last,divergencePercent:last.divergence*100},history,note:"Two finite diploid populations are modelled as isolated and exposed to opposite allele-favouring selection. The divergence score is absolute allele-frequency difference, not a biological species test. Reproductive isolation, ecology, behaviour, polygenic architecture and gene flow after secondary contact are not modelled. Divergence alone does not prove speciation."};
}

/** BioVerse Evolution 4.3 — quantitative-trait selection teaching model. */
function evoClamp(v,a,b,d){return Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));}
function evoRng(seed){let s=(Number(seed)||2027)>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296;};}
export function simulateQuantitativeSelection(options={}){
 const N=Math.round(evoClamp(options.populationSize,50,1500,400)),steps=Math.round(evoClamp(options.generations,1,100,35)),mode=["directional","stabilizing","disruptive"].includes(options.mode)?options.mode:"directional",strength=evoClamp(options.selectionStrength,0,100,65)/100,optimum=evoClamp(options.optimum,-3,3,1),mutation=evoClamp(options.mutationSd,.01,.8,.12),rng=evoRng(options.seed);
 const normal=()=>{const u=Math.max(1e-12,rng()),v=rng();return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v);};
 let traits=Array.from({length:N},()=>normal()),history=[];
 const stats=()=>{const mean=traits.reduce((a,b)=>a+b,0)/N,variance=traits.reduce((a,b)=>a+(b-mean)**2,0)/N;return {mean:Number(mean.toFixed(4)),sd:Number(Math.sqrt(variance).toFixed(4)),min:Number(Math.min(...traits).toFixed(3)),max:Number(Math.max(...traits).toFixed(3))};};
 const histogram=()=>{const bins=Array(16).fill(0);for(const x of traits){const i=Math.max(0,Math.min(15,Math.floor((x+4)/.5)));bins[i]++;}return bins;};
 history.push({generation:0,...stats()});
 for(let g=1;g<=steps;g++){
  const weights=traits.map(x=>{let fit;if(mode==="directional")fit=Math.exp(-.5*((x-optimum)/1.15)**2);else if(mode==="stabilizing")fit=Math.exp(-.5*(x/.75)**2);else fit=.15+.85*Math.max(Math.exp(-.5*((x-1.7)/.55)**2),Math.exp(-.5*((x+1.7)/.55)**2));return 1-strength*(1-fit);});
  const total=weights.reduce((a,b)=>a+b,0),next=[];
  for(let i=0;i<N;i++){let pick=rng()*total,j=0;while(j<weights.length-1&&pick>=weights[j]){pick-=weights[j];j++;}next.push(traits[j]+normal()*mutation);}
  traits=next;history.push({generation:g,...stats()});
 }
 return {mode,populationSize:N,generations:steps,selectionStrength:strength,optimum,mutationSd:mutation,final:stats(),history,histogram:histogram(),note:"A single quantitative trait is represented by continuous values. Selection changes reproductive contribution according to an illustrative fitness curve; offspring inherit a sampled parental value plus normally distributed variation. It omits genetic architecture, multiple loci, dominance, linkage, environment-by-genotype interactions, demography and real trait-specific fitness data. Distributions are conceptual, not empirical."};
}
