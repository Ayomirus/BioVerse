import {compareCladograms,scoreCladogram,CLADISTIC_CHARACTERS,CLADISTIC_TAXA,CLADISTIC_TOPOLOGIES} from "./evolution-cladistics-engine.js";
(()=>{
 const $=id=>document.getElementById(id);
 const comparison=compareCladograms(),select=$("evoCladogramChoice");
 const matrix=$("evoCladisticsMatrix");
 matrix.innerHTML="<thead><tr><th>Derived character</th>"+CLADISTIC_TAXA.map(t=>"<th>"+t+"</th>").join("")+"</tr></thead><tbody>"+CLADISTIC_CHARACTERS.map(c=>"<tr><th>"+c.name+"</th>"+c.states.map(v=>"<td>"+(v?"Present":"Absent")+"</td>").join("")+"</tr>").join("")+"</tbody>";
 select.innerHTML=CLADISTIC_TOPOLOGIES.map(t=>'<option value="'+t.id+'">'+t.id.replace("topology","Topology ")+" · "+t.label+"</option>").join("");
 const render=()=>{
  const r=scoreCladogram(select.value),best=comparison.best.includes(r.id);
  $("evoCladogramName").textContent=r.label;
  $("evoCladogramScore").textContent=r.totalSteps+" character changes";
  $("evoCladogramStatus").textContent=best?"Among the most parsimonious candidates":"More changes than the minimum";
  $("evoCladogramStatus").classList.toggle("is-best",best);
  $("evoCladogramTree").textContent="(Lamprey, (Tuna, ("+(r.tree[1][1][0]+", ("+r.tree[1][1][1][0]+", "+r.tree[1][1][1][1]+")))+"))";
  $("evoCladogramBreakdown").innerHTML=r.characterScores.map(x=>"<span>"+x.character+"<b>"+x.steps+"</b></span>").join("");
  $("evoCladogramInsight").textContent="This candidate requires "+r.totalSteps+" inferred character-state changes. "+(best?"It ties for the lowest score in this small candidate set.":"At least one alternative explains the matrix with fewer changes.");
 };
 select.addEventListener("change",render);render();
})();
