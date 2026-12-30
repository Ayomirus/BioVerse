import test from "node:test";import assert from "node:assert/strict";import {simulateBiofilm} from "../microbiology-engine.js";
test("biofilm output values are finite and bounded",()=>{const r=simulateBiofilm();for(const k of ["matrixIndex","effectivePenetration","localExposure","planktonicSurvival","biofilmSurvival"])assert.ok(Number.isFinite(r[k])&&r[k]>=0&&r[k]<=100);});
test("zero antimicrobial exposure preserves modelled survival",()=>{const r=simulateBiofilm({antimicrobialExposure:0});assert.equal(r.planktonicSurvival,100);assert.equal(r.biofilmSurvival,100);});
test("founder population and time are clamped",()=>{const r=simulateBiofilm({founderCells:1,time:999});assert.equal(r.founderCells,100);assert.equal(r.time,72);});
test("greater matrix production does not increase modelled local exposure",()=>{const low=simulateBiofilm({matrixProduction:0}),high=simulateBiofilm({matrixProduction:100});assert.ok(high.localExposure<=low.localExposure);});
test("biofilm and planktonic survival are non-negative",()=>{const r=simulateBiofilm({antimicrobialExposure:100,matrixProduction:100});assert.ok(r.biofilmSurvival>=0&&r.planktonicSurvival>=0);});
