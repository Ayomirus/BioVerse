/* BioVerse 6.5 — acid–base teaching calculations.
 * Uses Henderson–Hasselbalch and standard bedside compensation rules as teaching approximations.
 * It is not a diagnostic or treatment tool.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
export function calculateAcidBase({sodium=140,chloride=104,bicarbonate=24,paCO2=40,compensation="acute"}={}){
 const na=clamp(sodium,100,180,140),cl=clamp(chloride,60,150,104),hco3=clamp(bicarbonate,2,60,24),co2=clamp(paCO2,5,120,40);
 const pH=6.1+Math.log10(hco3/(.03*co2));
 const anionGap=na-cl-hco3;
 const state=pH<7.35?"acidemia":pH>7.45?"alkalemia":"near-normal pH";
 let primary="No clear primary disturbance from these values",expected=null,compensationStatus="Not assigned",mixed=false;
 if(state==="acidemia"){
  if(hco3<22&&co2>45){primary="Mixed metabolic and respiratory acidosis";mixed=true;}
  else if(hco3<22){primary="Metabolic acidosis";expected=1.5*hco3+8;compensationStatus=Math.abs(co2-expected)<=2?"PaCO₂ is within Winter's expected range":co2<expected-2?"PaCO₂ is lower than expected (additional respiratory alkalosis)":"PaCO₂ is higher than expected (additional respiratory acidosis)";}
  else if(co2>45){primary="Respiratory acidosis";const delta=(co2-40)/10;expected=24+delta*(compensation==="chronic"?4:1);compensationStatus=Math.abs(hco3-expected)<=2?"Bicarbonate is within the expected compensation range":hco3<expected-2?"Bicarbonate is lower than expected":"Bicarbonate is higher than expected";}
 }else if(state==="alkalemia"){
  if(hco3>26&&co2<35){primary="Mixed metabolic and respiratory alkalosis";mixed=true;}
  else if(hco3>26){primary="Metabolic alkalosis";expected=40+.7*(hco3-24);compensationStatus=Math.abs(co2-expected)<=5?"PaCO₂ is within the expected compensation range":co2<expected-5?"PaCO₂ is lower than expected (additional respiratory alkalosis)":"PaCO₂ is higher than expected (additional respiratory acidosis)";}
  else if(co2<35){primary="Respiratory alkalosis";const delta=(40-co2)/10;expected=24-delta*(compensation==="chronic"?5:2);compensationStatus=Math.abs(hco3-expected)<=2?"Bicarbonate is within the expected compensation range":hco3<expected-2?"Bicarbonate is lower than expected":"Bicarbonate is higher than expected";}
 }
 return Object.freeze({sodium:na,chloride:cl,bicarbonate:hco3,paCO2:co2,pH:+pH.toFixed(3),state,anionGap:+anionGap.toFixed(1),anionGapStatus:anionGap>12?"Elevated (using an illustrative 12 mmol/L threshold)":"Not elevated by the illustrative threshold",primary,expectedCompensation:expected===null?null:+expected.toFixed(1),compensationStatus,mixed,compensation});
}
