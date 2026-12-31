import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");
const css = fs.readFileSync(path.join(root, "styles.css"), "utf8");
const errors = [];
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(match => match[1]);
const duplicates = ids.filter((id, index) => ids.indexOf(id) !== index);
if (duplicates.length) errors.push("Duplicate HTML ids: " + [...new Set(duplicates)].join(", "));

const idSet = new Set(ids);
const anchors = [...html.matchAll(/\bhref="#([^"]+)"/g)].map(match => match[1]);
const missing = [...new Set(anchors.filter(anchor => !idSet.has(anchor)))];
if (missing.length) errors.push("Broken in-page links: " + missing.join(", "));

const localScripts = [...html.matchAll(/<script\b[^>]*\bsrc="([^"]+)"/g)]
  .map(match => match[1].split("?")[0])
  .filter(src => !/^https?:\/\//i.test(src));
for (const src of localScripts) {
  const file = path.join(root, src);
  if (!fs.existsSync(file)) errors.push("Missing local script: " + src);
}

for (const required of ["cell-lab", "genetics-lab", "evolution-lab", "evolutionHistoryTrace", "evoPopSize", "evoInitialA", "evoSelection", "evoDominance", "evoMutation", "evoReverseMutation", "evoMigration", "evoSource", "evoAlleleTrace", "evoDivSize", "evoDivStart", "evoDivSelection", "evoDivergenceOne", "evoDivergenceTwo", "evoTraitMode", "evoTraitStrength", "evoTraitOptimum", "evoTraitMutation", "evoTraitHistogram", "evoCladisticsMatrix", "evoCladogramChoice", "evoCladogramTree", "evoCladogramScore", "evoCladogramStatus", "evoCladogramBreakdown", "evoContact", "evoTemporal", "evoHabitat", "evoBehaviour", "evoMechanical", "evoGametic", "evoHybridSurvival", "evoHybridFertility", "evoPrezygoticValue", "evoPostzygoticValue", "evoGeneFlowValue", "evoBarrierRows", "neuroscience-lab", "physiology-lab", "cosmos-explorer", "learning-pathways", "plantCellStage", "photosynthesisExperiment", "cell-processes", "divisionExperiment", "proteinTrafficExperiment", "signallingExperiment", "apoptosisExperiment", "cell-cycle-checkpoints", "ecology-lab", "ecoPrey", "ecoPredators", "ecoCapacity", "ecoPredation", "ecoChart", "ecoEnergy", "ecoHerbivore", "ecoCarnivore", "ecoDecompose", "ecoTrophicBar0", "ecoTrophicBar1", "ecoTrophicBar2", "ecoNutrientsReturned", "ecoInteractA", "ecoInteractB", "ecoInteractStrength", "ecoInteractGrowth", "ecoInteractChart", "ecoInteractInsight", "ecoCascadeProducers", "ecoCascadeHerbivores", "ecoCascadeMeso", "ecoCascadeApex", "ecoCascadeHarvest", "ecoCascadeCapacity", "ecoCascadeChart", "ecoCascadeInsight", "ecoInteractA", "ecoInteractB", "ecoInteractStrength", "ecoInteractGrowth", "ecoInteractChart", "ecoInteractType", "ecoInteractInsight", "biofilmFounders", "biofilmMatrix", "biofilmDrug", "biofilmPenetration", "biofilmTime", "biofilmBiomass", "biofilmEPS", "biofilmSurvival", "biofilmInsight", "microbiology-lab", "microbeStart", "microbeDrug", "virusCellScene", "immuneLoad", "immuneBarrier", "immuneMemory", "immuneStageScene", "immuneStageDetail", "hgtDonors", "hgtDNA", "hgtPhage", "hgtRecipients", "hgtRouteScene", "hgtRouteDetail", "geneticsStage", "geneticsStatus", "geneticsProgress", "replicationSequence", "transcriptionDNA", "translationRNA"]) {
  if (!idSet.has(required)) errors.push("Missing core learning section: " + required);
}
if (!css.includes("@media(max-width:600px)") && !css.includes("@media (max-width: 600px)")) errors.push("Missing mobile CSS breakpoint at 600px.");
if (!css.includes("touch-action")) errors.push("Missing touch interaction styling.");
if (!html.includes("microbiology-lab.js?v=1.0.0")) errors.push("Microbiology lab renderer is not loaded.");
if (!html.includes("microbiology-immune-lab.js?v=2.0.0")) errors.push("Immune response renderer is not loaded.");
if (!html.includes("microbiology-biofilm-lab.js?v=4.0.0")) errors.push("Biofilm renderer is not loaded.");
if (!fs.existsSync(path.join(root, "microbiology-biofilm-lab.js"))) errors.push("Missing biofilm renderer.");
if (!fs.existsSync(path.join(root, "tests/microbiology-biofilm.test.mjs"))) errors.push("Missing biofilm tests.");
if (!html.includes("microbiology-hgt-lab.js?v=3.0.0")) errors.push("Horizontal gene transfer renderer is not loaded.");
if (!html.includes("ecology-lab.js?v=1.0.0")) errors.push("Ecology Lab renderer is not loaded.");
if (!html.includes("ecology-interactions-lab.js?v=2.2.0")) errors.push("Species interactions renderer is not loaded.");
if (!fs.existsSync(path.join(root, "ecology-interactions-lab.js"))) errors.push("Missing species interactions renderer.");
if (!fs.existsSync(path.join(root, "tests/ecology-interactions.test.mjs"))) errors.push("Missing species interaction tests.");
if ((html.split("ecology-interactions-lab.js?v=2.2.0").length - 1) !== 1) errors.push("Ecology interactions renderer must be loaded exactly once.");
if (!fs.existsSync(path.join(root, "ecology-interactions-lab.js"))) errors.push("Missing Ecology interactions renderer.");
if (!fs.existsSync(path.join(root, "tests/ecology-interactions.test.mjs"))) errors.push("Missing Ecology interactions tests.");
if (!html.includes("ecology-cascade-lab.js?v=2.1.0")) errors.push("Trophic cascade renderer is not loaded.");
if (!fs.existsSync(path.join(root, "ecology-cascade-lab.js"))) errors.push("Missing trophic cascade renderer.");
if (!fs.existsSync(path.join(root, "tests/ecology-cascade.test.mjs"))) errors.push("Missing trophic cascade tests.");
if (!html.includes("ecology-trophic-lab.js?v=2.0.0")) errors.push("Ecology trophic-flow renderer is not loaded.");
if (!fs.existsSync(path.join(root, "ecology-trophic-lab.js"))) errors.push("Missing ecology trophic-flow renderer.");
if (!fs.existsSync(path.join(root, "tests/ecology-trophic.test.mjs"))) errors.push("Missing ecology trophic-flow tests.");
if (!fs.existsSync(path.join(root, "ecology-lab.js"))) errors.push("Missing Ecology Lab renderer.");
if (!fs.existsSync(path.join(root, "ecology-engine.js"))) errors.push("Missing ecosystem simulation engine.");
if (!fs.existsSync(path.join(root, "tests/ecology-engine.test.mjs"))) errors.push("Missing ecology engine tests.");
if (!fs.existsSync(path.join(root, "microbiology-hgt-lab.js"))) errors.push("Missing horizontal gene transfer renderer.");
if (!fs.existsSync(path.join(root, "tests/microbiology-hgt.test.mjs"))) errors.push("Missing horizontal gene transfer tests.");
if (!fs.existsSync(path.join(root, "microbiology-immune-lab.js"))) errors.push("Missing immune response renderer.");
if (!html.includes("script.js?v=12.2.0")) errors.push("Main JavaScript asset cache version is stale.");
if (!html.includes("reproductive-physiology-lab.js?v=8.2.0")) errors.push("Reproductive physiology renderer is not loaded.");
if (!html.includes("styles.css?v=15.4.0")) errors.push("Main stylesheet cache version is stale.");
const evolutionModule = fs.readFileSync(path.join(root, "evolution-lab.js"), "utf8");
const physiologyModule = fs.readFileSync(path.join(root, "physiology-lab.js"), "utf8");
const neuroscienceModule = fs.readFileSync(path.join(root, "neuroscience-lab.js"), "utf8");
if (!neuroscienceModule.includes('from "./neuroscience-engine.js"')) errors.push("Neuroscience Lab is not connected to its signalling engine.");
if (!fs.existsSync(path.join(root, "neuroscience-engine.js"))) errors.push("Missing neuroscience signalling engine.");
if (!physiologyModule.includes('from "./physiology-engine.js"')) errors.push("Physiology Lab is not connected to its calculation engine.");
if (!fs.existsSync(path.join(root, "physiology-engine.js"))) errors.push("Missing physiology calculation engine.");
if (!evolutionModule.includes('from "./evolution-engine.js"')) errors.push("Evolution Lab is not connected to its simulation engine.");
if (!fs.existsSync(path.join(root, "evolution-engine.js"))) errors.push("Missing Evolution simulation engine.");
if (!html.includes("evolution-lab.js?v=4.1.0")) errors.push("Evolution lab cache version is stale.");
if (!html.includes("evolution-coevolution-lab.js?v=4.7.0")) errors.push("Coevolution renderer is not loaded.");
if (!fs.existsSync(path.join(root, "evolution-coevolution-engine.js"))) errors.push("Missing coevolution engine.");
if (!fs.existsSync(path.join(root, "evolution-coevolution-lab.js"))) errors.push("Missing coevolution renderer.");
if (!fs.existsSync(path.join(root, "tests/evolution-coevolution.test.mjs"))) errors.push("Missing coevolution tests.");
if (!html.includes("evolution-sequence-lab.js?v=4.6.0")) errors.push("Molecular evolution renderer is not loaded.");
if (!fs.existsSync(path.join(root, "evolution-sequence-lab.js"))) errors.push("Missing molecular evolution renderer.");
if (!fs.existsSync(path.join(root, "evolution-sequence-engine.js"))) errors.push("Missing molecular evolution engine.");
if (!fs.existsSync(path.join(root, "tests/evolution-sequence.test.mjs"))) errors.push("Missing molecular evolution tests.");
if (!html.includes("evolution-isolation-lab.js?v=4.5.0")) errors.push("Reproductive isolation renderer is not loaded.");
if (!fs.existsSync(path.join(root, "evolution-isolation-lab.js"))) errors.push("Missing reproductive isolation renderer.");
if (!fs.existsSync(path.join(root, "evolution-isolation-engine.js"))) errors.push("Missing reproductive isolation engine.");
if (!fs.existsSync(path.join(root, "tests/evolution-isolation.test.mjs"))) errors.push("Missing reproductive isolation tests.");
if (!html.includes("evolution-cladistics-lab.js?v=4.4.0")) errors.push("Cladistics renderer is not loaded.");
if (!fs.existsSync(path.join(root, "evolution-cladistics-lab.js"))) errors.push("Missing cladistics renderer.");
if (!fs.existsSync(path.join(root, "evolution-cladistics-engine.js"))) errors.push("Missing cladistics parsimony engine.");
if (!fs.existsSync(path.join(root, "tests/evolution-cladistics.test.mjs"))) errors.push("Missing cladistics tests.");
if (!html.includes("evolution-advanced-lab.js?v=4.4.0")) errors.push("Advanced Evolution renderer is not loaded.");
if (!fs.existsSync(path.join(root, "evolution-advanced-lab.js"))) errors.push("Missing advanced Evolution renderer.");
if (!fs.existsSync(path.join(root, "evolution-advanced-engine.js"))) errors.push("Missing advanced population genetics engine.");
if (!fs.existsSync(path.join(root, "tests/evolution-advanced.test.mjs"))) errors.push("Missing advanced Evolution tests.");
if (!html.includes("neuroscience-lab.js?v=5.8.0")) errors.push("Neuroscience renderer cache version is stale.");
if (!html.includes("learning-memory-lab.js?v=5.9.0")) errors.push("Learning and memory renderer is not loaded.");
if (!fs.existsSync(path.join(root, "learning-memory-engine.js")) || !fs.existsSync(path.join(root, "learning-memory-lab.js")) || !fs.existsSync(path.join(root, "tests/learning-memory.test.mjs"))) errors.push("Missing learning and memory module or tests.");
if (!idSet.has("learning-memory-lab") || !idSet.has("memoryAttention") || !idSet.has("memorySleep") || !idSet.has("memoryInterference") || !idSet.has("memoryCues") || !idSet.has("memoryConsolidation")) errors.push("Missing learning and memory experiment controls or outputs.");
if (!html.includes("physiology-cardiorespiratory-lab.js?v=7.0.0")) errors.push("Cardiorespiratory physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "physiology-cardiorespiratory-engine.js"))) errors.push("Missing cardiorespiratory calculation engine.");
if (!fs.existsSync(path.join(root, "physiology-cardiorespiratory-lab.js"))) errors.push("Missing cardiorespiratory renderer.");
if (!fs.existsSync(path.join(root, "tests/physiology-cardiorespiratory.test.mjs"))) errors.push("Missing cardiorespiratory tests.");
if (!html.includes("physiology-endocrine-lab.js?v=8.0.0")) errors.push("Endocrine physiology renderer is not loaded.");
if (!html.includes("physiology-endocrine-network-lab.js?v=8.1.0")) errors.push("Endocrine network renderer is not loaded.");
if (!fs.existsSync(path.join(root, "physiology-endocrine-network-engine.js"))) errors.push("Missing endocrine network engine.");
if (!fs.existsSync(path.join(root, "physiology-endocrine-network-lab.js"))) errors.push("Missing endocrine network renderer.");
if (!fs.existsSync(path.join(root, "tests/physiology-endocrine-network.test.mjs"))) errors.push("Missing endocrine network tests.");
if (!idSet.has("enTRH") || !idSet.has("enThyroid") || !idSet.has("enStress") || !idSet.has("enAdrenal") || !idSet.has("enCalcium") || !idSet.has("enPTH") || !idSet.has("enCortisol") || !idSet.has("enThyroidOutput")) errors.push("Missing endocrine feedback network controls or outputs.");
if (!idSet.has("reproductive-lab") || !idSet.has("reproGnRH") || !idSet.has("cycleDay") || !idSet.has("cycleLH") || !idSet.has("cycleP4")) errors.push("Missing reproductive physiology experiment controls or outputs.");
if (!idSet.has("immune-physiology-lab") || !idSet.has("ipPathogen") || !idSet.has("ipInflammation") || !idSet.has("ipAntibodies") || !idSet.has("vaccineDose") || !idSet.has("vaccineRecall")) errors.push("Missing immune physiology controls and outputs.");
if (!html.includes("immune-physiology-lab.js?v=8.5.0")) errors.push("Immune physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "immune-physiology-engine.js"))) errors.push("Missing immune physiology engine.");
if (!fs.existsSync(path.join(root, "immune-physiology-lab.js"))) errors.push("Missing immune physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/immune-physiology.test.mjs"))) errors.push("Missing immune physiology tests.");
if (!html.includes("gastrointestinal-physiology-lab.js?v=8.6.0")) errors.push("Advanced gastrointestinal physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "gastrointestinal-physiology-engine.js"))) errors.push("Missing advanced gastrointestinal physiology engine.");
if (!fs.existsSync(path.join(root, "gastrointestinal-physiology-lab.js"))) errors.push("Missing advanced gastrointestinal physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/gastrointestinal-physiology.test.mjs"))) errors.push("Missing advanced gastrointestinal physiology tests.");
if (!html.includes("gut-ecology-lab.js?v=8.7.0")) errors.push("Gut ecology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "gut-ecology-engine.js"))) errors.push("Missing gut ecology engine.");
if (!fs.existsSync(path.join(root, "gut-ecology-lab.js"))) errors.push("Missing gut ecology renderer.");
if (!fs.existsSync(path.join(root, "tests/gut-ecology.test.mjs"))) errors.push("Missing gut ecology tests.");
if (!html.includes("respiratory-gas-exchange-lab.js?v=9.0.0")) errors.push("Respiratory gas-exchange renderer is not loaded.");
if (!html.includes("pulmonary-mechanics-lab.js?v=9.1.0")) errors.push("Pulmonary mechanics renderer is not loaded.");
if (!fs.existsSync(path.join(root, "pulmonary-mechanics-engine.js"))) errors.push("Missing pulmonary mechanics engine.");
if (!fs.existsSync(path.join(root, "pulmonary-mechanics-lab.js"))) errors.push("Missing pulmonary mechanics renderer.");
if (!fs.existsSync(path.join(root, "tests/pulmonary-mechanics.test.mjs"))) errors.push("Missing pulmonary mechanics tests.");
if (!idSet.has("pulmonary-mechanics-lab") || !idSet.has("pmSurfactant") || !idSet.has("pmRadius") || !idSet.has("pmCO2") || !idSet.has("pmO2") || !idSet.has("pmPVcurve") || !idSet.has("pmInterpretation")) errors.push("Missing pulmonary mechanics controls or outputs.");

if (!fs.existsSync(path.join(root, "respiratory-gas-exchange-engine.js"))) errors.push("Missing respiratory gas-exchange engine.");
if (!fs.existsSync(path.join(root, "respiratory-gas-exchange-lab.js"))) errors.push("Missing respiratory gas-exchange renderer.");
if (!fs.existsSync(path.join(root, "tests/respiratory-gas-exchange.test.mjs"))) errors.push("Missing respiratory gas-exchange tests.");
if (!idSet.has("respiratory-gas-exchange-lab") || !idSet.has("rgMinute") || !idSet.has("rgDead") || !idSet.has("rgPerfusion") || !idSet.has("rgShunt") || !idSet.has("rgDeliveryout")) errors.push("Missing respiratory gas-exchange controls or outputs.");
if (!html.includes("cardiovascular-regulation-lab.js?v=8.9.0")) errors.push("Cardiovascular regulation renderer is not loaded.");
if (!fs.existsSync(path.join(root, "cardiovascular-regulation-engine.js"))) errors.push("Missing cardiovascular regulation engine.");
if (!fs.existsSync(path.join(root, "cardiovascular-regulation-lab.js"))) errors.push("Missing cardiovascular regulation renderer.");
if (!fs.existsSync(path.join(root, "tests/cardiovascular-regulation.test.mjs"))) errors.push("Missing cardiovascular regulation tests.");
if (!idSet.has("cardiovascular-regulation-lab") || !idSet.has("cvPressure") || !idSet.has("cvBaro") || !idSet.has("cvResistanceOut") || !idSet.has("cvLymphOut") || !idSet.has("cvInterpretation")) errors.push("Missing cardiovascular regulation controls or outputs.");
if (!html.includes("integrated-homeostasis-lab.js?v=8.8.0")) errors.push("Integrated homeostasis renderer is not loaded.");
if (!fs.existsSync(path.join(root, "integrated-homeostasis-engine.js"))) errors.push("Missing integrated homeostasis engine.");
if (!fs.existsSync(path.join(root, "integrated-homeostasis-lab.js"))) errors.push("Missing integrated homeostasis renderer.");
if (!fs.existsSync(path.join(root, "tests/integrated-homeostasis.test.mjs"))) errors.push("Missing integrated homeostasis tests.");
if (!idSet.has("integrated-homeostasis-lab") || !idSet.has("ihActivity") || !idSet.has("ihHydration") || !idSet.has("ihO2Out") || !idSet.has("ihADHout") || !idSet.has("ihCO2ClearOut") || !idSet.has("ihInsight")) errors.push("Missing integrated homeostasis experiment controls or outputs.");

if (!idSet.has("gut-ecology-lab") || !idSet.has("beIleum") || !idSet.has("bePortal") || !idSet.has("mfFibre") || !idSet.has("mfButyrate") || !idSet.has("mfFuel")) errors.push("Missing bile acid or microbiome experiment controls and outputs.");

if (!idSet.has("gi-advanced-lab") || !idSet.has("giGastrin") || !idSet.has("giPH") || !idSet.has("pmSecretin") || !idSet.has("pmCCK") || !idSet.has("ghGLP1Out") || !idSet.has("ffHours") || !idSet.has("ffRenalOut")) errors.push("Missing advanced gastrointestinal experiment controls or outputs.");

if (!idSet.has("digestive-lab") || !idSet.has("digestCarbs") || !idSet.has("digestAbsFat") || !idSet.has("liverInsulin") || !idSet.has("liverKetones")) errors.push("Missing digestive or hepatic physiology controls and outputs.");
if (!html.includes("digestive-physiology-lab.js?v=8.4.0")) errors.push("Digestive physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "digestive-physiology-engine.js"))) errors.push("Missing digestive physiology engine.");
if (!fs.existsSync(path.join(root, "digestive-physiology-lab.js"))) errors.push("Missing digestive physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/digestive-physiology.test.mjs"))) errors.push("Missing digestive physiology tests.");
if (!idSet.has("pregnancy-lab") || !idSet.has("gestationWeek") || !idSet.has("gestationHcg") || !idSet.has("gestationCO")) errors.push("Missing gestational physiology controls or outputs.");
if (!html.includes("gestational-physiology-lab.js?v=8.3.0")) errors.push("Gestational physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "gestational-physiology-engine.js"))) errors.push("Missing gestational physiology engine.");
if (!fs.existsSync(path.join(root, "gestational-physiology-lab.js"))) errors.push("Missing gestational physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/gestational-physiology.test.mjs"))) errors.push("Missing gestational physiology tests.");
if (!fs.existsSync(path.join(root, "reproductive-physiology-engine.js"))) errors.push("Missing reproductive physiology engine.");
if (!fs.existsSync(path.join(root, "reproductive-physiology-lab.js"))) errors.push("Missing reproductive physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/reproductive-physiology.test.mjs"))) errors.push("Missing reproductive physiology tests.");
if (!fs.existsSync(path.join(root, "physiology-endocrine-engine.js"))) errors.push("Missing endocrine glucose regulation engine.");
if (!fs.existsSync(path.join(root, "physiology-endocrine-lab.js"))) errors.push("Missing endocrine physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/physiology-endocrine.test.mjs"))) errors.push("Missing endocrine physiology tests.");
if (!idSet.has("endoGlucose") || !idSet.has("endoBeta") || !idSet.has("endoSensitivity") || !idSet.has("endoGlucagon") || !idSet.has("endoExercise") || !idSet.has("endoCarbs") || !idSet.has("endoInsulin") || !idSet.has("endoHepatic") || !idSet.has("endoUptake") || !idSet.has("endoNext")) errors.push("Missing endocrine experiment controls or outputs.");
if (!idSet.has("cvHR") || !idSet.has("cvEDV") || !idSet.has("cvCO") || !idSet.has("cvEF") || !idSet.has("respTV") || !idSet.has("respRate") || !idSet.has("respPaCO2") || !idSet.has("respDelivery")) errors.push("Missing cardiovascular or respiratory experiment controls/outputs.");
if (!idSet.has("abSodium") || !idSet.has("abChloride") || !idSet.has("abBicarbonate") || !idSet.has("abCO2") || !idSet.has("abPH") || !idSet.has("abPrimary")) errors.push("Missing acid-base experiment controls or outputs.");
if (!html.includes("physiology-acidbase-lab.js?v=6.5.0")) errors.push("Acid-base physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "physiology-acidbase-engine.js"))) errors.push("Missing acid-base calculation engine.");
if (!fs.existsSync(path.join(root, "physiology-acidbase-lab.js"))) errors.push("Missing acid-base renderer.");
if (!fs.existsSync(path.join(root, "tests/physiology-acidbase.test.mjs"))) errors.push("Missing acid-base tests.");
if (!idSet.has("renalSecretion") || !idSet.has("renalReabsorbed") || !idSet.has("renalSecreted")) errors.push("Missing renal tubular secretion and reabsorption outputs.");
if (!idSet.has("neuroTransmitter") || !idSet.has("plasticityCalcium") || !idSet.has("neuroExcitatory") || !idSet.has("neuroMyelinated") || !idSet.has("neuroReuptake") || !idSet.has("neuroLigand") || !idSet.has("circuitInput") || !idSet.has("sensoryStimulus") || !idSet.has("reflexStretch") || !idSet.has("reflexDrive") || !idSet.has("reflexInhibition") || !idSet.has("motorCommand") || !idSet.has("motorFatigue") || !idSet.has("nmjNerve") || !idSet.has("nmjCalcium") || !idSet.has("nmjBlock") || !idSet.has("nmjAche") || !idSet.has("ecMuscleImpulse") || !idSet.has("ecCalcium") || !idSet.has("ecATP") || !idSet.has("ecBlock") || !idSet.has("axonStimulus") || !idSet.has("axonInterval") || !idSet.has("axonMyelinated") || !idSet.has("integrationExc") || !idSet.has("integrationInh") || !idSet.has("integrationFrequency") || !idSet.has("renalGFR") || !idSet.has("renalPlasma") || !idSet.has("renalSolute") || !idSet.has("renalWater") || !idSet.has("renalADH")) errors.push("Missing advanced neuroscience experiment controls.");
if (!html.includes("physiology-lab.js?v=6.2.0")) errors.push("Physiology renderer cache version is stale.");
if (!html.includes("physiology-renal-lab.js?v=6.4.0")) errors.push("Renal physiology renderer is not loaded.");
if (!fs.existsSync(path.join(root, "physiology-renal-lab.js"))) errors.push("Missing renal physiology renderer.");
if (!fs.existsSync(path.join(root, "tests/physiology-renal.test.mjs"))) errors.push("Missing renal physiology tests.");
if (!html.includes("cosmos-explorer.js?v=7.1.0")) errors.push("Cosmos renderer cache version is stale.");

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("BioVerse structure validation passed: unique IDs, in-page links, local scripts and core lab sections.");
