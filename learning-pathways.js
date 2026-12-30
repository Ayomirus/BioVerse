/* BioVerse 8.0 — cross-disciplinary pathways and concept search */
(()=>{
"use strict";
const pathways=[
{id:"molecular",name:"From DNA to living cells",level:"MOLECULES → CELLS",description:"Trace how biological information is stored, copied and expressed, then see how cells use the resulting proteins.",steps:[
{title:"DNA stores information",body:"Explore the double helix, complementary base pairing and how a nucleotide sequence carries biological information.",target:"genetics-lab",label:"Open Genetics Lab"},
{title:"Copy the genetic material",body:"Follow replication from strand separation through primer placement, DNA synthesis and ligation.",target:"genetics-lab",label:"Explore replication"},
{title:"Express a gene",body:"Connect transcription, RNA processing and ribosomal translation to the production of a polypeptide.",target:"gene-expression-lab",label:"Explore gene expression"},
{title:"Build and maintain a cell",body:"Explore organelles and how cellular structures support metabolism, transport and protein processing.",target:"cell-lab",label:"Enter Cell Lab"},
{title:"Inherit variation",body:"Connect alleles and inheritance patterns to the genetic variation available to populations.",target:"evolution-lab",label:"Explore Evolution"}
]},
{id:"signals",name:"From neural signals to body systems",level:"CELLS → ORGANISMS",description:"Follow electrical and chemical communication from a single neuron to coordinated physiological responses.",steps:[
{title:"Meet a neuron",body:"Identify dendrites, soma, axon, myelin and terminals, and explore how a neuron is organised.",target:"neuroscience-lab",label:"Explore the neuron"},
{title:"Generate an action potential",body:"Trace threshold, sodium-channel activation, potassium-channel opening and recovery of the membrane.",target:"neuroscience-lab",label:"Explore action potentials"},
{title:"Communicate at a synapse",body:"Follow calcium-dependent vesicle release and receptor-mediated postsynaptic responses.",target:"neuroscience-lab",label:"Explore synapses"},
{title:"Coordinate organ systems",body:"Investigate how cardiovascular, respiratory, renal and endocrine systems respond together to changing conditions.",target:"physiology-lab",label:"Enter Physiology Lab"},
{title:"Connect adaptation and evolution",body:"Consider how inherited variation in physiological traits can influence survival and reproduction.",target:"evolution-lab",label:"Explore adaptation"}
]},
{id:"cosmos",name:"From our planet to the cosmos",level:"PLANETS → UNIVERSE",description:"Begin with our planetary neighbourhood, then zoom outward to the large-scale structures of the universe.",steps:[
{title:"Explore the Solar System",body:"Compare the eight planets, their properties and their orbital periods around the Sun.",target:"cosmos-explorer",label:"Launch Cosmos Explorer"},
{title:"Understand orbital motion",body:"Advance model time and compare orbital periods. Use Kepler's third law to relate orbital period and distance.",target:"cosmos-explorer",label:"Run orbital experiment"},
{title:"Investigate stars and galaxies",body:"Explore how stars form, evolve and gather into galaxies across cosmic time.",target:"article-space",label:"Read the cosmos overview"},
{title:"Find the conditions for life",body:"Connect planetary environments, chemistry and the biological organisation explored in the Cell Lab.",target:"cell-lab",label:"Explore cellular life"}
]},
{id:"evolution",name:"How populations change",level:"GENES → POPULATIONS",description:"Connect mutation and inheritance to natural selection, genetic drift and evolutionary change across generations.",steps:[
{title:"Create heritable variation",body:"Explore mutations and the ways DNA sequence changes can affect gene products.",target:"gene-expression-lab",label:"Explore mutation"},
{title:"Pass alleles between generations",body:"Use inheritance models to examine how alleles can be transmitted from parents to offspring.",target:"genetics-lab",label:"Explore inheritance"},
{title:"Apply selection pressure",body:"Change the environment and observe how differential survival and reproduction alter a population.",target:"evolution-lab",label:"Run selection experiment"},
{title:"Compare evolutionary mechanisms",body:"Distinguish natural selection from genetic drift, bottlenecks and other sources of frequency change.",target:"evolution-lab",label:"Explore population change"}
]}
];
const concepts=[
["Action potential","A rapid, temporary change in neuronal membrane voltage.","neuroscience-lab"],
["Active transport","Movement across a membrane using energy, often against a gradient.","cell-lab"],
["Allele","One of the alternative forms of a genetic locus.","genetics-lab"],
["ATP synthesis","Formation of ATP using an energy source such as a proton gradient.","cell-lab"],
["Cardiac output","Blood volume pumped by one ventricle per minute.","physiology-lab"],
["Cell membrane","A selectively permeable boundary that regulates exchange and signalling.","cell-lab"],
["DNA replication","The process of copying DNA before cell division.","genetics-lab"],
["Gene expression","The use of genetic information to produce functional RNA or protein.","gene-expression-lab"],
["Genetic drift","Random changes in allele frequencies, especially strong in small populations.","evolution-lab"],
["Homeostasis","Dynamic regulation of internal conditions within viable ranges.","physiology-lab"],
["Kepler's third law","The relationship between orbital period and the size of an orbit.","cosmos-explorer"],
["Mitochondrion","An organelle central to aerobic ATP production in eukaryotic cells.","cell-lab"],
["Natural selection","Differential reproductive success associated with heritable variation.","evolution-lab"],
["Neurotransmitter","A chemical messenger released at many synapses.","neuroscience-lab"],
["Osmosis","Net movement of water across a selectively permeable membrane.","cell-lab"],
["Photosynthesis","Conversion of light energy into chemical energy in photosynthetic organisms.","cell-lab"],
["Ribosome","A molecular machine that translates mRNA into a polypeptide.","gene-expression-lab"],
["Synapse","A specialised junction where one neuron communicates with another cell.","neuroscience-lab"],
["Transcription","Synthesis of RNA using a DNA template.","gene-expression-lab"],
["Translation","Decoding mRNA to assemble a polypeptide at a ribosome.","gene-expression-lab"]
];
let activePath=0,step=0;
const $=id=>document.getElementById(id);
function renderPath(){const p=pathways[activePath],s=p.steps[step];$("pathwayLevel").textContent=p.level;$("pathwayTitle").textContent=p.name;$("pathwayDescription").textContent=p.description;$("pathwayStepNumber").textContent="STEP "+(step+1)+" / "+p.steps.length;$("pathwayStepTitle").textContent=s.title;$("pathwayStepBody").textContent=s.body;$("pathwayOpen").textContent=s.label;$("pathwayOpen").href="#"+s.target;$("pathwayProgress").style.width=((step+1)/p.steps.length*100)+"%";$("pathwayPrevious").disabled=step===0;$("pathwayNext").disabled=step===p.steps.length-1;document.querySelectorAll("[data-pathway]").forEach(b=>{const on=Number(b.dataset.pathway)===activePath;b.classList.toggle("active",on);b.setAttribute("aria-pressed",String(on));});}
document.querySelectorAll("[data-pathway]").forEach(b=>b.addEventListener("click",()=>{activePath=Number(b.dataset.pathway);step=0;renderPath();}));
$("pathwayPrevious").addEventListener("click",()=>{step=Math.max(0,step-1);renderPath();});
$("pathwayNext").addEventListener("click",()=>{step=Math.min(pathways[activePath].steps.length-1,step+1);renderPath();});
function searchConcepts(){const q=$("conceptSearch").value.trim().toLowerCase(),found=concepts.filter(c=>!q||(c[0]+" "+c[1]).toLowerCase().includes(q));$("conceptResults").innerHTML="";$("conceptCount").textContent=found.length+" concepts";if(!found.length){$("conceptResults").innerHTML="<p class='concept-empty'>No matching concepts. Try a broader scientific term.</p>";return;}found.forEach(c=>{const a=document.createElement("a");a.className="concept-result";a.href="#"+c[2];const b=document.createElement("b"),p=document.createElement("span");b.textContent=c[0];p.textContent=c[1];a.append(b,p);$("conceptResults").append(a);});}
$("conceptSearch").addEventListener("input",searchConcepts);renderPath();searchConcepts();
})();
