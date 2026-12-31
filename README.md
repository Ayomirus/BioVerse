# BioVerse

**Explore life. Understand science.**

BioVerse is an open-source science learning platform designed to make biology and the wider sciences easier to explore through clear explanations, interactive learning and visual experiences.

## Five-pillar structure

BioVerse is organised around five major scientific pillars: **Cell Lab**, **Genetics Laboratory**, **Physiology**, **Cosmos** and **Neuroscience**. Evolution, Microbiology and Ecology remain connected learning worlds. The homepage includes a dedicated entry hub for the five pillars. See the [five-pillar repository audit](docs/FIVE_PILLAR_AUDIT_2026-12-31.md) for the verified implementation snapshot and balanced next development cycle.

## Current features

- Responsive dark scientific interface
- Search and category filters for learning topics
- Interactive 3D animal-cell explorer with seven selectable structures and expanded explanations
- Five-question science knowledge check with explanations
- Starter content covering cell biology, genetics, evolution, neuroscience, physiology and astronomy
- No build step or framework required

## Run locally

1. Download or clone this repository.
2. Open `index.html` in a modern browser.

For a local development server, you can use the VS Code Live Server extension or run:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Create a public repository named `bioverse`.
2. Upload the project files to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select the `main` branch and `/ (root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Project structure

```text
BioVerse/
├── index.html
├── styles.css
├── script.js
├── README.md
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
└── LICENSE
```

## Scientific accuracy

BioVerse is an educational project, not a medical advice service. Scientific content should be checked against reliable primary literature, textbooks and reputable scientific institutions before publication. Contributors should include sources for substantive scientific claims and flag uncertainty where appropriate.

## Roadmap

- [ ] Expand the topic library with referenced articles
- [ ] Add accessible, labelled diagrams
- [ ] Add more interactive biology and astronomy models
- [ ] Add topic-specific quizzes and progress tracking
- [ ] Add a source and citation format for articles
- [ ] Improve accessibility and localization
- [ ] Establish a review process for scientific content

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before opening an issue or pull request.

## License

This project is released under the MIT License. See [LICENSE](LICENSE).


## Interactive 3D cell lab

The Cell Lab includes a browser-based 3D animal-cell model. Drag to rotate, pinch or scroll to zoom, and select visible structures to read about their roles. The model includes a cell membrane, nucleus, nucleolus, mitochondria with cristae, Golgi apparatus, ribosomes and vesicles.

The 3D renderer is loaded from the Three.js CDN when the lab is opened, so an internet connection is required for the full 3D experience. If WebGL or the CDN is unavailable, the original illustrated cell remains available as a fallback. The rest of the site does not require a build step.



### Cell Lab learning scope

The cell explorer covers the nucleus, mitochondria, cell membrane, Golgi apparatus, ribosomes, endoplasmic reticulum and lysosomes. The model is intentionally simplified: it is designed to support orientation and concept learning, not to represent exact organelle dimensions or positions. The knowledge check includes eight questions spanning cell biology, genetics, evolution, neuroscience and organelle function.


## BioVerse 2.2 — Advanced Cell Laboratory

The Cell Lab now adds individual organelle focus, a one-tap return to the complete-cell view, and guided schematic process animations for mitochondrial ATP-related activity, Golgi cargo packaging and ER-to-Golgi transport. The process descriptions explicitly distinguish these educational visualisations from molecular-scale simulations.

On touch devices, use one finger to rotate and pinch to zoom. Select an organelle from the list to bring it into focus. Use **Whole cell** to reset the camera and return to the overview. The process controls start or pause the selected guided animation.

The 3D geometry remains procedural Three.js geometry, with internal features such as mitochondrial cristae and nuclear chromatin represented as simplified teaching models. It is not a molecularly exact reconstruction. Rendering is capped to reduce GPU load on mobile devices, and the existing non-WebGL fallback is retained.

## BioVerse 2.3 — Detailed Mitochondrion Prototype

The 2.3 prototype adds a separate, procedural Three.js mitochondrion model in `mitochondrion.js`. Selecting the mitochondrion in the Cell Lab temporarily hides the overview-scale mitochondria and focuses the detailed model; selecting another organelle or using **Whole cell** restores the overview representation.

The prototype includes layered outer and inner membrane representations, an intermembrane-space layer, matrix volume, folded cristae, illustrative ATP-synthase complexes, sparse outer-membrane channel markers and a mitochondrial-DNA nucleoid feature. The ATP-process animation pulses cristae activity and rotates the ATP-synthase teaching models instead of sending decorative particles around the cell.

These structures are educational, procedural representations and are not atomic-resolution molecular models. The model is isolated in its own module so later GLB assets or improved geometry can replace it without rewriting the existing Cell Lab.

## BioVerse 2.4 — Detailed organelle inspection

The 2.4 development update extends focused inspection beyond the mitochondrion. Selecting the nucleus, plasma membrane, Golgi apparatus, endoplasmic reticulum, ribosome or lysosome reveals a dedicated procedural 3D teaching model with representative structural features. Selecting another organelle or using Whole Cell returns to the overview-scale cell.

These models are educational schematics built from Three.js geometry. They are not atomic-resolution reconstructions, and dimensions are not to scale. The mitochondrial prototype remains available as a separate, more extensively layered model. Biological process animations remain explanatory visualizations rather than molecular simulations.

Android/WebGL runtime testing is still required before this branch can be considered release-ready.


## BioVerse 3.0 — Genetics Laboratory

The Genetics Laboratory introduces an interactive Three.js teaching model with selectable views for DNA structure, chromosome packaging, DNA replication, transcription and translation. The model can be rotated by touch or pointer, zoomed with pinch or wheel gestures, and animated with the play control.

A base-pairing check reinforces complementary pairing (A–T and G–C in DNA; A–U in RNA). The inheritance simulator generates a Punnett square for selected single-gene parent genotypes and calculates expected genotype and phenotype proportions under a simple complete-dominance model.

The Genetics Lab is an educational introduction. Its 3D geometry is schematic rather than atomic-resolution, and its Mendelian cross is deliberately simplified. Many real traits are polygenic, influenced by the environment, or inherited through more complex patterns. Probabilities describe expected proportions over many offspring, not guaranteed outcomes for an individual family.

Android/WebGL testing is required before this development branch is considered release-ready.


## BioVerse 3.1 — Sequence-driven DNA replication

The Genetics Lab now includes a separate deterministic replication teaching engine in `replication-engine.js`. Learners can enter a parental DNA template (8–36 bases, written 3′→5′ from left to right) and step through helicase-mediated strand opening, single-strand-binding protein stabilisation, priming, continuous leading-strand synthesis, discontinuous lagging-strand synthesis as Okazaki fragments, RNA-primer replacement and ligation.

The simulator derives complementary sequences from the entered template and exposes each stage through previous, next, complete and reset controls. It is a sequence-aware educational model, not a real-time kinetic simulation, a full replisome reconstruction or an atomic-resolution model. The displayed enzyme actions and timing are simplified; bacterial and eukaryotic replication use different enzyme complexes.

The model follows the core principles that DNA polymerases extend a primer in the 5′→3′ direction, the leading strand is synthesised continuously, the lagging strand is synthesised in fragments, RNA primers are replaced, and ligase seals remaining nicks. Background references: [OpenStax, DNA Replication](https://openstax.org/books/concepts-biology/pages/9-2-dna-replication) and [NCBI Bookshelf, DNA Replication Mechanisms](https://www.ncbi.nlm.nih.gov/sites/books/NBK26850/).

The new simulator is isolated from the existing 3D renderer and inheritance calculator. Android browser/WebGL testing remains necessary before treating this development branch as fully release-ready.


## Genetics Laboratory — molecular process engines

The Genetics Laboratory includes a deterministic DNA replication walkthrough plus sequence-driven gene-expression experiments:

- **Transcription:** enter a coding DNA strand 5′→3′ and generate the corresponding mRNA. The paired template is shown 3′→5′. Promoter recognition, transcription-bubble formation, elongation, termination and eukaryotic RNA-processing concepts are described.
- **Translation:** enter mRNA and decode from the first AUG in the standard genetic code, listing codons, amino acids and stop-codon detection.
- **Mutation explorer:** compare substitution, insertion and deletion variants and inspect the predicted coding-sequence translation consequences.
- **Inheritance:** the existing Punnett-square tool remains a simplified single-gene, complete-dominance probability model.
- **3D genetics scene:** schematic enlarged models of DNA, chromosome, replication proteins, RNA polymerase, ribosome, tRNA and peptide are visual teaching aids, not atomic structures.

The sequence engines are educational abstractions. They do not model full promoter/regulatory architecture, intron annotation, real molecular kinetics, all translation initiation/elongation factors, or every organism-specific pathway. A mutation's biological effect cannot be inferred from sequence alone without gene, transcript, organism and cellular context.

Use the controls in the Genetics Laboratory to run each experiment. Sequence inputs are validated and the tools are designed to remain usable independently of WebGL availability.


## BioVerse 3.3 — Cell Process Laboratory

The Cell Lab adds two interactive, parameter-driven teaching experiments alongside the existing 3D cell and organelle inspection tools:

- **Membrane transport:** compare simple diffusion, facilitated diffusion, osmosis and ATP-dependent active transport. Change inside/outside solute concentrations and ATP availability to inspect direction and a conceptual relative-flux result.
- **Cellular respiration:** vary the number of glucose molecules and oxygen availability. Follow glycolysis, pyruvate oxidation, the citric acid cycle and oxidative phosphorylation, or the no-oxygen human-cell example of lactate fermentation.

The transport experiment is a conceptual model, not a measured kinetic simulation: it does not model specific transporter structures, membrane voltage, ion stoichiometry or detailed saturation curves. Osmosis is described in terms of water movement toward the higher solute concentration. The respiration experiment uses an approximate 30–32 ATP per glucose for typical eukaryotic aerobic respiration; actual yields vary with cell type and metabolic conditions. In the human-cell no-oxygen branch, fermentation regenerates NAD⁺ and does not add ATP beyond glycolysis.

These experiments are implemented in the standalone cell-processes.js module and do not replace or modify the existing 3D cell, organelle models or Genetics Lab.


## BioVerse 4.0 — Evolution Laboratory

The Evolution Lab introduces a population-level experiment in which learners can compare natural selection with genetic drift across generations. Users can change the environment, selection strength and mutation rate, advance one or ten generations, and apply a population bottleneck. The interface displays phenotype counts and frequencies as the population changes.

The model is a deliberately simplified haploid, two-phenotype teaching simulation with inherited traits, symmetric mutation and finite-population sampling. Selection changes expected reproductive contribution when a phenotype matches the selected environment; drift uses equal expected fitness and changes frequencies through random sampling. A bottleneck reduces the breeding population to a small random sample before the next expansion.

This is not a complete population-genetics model: it omits sexual reproduction, age structure, migration, recombination, dominance, multiple loci, explicit genotype frequencies and changing ecological interactions. Its illustrative fitness values should not be interpreted as measured biological estimates.


## BioVerse 4.1 — Testable evolution engine

The Evolution Lab's population logic is now separated into `evolution-engine.js`, independently testable from the browser interface. The engine provides deterministic seeded runs, selection, neutral genetic drift, symmetric mutation, population bottlenecks and generation expansion after a bottleneck. Its state snapshots are copied so the interface cannot mutate the simulation's internal population.

Seven automated tests cover reproducibility, selection response, neutral drift, mutation, bottleneck expansion and snapshot/reset isolation. The model remains a simplified haploid two-phenotype teaching experiment; it is not a full population-genetics simulator.

## BioVerse 5.0 — Neuroscience Laboratory

The Neuroscience Lab introduces a procedural 3D multipolar-neuron teaching model with dendrites, soma, nucleus, axon, illustrative myelin segments, nodes of Ranvier and axon terminals. Learners can rotate and zoom the model and send a schematic signal along the axon.

A guided action-potential experiment steps through resting potential, threshold, depolarisation, repolarisation, after-hyperpolarisation and return to rest. It explains voltage-gated Na+ and K+ channel states and distinguishes rapid repolarisation from the longer-term gradient-maintenance role of the Na+/K+ ATPase.

A chemical-synapse experiment lets learners vary an illustrative presynaptic stimulus and block postsynaptic receptors to examine action-potential arrival, calcium-dependent vesicle release and receptor-mediated postsynaptic response.

These are conceptual teaching models, not electrophysiology recordings or molecular simulations. Neuron geometry is schematic; the action-potential phases are representative; the synapse model does not specify a real neurotransmitter/receptor pair or model release probability, reuptake or detailed postsynaptic currents.


## BioVerse 6.0 — Physiology Laboratory

The Physiology Lab introduces an interactive, schematic 3D cardiorespiratory and renal overview and an integrated homeostasis experiment. Learners can adjust activity, hydration, environmental heat and blood glucose to explore illustrative cardiovascular, respiratory, thermoregulatory, renal and endocrine responses.

The model calculates teaching estimates for heart rate, stroke volume, cardiac output, minute ventilation, oxygen demand, sweat rate, ADH response, relative renal perfusion, and insulin/glucagon response. The accompanying explanation connects exercise demand, fluid balance, thermoregulation and glucose regulation.

These values are deliberately labelled as illustrative and are not clinical predictions or patient-specific measurements. The 3D anatomy is schematic rather than a precise anatomical reconstruction. The simulation is a conceptual model, not a validated physiological or pharmacokinetic simulator.


## BioVerse 6.1 — Testable physiology engine

The integrated homeostasis experiment now delegates its cardiovascular, respiratory, thermoregulatory, renal and endocrine teaching calculations to `physiology-engine.js`. The browser interface remains responsible for controls and presentation; the calculation engine is independently testable and clamps inputs to the experiment's supported ranges.

Six automated tests cover the resting baseline, exercise responses, hydration/ADH relationships, glucose-related endocrine responses, input bounds and explanatory feedback. These are illustrative equations and are not validated clinical predictions or patient-specific measurements.

## BioVerse 7.0 — Cosmos Explorer

The Cosmos Explorer adds a procedural 3D Solar System teaching model with the Sun and eight planets, selectable planet profiles, and a time-advance experiment. Learners can rotate and zoom the scene, choose a planet, and advance elapsed Earth days to compare approximate orbital progress.

Planetary orbital periods are based on approximate sidereal values. The visual model deliberately compresses orbital distances and exaggerates planetary sizes; it uses circular paths and simplified orbital geometry. It is not a precision ephemeris or a scale model. Planet facts are concise educational summaries, and the "known moons" field intentionally avoids a fixed count for giant planets because discoveries and classifications change.


## BioVerse 8.0 — Connected Learning

BioVerse now includes four guided cross-disciplinary learning pathways: DNA to living cells; neural signals to body systems; our planet to the cosmos; and how populations change. Each pathway is broken into navigable steps linking directly to relevant laboratories and learning articles.

A searchable concept library provides concise definitions and links each concept to the relevant laboratory. The library currently covers 20 foundational concepts across cell biology, genetics, evolution, neuroscience, physiology and astronomy.

The GitHub Actions validation workflow also runs a structural check for duplicate HTML IDs, broken in-page links, missing local JavaScript files and missing core laboratory sections. This supplements JavaScript syntax checks; it does not replace interactive browser, scientific-content or mobile-device testing.


## BioVerse 9.0 — Plant Cell and Photosynthesis Expansion

The Cell Lab now includes a separate interactive 3D plant-cell teaching model with a cellulose cell wall, plasma membrane, large central vacuole and tonoplast, chloroplasts with simplified thylakoid stacks, nucleus and mitochondria. Selectable structures have explanatory descriptions.

A photosynthesis experiment lets learners vary relative light, carbon-dioxide and water availability and identify the limiting input in a simplified limiting-factor model. The output is a relative teaching index, not a measured photosynthesis rate. The model does not simulate light saturation, temperature effects, stomatal regulation, photorespiration or species-specific physiology.

The original animal-cell explorer, organelle models, membrane transport and cellular respiration experiments are preserved.


## BioVerse quality assurance

See [QUALITY_ASSURANCE.md](QUALITY_ASSURANCE.md) for the distinction between automated checks and manual browser/device acceptance. Passing the GitHub Actions workflow confirms static syntax and structure checks only; it does not certify live WebGL rendering, mobile usability or scientific completeness.


## Cell Lab: advanced processes

The Cell Lab includes guided teaching experiments for mitosis and meiosis, protein trafficking through the endomembrane system, GPCR and receptor-tyrosine-kinase signalling examples, and intrinsic/extrinsic apoptosis. These are stepwise conceptual models with explicit simplifications, not molecularly exact simulations or quantitative predictors.


## Cell-cycle checkpoints

A fifth advanced Cell Lab investigation models the G1/S, G2/M and spindle-assembly checkpoints. Users can vary nutrient and growth-factor conditions, DNA damage, replication completion and chromosome attachment to explore why progression may pause. This is a qualitative teaching model, not a quantitative cell-fate predictor.

## BioVerse 5.3 — Advanced neuroscience experiments

The Neuroscience Lab now adds interactive neurotransmitter/receptor comparisons (glutamate, GABA, acetylcholine, dopamine and serotonin), a qualitative LTP/LTD-style plasticity experiment, excitatory/inhibitory temporal and spatial summation, an illustrative myelination/conduction comparison, and refractory-period explanations linked to the action-potential walkthrough. These are teaching models with explicit simplifications, not quantitative electrophysiology or clinical predictions.


## BioVerse 5.4 — Neural circuits and sensory coding

The Neuroscience Lab adds a Hill-style receptor occupancy explorer with EC₅₀ and efficacy controls, a small sensory/inhibitory/motor feed-forward circuit, and an exponential sensory adaptation experiment. These qualitative models teach saturation, inhibitory gating and adaptation; they are not fitted pharmacology, detailed network dynamics or predictions of real neural responses.


## BioVerse 5.5 — Spinal reflexes and motor control

The Neuroscience Lab adds a stretch-reflex teaching experiment linking muscle-spindle stretch input, a sensory afferent, spinal integration, alpha motor-neuron output and muscle force. A simplified inhibitory influence demonstrates reciprocal inhibition of an antagonist pathway, while a descending-drive control illustrates modulation of spinal output.

A second experiment demonstrates orderly motor-unit recruitment using three illustrative threshold groups (small/slow, medium fast fatigue-resistant, and large fast fatigable) and a bounded fatigue factor. It distinguishes recruitment from the additional role of motor-neuron firing rate in grading muscle force.

These are qualitative teaching models, not diagnostic reflex tests, electromyography, calibrated muscle mechanics or quantitative neuromuscular predictions. Their thresholds and force capacities are illustrative; real reflexes and muscle force depend on spindle dynamics, synaptic circuitry, motoneuron excitability, muscle mechanics, contraction history and descending control.


## BioVerse 5.6 — Neuromuscular transmission and muscle activation

Two further Neuroscience experiments connect motor-neuron output to skeletal-muscle contraction. The neuromuscular-junction model exposes motor-nerve input, presynaptic calcium entry, nicotinic-receptor blockade and acetylcholine breakdown influence, then reports whether the modelled end plate reaches a muscle-action-potential threshold.

The excitation–contraction model follows a muscle impulse to sarcoplasmic-reticulum calcium release, troponin activation and actin–myosin cross-bridge capacity. It includes an ATP availability control to teach ATP's roles in cross-bridge cycling and calcium reuptake.

Both are dimensionless conceptual models, not pharmacology, electrophysiology, measured muscle-force predictions or clinical tools. They omit detailed channel kinetics, end-plate currents, calcium transients, sarcomere mechanics and fibre-specific physiology.


## BioVerse 5.7 — Neural excitability and axon propagation

The Neuroscience Lab adds an interactive axonal-excitability experiment. Learners can vary stimulus strength and the interval after a previous impulse to distinguish threshold, all-or-none action-potential firing, absolute refractoriness and relative refractoriness. A myelination control compares an illustrative saltatory-conduction estimate with continuous conduction and reports a relative travel-time estimate.

The model explicitly does not claim to implement the Hodgkin–Huxley equations: it does not solve voltage-dependent sodium and potassium gating kinetics or the cable equation. Threshold shifts, refractory windows, conduction speeds and geometry are simplified teaching values, not measured physiology. The experiment is intended to explain qualitative relationships, not predict nerve conduction in a person.


## BioVerse 5.8 — Synaptic integration

Experiment 016 combines excitatory postsynaptic potentials (EPSPs) and inhibitory postsynaptic potentials (IPSPs). Learners vary the number of simultaneous inputs to explore spatial summation and input frequency to explore temporal summation, then observe a modelled membrane potential relative to firing threshold.

This is a linear, dimensionless teaching model, not a compartmental neuron simulation. Its EPSP/IPSP increments and temporal gain are illustrative. Real integration depends on synaptic conductances, reversal potentials, dendritic geometry, membrane time constants and nonlinear channel activity. The experiment does not predict a real neuron's firing behaviour.


## BioVerse Microbiology 2.0 — Host defence and immune response

The Microbiology Lab now includes an interactive host-defence experiment. Learners can vary an illustrative pathogen challenge, barrier integrity and prior antigen-specific exposure, then compare modelled entry pressure, innate activation, adaptive activation and an illustrative response-onset interval. An eight-stage guided sequence covers physical barriers, innate recognition, inflammation and leukocyte recruitment, phagocytosis, antigen presentation, clonal expansion, effector mechanisms and immune memory.

The stage explanations distinguish innate pattern recognition from antigen-specific adaptive immunity, and describe antigen presentation through MHC, lymphocyte clonal expansion, antibody functions and T-cell effector roles. The model uses dimensionless teaching indices to make relationships explorable; its percentages and onset values are not biological measurements, infection-risk estimates, vaccine-effect estimates, diagnoses or treatment predictions. Real immune responses depend on pathogen biology, host and tissue context, dose, route and many interacting pathways.


## BioVerse Microbiology 3.0 — Horizontal gene transfer

The Microbiology Lab now includes an interactive comparison of three horizontal gene-transfer routes: conjugation (contact-dependent plasmid transfer), transformation (uptake of extracellular DNA by competent cells) and transduction (bacteriophage-mediated DNA movement). Learners can vary abstract donor prevalence, environmental-DNA availability, phage-mediated transfer opportunity and recipient-population size, then compare the route-specific and combined illustrative indices.

The experiment reinforces that horizontal gene transfer is distinct from vertical inheritance and can contribute to microbial adaptation. Acquisition does not guarantee gene expression, stable inheritance or a beneficial phenotype. The route weights are invented dimensionless teaching parameters, not observed transfer frequencies or biological rate constants. The experiment does not model DNA sequences, transfer machinery, laboratory conditions, gene-expression regulation, plasmid compatibility or clinical antimicrobial-resistance outcomes. It is an educational model, not a laboratory protocol.


## BioVerse Ecology 1.0 — Predator–prey dynamics

The platform now includes an Ecology Lab with a parameter-driven predator–prey teaching experiment. Learners can vary initial prey and predator populations, the prey resource-capacity limit and predation pressure, then inspect a sampled population trajectory and final population ranges.

The deterministic model combines logistic prey growth with predator-dependent consumption and a simple predator conversion/death relationship. Both populations share the same chart scale. It is not calibrated to any real species or ecosystem and omits age structure, seasonality, spatial refuges, disease, alternative prey, stochasticity and species-specific parameters. Values are model units, not field measurements or ecological forecasts.


## BioVerse Ecology 2.0 — Food webs and nutrient recycling

The Ecology Lab now includes a trophic-energy budget experiment. Learners can vary producer energy input and illustrative transfer efficiencies from producers to herbivores and from herbivores to carnivores. A separate decomposition control explores how much organic matter is returned to an available nutrient pool. The display compares energy available at three trophic levels and diagrams the decomposer-mediated return of mineral nutrients to producers.

The model reinforces two distinct ecological principles: energy flows through trophic levels and is ultimately dissipated as heat, while matter and nutrients can be recycled. The frequently taught ~10% trophic transfer is a rough generalisation, not a universal constant. All numerical coefficients are teaching assumptions, not field measurements or species-specific estimates. The experiment is not a complete food-web or biogeochemical-cycle model.


## BioVerse Evolution 4.2 — Population genetics and divergence

The Evolution Lab adds two diploid, single-locus experiments:

- **Allele and genotype dynamics:** explore an autosomal two-allele model with viability selection, dominance, forward and reverse mutation, migration from a source population, and finite-population sampling. The display compares observed genotype frequencies with Hardy–Weinberg expectations calculated from the final allele frequency.
- **Population divergence:** compare two isolated finite populations experiencing opposing selection. Track allele-frequency divergence across generations.

These are reproducible stochastic teaching models, not species-specific forecasts. The first uses a Wright–Fisher-style generation update with random mating and genotype viability selection. The divergence experiment uses diploid genotype fitness and finite gene-copy sampling; its allele-frequency gap is not a reproductive-isolation metric and does not prove speciation. Neither model includes polygenic traits, linkage, recombination, age structure, complex demography, ecological feedback or empirical parameter fitting.


### Evolution 4.3 — Quantitative trait selection

A third Evolution experiment compares directional, stabilizing and disruptive selection acting on a continuously varying trait. The teaching model creates a finite population with normally distributed inherited trait values, applies an illustrative fitness curve, samples parents according to relative fitness and adds normally distributed inherited variation to offspring. It reports the final mean, standard deviation and trait histogram.

The model is an abstract demonstration of how selection can shift or reshape a trait distribution. It does not infer genetic architecture, heritability, real organism fitness, or the causes of a measured trait distribution. Its fitness curves and variation parameters are illustrative.


### Evolution 4.4 — Phylogenetics and cladistics

The Evolution Lab now includes a small character matrix for five vertebrate taxa and three candidate rooted trees. It scores each candidate using Fitch parsimony: for each binary character, the algorithm calculates the minimum number of state changes required by that tree. Learners can inspect the character-by-character score and compare the total number of inferred changes.

The lowest score is only the most parsimonious candidate among the three supplied trees under this simplified matrix. This is not a sequence-based phylogenetic inference, does not establish the true tree of life, and has no statistical branch support. The character matrix is an illustrative teaching dataset, not a curated empirical dataset.


### Evolution 4.5 — Reproductive isolation

A new experiment separates prezygotic barriers (temporal, habitat, behavioural, mechanical and gametic compatibility) from postzygotic barriers (hybrid survival and fertility). Learners can vary each conditional pass-through value and see how the product of successive gates changes an illustrative gene-flow index.

The model is intentionally transparent: its values are user-controlled teaching assumptions, not measured biological rates. Real reproductive isolation can be partial, asymmetric, environment-dependent and genetically complex. Reduced modelled gene flow is not proof that two populations are separate species, and this calculator does not infer speciation.


### Evolution 4.6 — Molecular sequence divergence

A molecular-evolution experiment generates two descendant nucleotide sequences from a shared ancestor under the Jukes–Cantor 1969 (JC69) substitution model. Learners can vary sequence length, substitution rate, elapsed time and random seed, then compare observed pairwise differences with the JC69 corrected distance. The display also separates transitions from transversions and shows a short sample of each sequence.

JC69 assumes equal nucleotide frequencies, equal substitution rates among all nucleotide pairs, independent sites and a constant rate. The simulation is reproducible for a fixed seed, but it is not based on empirical sequences and cannot estimate a real species' divergence time. At or beyond the 75% mismatch saturation boundary, the corrected distance is reported as not estimable rather than returning an invalid logarithm. The model omits selection, codon structure, rate variation among sites, insertions/deletions and recombination.


## BioVerse Ecology 2.1 — Four-level food-web dynamics

The Ecology Lab now includes a dynamic four-level trophic cascade experiment: producers, herbivores, mesopredators and apex predators. Learners can vary starting population sizes, producer resource capacity and added apex-predator removal pressure, then compare the resulting population trajectories.

The deterministic model combines logistic producer growth, simplified consumer intake, trophic conversion and mortality. It illustrates how changing pressure at the top of a food chain can propagate through other levels, but a cascade is not guaranteed in real ecosystems. The model omits spatial structure, seasonality, omnivory, alternative prey, disease, nutrient feedback and species-specific calibration. It is not a wildlife-management forecast.


## Evolution 4.7 — Coevolutionary arms race

The Evolution Lab adds a reciprocal-trait experiment for prey defence and predator offence. Learners can set initial trait values, selection strength and a simplified trait cost, then inspect how the two traits respond through time. An encounter-success index is included as an illustrative readout, not a measured predation probability.

This is a schematic teaching model with deliberately simplified selection gradients. It is not a population-genetic or ecological prediction and is not calibrated to any real predator–prey pair. Real coevolution can involve many traits, genetic constraints, trade-offs, spatial structure, alternative prey and environmental change; reciprocal escalation is not inevitable.


## Ecology 2.2 — Competition and mutualism

The Ecology Lab now includes a two-species interaction experiment. Learners can change the starting abundance of each species, intrinsic growth setting and a symmetric interaction coefficient. Positive values represent competition; negative values represent reciprocal facilitation. Population trajectories and final abundances update as the controls change.

The model is a simplified Lotka–Volterra-style interaction system with logistic self-limitation. It omits asymmetric effects, explicit resource identities, spatial structure, environmental variation and species-specific calibration. Mutualisms in nature can be conditional, asymmetric or costly; the model is not a field prediction.


## Ecology 2.2 — Interspecific interactions

The Ecology Lab adds a two-species interaction experiment based on a symmetric Lotka–Volterra-style model. Learners can vary initial population sizes, intrinsic growth scale and the interaction coefficient. Positive coefficients model competition; negative coefficients model reciprocal facilitation. The display plots both population trajectories.

This is a teaching abstraction, not a field forecast. It omits asymmetric effects, explicit resource identities, spatial structure, environmental variation and species-specific parameterisation. Facilitation is not assumed to be universally beneficial in nature, and competition does not always exclude one species.


## Microbiology 4.0 — Biofilm physiology

The Microbiology Lab adds a conceptual biofilm experiment. Learners vary founder-cell abundance, EPS matrix production, external antimicrobial exposure, penetration potential and development time. The model illustrates how matrix properties can alter local exposure and compares simplified survival indices for planktonic and biofilm-associated cells.

This is not a pharmacokinetic simulation, clinical predictor or treatment recommendation. Biofilm tolerance also involves slow growth, stress responses, persister cells, chemical gradients and compound-specific interactions. Resistance and tolerance are distinct biological concepts.


## Physiology 6.3 — Renal filtration and tubular handling

The Physiology Lab adds a nephron handling experiment with controls for glomerular filtration rate, plasma solute concentration, tubular solute reabsorption, baseline water reabsorption and ADH effect. It calculates a modelled filtered load, excretion, fractional excretion and urine volume, while showing the distinction between filtration and selective tubular reabsorption.

This is a simplified teaching calculator, not a kidney-function test or clinical estimate. It does not reproduce segment-specific transport, secretion, countercurrent multiplication, medullary gradients or renal autoregulation.


## BioVerse 6.4 — renal handling and tubular secretion

The renal experiment now distinguishes filtered solute load, tubular reabsorption, tubular secretion and final excretion. Learners can vary GFR, plasma concentration, reabsorption, secretion and ADH effect, then inspect filtered/reabsorbed/secreted loads, fractional excretion and an illustrative urine-volume estimate.

The solute balance is represented as **excretion = filtered load − reabsorbed load + secreted load**. Fractional excretion can exceed 100% when tubular secretion adds more solute than was filtered. The water-balance calculation remains deliberately simplified and independent of solute transport; it does not model nephron segments, transporters, medullary countercurrent multiplication, plasma osmolality or clinical kidney function.

The 6.4 update also removes a duplicate Ecology script include and improves the renal output labels and small-screen layout.


## BioVerse 6.5 — acid–base physiology laboratory

A new acid–base experiment lets learners adjust sodium, chloride, bicarbonate and arterial carbon dioxide. It calculates pH with the Henderson–Hasselbalch relationship, calculates the anion gap, classifies a simplified primary acidifying/alkalinising pattern and compares selected values with expected compensation rules. Acute versus chronic settings alter the illustrative renal compensation estimate for respiratory disorders.

The compensation rules are teaching approximations, not a substitute for clinical interpretation. The anion gap is not albumin-corrected, laboratory reference intervals vary, and the classifier does not replace assessment of patient context, oxygenation, lactate, renal function or other causes of mixed disorders. This is not a diagnostic or treatment tool.


## BioVerse 7.0 — cardiovascular and respiratory physiology

Two linked experiments extend the Physiology Lab.

**Cardiac mechanics and haemodynamics:** vary heart rate, end-diastolic volume (preload), contractility, afterload, systemic vascular resistance and arterial compliance. The model calculates end-systolic volume, stroke volume, ejection fraction, cardiac output, estimated systolic/diastolic pressure, mean arterial pressure, pulse pressure and cardiac-cycle timing.

**Pulmonary gas exchange and oxygen delivery:** vary tidal volume, respiratory rate, dead-space volume, inspired oxygen fraction, A–a gradient, haemoglobin, pH and temperature. The model estimates alveolar ventilation, PaCO₂, alveolar and arterial oxygen, haemoglobin saturation, P50, arterial oxygen content and whole-body oxygen delivery. Cardiac output is linked live from the cardiac experiment, so changing pump performance changes oxygen delivery in the pulmonary experiment.

The models expose their assumptions in the interface and are deterministic teaching abstractions, not validated patient simulators. They simplify ventricular pressure–volume behaviour, vascular compliance, regional ventilation–perfusion matching, shunt, diffusion, haemoglobin affinity and feedback control. Outputs must not be used for diagnosis, treatment, oxygen prescription or individual health decisions.


## BioVerse 8.0 — Endocrine glucose homeostasis

The Physiology Lab adds an interactive glucose-regulation experiment. Learners can vary starting glucose, pancreatic beta-cell function, insulin sensitivity, glucagon signalling, muscle activity and carbohydrate appearance. The model compares an insulin secretion index, hepatic glucose output, meal-derived glucose appearance and peripheral uptake, then displays the net flux direction and an illustrative short-horizon glucose estimate.

This is a deliberately simplified systems-biology teaching model. Its flux units and 30-minute estimate are illustrative rather than measured physiological quantities. It omits hormone pulsatility, incretins, detailed hepatic glycogen and gluconeogenic pathways, renal glucose handling, counter-regulatory hormones and tissue-specific transport. It is not a diagnostic, treatment, medication or dietary decision tool.


## BioVerse 8.1 — Integrated endocrine feedback network

The Physiology Lab now compares three endocrine control systems in one experiment:

- **Hypothalamus–pituitary–thyroid (HPT) axis:** TRH drive, pituitary responsiveness, thyroid capacity and iodine availability shape a thyroid-output index. A negative-feedback term represents thyroid-hormone restraint of upstream signalling.
- **Hypothalamus–pituitary–adrenal (HPA) axis:** stress input and a simplified circadian phase shape CRH, ACTH and cortisol indices. Cortisol feeds back to restrain upstream drive.
- **Calcium regulation:** plasma calcium controls the direction of PTH and calcitonin signals; renal conservation and calcium availability alter illustrative kidney and intestinal handling indices.

The diagrams and controls are responsive and designed for small screens. All hormone outputs are dimensionless teaching indices, not measured concentrations. The calcium panel is not a complete mass-balance or ionised-calcium model. The equations omit pulsatile secretion, receptor dynamics, binding proteins, detailed organ transport, vitamin D kinetics and many interacting pathways. This is not a diagnostic or treatment tool.


### Endocrine systems integration

The endocrine network now publishes its modelled cortisol and thyroid-output signals to the glucose-homeostasis experiment. Higher cortisol shifts the glucose model toward greater hepatic glucose appearance and lower peripheral insulin responsiveness; the thyroid-output index adjusts a small illustrative metabolic-utilisation factor. Reference values are calibrated so the original glucose experiment is unchanged until the endocrine network is adjusted. This event-based coupling demonstrates cross-axis influence, not a quantitatively validated hormonal model.


## BioVerse 8.2 — Reproductive and developmental physiology

The Physiology Lab now includes an integrated reproductive-biology module:

- **HPG axis:** a conceptual hypothalamic GnRH → pituitary LH/FSH → gonadal steroid/inhibin pathway with adjustable drive, pituitary responsiveness, gonadal capacity and inhibin feedback.
- **Ovarian cycle:** a variable-length teaching timeline with follicular, ovulatory and luteal phases. Estradiol's sustained preovulatory rise is represented as positive feedback and an LH surge; the corpus luteum is represented as the principal progesterone source during the luteal phase.
- **Spermatogenesis:** an illustrated sequence from spermatogonia through meiosis and spermiogenesis, including Sertoli-cell and Leydig-cell roles.
- **Fertilisation and development:** a broad timeline from zygote and cleavage through morula, blastocyst, implantation, embryonic organogenesis and the fetal period.
- **Placenta and pregnancy:** hCG support of the corpus luteum early in pregnancy, placental steroid production, and maternal–fetal exchange.
- **Puberty:** activation and maturation of pulsatile GnRH signalling and downstream gonadal function.

The HPG and cycle outputs are dimensionless indices and schematic phase trajectories, not hormone assays, ovulation predictions or fertility estimates. Cycle timing varies naturally and this module must not be used for contraception, fertility planning, pregnancy dating, diagnosis or treatment. Developmental dates are approximate educational milestones; individual development varies.


## BioVerse 8.3 — Pregnancy and human development

The new Gestational Physiology Lab adds a week-by-week educational timeline (gestational weeks 4–40) with coordinated views of:

- **Developmental milestones:** trimester, broad fetal developmental period and selected organ-system milestones.
- **Placental endocrinology:** schematic hCG, progesterone, human placental lactogen (hPL) and estrogen trajectories. hCG rises early and peaks near the end of the first trimester; placental progesterone and estrogen production increase as gestation advances; hPL generally rises with placental growth.
- **Maternal cardiovascular and renal adaptation:** broad teaching trends for plasma/blood volume, cardiac output, heart rate and glomerular filtration.
- **Placental structure and exchange:** syncytiotrophoblast, cytotrophoblast, chorionic villi, fetal capillaries and selective transport across the maternal–fetal interface.
- **Birth transition:** labour physiology, lung aeration, increased pulmonary blood flow, loss of the placental circuit and functional changes in fetal shunts.

The slider uses obstetric gestational age counted from the last menstrual period, not age since fertilisation. Hormone and maternal adaptation outputs are normalised illustrative indices, not individual clinical values or a pregnancy-health assessment. Developmental milestones are broad approximations. This module is not a diagnostic tool and must not be used to date or manage a pregnancy.


## BioVerse 8.4 — Gastrointestinal and hepatic physiology

The Digestive Physiology Lab introduces two connected experiments:

- **Macronutrient digestion and absorption:** vary carbohydrate, protein and fat in a meal; alter pancreatic enzyme output, bile availability and intestinal transit; inspect absorbed and remaining nutrient equivalents, portal glucose delivery and the dominant modelled limitation.
- **Hepatic metabolic regulation:** vary insulin, glucagon, liver glycogen and gluconeogenic substrate supply; inspect relative glycogenesis, glycogenolysis, gluconeogenesis, fatty-acid oxidation, ketone production and net hepatic glucose output.
- **Transport and organ function explainers:** SGLT1/GLUT2 glucose transport, GLUT5 fructose transport, amino-acid uptake, chylomicron/lymph transport, bile, urea-cycle function and fed/fasted physiology.

These are qualitative teaching models, not enzyme-kinetic simulations, patient-specific predictions or clinical measurements. The digestion model uses a single-pass approximation; the hepatic model represents relative pathway activity at a selected hormonal state, not a dynamic fasting time course.


## BioVerse 8.5 — Immune physiology, inflammation and memory

The Immune Physiology Lab adds two interactive conceptual experiments:

- **Host defence and inflammation:** vary pathogen challenge, barrier integrity, innate capacity, antigen presentation, adaptive capacity, pre-existing memory and response stage. Explore relative pathogen entry, phagocyte and NK-cell activity, antigen presentation, T-cell and antibody responses, inflammatory signalling, complement and residual pathogen pressure.
- **Vaccination and immunological memory:** vary antigen dose, innate/adjuvant activation, time after priming and re-exposure challenge. Compare primary priming and the modelled recall response.
- **Mechanistic explainers:** MHC class I versus class II, dendritic-cell antigen presentation, clonal selection, CD4+ and CD8+ T cells, B-cell antibody responses, cytokines, complement activation, opsonisation, membrane attack complex and inflammatory resolution.

These deterministic models use relative teaching indices. They are not validated infection or vaccine-effectiveness models, clinical immune-function tests, treatment guides or predictions of individual protection. Real immune responses depend on pathogen identity, tissue, age, prior exposure, genetics, medications and many interacting pathways.


## BioVerse 8.6 — Advanced gastrointestinal and metabolic physiology

The Advanced GI Physiology Lab adds four connected interactive teaching experiments:

- **Gastric acid regulation:** relative parietal-cell acid output and luminal acidity respond to meal stimulation, gastrin, histamine/H2, vagal acetylcholine/M3, somatostatin inhibition and meal buffering.
- **Pancreatic exocrine and enteric motor function:** secretin-linked ductal bicarbonate, CCK/vagal acinar enzyme output, duodenal neutralisation, gastric-emptying restraint, motility and relative residence indices.
- **Enteroendocrine signalling:** nutrient and acid inputs alter illustrative gastrin, secretin, CCK, GIP and GLP-1 signals, incretin support and the intestinal brake.
- **Fed-to-fasting integration:** time since meal, insulin, glucagon, liver glycogen, renal gluconeogenic contribution and microbial short-chain fatty-acid availability shape relative glycogenesis, glycogenolysis, hepatic/renal gluconeogenesis, lipolysis, ketogenesis and colonocyte fuel indices.

Mechanistic explainers cover parietal-cell carbonic anhydrase and H+/K+ ATPase, pancreatic zymogen activation, enteric excitatory/inhibitory signalling, migrating motor complexes, bile-acid enterohepatic circulation, incretins and microbial acetate/propionate/butyrate.

These deterministic models are teaching abstractions, not calibrated enzyme kinetics, validated fasting simulations, clinical measurements or dietary/medical advice. The microbiome and bile-acid components are simplified indices; they do not represent species-level microbiome ecology or full bile-acid pool kinetics.


## BioVerse 8.7 — Bile-acid circulation and gut microbial ecology

The new Gut Ecology Lab adds two interactive models:

- **Enterohepatic bile-acid circulation:** vary hepatic synthesis, meal-fat/CCK drive, gallbladder contraction, terminal-ileal reclamation and microbial conversion. Inspect bile release, ileal recovery, portal return, secondary bile-acid equivalents, faecal loss and compensatory synthesis.
- **Microbial fermentation:** vary fermentable fibre, resistant starch, protein substrate, colonic residence and microbial capacity. Compare acetate, propionate, butyrate, colonocyte fuel, acidification, gas and protein-fermentation indices.
- **Mechanistic explainers:** ASBT-mediated ileal uptake, OSTα/OSTβ export, FXR–FGF19 feedback, hepatic CYP7A1 regulation, primary-to-secondary bile-acid transformation and SCFA physiology.

The models are relative educational abstractions. They are not quantitative bile-acid pool kinetics, species-resolved microbiome simulations, clinical tests, individual microbiome predictions or dietary advice. Microbial composition and metabolite effects vary substantially between people and environments.


## BioVerse 8.8 — Integrated whole-body homeostasis

The Integrated Homeostasis Lab connects several previously separate physiology topics in one interactive experiment. Controls include activity demand, hydration, sodium load, meal glucose, insulin, cardiac reserve, ventilation, renal response and thermal demand. Outputs include relative plasma-volume and venous-return indices, cardiac output, oxygen delivery, renal perfusion/filtration, ADH and RAAS signals, glucose appearance/utilisation, hepatic and renal glucose support, CO2 load/clearance and thermoregulation indices.

Mechanistic explainers cover venous return, cardiac output, renal autoregulation, tubuloglomerular feedback, vasopressin, RAAS, oxygen delivery, bicarbonate buffering and hepatic/renal gluconeogenesis.

All outputs are deterministic relative teaching indices, not real clinical measurements, calibrated physiology or medical assessments. In particular, oxygen delivery is not calculated from haemoglobin and arterial oxygen content, filtration is not measured GFR, and acid–base balance is not a blood-gas calculation. The experiment is designed to demonstrate cross-system dependencies and feedback concepts.


## BioVerse 8.9 — Cardiovascular regulation and microcirculation

The Cardiovascular Regulation Lab connects rapid neural feedback with cardiac and vascular effectors and local microvascular control:

- **Arterial baroreflex:** vary pressure disturbance and baroreceptor sensitivity to explore afferent signalling, NTS-mediated autonomic balance, sympathetic output and vagal influence.
- **Cardiac and vascular effectors:** inspect relative heart-rate, contractility, venous-return, cardiac-output, arteriolar-resistance and pressure indices.
- **Regional perfusion:** compare local metabolic vasodilation with myogenic autoregulation and endothelial NO/endothelin signalling.
- **Capillary exchange:** explore hydrostatic and oncotic influences, endothelial glycocalyx integrity, filtration drive and lymphatic return.
- **Mechanistic explainers:** carotid sinus and aortic arch afferents (CN IX/X), nucleus tractus solitarius, β₁ and α₁ adrenergic effects, NO–cGMP signalling, endothelin, metabolic vasodilation and the revised Starling principle.

This is a deterministic relative teaching abstraction, not a calibrated haemodynamic or clinical model. The capillary exchange explanation emphasises the endothelial glycocalyx and lymphatic return; it does not assume universal sustained reabsorption at the venous end of capillaries.


## BioVerse 9.0 — Respiratory mechanics and gas exchange

The Respiratory Gas Exchange Lab links alveolar ventilation, dead space, CO₂ production, pulmonary perfusion, V/Q matching, diffusion limitation, shunt and haemoglobin-dependent oxygen transport. Interactive outputs include alveolar ventilation and CO₂ indices, alveolar oxygen, V/Q ratio and matching, exchange efficiency, oxygen saturation/content and delivery indices. Explanations cover lung compliance, elastic recoil, surfactant, airway resistance, hypoxic pulmonary vasoconstriction, gas transport and brainstem/chemoreceptor control.

The calculation is an illustrative deterministic teaching abstraction, not a clinical blood-gas or lung mechanics simulator. It does not produce patient-specific PaO₂, PaCO₂, treatment targets or diagnoses.


## BioVerse 9.1 — Pulmonary mechanics and respiratory control

The Pulmonary Mechanics Lab adds an interactive teaching experiment for the mechanical and neural control of breathing:

- **Lung compliance and elastance:** vary baseline compliance and surfactant support to explore the relationship between distending pressure and lung expansion.
- **Airway resistance:** adjust airway radius and bronchial smooth-muscle tone. The simplified resistance relationship illustrates the strong radius dependence of laminar flow.
- **Breathing mechanics:** compare pressure generation, tidal-volume, minute-ventilation, alveolar-ventilation, airflow and work-of-breathing indices.
- **Respiratory feedback:** vary CO₂-related and oxygen-related stimuli to explore central and peripheral chemoreceptor contributions to respiratory drive.
- **Pressure–volume trace:** inspect a schematic inflation relationship and a conceptual hysteresis index.
- **Mechanistic explainers:** surfactant secretion by type II pneumocytes, surface tension and the idealised Laplace relation, airway dynamic compression, medullary/pontine respiratory networks, phrenic motor output and chemoreflex feedback.

The model is deterministic and intended for qualitative teaching. Its indices are not measured physiological values, validated respiratory mechanics, a clinical ventilatory-control model or patient-specific predictions. The pressure–volume trace is schematic; real lung behaviour includes recruitment, regional heterogeneity, tissue viscoelasticity and complex surfactant dynamics. The ideal Poiseuille radius relationship applies to idealised laminar flow and is not a complete description of branching, deformable airways.


## New experiments — 31 December 2026

- **Genetics 3.3 — Gene regulation:** adjustable activator, chromatin accessibility, DNA methylation and repressor inputs with a qualitative relative-transcription readout and explicit context caveats.
- **Cosmos 7.2 — Stellar evolution:** adjustable initial stellar mass and evolutionary progress, with a stage timeline, approximate main-sequence lifetime and carefully qualified remnant outcomes.

Both modules are separate from the existing experiments and include deterministic engine tests. Their outputs are educational abstractions, not observational or astrophysical predictions.

- **Cell Lab 2.5 — Cellular energy:** an interactive relative ATP supply experiment exposes glucose availability, oxygen, mitochondrial capacity and ATP demand. It separates glycolytic and oxidative ATP contributions and clearly labels its simplified assumptions.


## BioVerse 5.9 — Learning and memory

The Neuroscience Lab adds an interactive teaching experiment for the broad stages of memory: encoding, consolidation and retrieval. Learners can vary attention, novelty, synaptic-plasticity support, sleep-supported consolidation, interference and retrieval-cue match to compare relative stage indices. The model makes the distinction between forming an initial representation, stabilising it over time and later accessing it explicit.

The indices are conceptual, not measurements or predictions of human memory. Memory systems differ by type and depend on distributed brain networks, prior knowledge, timing, emotion, sleep architecture and other factors not represented by this small deterministic model. It is not a clinical or sleep recommendation tool.


## BioVerse Cell Lab 2.6 — Membrane electrochemistry

The Cell Lab now includes an interactive Goldman–Hodgkin–Katz (GHK) membrane-potential teaching experiment. It varies extracellular and intracellular potassium, sodium and chloride concentrations, relative permeabilities, and Na⁺/K⁺ ATPase activity. Outputs include the estimated membrane voltage, dominant permeability and ion-specific driving-force indices. The pump control explains long-term gradient maintenance separately from the instantaneous passive GHK voltage calculation.

The calculation is a simplified steady-state approximation at 37 °C, not a complete excitable-cell model or measured cell voltage. It omits channel gating, dynamic ion accumulation, electrogenic pump current, ion activity coefficients and additional conductances. Dedicated tests cover voltage sign, permeability shifts, chloride handling, pump separation and input bounds.


## BioVerse Neuroscience 6.0 — Dynamic action-potential simulation

The Neuroscience Lab now includes a time-resolved, single-compartment action-potential experiment. Learners can vary injected current and pulse duration and inspect the simulated membrane-voltage trace, peak voltage, and sodium activation/inactivation and potassium activation gate states. The model uses Hodgkin–Huxley-inspired equations and classical squid giant-axon conductance parameters to illustrate regenerative depolarisation, sodium-channel inactivation and delayed potassium-mediated repolarisation. It is not parameterised as a human neuron, does not model spatial propagation along an axon, and is not a clinical or patient-specific predictor. Automated tests cover subthreshold and suprathreshold responses, bounded inputs and finite traces.


## BioVerse Genetics 3.4 — Coding variant interpretation

The Genetics Laboratory includes a coding-variant consequence interpreter for substitutions, insertions and deletions. It compares reference and altered coding sequences, reports affected codons and amino-acid changes, distinguishes synonymous, missense, nonsense, stop-loss, in-frame and frameshift outcomes, and displays translated peptide lengths. It is a sequence-level educational annotation only, not a clinical variant classifier; it does not establish pathogenicity or assess transcript choice, splicing, protein structure, functional evidence or population frequency.
