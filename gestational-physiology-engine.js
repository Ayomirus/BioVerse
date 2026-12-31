/* BioVerse 8.3 — gestational physiology teaching model.
 * Gestational age is obstetric age from LMP. Outputs are broad illustrative
 * trajectories and must not be interpreted as individual clinical values.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
const round=(v,n=1)=>Number(v.toFixed(n));
export function calculateGestation(week=20){
 const w=clamp(week,4,40,20),progress=(w-4)/36,trimester=w<=13?"First":w<=27?"Second":"Third";
 let stage,title,detail,milestone;
 if(w<8){stage="Early embryonic development";title="Early organ formation begins";detail="The embryo undergoes rapid patterning and organogenesis. The neural tube closes early in this period, and the developing heart begins coordinated activity.";milestone="Early organ systems are being established; development is especially sensitive to disruptive exposures.";}
 else if(w<13){stage="Embryonic to early fetal transition";title="Organogenesis and early fetal period";detail="By the end of this interval, the major organ-system plans are established. The fetal period begins at the start of gestational week 11 (nine weeks after fertilisation).";milestone="The placenta is increasingly supporting endocrine function while the corpus luteum contribution becomes less central.";}
 else if(w<20){stage="Fetal growth and differentiation";title="Growth and movement";detail="Skeletal development, movement, sensory-system maturation and organ differentiation continue. The anatomy scan is commonly offered around this stage, depending on local care pathways.";milestone="The fetus continues to grow; movement may be perceived during this broad interval, with timing varying between pregnancies.";}
 else if(w<28){stage="Fetal maturation";title="Sensory and pulmonary maturation";detail="The nervous system, lungs and other organs continue maturing. Surfactant production develops progressively; survival after very preterm birth remains highly dependent on gestational age and specialist care.";milestone="The threshold of viability is not a single biological switch; outcomes vary with many clinical factors and available neonatal care.";}
 else if(w<37){stage="Late fetal growth";title="Brain, lung and body growth";detail="The brain grows rapidly, lungs continue maturing and fat deposition increases. Fetal position and movements change as space becomes more limited.";milestone="Antenatal surveillance and timing of birth depend on the individual pregnancy and clinical context.";}
 else {stage="Term pregnancy";title="Preparation for birth";detail="The fetus continues final growth and maturation. Labour begins through complex maternal, fetal, placental and uterine signalling rather than a single hormonal trigger.";milestone="Full term is conventionally 39 weeks 0 days through 40 weeks 6 days; 37–38 weeks 6 days is early term.";}
 const hcg=clamp(100*Math.exp(-Math.pow((w-9)/5.8,2)/2)*.88+12,12,100);
 const placentalTransition=clamp((w-7)/5,0,1);
 const progesterone=clamp(12+88*(1-Math.exp(-w/15))*placentalTransition,12,100);
 const hpl=clamp(8+92*Math.pow(progress,.82),8,100);
 const estrogen=clamp(10+90*Math.pow(progress,.9),10,100);
 const adaptation=clamp((w-4)/30,0,1);
 const bloodVolume=round(45*adaptation);
 const cardiacOutput=round(40*adaptation);
 const heartRate=round(15*adaptation);
 const gfr=round(45*adaptation);
 const placentalState=w<8?"Implantation and early placentation":w<12?"Placental endocrine transition":w<20?"Vascular exchange interface developing":w<34?"Established exchange; ongoing growth":"Mature placenta; late gestation";
 let insight;
 if(w<12)insight="Early pregnancy depends on trophoblast hCG rescue of the corpus luteum. The corpus luteum supplies progesterone until placental steroid production becomes sufficient during the luteal–placental shift.";
 else if(w<20)insight="Placental endocrine activity is established and maternal plasma volume, cardiac output and renal filtration are adapting to support the growing uteroplacental circulation.";
 else if(w<28)insight="Placental hPL and steroid output continue to rise with placental growth. Maternal insulin resistance also tends to increase, helping make nutrients available to the fetus; this is a normal adaptation but can unmask gestational diabetes.";
 else if(w<37)insight="Late gestation combines substantial uteroplacental demand with continued fetal lung and brain maturation. Maternal cardiovascular and renal adaptations are near their broad peak in this simplified model.";
 else insight="At term, labour reflects coordinated endocrine, inflammatory, mechanical and fetal signals. After birth, lung aeration and cord clamping rapidly reorganise neonatal circulation.";
 return Object.freeze({week:w,trimester,stage,title,detail,milestone,placentalState,hcg:round(hcg),progesterone:round(progesterone),hpl:round(hpl),estrogen:round(estrogen),bloodVolume,cardiacOutput,heartRate,gfr,insight});
}
export function getGestationalAgeFromLmpWeeks(daysSinceLmp=140){
 const days=clamp(daysSinceLmp,0,280,140);
 return Object.freeze({days,completedWeeks:Math.floor(days/7),remainingDays:days%7,approxDaysSinceFertilisation:Math.max(0,days-14)});
}
