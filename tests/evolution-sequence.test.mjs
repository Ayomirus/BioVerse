import test from "node:test";import assert from "node:assert/strict";
import {simulateSequenceDivergence} from "../evolution-sequence-engine.js";
test("same seed reproduces identical sequence samples",()=>{const a=simulateSequenceDivergence({seed:77,sites:300,substitutionRate:.01,time:10});const b=simulateSequenceDivergence({seed:77,sites:300,substitutionRate:.01,time:10});assert.equal(a.sequenceOne,b.sequenceOne);assert.equal(a.pDistance,b.pDistance);});
test("zero substitution rate yields identical descendants",()=>{const r=simulateSequenceDivergence({seed:2,sites:500,substitutionRate:0,time:100});assert.equal(r.pDistance,0);assert.equal(r.correctedDistance,0);});
test("observed and corrected distances remain non-negative",()=>{const r=simulateSequenceDivergence({seed:4,sites:1000,substitutionRate:.002,time:20});assert.ok(r.pDistance>=0);if(r.correctedDistance!==null)assert.ok(r.correctedDistance>=r.pDistance);});
test("site count is clamped to supported bounds",()=>{assert.equal(simulateSequenceDivergence({sites:1}).sites,50);assert.equal(simulateSequenceDivergence({sites:9000}).sites,5000);});
test("high divergence reports saturation instead of invalid logarithm",()=>{const r=simulateSequenceDivergence({seed:8,sites:5000,substitutionRate:1,time:100});assert.equal(r.saturated,true);assert.equal(r.correctedDistance,null);});
test("transition and transversion counts sum to mismatches",()=>{const r=simulateSequenceDivergence({seed:5,sites:800,substitutionRate:.003,time:20});assert.equal(r.transitions+r.transversions,r.differences);});
