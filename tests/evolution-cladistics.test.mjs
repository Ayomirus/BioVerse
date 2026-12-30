import test from "node:test";import assert from "node:assert/strict";
import {compareCladograms,scoreCladogram,CLADISTIC_TAXA,CLADISTIC_CHARACTERS} from "../evolution-cladistics-engine.js";
test("cladistics matrix covers five taxa and five characters",()=>{assert.equal(CLADISTIC_TAXA.length,5);assert.equal(CLADISTIC_CHARACTERS.length,5);assert.ok(CLADISTIC_CHARACTERS.every(c=>c.states.length===5));});
test("Fitch parsimony scores are finite non-negative integers",()=>{for(const id of ["topologyA","topologyB","topologyC"]){const r=scoreCladogram(id);assert.ok(Number.isInteger(r.totalSteps)&&r.totalSteps>=0);assert.equal(r.characterScores.length,5);}});
test("comparison identifies all candidates tied at minimum",()=>{const r=compareCladograms();assert.equal(r.minimumSteps,Math.min(...r.scores.map(x=>x.totalSteps)));assert.ok(r.best.length>=1);assert.ok(r.best.every(id=>r.scores.some(s=>s.id===id&&s.totalSteps===r.minimumSteps)));});
test("unknown topology safely falls back to first candidate",()=>{assert.equal(scoreCladogram("unknown").id,"topologyA");});
