/** BioVerse Evolution 4.4 — character-based cladistics teaching model.
 * Fitch parsimony on three candidate rooted trees; binary characters are illustrative. */
export const CLADISTIC_TAXA = ["Lamprey","Tuna","Salamander","Lizard","Mouse"];
export const CLADISTIC_CHARACTERS = [
 {name:"Vertebral column",states:[1,1,1,1,1]},
 {name:"Jaws",states:[0,1,1,1,1]},
 {name:"Four limbs",states:[0,0,1,1,1]},
 {name:"Amniotic egg",states:[0,0,0,1,1]},
 {name:"Hair",states:[0,0,0,0,1]}
];
export const CLADISTIC_TOPOLOGIES = [
 {id:"topologyA",label:"Tuna + (Salamander + (Lizard + Mouse))",tree:["Lamprey",["Tuna",["Salamander",["Lizard","Mouse"]]]]},
 {id:"topologyB",label:"Tuna + (Lizard + (Salamander + Mouse))",tree:["Lamprey",["Tuna",["Lizard",["Salamander","Mouse"]]]]},
 {id:"topologyC",label:"Tuna + (Mouse + (Salamander + Lizard))",tree:["Lamprey",["Tuna",["Mouse",["Salamander","Lizard"]]]]}
];
function fitch(node,states){
 if(typeof node==="string")return {set:new Set([states[node]]),steps:0};
 const left=fitch(node[0],states),right=fitch(node[1],states),intersection=new Set([...left.set].filter(x=>right.set.has(x)));
 return intersection.size?{set:intersection,steps:left.steps+right.steps}:{set:new Set([...left.set,...right.set]),steps:left.steps+right.steps+1};
}
export function scoreCladogram(topologyId="topologyA"){
 const topology=CLADISTIC_TOPOLOGIES.find(t=>t.id===topologyId)||CLADISTIC_TOPOLOGIES[0];
 const characterScores=CLADISTIC_CHARACTERS.map(character=>{
  const states=Object.fromEntries(CLADISTIC_TAXA.map((taxon,i)=>[taxon,character.states[i]]));
  return {character:character.name,steps:fitch(topology.tree,states).steps};
 });
 return {id:topology.id,label:topology.label,tree:topology.tree,characterScores,totalSteps:characterScores.reduce((sum,x)=>sum+x.steps,0),note:"Fitch parsimony counts the minimum state changes needed on each candidate tree. The lowest score is the most parsimonious among the supplied candidates, not proof of the true evolutionary history. The matrix is a simplified teaching dataset; it is not derived from DNA sequences or a comprehensive taxon sample."};
}
export function compareCladograms(){
 const scores=CLADISTIC_TOPOLOGIES.map(t=>scoreCladogram(t.id));
 const minimum=Math.min(...scores.map(x=>x.totalSteps));
 return {scores,best:scores.filter(x=>x.totalSteps===minimum).map(x=>x.id),minimumSteps:minimum,taxa:CLADISTIC_TAXA,characters:CLADISTIC_CHARACTERS};
}
