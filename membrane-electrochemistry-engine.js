/** BioVerse Cell Lab 2.6 — membrane electrochemistry teaching engine. */
const clamp=(v,min,max)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):min));
/**
 * Goldman-Hodgkin-Katz voltage approximation at 37 C.
 * Concentrations are illustrative mM-like inputs and permeabilities are relative.
 * Chloride is inverted in the GHK expression because it is an anion.
 */
export function membraneElectrochemistry({kOutside=5,kInside=140,naOutside=145,naInside=12,clOutside=120,clInside=10,pK=1,pNa=.04,pCl=.45,pump=80}={}){
 const v={kOutside:clamp(kOutside,0.1,200),kInside:clamp(kInside,.1,200),naOutside:clamp(naOutside,.1,200),naInside:clamp(naInside,.1,200),clOutside:clamp(clOutside,.1,200),clInside:clamp(clInside,.1,200),pK:clamp(pK,0,1),pNa:clamp(pNa,0,1),pCl:clamp(pCl,0,1),pump:clamp(pump,0,100)};
 const numerator=v.pK*v.kOutside+v.pNa*v.naOutside+v.pCl*v.clInside;
 const denominator=v.pK*v.kInside+v.pNa*v.naInside+v.pCl*v.clOutside;
 const voltage=61.5*Math.log10(Math.max(numerator,1e-9)/Math.max(denominator,1e-9));
 const kDrive=voltage-61.5*Math.log10(v.kOutside/v.kInside);
 const naDrive=voltage-61.5*Math.log10(v.naOutside/v.naInside);
 const clDrive=voltage+61.5*Math.log10(v.clOutside/v.clInside);
 const total=v.pK+v.pNa+v.pCl;
 const dominant=total===0?"No modelled passive ion permeability":v.pK>=v.pNa&&v.pK>=v.pCl?"Potassium permeability dominates":v.pNa>=v.pCl?"Sodium permeability dominates":"Chloride permeability dominates";
 const pumpSupport=v.pump/100;
 return {inputs:{...v},voltage:Number(voltage.toFixed(1)),kDrive:Number(kDrive.toFixed(1)),naDrive:Number(naDrive.toFixed(1)),clDrive:Number(clDrive.toFixed(1)),dominant,pumpSupport:Number(pumpSupport.toFixed(2)),pumpExplanation:v.pump===0?"The Na⁺/K⁺ ATPase is inactive in this teaching scenario; existing gradients would progressively dissipate in living cells.":v.pump<35?"Low pump activity provides limited long-term support for maintaining Na⁺ and K⁺ gradients.":v.pump<75?"Moderate pump activity supports the gradients by exporting Na⁺ and importing K⁺.":"Strong pump activity supports long-term Na⁺ and K⁺ gradient maintenance; it does not directly set the instantaneous GHK voltage in this model.",note:"This is a simplified GHK teaching calculation, not a neuron-specific or measured cell voltage. It omits ion activity coefficients, dynamic concentration changes, electrogenic pump current, other ions, temperature variation and channel gating kinetics. The pump maintains gradients over time; the passive GHK equation estimates voltage from the supplied concentrations and relative permeabilities."};
}
