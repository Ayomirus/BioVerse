// BioVerse 3.1 — sequence-driven DNA replication teaching engine
// Deterministic educational model; it is not a kinetic or atomic-scale simulation.
const dnaPair = base => ({A:"T",T:"A",C:"G",G:"C"})[base];
const rnaPair = base => ({A:"U",T:"A",C:"G",G:"C"})[base];

export function normalizeTemplate(sequence) {
  const normalized = String(sequence || "").toUpperCase().replace(/\s+/g, "");
  if (!/^[ACGT]{8,36}$/.test(normalized)) {
    throw new Error("Enter 8–36 DNA bases using only A, C, G and T.");
  }
  return normalized;
}

export function createReplicationSimulation(input = "ATGCCGTACGTA") {
  const template = normalizeTemplate(input);
  const complementary = [...template].map(dnaPair).join("");
  const bottomTemplate = complementary;
  const snapshots = [];
  const state = {
    templateTop: template,
    templateBottom: bottomTemplate,
    opened: 0,
    ssbBound: false,
    topoisomeraseRelaxed: false,
    leadingPrimer: "",
    leadingNew: "",
    laggingFragments: [],
    primersReplaced: false,
    ligated: false,
    stage: "Ready",
    detail: "The parental DNA is double-stranded. Start the model to open the replication fork."
  };
  const save = (stage, detail) => {
    state.stage = stage;
    state.detail = detail;
    snapshots.push(JSON.parse(JSON.stringify(state)));
  };

  snapshots.push(JSON.parse(JSON.stringify(state)));
  save("Initiation", "A replication origin is activated. The replisome assembles at the start site.");
  state.topoisomeraseRelaxed = true;
  save("Topoisomerase relaxation", "Topoisomerase transiently breaks and reseals DNA to reduce torsional strain ahead of the replication fork.");
  for (let i = 1; i <= template.length; i++) {
    state.opened = i;
    save("Helicase unwinding", `Helicase has opened ${i} of ${template.length} base pairs at the fork.`);
  }
  state.ssbBound = true;
  save("Strand stabilisation", "Single-strand-binding proteins coat exposed DNA and help prevent the parental strands from re-annealing.");

  state.leadingPrimer = [...template.slice(0, 2)].map(rnaPair).join("");
  save("Leading-strand priming", `Primase lays an RNA primer (${state.leadingPrimer}) on the leading-strand template. DNA polymerase needs a free 3′-OH to begin extension.`);
  for (let i = 2; i < template.length; i++) {
    state.leadingNew += dnaPair(template[i]);
    save("Leading-strand synthesis", `DNA polymerase extends the leading daughter strand 5′→3′. Added ${state.leadingNew[state.leadingNew.length - 1]} opposite template base ${template[i]}.`);
  }

  const chunkSize = 4;
  for (let end = template.length; end > 0; end -= chunkSize) {
    const start = Math.max(0, end - chunkSize);
    const templateSegment = [...bottomTemplate.slice(start, end)].reverse();
    const primer = templateSegment.slice(0, Math.min(2, templateSegment.length)).map(rnaPair).join("");
    const fragment = { start, end, primer, dna: "", complete: false, joined: false };
    state.laggingFragments.unshift(fragment);
    save("Lagging-strand priming", `Primase places an RNA primer (${primer}) for a new Okazaki fragment. Lagging-strand synthesis restarts as more template is exposed.`);
    for (let i = primer.length; i < templateSegment.length; i++) {
      fragment.dna += dnaPair(templateSegment[i]);
      save("Okazaki-fragment synthesis", `DNA polymerase extends this fragment 5′→3′, away from the advancing fork. The fragment now contains ${fragment.primer + fragment.dna}.`);
    }
    fragment.complete = true;
    save("Fragment completed", "One Okazaki fragment has been extended. Another primer is needed for the next exposed section of lagging-strand template.");
  }

  state.primersReplaced = true;
  state.leadingPrimer = state.leadingPrimer.replace(/U/g, "T");
  state.laggingFragments.forEach(fragment => { fragment.primer = fragment.primer.replace(/U/g, "T"); });
  save("Primer replacement", "RNA primers are removed and the gaps are filled with DNA. The exact enzymes differ between bacteria and eukaryotes; this model shows the shared outcome.");
  state.laggingFragments.forEach(fragment => { fragment.joined = true; });
  state.ligated = true;
  save("Ligation and completion", "DNA ligase seals remaining nicks in the sugar-phosphate backbone. Replication is semiconservative: each daughter DNA molecule contains one parental strand and one newly synthesised strand.");

  let cursor = 0;
  const clone = value => JSON.parse(JSON.stringify(value));
  return {
    template,
    totalSteps: snapshots.length,
    getState() { return clone(snapshots[cursor]); },
    getStep() { return cursor; },
    next() { cursor = Math.min(snapshots.length - 1, cursor + 1); return this.getState(); },
    previous() { cursor = Math.max(0, cursor - 1); return this.getState(); },
    runAll() { cursor = snapshots.length - 1; return this.getState(); },
    reset() { cursor = 0; return this.getState(); }
  };
}
