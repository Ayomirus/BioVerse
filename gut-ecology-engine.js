/* BioVerse 8.7 — bile-acid circulation and gut microbial fermentation.
 * Relative pool/flux indices; not clinical measurements or species-resolved ecology.
 */
const clamp=(v,a,b,d)=>Math.max(a,Math.min(b,Number.isFinite(Number(v))?Number(v):d));
const round=x=>Number(x.toFixed(1));
export function calculateBileAcidCycle({synthesis=55,mealFat=65,gallbladder=75,ilealTransport=85,microbialConversion=45}={}){
 const syn=clamp(synthesis,0,150,55)/100,fat=clamp(mealFat,0,150,65)/100,gb=clamp(gallbladder,0,100,75)/100,ileum=clamp(ilealTransport,0,100,85)/100,micro=clamp(microbialConversion,0,150,45)/100;
 const release=clamp(100*fat*gb,0,120),reabsorbed=clamp(release*ileum,0,120),portal=clamp(reabsorbed*.92,0,120),secondary=clamp(reabsorbed*micro*.55,0,100),fecal=clamp(release*(1-ileum)+secondary*.12,0,120),replacement=clamp(fecal*.72+syn*24,0,120),poolBalance=round(replacement-fecal);
 const synthesisDrive=clamp(100*(.35+.65*(1-ileum))*(.45+.55*syn),0,120);
 return Object.freeze({release:round(release),reabsorbed:round(reabsorbed),portal:round(portal),secondary:round(secondary),fecal:round(fecal),replacement:round(replacement),poolBalance,synthesisDrive:round(synthesisDrive),insight:ileum<.4?"Reduced terminal-ileal reclamation increases bile-acid loss and raises compensatory hepatic synthesis drive in this simplified pool model.":micro>.9?"Greater microbial conversion shifts the returned pool toward secondary bile-acid equivalents; real microbial transformations are diverse and context-dependent.":"Most released bile acids are reclaimed in the terminal ileum and return through portal blood. A smaller fraction is lost in faeces and replaced by hepatic synthesis."});
}
export function calculateMicrobialFermentation({fibre=65,resistantStarch=35,protein=30,transit=65,capacity=75}={}){
 const f=clamp(fibre,0,150,65)/100,r=clamp(resistantStarch,0,150,35)/100,p=clamp(protein,0,150,30)/100,t=clamp(transit,20,150,65)/100,c=clamp(capacity,0,150,75)/100;
 const fermentable=clamp(100*(.68*f+.32*r)*c*(.65+.35*t),0,150),acetate=clamp(fermentable*.48,0,100),propionate=clamp(fermentable*.27,0,100),butyrate=clamp(fermentable*.25,0,100),colonocyteFuel=clamp(butyrate*.9+acetate*.12,0,100),gas=clamp(fermentable*(.2+.35*t),0,100),proteinFermentation=clamp(100*p*c*(1-.55*f),0,100),acidification=clamp(fermentable*.42,0,100);
 return Object.freeze({fermentable:round(fermentable),acetate:round(acetate),propionate:round(propionate),butyrate:round(butyrate),colonocyteFuel:round(colonocyteFuel),gas:round(gas),proteinFermentation:round(proteinFermentation),acidification:round(acidification),insight:fermentable<15?"Limited fermentable substrate produces a smaller SCFA signal in this model.": "Microbial fermentation produces acetate, propionate and butyrate. Butyrate is a major oxidative fuel for colonocytes; SCFAs also influence epithelial barrier and immune signalling. Protein fermentation generates a different metabolite mixture."});
}
