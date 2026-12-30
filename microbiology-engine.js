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


/** BioVerse Microbiology 2.0 — conceptual innate/adaptive immune-response teaching model. */
export const IMMUNE_RESPONSE_STAGES=Object.freeze([
 {title:"Barrier defence",time:"Before entry",detail:"Skin, mucosal epithelia, mucus, cilia, antimicrobial molecules and normal microbiota reduce the chance that microbes establish an infection. Barrier integrity changes the illustrative entry pressure in this experiment."},
 {title:"Innate recognition",time:"Minutes to hours",detail:"Pattern-recognition receptors detect conserved microbial or damage-associated patterns. Cells and soluble mediators initiate local innate responses; recognition is not the same as identifying every pathogen species."},
 {title:"Inflammation and recruitment",time:"Hours",detail:"Cytokines and chemokines coordinate vascular changes and recruit leukocytes. Neutrophils and monocytes can enter affected tissue; inflammation is protective but can also damage tissue if excessive."},
 {title:"Phagocytosis and early control",time:"Hours to days",detail:"Neutrophils and macrophages engulf microbes, then use phagolysosomal enzymes and antimicrobial mechanisms to destroy many pathogens. Some microbes evade or survive these defences."},
 {title:"Antigen presentation",time:"Hours to days",detail:"Dendritic cells process antigen and present peptide fragments on MHC molecules. They provide co-stimulation and cytokine signals that help activate appropriate T cells in secondary lymphoid organs."},
 {title:"Clonal expansion",time:"Days",detail:"Antigen-specific B and T lymphocytes that receive the required signals proliferate and differentiate. The response is selective: lymphocytes with suitable receptors expand rather than every lymphocyte responding."},
 {title:"Effector response",time:"Days onward",detail:"Antibodies can neutralise pathogens, promote opsonisation and activate complement. Helper T cells coordinate responses; cytotoxic T cells can kill infected host cells. Which mechanisms dominate depends on the pathogen and tissue."},
 {title:"Memory",time:"After the response",detail:"Some activated B and T cells persist as memory cells, enabling a faster or stronger response after a later encounter with a related antigen. Memory is antigen-specific and is not guaranteed to prevent reinfection."}
].map(Object.freeze));
export function getImmuneResponseStage(index){return Number.isInteger(index)&&index>=0&&index<IMMUNE_RESPONSE_STAGES.length?{...IMMUNE_RESPONSE_STAGES[index]}:null;}
export function simulateImmuneResponse({pathogenLoad=55,barrierIntegrity=70,priorExposure=0}={}){
 const clamp=(value,min,max,fallback=min)=>Math.max(min,Math.min(max,Number.isFinite(Number(value))?Number(value):fallback));
 const load=clamp(pathogenLoad,0,100,55),barrier=clamp(barrierIntegrity,0,100,70),memory=clamp(priorExposure,0,100,0);
 const entryPressure=load*(1-barrier/100),innateActivation=clamp(entryPressure*.82,0,100),adaptiveActivation=clamp(entryPressure*(.34+memory/155),0,100);
 const estimatedOnsetHours=Number((72-memory*.48).toFixed(1)),responseBalance=clamp(innateActivation*.42+adaptiveActivation*.58,0,100);
 return {pathogenLoad:load,barrierIntegrity:barrier,priorExposure:memory,entryPressure:Number(entryPressure.toFixed(1)),innateActivation:Number(innateActivation.toFixed(1)),adaptiveActivation:Number(adaptiveActivation.toFixed(1)),estimatedOnsetHours,responseBalance:Number(responseBalance.toFixed(1)),interpretation:entryPressure<10?"Barrier protection limits the modelled entry pressure.":memory>50?"Prior exposure raises the modelled adaptive response.":"The model shows an early innate response followed by a slower adaptive response.",note:"Dimensionless educational model only. It is not a diagnosis, infection-risk calculator, vaccine-effect estimate or treatment predictor. Real immune responses depend on pathogen biology, host genetics, tissue, age, health, dose, route and many interacting pathways."};
}


