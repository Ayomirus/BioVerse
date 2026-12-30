/* BioVerse 11.0 — cell division, protein trafficking, signalling and apoptosis */
(() => {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const division = {
    mitosis: [
      ["Interphase · preparation","The cell grows and duplicates its DNA during S phase. Each chromosome now consists of two sister chromatids. Centrosomes also duplicate in animal cells.","interphase","DNA has been replicated; the cell has not yet entered mitosis."],
      ["Prophase","Chromatin condenses into visible chromosomes. The mitotic spindle begins to form as centrosomes move apart; the nucleolus becomes less visible.","prophase","Each duplicated chromosome contains two sister chromatids joined at a centromere."],
      ["Prometaphase","The nuclear envelope breaks down. Spindle microtubules access chromosomes and attach to kinetochores; attachments are corrected until chromosomes are bi-oriented.","prometaphase","A kinetochore is a protein structure assembled at each centromere; it is not the centromere itself."],
      ["Metaphase","Chromosomes align near the metaphase plate. Sister kinetochores attach to opposite spindle poles, and the spindle-assembly checkpoint delays separation if attachment is incomplete.","metaphase","Alignment is a consequence of balanced spindle forces, not chromosomes actively choosing a line."],
      ["Anaphase","Cohesin holding sister chromatids is cleaved after separase activation. Sister chromatids separate and move toward opposite poles; each is now considered a daughter chromosome.","anaphase","The key event is sister-chromatid separation, not DNA replication."],
      ["Telophase","Chromosomes arrive at the poles and begin to decondense. New nuclear envelopes assemble around each chromosome set, and the spindle disassembles.","telophase","Two daughter nuclei form, each with one copy of the replicated genome."],
      ["Cytokinesis","A contractile actin–myosin ring constricts the animal cell membrane to form a cleavage furrow. The cytoplasm is partitioned into two daughter cells.","cytokinesis","Cytokinesis usually overlaps late mitosis. Plant cells instead build a cell plate that develops into a new partition."]
    ],
    meiosis: [
      ["Interphase · preparation","DNA replicates once before meiosis begins. Each chromosome consists of two sister chromatids; there is no DNA replication between meiosis I and meiosis II.","interphase","One S phase is followed by two successive nuclear divisions."],
      ["Prophase I","Homologous chromosomes pair by synapsis to form bivalents. Crossing over between non-sister chromatids can exchange DNA at chiasmata; the spindle forms and the nuclear envelope breaks down.","prophase","Crossing over occurs in prophase I, not in mitosis or normally in meiosis II."],
      ["Metaphase I","Homologous pairs align at the metaphase plate. Their orientation is independently assorted, creating different possible maternal/paternal chromosome combinations.","metaphase","Homologues, rather than sister chromatids, are oriented toward opposite poles."],
      ["Anaphase I","Homologous chromosomes separate to opposite poles. Centromeric cohesion is protected, so sister chromatids remain together.","anaphase","This reductional division halves the chromosome-set number; sister chromatids are not yet separated."],
      ["Telophase I · cytokinesis","The cell divides into two haploid cells (in chromosome-set terms), each chromosome still duplicated. A short interkinesis may follow, without another S phase.","telophase","Each cell has one homolog from each pair, but each chromosome still has two chromatids."],
      ["Prophase II","A new spindle forms in each haploid cell. Chromosomes re-condense if needed and nuclear envelopes break down where present.","prophase","Meiosis II resembles mitosis but starts with haploid cells and no intervening DNA replication."],
      ["Metaphase II","Chromosomes align individually. Sister kinetochores attach to opposite spindle poles.","metaphase","Individual chromosomes align, not homologous pairs."],
      ["Anaphase II","Centromeric cohesion is released and sister chromatids separate toward opposite poles.","anaphase","This equational division separates sister chromatids."],
      ["Telophase II · cytokinesis","Nuclei reform and the cells divide, producing up to four genetically distinct haploid products.","cytokinesis","In animal spermatogenesis four sperm may form; oogenesis typically produces one large ovum and polar bodies."]
    ]
  };
  let divisionMode="mitosis",divisionStep=0;
  const renderDivision=()=>{
    const stage=division[divisionMode][divisionStep];
    $("divisionTitle").textContent=stage[0];$("divisionDescription").textContent=stage[1];
    $("divisionFact").textContent=stage[3];$("divisionProgress").textContent="STEP "+(divisionStep+1)+" / "+division[divisionMode].length;
    $("divisionBar").style.width=((divisionStep+1)/division[divisionMode].length*100)+"%";
    $("divisionVisual").className="division-visual "+stage[2]+" "+divisionMode;
    $("divisionVisual").innerHTML=divisionVisualMarkup(divisionMode,stage[2]);
    $("divisionPrevious").disabled=divisionStep===0;$("divisionNext").disabled=divisionStep===division[divisionMode].length-1;
  };
  function divisionVisualMarkup(mode,stage){
    const pairs=mode==="meiosis"&&["prophase","prometaphase","metaphase"].includes(stage);
    const count=mode==="meiosis"&&stage==="cytokinesis"?4:stage==="cytokinesis"?2:2;
    const chromosomes=(pairs?'<i class="chromosome homolog-a"></i><i class="chromosome homolog-b"></i>':'<i class="chromosome"></i><i class="chromosome second"></i>');
    const cells=stage==="cytokinesis"?Array.from({length:count},()=>'<span class="division-cell"><i class="division-nucleus"></i></span>').join(""):'<span class="division-cell"><i class="division-nucleus">'+chromosomes+'</i></span>';
    return '<div class="division-poles"><span>SPINDLE POLE</span><span>SPINDLE POLE</span></div><div class="division-cells">'+cells+'</div><small>'+ (mode==="mitosis"?"One division · two genetically similar daughter cells":"Two divisions · up to four genetically distinct haploid products")+'</small>';
  }
  $("divisionMode").addEventListener("change",e=>{divisionMode=e.target.value;divisionStep=0;renderDivision();});
  $("divisionPrevious").addEventListener("click",()=>{divisionStep=Math.max(0,divisionStep-1);renderDivision();});
  $("divisionNext").addEventListener("click",()=>{divisionStep=Math.min(division[divisionMode].length-1,divisionStep+1);renderDivision();});
  $("divisionReset").addEventListener("click",()=>{divisionStep=0;renderDivision();});
  renderDivision();

  const routes={
    secreted:[
      ["Translation begins on a free ribosome","A ribosome begins translating an mRNA in the cytosol. An N-terminal signal peptide emerges from the ribosome for a protein destined for the secretory pathway.","ribosome"],
      ["SRP recognises the signal peptide","Signal-recognition particle (SRP) binds the emerging signal sequence and transiently pauses elongation, helping target the ribosome–nascent-chain complex to the ER.","srp"],
      ["Docking at the rough ER","The SRP–ribosome complex binds the SRP receptor. The ribosome engages the Sec61 translocon; SRP is released and translation resumes.","er"],
      ["Co-translational translocation and folding","The growing polypeptide enters the ER lumen through the translocon or is inserted into the membrane. Signal peptides may be cleaved; chaperones and quality-control systems assist folding.","fold"],
      ["COPII vesicle buds from ER","Cargo is packaged at ER exit sites into COPII-coated carriers, which move toward the ER–Golgi intermediate compartment and Golgi.","vesicle"],
      ["Golgi processing and sorting","Cargo moves through Golgi cisternae, where selected proteins undergo modifications such as glycosylation processing. Sorting at the trans-Golgi network directs cargo onward.","golgi"],
      ["Secretory vesicle and exocytosis","A secretory carrier travels to the plasma membrane, docks and fuses. Soluble cargo is released outside; membrane cargo becomes part of the plasma membrane.","release"]
    ],
    lysosome:[
      ["Translation and ER targeting","A lysosomal hydrolase is synthesised on a ribosome and enters the rough ER through the secretory pathway.","ribosome"],
      ["ER folding and quality control","The enzyme folds with chaperone assistance and receives initial N-linked oligosaccharides. Misfolded proteins are retained for quality control.","fold"],
      ["Golgi modification","In the Golgi, selected lysosomal enzymes receive a mannose-6-phosphate (M6P) targeting marker through a specialised recognition pathway.","golgi"],
      ["Sorting at the trans-Golgi network","M6P receptors bind tagged enzymes and package them into clathrin-associated transport carriers destined for endosomes.","vesicle"],
      ["Endosome delivery and acidification","Cargo reaches an endosome. The acidic environment promotes enzyme–receptor separation; M6P receptors recycle toward the Golgi.","endosome"],
      ["Lysosome maturation","Hydrolases reach the lysosomal compartment, where low pH supports their activity. They digest suitable macromolecular cargo delivered by endocytosis or autophagy.","lysosome"]
    ],
    membrane:[
      ["Translation and ER insertion","A membrane protein is translated and inserted into the ER membrane through a translocon. Hydrophobic segments act as membrane-spanning or signal-anchor sequences.","er"],
      ["Membrane folding and assembly","Chaperones and ER quality control help the protein fold and assemble. Incorrectly folded proteins may be retained and degraded rather than exported.","fold"],
      ["COPII export","Export-competent membrane proteins are concentrated into COPII-coated carriers leaving the ER.","vesicle"],
      ["Golgi maturation","The protein traverses Golgi compartments and may undergo glycan processing or other modifications.","golgi"],
      ["Vesicle targeting and fusion","Sorting signals and trafficking machinery direct the carrier to the appropriate plasma-membrane domain; tethering and SNARE proteins help membrane fusion.","release"],
      ["Functional membrane protein","The protein is now part of the plasma membrane, with its orientation preserved during trafficking. It may act as a receptor, channel, transporter or adhesion molecule.","membrane"]
    ]
  };
  let routeName="secreted",routeStep=0;
  const routeRender=()=>{
    const s=routes[routeName][routeStep];$("trafficTitle").textContent=s[0];$("trafficDescription").textContent=s[1];
    $("trafficProgress").textContent="STEP "+(routeStep+1)+" / "+routes[routeName].length;$("trafficBar").style.width=((routeStep+1)/routes[routeName].length*100)+"%";
    $("trafficVisual").className="traffic-visual traffic-"+s[2];$("trafficVisual").innerHTML='<span class="traffic-organelle">'+({ribosome:"RIBOSOME",srp:"SRP + SIGNAL",er:"ROUGH ER",fold:"ER LUMEN",vesicle:"COPII CARRIER",golgi:"GOLGI",release:"EXOCYTOSIS",endosome:"ENDOSOME",lysosome:"LYSOSOME",membrane:"PLASMA MEMBRANE"}[s[2]])+'</span><span class="traffic-cargo">●</span><small>Follow the cargo through the endomembrane system</small>';
    $("trafficPrevious").disabled=routeStep===0;$("trafficNext").disabled=routeStep===routes[routeName].length-1;
  };
  $("trafficDestination").addEventListener("change",e=>{routeName=e.target.value;routeStep=0;routeRender();});
  $("trafficPrevious").addEventListener("click",()=>{routeStep=Math.max(0,routeStep-1);routeRender();});
  $("trafficNext").addEventListener("click",()=>{routeStep=Math.min(routes[routeName].length-1,routeStep+1);routeRender();});
  $("trafficReset").addEventListener("click",()=>{routeStep=0;routeRender();});
  routeRender();

  const pathways={
    gpcr:[
      ["Ligand binds the GPCR","A signalling molecule binds a G-protein-coupled receptor (GPCR), stabilising a receptor conformation that can activate a heterotrimeric G protein.","A ligand is not necessarily entering the cell; many ligands bind to the extracellular face of the receptor."],
      ["G protein activation","The receptor acts as a guanine-nucleotide exchange factor: Gα releases GDP and binds GTP. Gα-GTP and Gβγ can regulate downstream effectors.","The G protein is switched by GDP–GTP exchange, not by phosphorylation of the G protein itself."],
      ["Effector generates second messenger","In this example, Gαs activates adenylyl cyclase, which converts ATP to cyclic AMP (cAMP). Other GPCRs can regulate different effectors and messengers.","The pathway shown is one GPCR example, not a universal response of every GPCR."],
      ["Protein kinase A activation","cAMP binds regulatory subunits of protein kinase A (PKA), releasing catalytic subunits that phosphorylate selected target proteins.","Phosphorylation can increase or decrease a target's activity depending on the protein and site."],
      ["Cellular response","Target-protein changes alter cell behaviour, such as enzyme activity, ion-channel conductance or gene transcription.","The outcome depends on cell type, receptor subtype, signal strength and the proteins present."],
      ["Signal termination","Gα hydrolyses GTP to GDP, phosphodiesterases degrade cAMP, and protein phosphatases remove phosphate groups. Receptors may also desensitise.","Turning a signal off is an active, regulated part of signalling."]
    ],
    rtk:[
      ["Growth factor binds receptor","A growth factor binds the extracellular domain of a receptor tyrosine kinase (RTK), often promoting receptor dimerisation or rearrangement.","Different RTKs have different ligand-binding and activation mechanisms."],
      ["Receptor trans-autophosphorylation","The kinase domains phosphorylate tyrosine residues on the receptor tails, creating docking sites for signalling proteins.","The phosphate groups are added to receptor tyrosines using ATP."],
      ["Adaptor and Ras activation","Adaptor proteins recruit a guanine-nucleotide exchange factor such as SOS, which promotes GDP release from Ras so GTP can bind.","Ras is a small monomeric GTPase, distinct from the heterotrimeric G proteins used by GPCRs."],
      ["MAP kinase cascade","Ras-GTP activates a kinase cascade: Raf (MAPKKK) → MEK (MAPKK) → ERK (MAPK).","Sequential phosphorylation can amplify and shape the signal."],
      ["Cellular response","ERK phosphorylates cytoplasmic targets and can influence transcription factors, changing proliferation, differentiation or survival programmes.","A growth signal does not automatically mean a cell divides; context and checkpoints matter."],
      ["Signal attenuation","Ras hydrolyses GTP, phosphatases remove phosphates, and receptors can be internalised or degraded.","Persistent RTK/Ras signalling can contribute to disease, including cancer, when regulatory controls fail."]
    ]
  };
  let pathway="gpcr",signalStep=0,ligandBound=true;
  const signalRender=()=>{
    const s=pathways[pathway][signalStep];$("signalTitle").textContent=s[0];$("signalDescription").textContent=ligandBound?s[1]:"Without ligand binding, this example receptor remains inactive and the downstream pathway is not initiated. "+(signalStep===0?"Add ligand to begin.":"The later stages shown describe what would occur after receptor activation.");
    $("signalFact").textContent=s[2];$("signalProgress").textContent="STEP "+(signalStep+1)+" / "+pathways[pathway].length;$("signalBar").style.width=((signalStep+1)/pathways[pathway].length*100)+"%";
    $("signalVisual").className="signal-visual "+pathway+" "+(ligandBound?"signal-on":"signal-off");$("signalVisual").innerHTML='<span class="signal-ligand">'+(ligandBound?"● LIGAND":"○ NO LIGAND")+'</span><span class="signal-receptor">'+(pathway==="gpcr"?"GPCR":"RTK")+'</span><span class="signal-node"></span><span class="signal-node"></span><span class="signal-node"></span><small>'+ (ligandBound?"Signal relay":"Pathway inactive")+'</small>';
    $("signalPrevious").disabled=signalStep===0;$("signalNext").disabled=signalStep===pathways[pathway].length-1||!ligandBound;
  };
  $("signalPathway").addEventListener("change",e=>{pathway=e.target.value;signalStep=0;signalRender();});
  $("signalLigand").addEventListener("change",e=>{ligandBound=e.target.checked;if(!ligandBound)signalStep=0;signalRender();});
  $("signalPrevious").addEventListener("click",()=>{signalStep=Math.max(0,signalStep-1);signalRender();});
  $("signalNext").addEventListener("click",()=>{signalStep=Math.min(pathways[pathway].length-1,signalStep+1);signalRender();});
  $("signalReset").addEventListener("click",()=>{signalStep=0;ligandBound=true;$("signalLigand").checked=true;signalRender();});
  signalRender();

  const apoptosisStages={
    intrinsic:[
      ["Cell stress is sensed","DNA damage, growth-factor withdrawal, severe oxidative stress or other intracellular insults can shift BCL-2-family control toward apoptosis.","stress"],
      ["BAX/BAK become activated","Pro-apoptotic BAX and BAK oligomerise in the outer mitochondrial membrane, causing mitochondrial outer-membrane permeabilisation (MOMP).","mitochondria"],
      ["Cytochrome c is released","Cytochrome c enters the cytosol and binds APAF-1; with ATP/dATP, APAF-1 assembles the apoptosome.","cytochrome"],
      ["Initiator caspase-9 activates","The apoptosome recruits and activates procaspase-9, which then activates executioner caspases such as caspase-3 and caspase-7.","caspase"],
      ["Execution phase","Executioner caspases cleave many cellular substrates. The cell shrinks, chromatin condenses, DNA is fragmented and membrane blebs form.","execution"],
      ["Apoptotic bodies are cleared","The cell fragments into membrane-bound apoptotic bodies. Phosphatidylserine exposure and other signals promote phagocytic clearance, usually with limited inflammation.","clearance"]
    ],
    extrinsic:[
      ["Death ligand binds its receptor","A death ligand such as Fas ligand or TRAIL binds its matching cell-surface death receptor.","stress"],
      ["Death-inducing signalling complex forms","Receptor clustering recruits adaptor proteins such as FADD and procaspase-8 (or -10), assembling a DISC.","receptor"],
      ["Initiator caspase-8 activates","Procaspase-8 molecules are brought together and activated at the DISC.","caspase"],
      ["Executioner caspases activate","Caspase-8 activates caspase-3 and -7 directly; in some cells it also cleaves BID to engage mitochondrial amplification.","execution"],
      ["Execution phase","Executioner caspases dismantle selected cellular structures and activate nucleases, producing characteristic apoptotic morphology.","fragment"],
      ["Apoptotic bodies are cleared","Phagocytes recognise eat-me signals, including exposed phosphatidylserine, and remove apoptotic material.","clearance"]
    ]
  };
  let deathPath="intrinsic",deathStep=0;
  const deathRender=()=>{
    const s=apoptosisStages[deathPath][deathStep],stress=Number($("cellStress").value),survival=$("survivalSignal").checked;
    $("stressValue").textContent=stress+"%";
    $("deathTitle").textContent=s[0];$("deathDescription").textContent=s[1];$("deathFact").textContent=s[2]==="stress"?(survival?"Survival signalling can raise the threshold for intrinsic apoptosis, but does not guarantee protection from severe damage.":"With survival signalling reduced, pro-apoptotic BH3-only proteins can more readily neutralise anti-apoptotic BCL-2-family proteins."):"Apoptosis is a regulated cell-death programme; it is distinct from accidental membrane rupture in necrosis.";
    $("deathProgress").textContent="STEP "+(deathStep+1)+" / "+apoptosisStages[deathPath].length;$("deathBar").style.width=((deathStep+1)/apoptosisStages[deathPath].length*100)+"%";
    $("deathVisual").className="death-visual "+s[2]+" "+(stress>=70&&!survival?"stress-high":"stress-low");$("deathVisual").innerHTML='<span class="death-cell"><i></i></span><span class="death-label">'+(deathStep<2?"CELL RESPONSE":deathStep<4?"CASPASE ACTIVATION":"APOPTOTIC DISMANTLING")+'</span><small>'+(survival?"SURVIVAL SIGNAL PRESENT":"SURVIVAL SIGNAL REDUCED")+'</small>';
    $("deathPrevious").disabled=deathStep===0;$("deathNext").disabled=deathStep===apoptosisStages[deathPath].length-1;
    $("deathStatus").textContent=stress>=70&&!survival?"High stress · apoptosis pathway permissive":survival?"Survival signalling present · threshold modified":"Lower stress · outcome depends on context";
  };
  $("deathPathway").addEventListener("change",e=>{deathPath=e.target.value;deathStep=0;deathRender();});
  $("cellStress").addEventListener("input",deathRender);$("survivalSignal").addEventListener("change",deathRender);
  $("deathPrevious").addEventListener("click",()=>{deathStep=Math.max(0,deathStep-1);deathRender();});
  $("deathNext").addEventListener("click",()=>{deathStep=Math.min(apoptosisStages[deathPath].length-1,deathStep+1);deathRender();});
  $("deathReset").addEventListener("click",()=>{deathStep=0;$("cellStress").value=55;$("survivalSignal").checked=true;deathRender();});
  deathRender();
})();