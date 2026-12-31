// BioVerse 3.2 — sequence-driven transcription, translation and mutation teaching tools.
// Educational models; simplified gene regulation, RNA processing and translation kinetics.
const DNA=/^[ACGT]+$/;
const RNA=/^[ACGU]+$/;
const CODONS={
UUU:"Phe",UUC:"Phe",UUA:"Leu",UUG:"Leu",UCU:"Ser",UCC:"Ser",UCA:"Ser",UCG:"Ser",UAU:"Tyr",UAC:"Tyr",UAA:"STOP",UAG:"STOP",UGU:"Cys",UGC:"Cys",UGA:"STOP",UGG:"Trp",
CUU:"Leu",CUC:"Leu",CUA:"Leu",CUG:"Leu",CCU:"Pro",CCC:"Pro",CCA:"Pro",CCG:"Pro",CAU:"His",CAC:"His",CAA:"Gln",CAG:"Gln",CGU:"Arg",CGC:"Arg",CGA:"Arg",CGG:"Arg",
AUU:"Ile",AUC:"Ile",AUA:"Ile",AUG:"Met",ACU:"Thr",ACC:"Thr",ACA:"Thr",ACG:"Thr",AAU:"Asn",AAC:"Asn",AAA:"Lys",AAG:"Lys",AGU:"Ser",AGC:"Ser",AGA:"Arg",AGG:"Arg",
GUU:"Val",GUC:"Val",GUA:"Val",GUG:"Val",GCU:"Ala",GCC:"Ala",GCA:"Ala",GCG:"Ala",GAU:"Asp",GAC:"Asp",GAA:"Glu",GAG:"Glu",GGU:"Gly",GGC:"Gly",GGA:"Gly",GGG:"Gly"
};
const clean=(s,min=3,max=300)=>{const v=String(s||"").toUpperCase().replace(/\s+/g,"");if(v.length<min||v.length>max||!/^[ACGT]+$/.test(v))throw Error(`Enter ${min}–${max} DNA bases using A, C, G and T only.`);return v;};
export function transcribeCodingDNA(input){
 const dna=clean(input,3,300),rna=dna.replace(/T/g,"U");
 return {codingDNA:dna,mRNA:rna,templateDNA:[...dna].map(b=>({A:"T",T:"A",C:"G",G:"C"})[b]).join(""),steps:[{name:"Promoter recognition",detail:"RNA polymerase and transcription factors recognise regulatory DNA. This teaching sequence begins at the supplied transcribed region."},{name:"Local DNA unwinding",detail:"A short transcription bubble exposes the template strand; the DNA is not unwound along its entire length."},{name:"RNA chain elongation",detail:"RNA polymerase reads the template 3′→5′ and synthesises RNA 5′→3′ using complementary ribonucleotides."},{name:"Termination",detail:"RNA synthesis ends when the relevant termination pathway is reached. The exact mechanism differs among organisms."},{name:"RNA processing",detail:"For a eukaryotic pre-mRNA, a 5′ cap, intron splicing and a 3′ poly(A) tail are typical. This short model does not infer intron positions."}]};
}
export function translateRNA(input){
 const rna=String(input||"").toUpperCase().replace(/\s+/g,"");
 if(rna.length<3||rna.length>300||!RNA.test(rna))throw Error("Enter 3–300 RNA bases using A, C, G and U only.");
 const codons=[];let start=-1;
 for(let i=0;i+2<rna.length;i+=1){if(rna.slice(i,i+3)==="AUG"){start=i;break;}}
 if(start<0)return {rna,startFound:false,codons:[],protein:[],message:"No AUG start codon was found in this reading frame."};
 for(let i=start;i+2<rna.length;i+=3){const triplet=rna.slice(i,i+3),amino=CODONS[triplet];codons.push({index:(i-start)/3+1,triplet,amino,anticodon:amino==="STOP"?null:[...triplet].map(b=>({A:"U",U:"A",C:"G",G:"C"})[b]).join(""),site:amino==="STOP"?"Stop-codon recognition":"A site → P site",event:amino==="STOP"?"A release factor recognises the stop codon; no tRNA carries a stop-codon amino acid.":"A charged tRNA pairs its anticodon antiparallel to the mRNA codon; peptide transfer and ribosome translocation follow."});if(amino==="STOP")break;}
 const protein=codons.filter(c=>c.amino!=="STOP").map(c=>c.amino);
 return {rna,startFound:true,codons,protein,stopped:codons.some(c=>c.amino==="STOP"),message:codons.some(c=>c.amino==="STOP")?"A stop codon ended translation.":"No in-frame stop codon occurs before the supplied RNA ends."};
}
export function compareMutation(input,{kind="substitution",position=1,base="A",length=1}={}){
 const original=clean(input,3,300),i=Math.max(0,Math.min(original.length-1,Number(position)-1||0));
 const span=Math.max(1,Math.min(30,Number.isFinite(+length)?Math.trunc(+length):1));
 let changed=original;
 if(kind==="substitution"){if(!/^[ACGT]$/.test(base))throw Error("Replacement base must be A, C, G or T.");changed=original.slice(0,i)+base+original.slice(i+1);}
 else if(kind==="insertion"){if(!/^[ACGT]$/.test(base))throw Error("Inserted base must be A, C, G or T.");changed=original.slice(0,i)+base.repeat(span)+original.slice(i);}
 else if(kind==="deletion")changed=original.slice(0,i)+original.slice(i+span);
 else throw Error("Choose substitution, insertion or deletion.");
 const toRNA=s=>s.replace(/T/g,"U"),before=translateRNA(toRNA(original)),after=translateRNA(toRNA(changed));
 let effect="No protein-level comparison is possible because the original sequence has no AUG in the selected frame.";
 if(before.startFound&&after.startFound){
  const a=before.protein,b=after.protein;
  if(kind!=="substitution")effect="Insertion or deletion changes the downstream reading frame unless the net length change is a multiple of three.";
  else if(a.join("|")===b.join("|"))effect="The encoded amino-acid sequence is unchanged (a synonymous outcome).";
  else if(after.codons.some(c=>c.amino==="STOP")&&(!before.codons.some(c=>c.amino==="STOP")||after.codons.findIndex(c=>c.amino==="STOP")<before.codons.findIndex(c=>c.amino==="STOP")))effect="A premature stop codon may truncate the protein (nonsense outcome).";
  else effect="The amino-acid sequence changed; this is a missense or other coding-sequence consequence.";
 }
 return {original,mutated:changed,kind,position:i+1,length:span,before,after,effect};
}
export const geneticCode=CODONS;
