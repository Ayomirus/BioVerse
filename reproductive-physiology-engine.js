/* BioVerse 8.2 — reproductive physiology teaching calculations.
 * All hormone values are dimensionless indices, never clinical concentrations.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
const round=(v,n=1)=>Number(v.toFixed(n));
export function calculateHPGAxis({gnrhDrive=65,pituitaryResponsiveness=100,gonadalCapacity=100,inhibinFeedback=60}={}){
 const gnrh=clamp(gnrhDrive,0,100,65),pit=clamp(pituitaryResponsiveness,0,150,100),gonad=clamp(gonadalCapacity,0,150,100),inhibin=clamp(inhibinFeedback,0,100,60);
 const pituitaryDrive=gnrh*pit/100;
 const fsh=clamp(pituitaryDrive*(1-inhibinSetting/160),0,150);
 const lh=clamp(pituitaryDrive*(.82+inhibinSetting/550),0,150);
 const steroidCapacity=gonad/100;
 const estradiol=clamp(fsh*.62*steroidCapacity,0,150);
 const progesterone=clamp(lh*.24*steroidCapacity,0,150);
 const testosterone=clamp(lh*.78*steroidCapacity,0,150);
 const inhibin=clamp(fsh*.48*steroidCapacity,0,100);
 let interpretation="GnRH stimulates pituitary LH and FSH; gonadal steroids and inhibins feed back on the hypothalamus and pituitary.";
 if(gnrh<20)interpretation="Low hypothalamic drive reduces both gonadotropin signals in this model. Real GnRH is released in pulses, and pulse frequency influences LH/FSH balance.";
 else if(pit<35)interpretation="Reduced pituitary responsiveness limits LH and FSH despite hypothalamic drive.";
 else if(gonad<35)interpretation="Reduced gonadal capacity lowers modelled sex-steroid output despite pituitary signalling; feedback responses in real physiology are more complex.";
 else if(inhibin>75)interpretation="Stronger inhibin feedback selectively restrains FSH more than LH, illustrating an important gonadal feedback pathway.";
 return Object.freeze({gnrhDrive:round(gnrh),pituitaryResponsiveness:round(pit),gonadalCapacity:round(gonad),lh:round(lh),fsh:round(fsh),estradiol:round(estradiol),progesterone:round(progesterone),testosterone:round(testosterone),inhibin:round(inhibin),netDrive:round((lh+fsh)/2),interpretation});
}
export function calculateOvarianCycle({day=1,cycleLength=28}={}){
 const length=clamp(cycleLength,21,35,28),d=clamp(day,1,length,1),ovulationDay=length-14;
 const distance=Math.abs(d-ovulationDay);
 const follicularEnd=ovulationDay-1;
 let phase,follicle,corpusLuteum,endometrium,insight;
 let fsh=35,lh=18,estradiol=22,progesterone=8,lhSurge=false;
 if(d<=5){phase="Menstruation";follicle="New cohort recruited";corpusLuteum="Regressed";endometrium="Shedding functional layer";fsh=42;lh=15;estradiol=12;progesterone=5;insight="Regression of the previous corpus luteum lowers progesterone and estradiol. The functional endometrium is shed; FSH begins supporting a new follicular cohort.";}
 else if(d<ovulationDay-1){phase="Follicular";follicle="Growing follicles; one becomes dominant";corpusLuteum="Absent";endometrium="Proliferative growth";const progress=(d-5)/Math.max(1,follicularEnd-5);fsh=clamp(42-progress*17,18,50);lh=20+progress*8;estradiol=25+progress*62;progesterone=6+progress*4;insight="FSH supports follicular growth. The developing dominant follicle produces increasing estradiol, which drives endometrial proliferation. Sustained high estradiol switches to positive feedback near ovulation.";}
 else if(distance<=1){phase="Ovulation";follicle="Mature follicle ruptures; oocyte released";corpusLuteum="Forming";endometrium="Late proliferative / periovulatory";fsh=48;lh=100;estradiol=92;progesterone=18;lhSurge=true;insight="Sustained high estradiol from the mature follicle produces positive feedback, triggering the LH surge. Ovulation follows; the released secondary oocyte is viable for a limited period.";}
 else {phase="Luteal";follicle="Post-ovulatory follicle";corpusLuteum="Active corpus luteum";endometrium="Secretory transformation";const progress=clamp((d-ovulationDay)/Math.max(1,length-ovulationDay),0,1);fsh=18+progress*18;lh=16;estradiol=48-progress*18;progesterone=78-progress*48;insight=d>length-4?"If implantation does not occur, corpus-luteum regression lowers progesterone and estradiol, allowing menstruation to begin in the next cycle.":"The corpus luteum secretes progesterone, converting the endometrium to a secretory state. Progesterone and estradiol provide negative feedback on gonadotropins.";}
 const state=phase==="Menstruation"?"Endometrial shedding":phase==="Follicular"?"Endometrial proliferation":phase==="Ovulation"?"Periovulatory transition":"Secretory endometrium";
 return Object.freeze({day:d,cycleLength:length,ovulationDay,phase,follicle,corpusLuteum,endometrium,fsh:round(fsh),lh:round(lh),estradiol:round(estradiol),progesterone:round(progesterone),lhSurge,ovulatoryWindow:distance<=1,state,insight});
}
export function getDevelopmentalMilestone(dayAfterFertilisation=0){
 const d=clamp(dayAfterFertilisation,0,280,0);
 if(d<1)return {stage:"Zygote",detail:"Fertilisation forms a diploid zygote; pronuclear events precede the first cleavage."};
 if(d<4)return {stage:"Cleavage",detail:"Rapid mitotic divisions produce blastomeres with little overall increase in conceptus size."};
 if(d<5)return {stage:"Morula",detail:"Compaction produces a solid ball of cells as the conceptus travels toward the uterine cavity."};
 if(d<6)return {stage:"Blastocyst",detail:"A fluid-filled blastocyst forms, with an inner cell mass and outer trophoblast."};
 if(d<11)return {stage:"Implantation",detail:"The blastocyst attaches to and begins embedding in the endometrium; trophoblast differentiation supports implantation."};
 if(d<21)return {stage:"Early embryonic development",detail:"Bilaminar then trilaminar organisation develops; gastrulation establishes the three primary germ layers."};
 if(d<56)return {stage:"Embryonic period",detail:"Organogenesis establishes the early organ systems; this is a period of particular sensitivity to developmental disruption."};
 return {stage:"Fetal period",detail:"Growth, tissue differentiation and functional maturation continue through birth."};
}
