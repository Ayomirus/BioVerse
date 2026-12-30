import test from "node:test";import assert from "node:assert/strict";import {simulateSpeciesInteractions} from "../ecology-engine.js";
test("competition and mutualism trajectories remain finite and non-negative",()=>{for(const mode of ["competition","mutualism"]){const r=simulateSpeciesInteractions({interaction:mode});for(const x of r.history)assert.ok(Number.isFinite(x.a)&&Number.isFinite(x.b)&&x.a>=0&&x.b>=0);}});
test("zero initial population stays absent",()=>{const r=simulateSpeciesInteractions({speciesA:0,speciesB:40});assert.equal(r.final.a,0);});
test("interaction mode is explicit",()=>{assert.equal(simulateSpeciesInteractions({interaction:"competition"}).interaction,"competition");assert.equal(simulateSpeciesInteractions({interaction:"mutualism"}).interaction,"mutualism");});
test("initial populations are clamped",()=>{const r=simulateSpeciesInteractions({speciesA:500,speciesB:-5});assert.deepEqual(r.initial,{a:200,b:0});});
test("mutualism records population ranges and model caveat",()=>{const r=simulateSpeciesInteractions({interaction:"mutualism",interactionStrength:1});assert.ok(r.ranges.a[1]>=r.ranges.a[0]);assert.match(r.note,/mutualism/i);});
