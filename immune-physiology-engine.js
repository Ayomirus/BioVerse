/* BioVerse 8.5 — immune physiology teaching model.
 * Dimensionless relative indices only; not clinical measurements or outcome predictions.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
const round=v=>Number(v.toFixed(1));
const sigmoid=x=>1/(1+Math.exp(-x));
export function calculateImmuneResponse({pathogen=65,barrier=85,innate=75,presentation=80,adaptive=75,memory=20,day=3}={}){
 const challenge=clamp(pathogen,0,150,65)/100,bar=clamp(barrier,0,100,85)/100,inn=clamp(innate,0,150,75)/100,ap=clamp(presentation,0,150,80)/100,ad=clamp(adaptive,0,150,75)/100,mem=clamp(memory,0,100,20)/100,t=clamp(day,0,14,3);
 const entry=clamp(challenge*(1.25-.95*bar)*100,0,150);
 const early=sigmoid((t-1.5)*1.2),adaptivePhase=sigmoid((t-5.5)*.8),late=sigmoid((t-8)*.65);
 const phagocytes=clamp(inn*100*early*(.35+entry/100*.65),0,150);
 const nk=clamp(inn*92*early*(.45+entry/120*.55),0,150);
 const apc=clamp(ap*100*sigmoid((t-1.8)*.9)*Math.min(1.25,entry/35),0,150);
 const tCells=clamp(ad*ap*100*adaptivePhase*(.3+mem*.7),0,150);
 const antibodies=clamp(ad*ap*92*sigmoid((t-7)*.75)*(.25+mem*1.1),0,150);
 const complement=clamp((inn*.65+challenge*.35)*90*early,0,150);
 const inflammation=clamp((phagocytes*.34+nk*.2+complement*.3+entry*.16),0,150);
 const innateControl=clamp((phagocytes*.38+nk*.24+complement*.22+bar*25),0,100);
 const adaptiveControl=clamp((tCells*.34+antibodies*.4+apc*.18)*late,0,100);
 const residual=round(clamp(entry*(1-innateControl/135)*(1-adaptiveControl/145),0,150));
 let insight;
 if(entry<5)insight="An intact barrier and very low challenge limit pathogen entry. Physical and chemical barriers are important first-line defences.";
 else if(t<2)insight="The response is in its early phase: resident sentinels and innate pathways detect danger, inflammatory signals recruit leukocytes, and antigen-presenting cells begin processing antigen.";
 else if(t<5)insight="Innate defences are active while dendritic cells carry processed antigen to lymphoid tissue. Peptide–MHC and co-stimulation help initiate antigen-specific T-cell responses.";
 else if(t<9)insight="Adaptive clonal expansion is developing. CD4+ helper T cells coordinate responses, CD8+ cytotoxic T cells target infected cells, and activated B cells differentiate toward antibody-secreting plasma cells.";
 else if(mem>.35)insight="Pre-existing antigen-specific memory contributes to a faster recall response. Memory B and T cells can respond more rapidly than naïve cells, although protection is pathogen- and vaccine-specific.";
 else insight="The later response includes effector lymphocytes and antibodies, alongside mechanisms that limit inflammation and establish memory. Resolution and pathogen clearance are not represented as a full tissue time course.";
 if(inflammation>110)insight+=" The model's inflammatory signal is high; stronger inflammation is not automatically better and can also damage host tissue.";
 return Object.freeze({entry:round(entry),phagocytes:round(phagocytes),nk:round(nk),apc:round(apc),tCells:round(tCells),antibodies:round(antibodies),inflammation:round(inflammation),complement:round(complement),residual,day:t,insight});
}
export function calculateVaccineMemory({dose=70,adjuvant=60,days=28,challenge=65}={}){
 const d=clamp(dose,0,150,70)/100,a=clamp(adjuvant,0,150,60)/100,t=clamp(days,0,180,28),c=clamp(challenge,0,150,65)/100;
 const priming=clamp(100*d*(.35+.65*a),0,100);
 const maturation=clamp(sigmoid((t-12)/13),0,1);
 const memory=clamp(priming*(.18+.82*maturation)*(.55+.45*Math.min(1,a)),0,100);
 const recall=clamp(memory*(.45+.55*sigmoid((t-10)/16))*1.15,0,150);
 const antibody=clamp(recall*(.35+.65*c),0,150);
 const primary=clamp(priming*.62*c,0,100);
 const advantage=primary>0?clamp((antibody/primary-1)*100,0,500):antibody>0?500:0;
 const status=memory<5?"Little modelled memory":t<10?"Priming / early maturation":memory<35?"Developing memory":"Established modelled memory";
 let insight;
 if(d===0)insight="No vaccine antigen is supplied, so this model generates no antigen-specific priming or memory. Real-world vaccines use different platforms and schedules.";
 else if(t<10)insight="The response is still in an early priming phase. Antigen presentation, lymphocyte activation and germinal-centre processes take time; durable memory is not immediate.";
 else if(a<.2)insight="Limited innate activation reduces the modelled priming signal. Adjuvants can enhance immune activation and antigen presentation, but their mechanisms differ by formulation.";
 else insight="Antigen presentation and clonal expansion can generate memory B and T cells. On re-exposure, memory populations can respond more rapidly and strongly than the primary response.";
 if(c===0)insight+=" With no re-exposure challenge, the modelled recall response is not expressed.";
 return Object.freeze({priming:round(priming),memory:round(memory),recall:round(recall),antibody:round(antibody),primary:round(primary),advantage:round(advantage),status,insight});
}
