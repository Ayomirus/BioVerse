import test from "node:test";
import assert from "node:assert/strict";
import { transcribeCodingDNA, translateRNA, compareMutation } from "../molecular-processes.js";

test("transcription converts the coding DNA strand to mRNA", () => {
  const result = transcribeCodingDNA("ATG CCA TTT");
  assert.equal(result.mRNA, "AUGCCAUUU");
  assert.equal(result.templateDNA, "TACGGTAAA");
  assert.equal(result.steps.length, 5);
});

test("translation finds AUG and reads codons in that reading frame", () => {
  const result = translateRNA("CCCAUGGCUUAA");
  assert.equal(result.startFound, true);
  assert.deepEqual(result.codons.map(c => c.triplet), ["AUG", "GCU", "UAA"]);
  assert.deepEqual(result.protein, ["Met", "Ala"]);
  assert.equal(result.stopped, true);
});

test("translation reports when no start codon is present", () => {
  const result = translateRNA("CCCGGGUUU");
  assert.equal(result.startFound, false);
  assert.deepEqual(result.protein, []);
});

test("stop codons are recognised without assigning a tRNA anticodon", () => {
  const result = translateRNA("AUGUGA");
  assert.equal(result.codons[1].amino, "STOP");
  assert.equal(result.codons[1].anticodon, null);
});

test("substitution can be synonymous", () => {
  const result = compareMutation("ATGGCT", { kind: "substitution", position: 6, base: "C" });
  assert.equal(result.mutated, "ATGGCC");
  assert.match(result.effect, /unchanged/);
});

test("insertion and deletion are represented as distinct sequence changes", () => {
  const insertion = compareMutation("ATGGCT", { kind: "insertion", position: 4, base: "A" });
  const deletion = compareMutation("ATGGCT", { kind: "deletion", position: 4 });
  assert.equal(insertion.mutated.length, 7);
  assert.equal(deletion.mutated.length, 5);
});
