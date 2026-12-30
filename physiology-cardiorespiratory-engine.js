/* BioVerse 7.0 — coupled cardiovascular and respiratory teaching models.
 * Equations are explicit and deterministic; this is not a validated patient simulator.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
export function calculateCardiacMechanics({heartRate=72,endDiastolicVolume=120,contractility=60,afterload=90,vascularResistance=1200,arterialCompliance=1.8}={}){
 const hr=clamp(heartRate,40,180,72),edv=clamp(endDiastolicVolume,60,200,120);
 const inotropy=clamp(contractility,0,100,60),load=clamp(afterload,60,180,90);
 const svr=clamp(vascularResistance,600,2000,1200),compliance=clamp(arterialCompliance,.8,3,1.8);
 // ESV fraction rises with afterload and falls with contractility; preload is EDV.
 const esvFraction=clamp(.52-.0022*inotropy+.0008*(load-90),.18,.72,.35);
 const esv=edv*esvFraction,sv=edv-esv,ef=sv/edv*100;
 const co=hr*sv/1000,map=co*svr/80,pulsePressure=sv/compliance;
 const systolic=map+2*pulsePressure/3,diastolic=map-pulsePressure/3;
 const cycle=60/hr,systole=clamp(.32+.001*(hr-75),.25,.42),diastole=Math.max(0,cycle-systole);
 const insight=hr>120?"A faster rate shortens the whole cardiac cycle, especially diastole. Very rapid rates can reduce ventricular filling time.":ef<45?"The model predicts a reduced ejection fraction: a larger fraction of end-diastolic volume remains after contraction.":load>140?"Higher afterload increases the modelled end-systolic volume, reducing stroke volume unless contractility compensates.":inotropy>75?"Greater contractility lowers the modelled end-systolic volume and raises ejection fraction and stroke volume.":"Ventricular filling establishes preload. Contraction ejects stroke volume; heart rate multiplied by stroke volume gives cardiac output.";
 return Object.freeze({heartRate:hr,endDiastolicVolume:edv,contractility:inotropy,afterload:load,vascularResistance:svr,arterialCompliance:compliance,endSystolicVolume:+esv.toFixed(1),strokeVolume:+sv.toFixed(1),ejectionFraction:+ef.toFixed(1),cardiacOutput:+co.toFixed(2),meanArterialPressure:+map.toFixed(1),systolicPressure:+systolic.toFixed(1),diastolicPressure:+diastolic.toFixed(1),pulsePressure:+pulsePressure.toFixed(1),cycleDuration:+cycle.toFixed(3),systoleDuration:+systole.toFixed(3),diastoleDuration:+diastole.toFixed(3),insight});
}
export function calculatePulmonaryGasExchange({tidalVolume=500,respiratoryRate=12,deadSpace=150,fiO2=21,aaGradient=10,haemoglobin=15,pH=7.4,temperature=37,cardiacOutput=5.2}={}){
 const tv=clamp(tidalVolume,250,1000,500),rr=clamp(respiratoryRate,5,40,12),vd=clamp(deadSpace,80,350,150);
 const fio=clamp(fiO2,21,60,21)/100,gradient=clamp(aaGradient,0,100,10);
 const hb=clamp(haemoglobin,6,20,15),ph=clamp(pH,7,7.8,7.4),temp=clamp(temperature,34,41,37);
 const co=clamp(cardiacOutput,1,12,5.2);
 const alveolarVentilation=Math.max(.2,(tv-vd)*rr/1000);
 const paCO2=40*4.2/alveolarVentilation;
 const alveolarO2=fio*(760-47)-paCO2/.8;
 const arterialO2=Math.max(0,alveolarO2-gradient);
 // Bohr and temperature shifts: acidaemia/heat raise P50 and facilitate tissue unloading.
 const p50=26.8*Math.pow(10,.48*(7.4-ph)+.024*(temp-37));
 const saturation=arterialO2<=0?0:Math.pow(arterialO2,2.7)/(Math.pow(arterialO2,2.7)+Math.pow(p50,2.7));
 const content=1.34*hb*saturation+.003*arterialO2;
 const delivery=co*content*10;
 let insight="Alveolar ventilation sets CO₂ clearance; the alveolar gas equation estimates alveolar oxygen, while the A–a gradient represents the difference between alveolar and arterial oxygen.";
 if(alveolarVentilation<3.5)insight="Low alveolar ventilation raises modelled PaCO₂ and lowers alveolar oxygen. Increasing respiratory rate or tidal volume (without simply increasing dead space) raises effective alveolar ventilation.";
 else if(gradient>30)insight="A widened A–a oxygen gradient suggests impaired transfer between alveoli and arterial blood in this model. Ventilation–perfusion mismatch, diffusion limitation and shunt are real-world causes.";
 else if(hb<10)insight="Haemoglobin is low: oxygen content and delivery can fall substantially even when the percentage saturation is relatively preserved.";
 else if(ph<7.35||temp>38)insight="Lower pH or higher temperature shifts the haemoglobin–oxygen curve to the right (higher P50), favouring oxygen unloading in tissues. The model uses a simplified Hill equation.";
 return Object.freeze({tidalVolume:tv,respiratoryRate:rr,deadSpace:vd,fiO2:fio*100,aaGradient:gradient,haemoglobin:hb,pH:ph,temperature:temp,cardiacOutput:co,alveolarVentilation:+alveolarVentilation.toFixed(2),paCO2:+paCO2.toFixed(1),alveolarO2:+alveolarO2.toFixed(1),arterialO2:+arterialO2.toFixed(1),p50:+p50.toFixed(1),saturation:+(saturation*100).toFixed(1),oxygenContent:+content.toFixed(2),oxygenDelivery:+delivery.toFixed(1),insight});
}
