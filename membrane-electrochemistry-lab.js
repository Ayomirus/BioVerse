/* BioVerse Cell Lab 2.6 — membrane potential explorer. */
import {membraneElectrochemistry} from "./membrane-electrochemistry-engine.js";
(()=>{
 const ids=["memKOut","memKIn","memNaOut","memNaIn","memClOut","memClIn","memPK","memPNa","memPCl","memPump"];
 const $=id=>document.getElementById(id);
 if(!ids.every(id=>$(id)))return;
 const render=()=>{
  const r=membraneElectrochemistry({kOutside:+$("memKOut").value,kInside:+$("memKIn").value,naOutside:+$("memNaOut").value,naInside:+$("memNaIn").value,clOutside:+$("memClOut").value,clInside:+$("memClIn").value,pK:+$("memPK").value,pNa:+$("memPNa").value,pCl:+$("memPCl").value,pump:+$("memPump").value});
  ids.forEach(id=>{$(id+"Value").textContent=$(id).value+ (id.startsWith("memP")?"%":" mM")});
  $("memVoltage").textContent=(r.voltage>0?"+":"")+r.voltage+" mV";
  $("memVoltageBar").style.width=Math.min(100,Math.abs(r.voltage)/100*100)+"%";
  $("memDominant").textContent=r.dominant;
  $("memKDrive").textContent=r.kDrive+" mV";$("memNaDrive").textContent=r.naDrive+" mV";$("memClDrive").textContent=r.clDrive+" mV";
  $("memPumpDetail").textContent=r.pumpExplanation;
  $("membraneExplanation").textContent=r.note;
 };
 ids.forEach(id=>$(id).addEventListener("input",render));
 $("membraneReset").addEventListener("click",()=>{[5,140,145,12,120,10,100,4,45,80].forEach((v,i)=>$(ids[i]).value=v);render()});
 render();
})();
