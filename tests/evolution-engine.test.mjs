import test from "node:test";
import assert from "node:assert/strict";
import { createEvolutionSimulation } from "../evolution-engine.js";

test("initial population is deterministic and has the requested size",()=>{
  const a=createEvolutionSimulation({seed:9,populationSize:120});
  const b=createEvolutionSimulation({seed:9,populationSize:120});
  assert.deepEqual(a.getState(),b.getState());
  assert.equal(a.getState().populationSize,120);
});

test("selection changes expected reproductive contribution toward the matching phenotype",()=>{
  const simulation=createEvolutionSimulation({seed:17,populationSize:120,initialDarkFrequency:.5});
  const before=simulation.getState().darkFrequency;
  const selected=simulation.runGenerations(80,{environment:"dark",mechanism:"selection",selectionPressure:100,mutationRate:0});
  assert.ok(selected.darkFrequency>before);
});

test("genetic drift applies equal expected fitness and remains reproducible",()=>{
  const config={environment:"dark",mechanism:"drift",selectionPressure:100,mutationRate:0};
  const a=createEvolutionSimulation({seed:88}),b=createEvolutionSimulation({seed:88});
  assert.deepEqual(a.runGenerations(20,config),b.runGenerations(20,config));
});

test("mutation can change phenotype frequencies in either direction",()=>{
  const simulation=createEvolutionSimulation({seed:5,populationSize:120,initialDarkFrequency:1});
  const state=simulation.advance({mechanism:"drift",mutationRate:100});
  assert.equal(state.darkCount,0);
  assert.equal(state.lightCount,120);
});

test("bottleneck samples a smaller population and the next generation expands it",()=>{
  const simulation=createEvolutionSimulation({seed:42});
  const bottleneck=simulation.bottleneck(12);
  assert.equal(bottleneck.populationSize,12);
  const next=simulation.advance({mechanism:"drift"});
  assert.equal(next.populationSize,120);
  assert.equal(next.generation,1);
});

test("snapshots are isolated and reset restores the initial population",()=>{
  const simulation=createEvolutionSimulation({seed:31});
  const initial=simulation.getState();
  initial.population[0]="corrupted";
  simulation.advance();
  assert.equal(simulation.getState().population.includes("corrupted"),false);
  assert.deepEqual(simulation.reset(),createEvolutionSimulation({seed:31}).getState());
});

test("frequency history records generations and bottleneck events",()=>{
  const simulation=createEvolutionSimulation({seed:12});
  simulation.advance({mechanism:"drift"});
  simulation.bottleneck(12);
  const history=simulation.getState().history;
  assert.equal(history[0].event,"start");
  assert.equal(history[1].generation,1);
  assert.equal(history[2].event,"bottleneck");
  assert.equal(history[2].darkFrequency,simulation.getState().darkFrequency);
});
