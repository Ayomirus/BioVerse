import test from "node:test";
import assert from "node:assert/strict";
import {calculateGlucoseHomeostasis} from "../physiology-endocrine-engine.js";
test("resting reference inputs produce finite, near-balanced glucose flux",()=>{const r=calculateGlucoseHomeostasis();assert.ok(Number.isFinite(r.glucose30));assert.ok(Math.abs(r.netFlux)<.1);});
test("higher glucose increases modelled insulin secretion",()=>{const a=calculateGlucoseHomeostasis({glucose:4}),b=calculateGlucoseHomeostasis({glucose:9});assert.ok(b.insulin>a.insulin);});
test("reduced beta-cell function lowers insulin secretion",()=>{const a=calculateGlucoseHomeostasis({betaCellFunction:100}),b=calculateGlucoseHomeostasis({betaCellFunction:20});assert.ok(b.insulin<a.insulin);});
test("reduced insulin sensitivity lowers peripheral glucose uptake",()=>{const a=calculateGlucoseHomeostasis({insulinSensitivity:150}),b=calculateGlucoseHomeostasis({insulinSensitivity:30});assert.ok(b.peripheralUptake<a.peripheralUptake);});
test("higher glucagon raises hepatic glucose output",()=>{const a=calculateGlucoseHomeostasis({glucagon:20}),b=calculateGlucoseHomeostasis({glucagon:90});assert.ok(b.hepaticOutput>a.hepaticOutput);});
test("exercise raises peripheral glucose utilisation",()=>{const a=calculateGlucoseHomeostasis({exercise:0}),b=calculateGlucoseHomeostasis({exercise:100});assert.ok(b.peripheralUptake>a.peripheralUptake);});
test("carbohydrate appearance increases meal input and insulin secretion",()=>{const a=calculateGlucoseHomeostasis({carbohydrateLoad:0}),b=calculateGlucoseHomeostasis({carbohydrateLoad:80});assert.ok(b.mealAppearance>a.mealAppearance);assert.ok(b.insulin>a.insulin);});
test("extreme inputs are clamped and all outputs remain finite",()=>{const r=calculateGlucoseHomeostasis({glucose:-100,betaCellFunction:999,insulinSensitivity:-5,glucagon:999,exercise:999,carbohydrateLoad:999});for(const k of ["glucose","insulin","hepaticOutput","peripheralUptake","netFlux","glucose30"])assert.ok(Number.isFinite(r[k]));assert.equal(r.glucose,2.5);assert.equal(r.glucagon,100);});

test("baseline endocrine cross-talk preserves original glucose model outputs",()=>{const a=calculateGlucoseHomeostasis(),b=calculateGlucoseHomeostasis({cortisolSignal:23.6,thyroidSignal:68.4});assert.equal(a.netFlux,b.netFlux);assert.equal(a.peripheralUptake,b.peripheralUptake);});
test("higher cortisol increases hepatic glucose output and weakens peripheral uptake",()=>{const a=calculateGlucoseHomeostasis(),b=calculateGlucoseHomeostasis({cortisolSignal:100});assert.ok(b.hepaticOutput>a.hepaticOutput);assert.ok(b.peripheralUptake<a.peripheralUptake);});
test("thyroid output changes the illustrative metabolic utilisation factor",()=>{const a=calculateGlucoseHomeostasis(),b=calculateGlucoseHomeostasis({thyroidSignal:120});assert.ok(b.peripheralUptake>a.peripheralUptake);});
