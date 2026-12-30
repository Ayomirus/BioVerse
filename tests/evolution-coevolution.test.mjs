import test from "node:test";import assert from "node:assert/strict";import {simulateCoevolution} from "../evolution-coevolution-engine.js";
test("coevolution output is bounded and finite",()=>{const r=simulateCoevolution();for(const x of [r.final.defense,r.final.offense,r.encounterSuccess])assert.ok(Number.isFinite(x)&&x>=0&&x<=100);});
test("zero selection freezes both traits",()=>{const r=simulateCoevolution({selection:0,preyDefense:30,predatorOffense:70});assert.equal(r.final.defense,30);assert.equal(r.final.offense,70);});
test("high trait values are clamped",()=>{const r=simulateCoevolution({preyDefense:200,predatorOffense:-10});assert.deepEqual(r.initial,{defense:100,offense:0});});
test("history includes starting and later states",()=>{const r=simulateCoevolution();assert.ok(r.history.length>10);assert.equal(r.history[0].step,0);});
