/* BioVerse 8.0 — endocrine glucose regulation teaching model.
 * Fluxes are dimensionless teaching indices; this is not a physiological or clinical simulator.
 */
const clamp=(v,min,max,fallback)=>Math.max(min,Math.min(max,Number.isFinite(Number(v))?Number(v):fallback));
export function calculateGlucoseHomeostasis({glucose=5.2,betaCellFunction=100,insulinSensitivity=100,glucagon=50,exercise=20,carbohydrateLoad=0}={}){
 const g=clamp(glucose,2.5,15,5.2),beta=clamp(betaCellFunction,0,150,100),sensitivity=clamp(insulinSensitivity,10,200,100),gluca=clamp(glucagon,0,100,50),activity=clamp(exercise,0,100,20),meal=clamp(carbohydrateLoad,0,100,0);
 // Insulin secretion rises with glucose and meal-derived nutrient appearance.
 const insulin=Math.max(0,(g-3.5)*2.2*beta/100+meal*.035);
 // Insulin restrains hepatic glucose release; glucagon counter-regulates this restraint.
 const hepaticOutput=1.65*(gluca/50)/(1+insulin*.35);
 const mealAppearance=meal*.009;
 // Peripheral uptake rises with insulin sensitivity, insulin and muscle activity.
 const peripheralUptake=.75*(g/5.2)*(1+sensitivity/100*insulin*.12)*(1+activity/100*.6);
 const netFlux=hepaticOutput+mealAppearance-peripheralUptake;
 const glucose30=clamp(g+netFlux*.3,2.5,15,g);
 let interpretation="Insulin-dependent uptake and hepatic glucose release are close to balance in this simplified resting model.";
 if(beta<35)interpretation="Reduced beta-cell function limits insulin secretion. Glucose uptake is less stimulated and hepatic glucose release is less restrained.";
 else if(sensitivity<55)interpretation="Reduced insulin sensitivity weakens insulin's effect on peripheral uptake and hepatic glucose suppression: a simplified insulin-resistance pattern.";
 else if(gluca>75)interpretation="Higher glucagon increases the modelled hepatic glucose output, counteracting insulin's glucose-lowering actions.";
 else if(activity>65)interpretation="Muscle activity raises glucose utilisation in this model. During real exercise, hormonal counter-regulation and fuel availability also change.";
 else if(meal>55)interpretation="Carbohydrate appearance raises glucose input and stimulates insulin secretion. The model omits digestion, incretins and time-varying absorption.";
 return Object.freeze({glucose:g,betaCellFunction:beta,insulinSensitivity:sensitivity,glucagon:gluca,exercise:activity,carbohydrateLoad:meal,insulin:+insulin.toFixed(2),hepaticOutput:+hepaticOutput.toFixed(3),mealAppearance:+mealAppearance.toFixed(3),peripheralUptake:+peripheralUptake.toFixed(3),netFlux:+netFlux.toFixed(3),glucose30:+glucose30.toFixed(2),interpretation});
}
