/** BioVerse Evolution 4.6 — JC69 molecular sequence divergence.
 * Two descendant sequences evolve independently from a shared ancestor. */
const BASES=["A","C","G","T"];
function rng(seed){let s=(Number(seed)>>>0)||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296;};}
function chooseBase(random,exclude){const choices=BASES.filter(b=>b!==exclude);return choices[Math.floor(random()*choices.length)];}
export function simulateSequenceDivergence(options={}){
 const sites=Math.max(50,Math.min(5000,Math.round(Number(options.sites)||1000)));
 const rate=Math.max(0,Math.min(1,Number(options.substitutionRate)||0));
 const time=Math.max(0,Math.min(1e6,Number(options.time)||0));
 const random=rng(options.seed??42),ancestor=Array.from({length:sites},()=>BASES[Math.floor(random()*4)]);
 const probabilityDifferent=.75*(1-Math.exp(-4*rate*time/3));
 const evolve=()=>ancestor.map(base=>{const r=random();if(r<1-probabilityDifferent)return base;return chooseBase(random,base);});
 const first=evolve(),second=evolve();
 let differences=0,transitions=0,transversions=0;
 for(let i=0;i<sites;i++)if(first[i]!==second[i]){differences++;if((first[i]==="A"&&second[i]==="G")||(first[i]==="G"&&second[i]==="A")||(first[i]==="C"&&second[i]==="T")||(first[i]==="T"&&second[i]==="C"))transitions++;else transversions++;}
 const pDistance=differences/sites,valid=pDistance<.75;
 const correctedDistance=valid?Math.max(0,-.75*Math.log(1-(4*pDistance/3))):null;
 return {sites,rate,time,expectedDifference:.75*(1-Math.exp(-8*rate*time/3)),differences,pDistance,correctedDistance,transitions,transversions,ancestor:ancestor.slice(0,80).join(""),sequenceOne:first.slice(0,80).join(""),sequenceTwo:second.slice(0,80).join(""),saturated:!valid,note:"The Jukes–Cantor 1969 model assumes equal base frequencies and equal substitution rates among all nucleotide pairs, with sites evolving independently and at a constant rate. The two sequences evolve independently from a shared ancestor. The corrected distance is unreliable near saturation; this teaching simulation omits selection, codon structure, rate variation among sites, indels, recombination and real sequence data."};
}
