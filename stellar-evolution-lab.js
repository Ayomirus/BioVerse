/* BioVerse Cosmos 7.2 — interactive stellar evolution lab */
import {stellarEvolution,STELLAR_STAGES} from "./stellar-evolution-engine.js";
(()=>{
 "use strict";
 const $=id=>document.getElementById(id);
 const mass=$("stellarMass"),age=$("stellarAge");
 if(!mass||!age)return;
 const render=()=>{
  const m=Number(mass.value),a=Number(age.value),r=stellarEvolution(m,a);
  $("stellarMassValue").textContent=m.toFixed(1)+" M☉";
  $("stellarAgeValue").textContent=a+"%";
  $("stellarStage").textContent=r.stage.name;
  $("stellarSummary").textContent=r.stage.summary;
  $("stellarLifetime").textContent=r.lifetimeGyr>=1000?Math.round(r.lifetimeGyr).toLocaleString()+" billion years":r.lifetimeGyr>=1?r.lifetimeGyr.toFixed(2)+" billion years":(r.lifetimeGyr*1000).toFixed(1)+" million years";
  $("stellarRemnant").textContent=r.remnant;
  $("stellarFuel").textContent=r.fuel;
  $("stellarClass").textContent=r.spectral;
  $("stellarProgress").style.width=a+"%";
  $("stellarProgress").setAttribute("aria-valuenow",String(a));
  $("stellarTrack").querySelectorAll("[data-stellar-stage]").forEach((el,i)=>el.classList.toggle("active",i===r.stageIndex));
  const radius=[18,27,38,Math.min(75,42+m*1.4),22][r.stageIndex];
  $("stellarStar").style.width=radius+"px";$("stellarStar").style.height=radius+"px";
  $("stellarStar").style.background=m<.8?"radial-gradient(circle at 35% 30%,#ffd9a0,#df6545 65%,#6e2c32)":m<8?"radial-gradient(circle at 35% 30%,#fff5d0,#f6ad5d 65%,#9a4d45)":"radial-gradient(circle at 35% 30%,#e5f5ff,#7aa8f2 60%,#4258a7)";
  $("stellarInsight").textContent=m<8?"This mass range is expected to leave a white-dwarf remnant after envelope loss.":m<25?"A core-collapse supernova may leave a neutron star; the outcome depends on core structure and mass loss.":"A core-collapse event may form a black hole, but the final outcome is sensitive to stellar structure and mass loss.";
 };
 mass.addEventListener("input",render);age.addEventListener("input",render);
 $("stellarReset").addEventListener("click",()=>{mass.value="1";age.value="50";render();});
 $("stellarTrack").querySelectorAll("[data-stellar-stage]").forEach((el,i)=>el.addEventListener("click",()=>{age.value=[2,8,40,80,96][i];render();}));
 render();
})();