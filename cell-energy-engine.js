/* BioVerse Cell Lab 2.5 — qualitative cellular ATP supply engine */
export function cellularEnergy({glucose=75,oxygen=90,mitochondrialCapacity=85,atpDemand=55}={}){
 const clamp=v=>Math.min(100,Math.max(0,Number(v)||0));
 const g=clamp(glucose)/100,o=clamp(oxygen)/100,m=clamp(mitochondrialCapacity)/100,d=clamp(atpDemand)/100;
 const glycolyticATP=2*g*d;
 const oxidativeATP=28*g*o*m*d;
 const totalATP=glycolyticATP+oxidativeATP;
 const demand=30*d;
 const balance=totalATP-demand;
 const efficiency=demand>0?Math.min(100,totalATP/demand*100):100;
 const lactateTendency=g>0&&d>0?Math.min(100,Math.max(0,(1-o*m)*g*d*100)):0;
 return {glucose:g*100,oxygen:o*100,mitochondrialCapacity:m*100,atpDemand:d*100,glycolyticATP,oxidativeATP,totalATP,demand,balance,efficiency,lactateTendency,dominantPathway:oxidativeATP>glycolyticATP*2?"Oxidative phosphorylation":glycolyticATP>oxidativeATP?"Glycolysis contributes most":"Mixed ATP contribution",explanation:"A simplified relative-rate model: glycolysis yields a net 2 ATP per glucose, while complete aerobic oxidation is represented as 28 additional ATP equivalents. Real cellular ATP yield varies with shuttle systems, proton leak, substrate, tissue and coupling; this is not a metabolic flux model."};
}
