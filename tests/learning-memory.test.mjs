import test from "node:test";
import assert from "node:assert/strict";
import { simulateMemoryConsolidation } from "../learning-memory-engine.js";

test("memory model returns bounded, finite stage indices",()=>{
 const r=simulateMemoryConsolidation();
 for(const key of ["encoding","consolidation","retrieval"]) assert.ok(Number.isFinite(r[key])&&r[key]>=0&&r[key]<=100);
});
test("greater attention improves encoding when other inputs are fixed",()=>{
 const low=simulateMemoryConsolidation({attention:10}),high=simulateMemoryConsolidation({attention:90});
 assert.ok(high.encoding>low.encoding);
});
test("novelty contributes positively to encoding",()=>{
 assert.ok(simulateMemoryConsolidation({novelty:90}).encoding>simulateMemoryConsolidation({novelty:10}).encoding);
});
test("sleep-support input improves consolidation in this model",()=>{
 assert.ok(simulateMemoryConsolidation({sleep:90}).consolidation>simulateMemoryConsolidation({sleep:10}).consolidation);
});
test("interference reduces consolidation",()=>{
 assert.ok(simulateMemoryConsolidation({interference:90}).consolidation<simulateMemoryConsolidation({interference:0}).consolidation);
});
test("retrieval cues affect retrieval but not encoding",()=>{
 const a=simulateMemoryConsolidation({retrievalCues:0}),b=simulateMemoryConsolidation({retrievalCues:100});
 assert.equal(a.encoding,b.encoding);assert.equal(a.consolidation,b.consolidation);assert.ok(b.retrieval>a.retrieval);
});
test("inputs are clamped to valid ranges",()=>{
 const r=simulateMemoryConsolidation({attention:999,novelty:-5,sleep:NaN});
 assert.equal(r.attention,100);assert.equal(r.novelty,0);assert.equal(r.sleep,0);
});
test("stage order and scientific caveat are explicit",()=>{
 const r=simulateMemoryConsolidation();
 assert.deepEqual(r.stages.map(x=>x.name),["Encoding","Consolidation","Retrieval"]);
 assert.match(r.note,/not predict memory performance/i);
});
