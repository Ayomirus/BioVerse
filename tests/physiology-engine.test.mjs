import test from "node:test";
import assert from "node:assert/strict";
import { calculatePhysiology } from "../physiology-engine.js";

test("resting baseline produces coherent cardiac output",()=>{
  const result=calculatePhysiology({activity:0,hydration:80,heat:25,glucose:5.2});
  assert.equal(result.heartRate,73);
  assert.equal(result.strokeVolume,65.6);
  assert.equal(result.cardiacOutput,73*65.6/1000);
  assert.ok(result.homeostasisIndex<=100&&result.homeostasisIndex>=35);
});

test("increased activity raises heart rate, ventilation and oxygen demand",()=>{
  const rest=calculatePhysiology({activity:0,hydration:80,heat:25,glucose:5.2});
  const exercise=calculatePhysiology({activity:90,hydration:80,heat:25,glucose:5.2});
  assert.ok(exercise.heartRate>rest.heartRate);
  assert.ok(exercise.minuteVentilation>rest.minuteVentilation);
  assert.ok(exercise.oxygenDemand>rest.oxygenDemand);
});

test("reduced hydration increases ADH response and reduces relative renal perfusion",()=>{
  const hydrated=calculatePhysiology({hydration:100});
  const dehydrated=calculatePhysiology({hydration:20});
  assert.ok(dehydrated.adhResponse>hydrated.adhResponse);
  assert.ok(dehydrated.renalPerfusion<hydrated.renalPerfusion);
});

test("glucose extremes produce opposing endocrine response labels",()=>{
  const low=calculatePhysiology({glucose:2.5});
  const high=calculatePhysiology({glucose:12});
  assert.equal(low.labels.glucagon,"Increased");
  assert.equal(high.labels.insulin,"Increased");
});

test("inputs are clamped to supported experimental ranges",()=>{
  const bounded=calculatePhysiology({activity:500,hydration:-50,heat:200,glucose:99});
  const maximum=calculatePhysiology({activity:100,hydration:20,heat:100,glucose:12});
  assert.deepEqual(bounded,maximum);
});

test("the narrative identifies exercise and fluid-balance changes",()=>{
  const result=calculatePhysiology({activity:90,hydration:20,heat:80,glucose:8});
  assert.match(result.narrative,/Working muscles/);
  assert.match(result.narrative,/Reduced hydration/);
  assert.match(result.narrative,/Heat promotes/);
  assert.match(result.narrative,/Elevated blood glucose/);
});
