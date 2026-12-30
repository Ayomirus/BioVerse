import test from "node:test";import assert from "node:assert/strict";import {simulateSpeciesInteractions} from "../ecology-engine.js";
test("two-species interaction trajectories remain finite and bounded",()=>{const r=simulateSpeciesInteractions();for(const x of r.history)assert.ok(Number.isFinite(x.a)&&Number.isFinite(x.b)&&x.a>=0&&x.b>=0&&x.a<=500&&x.b<=500);});
test("zero initial population stays absent",()=>{const r=simulateSpeciesInteractions({speciesA:0,speciesB:40});assert.equal(r.final.a,0);});
test("interaction sign distinguishes competition and facilitation",()=>{assert.ok(simulateSpeciesInteractions({interaction:100}).interaction>0);assert.ok(simulateSpeciesInteractions({interaction:-50}).interaction<0);});
test("initial populations are clamped",()=>{const r=simulateSpeciesInteractions({speciesA:500,speciesB:-5});assert.deepEqual(r.initial,{a:150,b:0});});
