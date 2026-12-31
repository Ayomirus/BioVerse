/* BioVerse Cosmos 7.2 — stellar evolution teaching engine */
export const STELLAR_STAGES = [
  {id:"cloud",name:"Molecular cloud",summary:"A cold, dense region of gas and dust collapses under gravity. Dense cores form; gravitational potential energy is converted into heat.",fraction:0.04},
  {id:"protostar",name:"Protostar",summary:"A growing, contracting protostar is heated by gravitational contraction. It is not yet powered by sustained hydrogen fusion in its core.",fraction:0.12},
  {id:"main-sequence",name:"Main sequence",summary:"Hydrostatic equilibrium is maintained as core hydrogen fusion supplies energy. Low-mass stars fuse hydrogen mainly through the proton–proton chain; more massive stars rely increasingly on the CNO cycle.",fraction:0.70},
  {id:"giant",name:"Giant / supergiant",summary:"After core hydrogen is depleted, the core contracts and the outer layers expand. The later path depends strongly on initial mass and composition.",fraction:0.88},
  {id:"remnant",name:"Stellar remnant",summary:"The star ends as a white dwarf, neutron star or black hole depending mainly on its initial mass and mass loss. The exact boundary is not a single universal number.",fraction:1}
];
export function stellarEvolution(massSolar=1,agePercent=50){
 const mass=Math.min(40,Math.max(.1,Number(massSolar)));
 const age=Math.min(100,Math.max(0,Number(agePercent)));
 const lifetimeGyr=Math.min(10000,Math.max(.003,10*Math.pow(mass,-2.5)));
 const fraction=age/100;
 let stageIndex=fraction<.04?0:fraction<.12?1:fraction<.70?2:fraction<.88?3:4;
 if(mass<.5 && fraction<.70) stageIndex=Math.min(stageIndex,2);
 const outcome=mass<8?"White dwarf":mass<25?"Neutron star (possible)": "Black hole (possible)";
 const fuel=stageIndex===2?"Core hydrogen fusion":stageIndex===3?"Post-main-sequence fusion / core contraction":"No stable main-sequence core hydrogen burning";
 const spectral=mass<.5?"Cool, low-mass red dwarf":mass<1.5?"Sun-like or somewhat hotter star":mass<8?"Hot, massive star":"Very massive, luminous star";
 return {massSolar:mass,agePercent:age,lifetimeGyr,stage:STELLAR_STAGES[stageIndex],stageIndex,remnant:outcome,fuel,spectral,scaleNote:"Teaching estimate: lifetime scales approximately as M/L, with a simplified mass–luminosity relation. Real lifetimes and endpoints depend on metallicity, rotation, binary interaction and mass loss."};
}
