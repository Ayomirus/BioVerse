import test from "node:test";
import assert from "node:assert/strict";
import {stellarEvolution} from "../stellar-evolution-engine.js";
import {geneExpression} from "../gene-regulation-engine.js";

test("stellar model clamps inputs and returns a valid stage",()=>{
 const r=stellarEvolution(100,-20);
 assert.equal(r.massSolar,40);assert.equal(r.agePercent,0);
 assert.equal(r.stage.id,"cloud");assert.ok(r.lifetimeGyr>0);
});
test("stellar mass shortens the approximate main-sequence lifetime",()=>{
 assert.ok(stellarEvolution(2,50).lifetimeGyr<stellarEvolution(1,50).lifetimeGyr);
});
test("stellar remnant category changes across broad initial-mass bands",()=>{
 assert.equal(stellarEvolution(1,99).remnant,"White dwarf");
 assert.equal(stellarEvolution(12,99).remnant,"Neutron star (possible)");
 assert.equal(stellarEvolution(30,99).remnant,"Black hole (possible)");
});
test("stellar stages progress through the teaching timeline",()=>{
 assert.equal(stellarEvolution(1,2).stage.id,"cloud");
 assert.equal(stellarEvolution(1,50).stage.id,"main-sequence");
 assert.equal(stellarEvolution(1,96).stage.id,"remnant");
});
test("gene expression is bounded and responds to regulatory inputs",()=>{
 const low=geneExpression({activator:0,chromatin:20,methylation:80,repressor:90});
 const high=geneExpression({activator:100,chromatin:100,methylation:0,repressor:0});
 assert.ok(low.expression>=0&&low.expression<=100);
 assert.ok(high.expression>low.expression);
});
test("gene regulation clamps invalid ranges and exposes explanatory scope",()=>{
 const r=geneExpression({activator:200,chromatin:-5,methylation:20,repressor:10});
 assert.equal(r.activator,100);assert.equal(r.chromatin,0);
 assert.match(r.explanation,/qualitative/);
});
