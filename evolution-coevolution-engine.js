/** Evolution 4.7: reciprocal trait evolution, a schematic coevolutionary arms race. */
export function simulateCoevolution({preyDefense=30,predatorOffense=25,selection=50,cost=20,steps=400}={}){
 const clamp=(x,a,b)=>Math.max(a,Math.min(b,Number.isFinite(Number(x))?Number(x):a));
 let d=clamp(preyDefense,0,100),o=clamp(predatorOffense,0,100);
 const strength=clamp(selection,0,100)/100,c=clamp(cost,0,100)/100,n=Math.round(clamp(steps,100,1000));
 const history=[{step:0,defense:d,offense:o}];
 for(let t=1;t<=n;t++){
  const gap=o-d;
  const defenseGradient=strength*(.75*Math.max(0,o-d)-c*.55*d/100);
  const offenseGradient=strength*(.75*Math.max(0,d-o)-c*.55*o/100);
  d=clamp(d+.12*defenseGradient,0,100);o=clamp(o+.12*offenseGradient,0,100);
  if(t%(n/40)===0)history.push({step:t,defense:+d.toFixed(2),offense:+o.toFixed(2)});
 }
 const encounterSuccess=clamp(50+(o-d)*.65,0,100);
 return {initial:{defense:clamp(preyDefense,0,100),offense:clamp(predatorOffense,0,100)},final:{defense:+d.toFixed(2),offense:+o.toFixed(2)},encounterSuccess:+encounterSuccess.toFixed(1),history,note:"Illustrative reciprocal-trait model, not a fitted predator–prey system. Trait changes follow deliberately simplified selection gradients with a cost term. Real coevolution depends on genetics, ecology, trade-offs, population dynamics, spatial structure and multiple interacting traits; reciprocal adaptation is not inevitable."};
}
