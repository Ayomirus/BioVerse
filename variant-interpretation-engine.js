/** BioVerse Genetics 3.4 — coding-variant consequence interpreter.
 * Sequence-level educational annotation; not clinical variant classification.
 */
import {compareMutation,geneticCode} from "./molecular-processes.js";
const clamp=(v,a,b)=>Math.max(a,Math.min(b,Number.isFinite(+v)?Math.trunc(+v):a));
export function interpretCodingVariant(sequence,{kind="substitution",position=7,base="A",length=1}={}){
 const result=compareMutation(sequence,{kind,position,base,length});
 const start=result.before.codons.length?result.original.indexOf("ATG"):-1;
 const before=result.before,after=result.after;
 const codonIndex=start<0?-1:Math.floor((result.position-1-start)/3);
 const originalCodon=codonIndex>=0?result.original.slice(start+codonIndex*3,start+codonIndex*3+3):"";
 const alteredCodon=codonIndex>=0?result.mutated.slice(start+codonIndex*3,start+codonIndex*3+3):"";
 const originalAA=geneticCode[originalCodon.replace(/T/g,"U")]||"—";
 const alteredAA=geneticCode[alteredCodon.replace(/T/g,"U")]||"—";
 const delta=result.mutated.length-result.original.length;
 let consequence="Coding consequence not resolved";
 if(kind==="substitution"){
  if(originalCodon.length!==3||alteredCodon.length!==3)consequence="Variant lies outside the translated codon range in this simplified reading frame.";
  else if(originalAA===alteredAA)consequence="Synonymous: this codon change preserves the encoded amino acid.";
  else if(alteredAA==="STOP")consequence="Nonsense: the altered codon becomes a stop codon and may truncate the protein.";
  else if(originalAA==="STOP")consequence="Stop-loss: the original stop codon is changed; translation may continue until another in-frame stop.";
  else consequence="Missense: the codon change substitutes one amino acid for another.";
 }else if(kind==="insertion"||kind==="deletion"){
  consequence=Math.abs(delta)%3===0?"In-frame "+kind+": the reading frame is preserved, but amino acids may be added or removed.":"Frameshift: downstream codon grouping changes; an early stop may appear.";
 }
 const changedCodons=[];
 const max=Math.max(before.codons.length,after.codons.length);
 for(let i=0;i<max;i++){
  const a=before.codons[i],b=after.codons[i];
  if(!a||!b||a.triplet!==b.triplet||a.amino!==b.amino)changedCodons.push({index:i+1,reference:a?.triplet||"—",alternate:b?.triplet||"—",referenceAA:a?.amino||"—",alternateAA:b?.amino||"—"});
  if(changedCodons.length>=5)break;
 }
 return { ...result,consequence,originalCodon,alteredCodon,originalAA,alteredAA,deltaLength:delta,readingFrameChanged:kind!=="substitution"&&Math.abs(delta)%3!==0,proteinLength:{reference:before.protein.length,alternate:after.protein.length},changedCodons,scope:"Coding-sequence teaching annotation only. It does not establish pathogenicity, penetrance, protein structure, expression, splicing, population frequency or clinical significance. Real variant interpretation requires transcript selection, genomic context, evidence and expert review."};
}
