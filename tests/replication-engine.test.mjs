import test from "node:test";
import assert from "node:assert/strict";
import { normalizeTemplate, createReplicationSimulation } from "../replication-engine.js";

test("normalizes whitespace and case in a DNA template", () => {
  assert.equal(normalizeTemplate("atgc c gta"), "ATGCCGTA");
});

test("rejects invalid or out-of-range DNA templates", () => {
  for (const sequence of ["ATG", "ATGCCGTAN", "ATGCCGTACGTACGTACGTACGTACGTACGTACGTACG"]) {
    assert.throws(() => normalizeTemplate(sequence), /Enter 8–36 DNA bases/);
  }
});

test("replication starts with paired parental strands and no synthesis", () => {
  const simulation = createReplicationSimulation("ATGCCGTA");
  const initial = simulation.getState();
  assert.equal(initial.templateTop, "ATGCCGTA");
  assert.equal(initial.templateBottom, "TACGGCAT");
  assert.equal(initial.opened, 0);
  assert.equal(initial.ligated, false);
});

test("replication models helicase, stabilisation, priming and polymerase extension", () => {
  const simulation = createReplicationSimulation("ATGCCGTA");
  const stages = [];
  while (simulation.getStep() < simulation.totalSteps - 1) {
    stages.push(simulation.next().stage);
  }
  assert.ok(stages.includes("Helicase unwinding"));
  assert.ok(stages.includes("Strand stabilisation"));
  assert.ok(stages.includes("Leading-strand priming"));
  assert.ok(stages.includes("Okazaki-fragment synthesis"));
});

test("completed replication replaces primers and ligates Okazaki fragments", () => {
  const simulation = createReplicationSimulation("ATGCCGTA");
  const final = simulation.runAll();
  assert.equal(final.primersReplaced, true);
  assert.equal(final.ligated, true);
  assert.ok(final.laggingFragments.length > 0);
  assert.ok(final.laggingFragments.every(fragment => fragment.complete && fragment.joined));
  assert.ok(!final.leadingPrimer.includes("U"));
});

test("replication snapshots can be navigated and reset without mutation leakage", () => {
  const simulation = createReplicationSimulation("ATGCCGTA");
  const first = simulation.getState();
  first.opened = 999;
  assert.equal(simulation.getState().opened, 0);
  simulation.next();
  assert.equal(simulation.getStep(), 1);
  simulation.previous();
  assert.equal(simulation.getStep(), 0);
  simulation.runAll();
  assert.equal(simulation.reset().opened, 0);
});
