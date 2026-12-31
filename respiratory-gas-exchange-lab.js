import {calculateRespiratoryGasExchange} from "./respiratory-gas-exchange-engine.js";
const $=id=>document.getElementById(id);
const controls=[["rgFio2",21],["rgBaro",760],["rgMinute",8],["rgDead",30],["rgCO2",100],["rgPerfusion",100],["rgDiffusion",100],["rgShunt",5],["rgHb",14],["rgTemp",37]];
const names={rgFio2:"fio2",rgBaro:"barometricPressure",rgMinute:"minuteVentilation",rgDead:"deadSpaceFraction",rgCO2:"co2Production",rgPerfusion:"perfusion",rgDiffusion:"diffusionCapacity",rgShunt:"shuntFraction",rgHb:"haemoglobin",rgTemp:"temperature"};
const out={alveolarVentilation:"rgVAout",deadSpaceVentilation:"rgVDout",co2Index:"rgCO2out",alveolarO2:"rgPAO2out",vqRatio:"rgVQout",matching:"rgMatchout",exchangeEfficiency:"rgExchangeout",po2:"rgPaO2out",saturation:"rgSatout",oxygenContent:"rgContentout",deliveryIndex:"rgDeliveryout",ventilatoryReserve:"rgReserveout",co2Clearance:"rgClearanceout"};
function update(){const values={};for(const [id] of controls){const el=$(id);values[names[id]]=+el.value;const o=$(id+"Value");if(o)o.textContent=el.value+(id==="rgFio2"?"%":id==="rgBaro"?" mmHg":id==="rgHb"?" g/dL":id==="rgTemp"?" °C":"%");}const x=calculateRespiratoryGasExchange(values);for(const [k,id] of Object.entries(out))$(id).textContent=x[k];$("rgInterpretation").textContent=x.interpretation;$("rgDiffusionNote").textContent=x.diffusionNote;}
for(const [id] of controls)$(id)?.addEventListener("input",update);
$("rgReset")?.addEventListener("click",()=>{for(const [id,v] of controls)$(id).value=v;update();});update();
