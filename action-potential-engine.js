/** BioVerse Neuroscience 6.0 — Hodgkin–Huxley-inspired action-potential teaching model.
 * Classical squid-axon conductances are used as a transparent numerical illustration,
 * not as a mammalian-neuron parameterisation or clinical predictor.
 */
const clamp=(x,a,b)=>Math.max(a,Math.min(b,Number.isFinite(+x)?+x:a));
const safeExp=x=>Math.exp(Math.max(-50,Math.min(50,x)));
function rates(V){
 const am=(V+40)/10; const an=(V+55)/10;
 const bm=V===-40?1:safeExp(-(V+65)/18);
 const bn=V===-55?.1:.125*safeExp(-(V+65)/80);
 const alphaM=Math.abs(am)<1e-7?1:am/(1-safeExp(-am));
 const alphaN=Math.abs(an)<1e-7?.1:.01*an/(1-safeExp(-an));
 const betaM=4*safeExp(-(V+65)/18), betaH=.07*safeExp(-(V+65)/20), alphaH=.07*safeExp(-(V+65)/20)/(1+safeExp(-(V+35)/10));
 return {mA:alphaM,mB:betaM,hA:alphaH,hB:betaH,nA:alphaN,nB:bn};
}
export function simulateActionPotential({stimulus=12,duration=1.2,dt=.025,totalTime=35}={}){
 const I=clamp(stimulus,0,30), pulse=clamp(duration,.25,4), step=clamp(dt,.01,.05), end=clamp(totalTime,20,60);
 let V=-65; const q=rates(V);
 let m=q.mA/(q.mA+q.mB),h=q.hA/(q.hA+q.hB),n=q.nA/(q.nA+q.nB);
 const trace=[]; let peak=V, crossed=false, repolarised=false, after=false;
 const count=Math.ceil(end/step);
 for(let i=0;i<=count;i++){
  const t=i*step; const current=t>=5&&t<5+pulse?I:0;
  const gNa=120*m*m*m*h,gK=36*n*n,gL=.3;
  const INa=gNa*(V-50),IK=gK*(V+77),IL=gL*(V+54.4);
  const dV=current-INa-IK-IL;
  const rr=rates(V);
  m+=step*(rr.mA*(1-m)-rr.mB*m);h+=step*(rr.hA*(1-h)-rr.hB*h);n+=step*(rr.nA*(1-n)-rr.nB*n);
  V+=step*dV;
  if(!Number.isFinite(V)||Math.abs(V)>200) return {fired:false,peak:0,trace:[],error:"Numerical instability; reduce stimulus."};
  peak=Math.max(peak,V);
  if(V>0)crossed=true;
  if(crossed&&V<0)repolarised=true;
  if(repolarised&&V<-68)after=true;
  if(i%4===0)trace.push({time:Number(t.toFixed(2)),voltage:Number(V.toFixed(2)),current:Number(current.toFixed(2)),m:Number(m.toFixed(3)),h:Number(h.toFixed(3)),n:Number(n.toFixed(3))});
 }
 const fired=peak>0;
 const phase=!fired?"Subthreshold response":!repolarised?"Depolarisation / spike":"Repolarisation and recovery";
 return {fired,peak:Number(peak.toFixed(1)),minimum:Number(Math.min(...trace.map(p=>p.voltage)).toFixed(1)),phase,trace,parameters:{stimulus:I,duration:pulse,dt:step,totalTime:end},note:"Hodgkin–Huxley-inspired teaching simulation using voltage-dependent Na⁺ activation/inactivation and K⁺ activation. Parameters are based on the classical squid giant axon model, not a specific human neuron. The model omits spatial propagation, temperature rescaling, channel diversity, synapses and active transport dynamics."};
}