/** BioVerse Microbiology 3.0 — non-operational horizontal gene-transfer teaching model. */
export const HORIZONTAL_TRANSFER_ROUTES=Object.freeze([
 {id:"conjugation",title:"Conjugation",detail:"A donor bacterium transfers plasmid DNA to a recipient through a contact-dependent transfer system. The transferred DNA may be maintained if it is compatible with the recipient and can replicate there. Real transfer depends on plasmid and host biology."},
 {id:"transformation",title:"Transformation",detail:"A competent bacterium takes up extracellular DNA released into its environment. DNA may be degraded, recombined into the chromosome or maintained as a replicon only when biological compatibility requirements are met."},
 {id:"transduction",title:"Transduction",detail:"A bacteriophage can move bacterial DNA between cells when host DNA is mistakenly packaged or transferred during a phage cycle. Generalised and specialised transduction differ in which bacterial genes can be moved."}
].map(Object.freeze));
export function getHorizontalTransferRoute(index){return Number.isInteger(index)&&index>=0&&index<HORIZONTAL_TRANSFER_ROUTES.length?{...HORIZONTAL_TRANSFER_ROUTES[index]}:null;}
export function simulateHorizontalGeneTransfer({donorPrevalence=25,environmentalDNA=30,phageTransferOpportunity=15,recipientPopulation=10000}={}){
 const clamp=(v,a,b,d=a)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const donor=clamp(donorPrevalence,0,100,25),dna=clamp(environmentalDNA,0,100,30),phage=clamp(phageTransferOpportunity,0,100,15),recipients=Math.round(clamp(recipientPopulation,100,1000000,10000));
 // Coefficients are deliberately abstract teaching weights, not measured transfer rates.
 const conjugation=1-Math.exp(-0.0009*donor),transformation=1-Math.exp(-0.00045*dna),transduction=1-Math.exp(-0.0003*phage);
 const noTransfer=(1-conjugation)*(1-transformation)*(1-transduction),combined=1-noTransfer;
 const gained=Math.round(recipients*combined);
 // Assign mutually exclusive first-acquisition contributions in route order so shares sum to 100%.
 const contributions={conjugation,transformation:(1-conjugation)*transformation,transduction:(1-conjugation)*(1-transformation)*transduction};
 const routeShare=combined?{conjugation:Number((contributions.conjugation/combined*100).toFixed(1)),transformation:Number((contributions.transformation/combined*100).toFixed(1)),transduction:Number((contributions.transduction/combined*100).toFixed(1))}:{conjugation:0,transformation:0,transduction:0};
 return {donorPrevalence:donor,environmentalDNA:dna,phageTransferOpportunity:phage,recipientPopulation:recipients,routeProbabilities:{conjugation:Number((conjugation*100).toFixed(3)),transformation:Number((transformation*100).toFixed(3)),transduction:Number((transduction*100).toFixed(3))},combinedTransferFraction:Number((combined*100).toFixed(3)),illustrativeRecipientsGainingTrait:gained,routeShare,interpretation:gained===0?"No transfer events are represented under these illustrative settings.": "The model combines three distinct horizontal-transfer routes; acquisition does not guarantee gene expression or a stable, beneficial phenotype.",note:"Dimensionless, non-operational teaching model. The route weights are invented for illustration, not observed frequencies or biological rate constants. It does not model DNA sequences, transfer machinery, phage infection protocols, gene expression, plasmid compatibility, fitness costs or clinical antimicrobial resistance."};
}

/** Microbiology 4.0 — conceptual biofilm matrix and antimicrobial penetration model. */
export function simulateBiofilm({founderCells=1000,matrixProduction=60,antimicrobialExposure=50,penetration=45,time=24}={}){
 const clamp=(v,a,b,d)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
 const founders=clamp(founderCells,100,1000000,1000),matrix=clamp(matrixProduction,0,100,60)/100,exposure=clamp(antimicrobialExposure,0,100,50)/100,penetrationInput=clamp(penetration,0,100,45)/100,hours=clamp(time,0,72,24);
 const biomass=founders*Math.exp(Math.min(8,.045*hours*(1-.35*matrix)));
 const effectivePenetration=penetrationInput+(1-penetrationInput)*(1-matrix)*.55;
 const localExposure=exposure*effectivePenetration;
 const planktonicSurvival=Math.exp(-2.2*exposure),biofilmSurvival=Math.exp(-2.2*localExposure*(1-.45*matrix));
 const matrixIndex=matrix*(1-Math.exp(-hours/12));
 return {founderCells:founders,matrixProduction:matrix*100,antimicrobialExposure:exposure*100,penetration:penetrationInput*100,time:hours,biomass:+biomass.toFixed(0),matrixIndex:+(matrixIndex*100).toFixed(1),effectivePenetration:+(effectivePenetration*100).toFixed(1),localExposure:+(localExposure*100).toFixed(1),planktonicSurvival:+(planktonicSurvival*100).toFixed(1),biofilmSurvival:+(biofilmSurvival*100).toFixed(1),note:"Conceptual biofilm teaching model. Extracellular polymeric substances (EPS) can alter diffusion, bind compounds and create chemical gradients; biofilm tolerance also reflects slow growth, stress responses and persister cells. This simplified index is not a pharmacokinetic model, clinical predictor or treatment recommendation."};
}
