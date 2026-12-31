/* BioVerse Genetics 3.3 — qualitative gene regulation engine */
export function geneExpression({activator=50,chromatin=70,methylation=20,repressor=20}={}){
 const clamp=x=>Math.min(100,Math.max(0,Number(x)||0));
 const a=clamp(activator),c=clamp(chromatin),m=clamp(methylation),r=clamp(repressor);
 const accessibility=c*(1-m/125);
 const activation=a/100;
 const repression=1-r/125;
 const expression=Math.min(100,Math.max(0,accessibility*activation*repression));
 let state=expression<15?"Very low transcription":expression<40?"Low transcription":expression<70?"Moderate transcription":"High transcription";
 const factors=[];
 if(a>65)factors.push("activator binding favours transcription");
 if(c<35)factors.push("closed chromatin limits transcription-factor access");
 if(m>60)factors.push("DNA methylation is high in this simplified model");
 if(r>60)factors.push("repressor activity reduces transcription");
 if(!factors.length)factors.push("the combined regulatory inputs produce the displayed transcription level");
 return {activator:a,chromatin:c,methylation:m,repressor:r,accessibility,expression,state,factors,explanation:"A simplified promoter-level model: chromatin accessibility, transcriptional activators, methylation and repressors combine to alter relative transcription. It is not a quantitative epigenetic predictor; methylation effects are locus- and context-dependent."};
}
