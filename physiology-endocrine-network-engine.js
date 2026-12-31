/* BioVerse 8.1 — endocrine network teaching model.
 * Dimensionless signals illustrate feedback direction, not hormone concentrations or clinical ranges.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
const round=(v,n=1)=>Number(v.toFixed(n));
export function calculateEndocrineNetwork({hypothalamicDrive=60,pituitaryResponsiveness=100,thyroidCapacity=100,iodineAvailability=100,stressLoad=25,circadianPhase=50,adrenalCapacity=100,calcium=2.4,calciumIntake=60,renalConservation=60}={}){
 const trh=clamp(hypothalamicDrive,0,100,60),pit=clamp(pituitaryResponsiveness,0,150,100),thy=clamp(thyroidCapacity,0,150,100),iod=clamp(iodineAvailability,0,100,100);
 const stress=clamp(stressLoad,0,100,25),phase=clamp(circadianPhase,0,100,50),adrenal=clamp(adrenalCapacity,0,150,100);
 const ca=clamp(calcium,1.5,3.2,2.4),intake=clamp(calciumIntake,0,100,60),renal=clamp(renalConservation,0,100,60);
 // Thyroid axis: T3/T4 output is limited by gland capacity and iodine supply.
 const tshDrive=clamp((trh/60)*(pit/100)*100,0,180);
 const initialThyroidOutput=clamp((tshDrive/100)*(thy/100)*(iod/100)*100,0,180);
 // A second pass applies thyroid-hormone negative feedback to pituitary TSH drive.
 const feedback=clamp(100/(1+Math.max(0,initialThyroidOutput-70)/65),15,110,100);
 const effectiveTSH=round(tshDrive*(feedback/100));
 const thyroidOutput=clamp((effectiveTSH/100)*(thy/100)*(iod/100)*100,0,180);
 const t3t4=round(thyroidOutput);
 // HPA axis: stress stimulates ACTH/cortisol; circadian drive is highest around phase 0.
 const circadian=1.25-.5*(phase/100);
 const crhDrive=clamp(18+stress*.72,0,100);
 const initialACTH=clamp(crhDrive*.92,0,130);
 const initialCortisol=clamp((initialACTH*.72+stress*.18)*circadian*(adrenal/100),0,150);
 // Apply cortisol feedback to upstream CRH/ACTH drive in a compact second pass.
 const hpaFeedback=clamp(100/(1+initialCortisol/115),35,100);
 const crh=clamp(crhDrive*(hpaFeedback/100),0,100);
 const acth=clamp(crh*.92,0,130);
 const cortisol=clamp((acth*.72+stress*.18)*circadian*(adrenal/100),0,150);
 // Calcium axis: falling ionised calcium stimulates PTH; PTH conserves renal calcium and supports calcitriol-mediated absorption.
 const pth=clamp((2.4/ca)**3*55,0,150);
 const calcitonin=clamp(Math.max(0,ca-2.4)*95,0,80);
 const renalCa=clamp(35+renal*.55+pth*.12,0,100);
 const intestinalCa=clamp(intake*.45+pth*.16,0,100);
 const calciumBalance=round((intestinalCa+renalCa*.12-calcitonin*.08-45)/10,2);
 const calciumResponse=ca<2.2?"PTH rises as calcium falls, promoting renal calcium conservation and supporting calcitriol-dependent absorption.":ca>2.6?"Higher calcium suppresses PTH and can stimulate calcitonin; calcitonin's role in normal adult calcium balance is relatively limited.":"Calcium is near the model's reference point; PTH and calcitonin signals remain comparatively restrained.";
 const thyroidResponse=thyroidOutput<45?"Low modelled thyroid output reduces negative feedback, so upstream TSH drive can rise if the pituitary and thyroid can respond.":thyroidOutput>115?"Higher thyroid output strengthens negative feedback on hypothalamic TRH and pituitary TSH.":"Thyroid output and upstream feedback are near the model's middle range.";
 const hpaResponse=stress>65?"A strong stress input activates the hypothalamic–pituitary–adrenal pathway; cortisol feeds back to restrain upstream signalling.":phase<20?"The circadian setting represents a morning-like cortisol drive; real rhythms vary between people and across sleep schedules.":"Stress and circadian inputs jointly shape the modelled ACTH–cortisol signal.";
 return Object.freeze({trh:round(trh),tsh:effectiveTSH,thyroidOutput:t3t4,thyroidFeedback:round(feedback),crh:round(crh),acth:round(acth),cortisol:round(cortisol),hpaFeedback:round(hpaFeedback),calcium:round(ca,2),pth:round(pth),calcitonin:round(calcitonin),renalCa:round(renalCa),intestinalCa:round(intestinalCa),calciumBalance,thyroidResponse,hpaResponse,calciumResponse});
}
