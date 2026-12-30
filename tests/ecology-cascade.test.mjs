import test from "node:test";import assert from "node:assert/strict";
import {simulateTrophicCascade} from "../ecology-engine.js";
test("four-level cascade returns finite populations and sampled trajectories",()=>{const r=simulateTrophicCascade();for(const v of Object.values(r.final))assert.ok(Number.isFinite(v)&&v>=0);assert.ok(r.series.length>=20);});
test("zero starting apex predators remain absent",()=>{const r=simulateTrophicCascade({initialApexPredators:0});assert.equal(r.final.apexPredators,0);});
test("harvest is bounded and changes apex-predator pressure",()=>{const a=simulateTrophicCascade({apexHarvest:0}),b=simulateTrophicCascade({apexHarvest:100});assert.equal(b.apexHarvest,100);assert.ok(b.final.apexPredators<=a.final.apexPredators);});
test("resource capacity and initial populations are clamped",()=>{const r=simulateTrophicCascade({initialProducers:999,resourceCapacity:-2,initialHerbivores:-5});assert.equal(r.initial.producers,300);assert.equal(r.resourceCapacity,40);assert.equal(r.initial.herbivores,0);});
test("all trajectories remain non-negative",()=>{const r=simulateTrophicCascade({apexHarvest:100,initialApexPredators:40,initialMesopredators:60});for(const x of r.series)for(const k of ["producers","herbivores","mesopredators","apexPredators"])assert.ok(x[k]>=0);});
