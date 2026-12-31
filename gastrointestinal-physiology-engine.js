/* BioVerse 8.6 — advanced gastrointestinal and metabolic physiology.
 * Relative teaching indices only; not calibrated clinical or kinetic predictions.
 */
const clamp=(v,a,b,d)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
const round=x=>Number(x.toFixed(1));
export function calculateGastricSecretion({meal=65,gastrin=65,histamine=70,acetylcholine=60,somatostatin=35,buffer=60}={}){
 const m=clamp(meal,0,150,65)/100,g=clamp(gastrin,0,150,65)/100,h=clamp(histamine,0,150,70)/100,a=clamp(acetylcholine,0,150,60)/100,s=clamp(somatostatin,0,150,35)/100,b=clamp(buffer,0,150,60)/100;
 const stimulation=.25*m+.3*g+.25*h+.2*a,inhibition=.15+.65*s;
 const acid=clamp(100*stimulation*(1-inhibition),0,150),effective=clamp(acid/(.45+b*.65),0,150),ph=round(clamp(4.5-2.35*Math.log10(1+effective/18),1,6.5));
 return Object.freeze({acid:round(acid),effective:round(effective),ph,stimulation:round(stimulation*100),inhibition:round(inhibition*100),insight:acid<18?"Low modelled parietal-cell drive: reduced H+/K+ ATPase activity means less acid secretion.":"Gastrin, histamine acting at H2 receptors and vagal acetylcholine acting at M3 receptors converge to stimulate parietal-cell acid secretion. Somatostatin inhibits the axis; meal buffering temporarily moderates luminal acidity."});
}
export function calculatePancreaticMotility({acidLoad=70,secretin=70,cck=70,vagal=45,transit=60,fibre=50}={}){
 const acid=clamp(acidLoad,0,150,70)/100,sec=clamp(secretin,0,150,70)/100,c=clamp(cck,0,150,70)/100,v=clamp(vagal,0,150,45)/100,t=clamp(transit,20,150,60)/100,f=clamp(fibre,0,150,50)/100;
 const bicarbonate=clamp(100*sec*(.45+.55*acid),0,150),enzymes=clamp(100*(.72*c+.28*v),0,150),neutralisation=clamp(bicarbonate/(.35+acid)*.8,0,100);
 const emptying=clamp(100*(.58+.42*v)*(1-.32*c),15,140),motility=clamp(100*(.55+.3*v+.15*f),20,140),residence=clamp(10000/(motility*(.65+t*.35)),20,300),enzymeDelivery=clamp(enzymes*(.55+.45*emptying/100),0,150);
 return Object.freeze({bicarbonate:round(bicarbonate),enzymes:round(enzymes),neutralisation:round(neutralisation),emptying:round(emptying),motility:round(motility),residence:round(residence/100),enzymeDelivery:round(enzymeDelivery),insight:acid>1&&sec<.35?"High acid delivery with weak secretin-linked bicarbonate output leaves less neutralising capacity in this model.": "Secretin supports bicarbonate-rich pancreatic duct secretion, while CCK and vagal input promote acinar enzyme delivery. CCK and GLP-1 contribute to slower gastric emptying; enteric circuits coordinate mixing and propulsion."});
}
export function calculateGutHormones({fat=65,protein=50,carbs=60,duodenalAcid=65,glucose=65}={}){
 const f=clamp(fat,0,150,65)/100,p=clamp(protein,0,150,50)/100,c=clamp(carbs,0,150,60)/100,a=clamp(duodenalAcid,0,150,65)/100,g=clamp(glucose,0,150,65)/100;
 const gastrin=clamp(25+42*p+22*c,0,120),secretin=clamp(20+78*a,0,120),cck=clamp(18+55*f+32*p,0,120),gip=clamp(15+65*c+30*g,0,120),glp1=clamp(12+58*c+42*f,0,120);
 const insulinSupport=clamp(gip*.48+glp1*.52,0,120),gastricBrake=clamp(cck*.48+glp1*.52,0,120);
 return Object.freeze({gastrin:round(gastrin),secretin:round(secretin),cck:round(cck),gip:round(gip),glp1:round(glp1),insulinSupport:round(insulinSupport),gastricBrake:round(gastricBrake),insight:"Nutrients and acid in the small intestine stimulate overlapping enteroendocrine signals. GIP and GLP-1 enhance glucose-dependent insulin secretion; CCK and GLP-1 contribute to the intestinal brake on gastric emptying."});
}
export function calculateFedFastIntegration({hours=2,carbs=65,insulin=75,glucagon=30,renalContribution=20,glycogen=70,scfa=55}={}){
 const h=clamp(hours,0,48,2),meal=clamp(carbs,0,150,65)/100,i=clamp(insulin,0,150,75)/100,g=clamp(glucagon,0,150,30)/100,r=clamp(renalContribution,0,100,20)/100,store=clamp(glycogen,0,100,70)/100,s=clamp(scfa,0,150,55)/100,fed=Math.exp(-h/5),fast=1-fed;
 const glycogenesis=clamp(100*i*fed*meal,0,120),glycogenolysis=clamp(100*g*fast*store,0,120),hepaticGNG=clamp(100*fast*(.35+.65*g)*(1-.7*i),0,120),renalGNG=clamp(100*fast*r*(.35+.65*g)*(1-.4*i),0,100),ketones=clamp(100*fast*(.25+.75*g)*(1-.82*i),0,120),lipolysis=clamp(100*fast*(.3+.7*g)*(1-.72*i),0,120),colonFuel=clamp(100*s,0,120),glucoseSupport=round(glycogenolysis+hepaticGNG+renalGNG);
 const state=h<4?"Absorptive / early post-meal":h<12?"Post-absorptive transition":h<24?"Fasting metabolism":"Prolonged fasting adaptation";
 return Object.freeze({state,glycogenesis:round(glycogenesis),glycogenolysis:round(glycogenolysis),hepaticGNG:round(hepaticGNG),renalGNG:round(renalGNG),ketones:round(ketones),lipolysis:round(lipolysis),colonFuel:round(colonFuel),glucoseSupport,insight:h<4?"Incoming nutrients and insulin favour storage and utilisation; intestinal absorption supplies portal substrates.":h<12?"As absorption wanes, glucagon-supported hepatic glycogen breakdown and gluconeogenesis help maintain circulating glucose.":"Glycogen availability declines with fasting duration. Hepatic and renal gluconeogenesis contribute to glucose production while fatty-acid oxidation supports energy needs and ketogenesis rises."});
}
