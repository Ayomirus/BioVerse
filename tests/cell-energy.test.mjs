import test from "node:test";
import assert from "node:assert/strict";
import {cellularEnergy} from "../cell-energy-engine.js";

test("cellular energy baseline returns finite bounded outputs",()=>{
 const r=cellularEnergy();
 for(const key of ["glycolyticATP","oxidativeATP","totalATP","demand","balance","efficiency","lactateTendency"])assert.ok(Number.isFinite(r[key]));
 assert.ok(r.efficiency>=0&&r.efficiency<=100);
});
test("oxygen restriction reduces oxidative ATP contribution",()=>{
 const high=cellularEnergy({oxygen:100}),low=cellularEnergy({oxygen:0});
 assert.ok(high.oxidativeATP>low.oxidativeATP);
 assert.equal(low.oxidativeATP,0);
});
test("mitochondrial capacity affects oxidative phosphorylation but not glycolysis",()=>{
 const high=cellularEnergy({mitochondrialCapacity:100}),low=cellularEnergy({mitochondrialCapacity:0});
 assert.ok(high.oxidativeATP>low.oxidativeATP);
 assert.equal(high.glycolyticATP,low.glycolyticATP);
});
test("glycolysis can contribute when oxygen is unavailable",()=>{
 const r=cellularEnergy({oxygen:0,glucose:100,atpDemand:100});
 assert.ok(r.glycolyticATP>0);assert.equal(r.oxidativeATP,0);
});
test("invalid inputs are clamped and outputs remain finite",()=>{
 const r=cellularEnergy({glucose:200,oxygen:-5,mitochondrialCapacity:150,atpDemand:120});
 assert.equal(r.glucose,100);assert.equal(r.oxygen,0);assert.equal(r.mitochondrialCapacity,100);assert.equal(r.atpDemand,100);
 assert.ok(Number.isFinite(r.totalATP));
});
