/* BioVerse 8.4 — gastrointestinal digestion and hepatic fuel regulation.
 * Outputs are dimensionless teaching indices / meal-equivalent grams, not clinical data.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
const round=(v,n=1)=>Number(v.toFixed(n));
export function calculateDigestion({carbs=60,protein=30,fat=25,pancreas=100,bile=100,transit=100}={}){
 const c=clamp(carbs,0,150,60),p=clamp(protein,0,100,30),f=clamp(fat,0,100,25);
 const enzyme=clamp(pancreas,0,150,100)/100,bileFactor=clamp(bile,0,150,100)/100,time=clamp(transit,40,160,100)/100;
 const carbEfficiency=clamp(.94*Math.min(1.12,enzyme)*Math.min(1.1,time),0,.99);
 const proteinEfficiency=clamp(.91*Math.min(1.1,enzyme)*Math.min(1.08,time),0,.98);
 const fatEfficiency=clamp(.92*Math.min(1.15,enzyme)*Math.min(1.15,bileFactor)*Math.min(1.08,time),0,.99);
 const absorbedCarbs=round(c*carbEfficiency),absorbedProtein=round(p*proteinEfficiency),absorbedFat=round(f*fatEfficiency);
 const limitations=[{name:"Pancreatic enzyme capacity",score:enzyme},{name:"Bile availability",score:bileFactor},{name:"Intestinal contact time",score:time}].filter(x=>(x.name!=="Bile availability"||f>0)&&(x.name!=="Pancreatic enzyme capacity"||c+p+f>0)).sort((a,b)=>a.score-b.score);
 const limitation=limitations.length&&limitations[0].score<.9?limitations[0].name:"No major modelled limitation";
 let insight="Most of the modelled meal is digested and absorbed. Nutrient uptake still depends on intact epithelial transport and intestinal physiology.";
 if(f>0&&fatEfficiency<.65)insight="Low bile availability or pancreatic lipase capacity strongly limits fat digestion. Bile salts emulsify lipid and support mixed-micelle formation; pancreatic lipase hydrolyses triglycerides.";
 else if(c+p+f>0&&carbEfficiency<.65&&proteinEfficiency<.65)insight="Reduced pancreatic enzyme capacity limits carbohydrate and protein digestion in this simplified model. Brush-border enzymes and gastric pepsin also contribute in vivo.";
 else if(time<.75)insight="Shorter intestinal contact time reduces the opportunity for digestion and absorption in this teaching model. Real transit effects vary by nutrient and intestinal segment.";
 else if(f>0&&fatEfficiency<.8)insight="Fat absorption is especially sensitive to bile-mediated micelle formation and pancreatic lipase activity.";
 return Object.freeze({carbs:c,protein:p,fat:f,carbEfficiency:round(carbEfficiency*100),proteinEfficiency:round(proteinEfficiency*100),fatEfficiency:round(fatEfficiency*100),absorbedCarbs,absorbedProtein,absorbedFat,remainingCarbs:round(c-absorbedCarbs),remainingProtein:round(p-absorbedProtein),remainingFat:round(f-absorbedFat),portalGlucose:round(absorbedCarbs*.8),limitation,insight});
}
export function calculateHepaticMetabolism({insulin=70,glucagon=30,glycogen=65,substrate=60}={}){
 const i=clamp(insulin,0,150,70)/100,g=clamp(glucagon,0,150,30)/100,store=clamp(glycogen,0,100,65)/100,s=clamp(substrate,0,150,60)/100;
 const anabolic=clamp(i/(.45+g*.8),0,2),catabolic=clamp(g/(.35+i*.75),0,2);
 const glycogenesis=clamp(65*anabolic*(.25+store*.75),0,100);
 const glycogenolysis=clamp(72*catabolic*store,0,100);
 const gluconeogenesis=clamp(58*catabolic*s*(1-.35*i),0,100);
 const fatOxidation=clamp(25+48*catabolic*(1-.55*i),0,100);
 const ketones=clamp(12+62*catabolic*(1-.7*i)*(1-.25*store),0,100);
 const netGlucose=clamp(glycogenolysis*.55+gluconeogenesis*.8-glycogenesis*.35,0,100);
 const dominant=i>g*1.25?"Insulin":g>i*1.25?"Glucagon":"Mixed signals";
 const mode=i>g*1.3?"Fed / storage-favouring":g>i*1.3?"Fasting / mobilisation-favouring":"Mixed metabolic state";
 const reserve=store<.2?"Very low":store<.5?"Reduced":store<.8?"Moderate":"High";
 let insight;
 if(mode.startsWith("Fed"))insight="Insulin signalling favours hepatic glycogen synthesis and glycolysis while restraining glucose production and ketogenesis. Excess carbohydrate can also support de novo lipogenesis.";
 else if(mode.startsWith("Fasting")&&store<.2)insight="With limited glycogen reserve, hepatic glucose output relies increasingly on gluconeogenesis using lactate, glycerol and glucogenic amino acids. Fatty-acid oxidation supplies energy and supports ketogenesis.";
 else if(mode.startsWith("Fasting"))insight="Glucagon favours glycogen breakdown and gluconeogenesis. As fasting continues and glycogen declines, gluconeogenesis becomes increasingly important; ketone production can rise.";
 else insight="Insulin and glucagon signals are relatively balanced in this model. Actual hepatic flux depends on substrate delivery, autonomic input and intracellular enzyme regulation as well as these hormones.";
 return Object.freeze({insulin:round(i*100),glucagon:round(g*100),glycogen:round(store*100),substrate:round(s*100),glycogenesis:round(glycogenesis),glycogenolysis:round(glycogenolysis),gluconeogenesis:round(gluconeogenesis),fatOxidation:round(fatOxidation),ketones:round(ketones),netGlucose:round(netGlucose),dominant,mode,reserve,insight});
}
