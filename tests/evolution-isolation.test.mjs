import test from "node:test";import assert from "node:assert/strict";
import {simulateReproductiveIsolation} from "../evolution-isolation-engine.js";
test("no barriers preserve baseline gene flow",()=>{const r=simulateReproductiveIsolation({baselineContact:.6});assert.equal(r.effectiveGeneFlow,.6);});
test("each additional barrier can only reduce effective gene flow",()=>{const a=simulateReproductiveIsolation({baselineContact:.8});const b=simulateReproductiveIsolation({baselineContact:.8,temporalCompatibility:.5});assert.ok(b.effectiveGeneFlow<a.effectiveGeneFlow);});
test("prezygotic and postzygotic gates are separated",()=>{const r=simulateReproductiveIsolation({temporalCompatibility:.5,hybridSurvival:.4,hybridFertility:.5});assert.equal(r.prezygoticCompatibility,.5);assert.equal(r.postzygoticCompatibility,.2);});
test("complete barrier blocks modelled gene flow",()=>{const r=simulateReproductiveIsolation({baselineContact:1,gameticCompatibility:0});assert.equal(r.effectiveGeneFlow,0);});
test("inputs are clamped and output remains bounded",()=>{const r=simulateReproductiveIsolation({baselineContact:9,temporalCompatibility:-1,habitatOverlap:3});assert.equal(r.baselineContact,1);assert.equal(r.prezygoticCompatibility,0);assert.ok(r.effectiveGeneFlow>=0&&r.effectiveGeneFlow<=1);});
