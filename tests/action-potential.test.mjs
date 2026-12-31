import test from "node:test";
import assert from "node:assert/strict";
import {simulateActionPotential} from "../action-potential-engine.js";
test("simulation returns finite bounded trace at rest",()=>{const r=simulateActionPotential({stimulus:0});assert.ok(r.trace.length>100);assert.ok(r.trace.every(p=>Number.isFinite(p.voltage)&&Math.abs(p.voltage)<200));});
test("stronger pulse can cross threshold and produce a spike",()=>{const r=simulateActionPotential({stimulus:20,duration:1.5});assert.equal(r.fired,true);assert.ok(r.peak>20);});
test("weak pulse remains subthreshold",()=>{const r=simulateActionPotential({stimulus:1,duration:.5});assert.equal(r.fired,false);});
test("longer suprathreshold pulse retains finite output",()=>{const r=simulateActionPotential({stimulus:18,duration:2.5});assert.ok(r.trace.length>0);assert.ok(Number.isFinite(r.peak));});
test("input values are clamped to stable integration bounds",()=>{const r=simulateActionPotential({stimulus:999,duration:99,dt:0});assert.equal(r.parameters.stimulus,30);assert.equal(r.parameters.duration,4);assert.equal(r.parameters.dt,.01);assert.ok(r.trace.every(p=>Number.isFinite(p.voltage)));});
test("trace exposes voltage-gated channel state variables",()=>{const p=simulateActionPotential().trace[0];for(const k of ["m","h","n"])assert.ok(p[k]>=0&&p[k]<=1);});
