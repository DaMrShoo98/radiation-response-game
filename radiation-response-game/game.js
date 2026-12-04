const missions = [
  {
    type:"MISSION 01 · RADIATION BASICS", title:"What kind of radiation?", icon:"☢", visual:"SOURCE IDENTIFICATION",
    scenario:"A sealed teaching demonstration source emits alpha particles. The source is intact and remains inside its approved container. Your team is reviewing what this type of radiation can do.",
    question:"Which statement best describes alpha radiation?",
    choices:["It is a high-energy electromagnetic wave that travels through the body easily.","It is a particle made of two protons and two neutrons; it has low penetrating power.","It is an electron that is stopped only by thick lead.","It is identical to visible light."],
    correct:1, points:100, dose:0.00,
    feedback:"Alpha radiation consists of two protons and two neutrons. It has relatively low penetrating power and can be stopped by paper or the outer dead layer of skin. However, alpha-emitting material can be dangerous if it gets inside the body through inhalation, ingestion, or a wound.",
    concept:"The effect of radiation depends partly on its type and whether the source is outside or inside the body. Alpha radiation is usually a greater concern when alpha-emitting material enters the body."
  },
  {
    type:"MISSION 02 · SHIELDING", title:"Choose the right barrier", icon:"▤", visual:"SHIELDING TEST",
    scenario:"A facility's safety guide explains that gamma rays are highly penetrating electromagnetic radiation. Your task is to identify a material commonly used to reduce gamma exposure. In real settings, shielding is designed by qualified radiation-protection professionals.",
    question:"Which material is generally an effective choice for reducing gamma radiation?",
    choices:["A thin sheet of paper","A light cotton shirt","A sufficiently thick layer of lead or concrete","A sheet of ordinary plastic wrap"],
    correct:2, points:100, dose:0.00,
    feedback:"Correct. Dense materials such as lead, and substantial thicknesses of concrete, can reduce gamma radiation. No material makes every situation automatically safe: the required shielding depends on the source energy, intensity, geometry, and thickness.",
    concept:"Alpha, beta, and gamma radiation interact with matter differently. Paper can stop alpha particles; plastic or thin metal can reduce many beta particles; dense, sufficiently thick materials reduce gamma radiation. Neutrons require different shielding approaches."
  },
  {
    type:"MISSION 03 · EXPOSURE CONTROL", title:"Time, distance, shielding", icon:"↔", visual:"EXPOSURE ZONE",
    scenario:"A training simulation shows a point-like gamma source in a controlled facility. The display estimates that exposure rate decreases as distance from the source increases. You are asked to select the safest general response—not to approach or handle the source.",
    question:"Which combination follows the basic principles of radiation protection?",
    choices:["Spend more time nearby so the task is finished carefully.","Move farther away, minimize time near the source, and use appropriate shielding under expert direction.","Stand closer but wear ordinary clothing.","Ignore distance if the source is not glowing."],
    correct:1, points:100, dose:0.00,
    feedback:"Exactly. The three familiar protection principles are time, distance, and shielding. Reducing time and increasing distance can lower exposure; appropriate shielding can further reduce it. Radiation cannot be judged by sight, smell, or whether something glows.",
    concept:"For an idealized point source, intensity often follows an inverse-square relationship: doubling distance can reduce intensity to about one-quarter. Real situations can be more complex because of source shape, scattering, and shielding."
  },
  {
    type:"MISSION 04 · EXPOSURE VS. CONTAMINATION", title:"What does the detector mean?", icon:"⌁", visual:"MONITORING STATION",
    scenario:"After a simulated incident, a worker is moved away from the source. A monitoring team explains two different possibilities: the worker may have been exposed to radiation, or radioactive material may have gotten onto or into the worker.",
    question:"Which statement correctly distinguishes exposure from contamination?",
    choices:["Exposure and contamination always mean the same thing.","Exposure means radioactive material is on the person; contamination means energy passed through them.","Exposure is receiving radiation; contamination is radioactive material on or inside a person or object.","A person who has been exposed always becomes radioactive."],
    correct:2, points:100, dose:0.00,
    feedback:"Correct. Exposure means radiation energy reaches a person or object. Contamination means radioactive material is present where it is not wanted—on the outside or inside the body. A person can be exposed without becoming contaminated.",
    concept:"Being exposed to radiation does not automatically make someone radioactive. Contamination involves radioactive material; external contamination may sometimes be removed using proper procedures, while internal contamination requires professional medical and radiation-safety assessment."
  },
  {
    type:"MISSION 05 · BIOLOGICAL EFFECTS", title:"From energy to cell damage", icon:"✳", visual:"CELL ANALYSIS",
    scenario:"Your final briefing reviews how ionizing radiation can affect living tissue. Ionizing radiation has enough energy to remove electrons from atoms and molecules. Cells may repair damage, malfunction, or die; changes to DNA can have lasting consequences.",
    question:"Which statement best describes a possible biological effect of ionizing radiation?",
    choices:["It can damage molecules such as DNA, and the outcome depends on dose and other factors.","It always causes immediate sickness at any exposure level.","It changes every exposed cell into a cancer cell.","It only affects the skin and never internal tissues."],
    correct:0, points:100, dose:0.00,
    feedback:"Well done. Ionizing radiation can damage DNA directly or indirectly. Cells can repair some damage, but incorrect repair or unrepaired damage can contribute to cell death, tissue effects, or increased cancer risk. Effects depend on dose, dose rate, radiation type, and tissue exposed.",
    concept:"At sufficiently high doses, tissue reactions (such as skin injury or acute radiation syndrome) can occur, with severity related to dose. At lower doses, the main concern is generally a possible increase in long-term cancer risk; risk is not the same as certainty."
  }
];

let current = 0, score = 0, totalDose = 0, selected = null, results = [];
const $ = id => document.getElementById(id);
const panels = ["intro-panel","game-panel","result-panel","final-panel"];
function showPanel(id){panels.forEach(p=>$(p).classList.toggle("hidden",p!==id));}
function updateDashboard(){
  $("score").textContent=score;
  $("dose").textContent="—";
  $("mission-counter").textContent=`MISSION ${Math.min(current+1,5)} OF 5`;
  $("progress-label").textContent=`${results.length} / 5`;
  $("progress-fill").style.width=`${results.length/5*100}%`;
  const rating=results.length===0?"—":score>=400?"EXCELLENT":score>=300?"STRONG":"DEVELOPING";
  $("rating").textContent=rating;
  $("rating-caption").textContent=results.length===0?"Awaiting first mission":results.length===5?"Final performance":"Missions completed";
}
function renderMission(){
  selected=null; $("submit-btn").disabled=true; $("feedback").classList.add("hidden");
  const m=missions[current];
  $("mission-type").textContent=m.type;$("mission-title").textContent=m.title;
  $("mission-badge").textContent=String(current+1).padStart(2,"0");
  $("scenario").textContent=m.scenario;$("visual-icon").textContent=m.icon;$("visual-caption").textContent=m.visual;
  $("question").textContent=m.question;$("selection-hint").textContent="Choose the best response to continue.";
  $("choices").innerHTML="";
  m.choices.forEach((choice,i)=>{
    const b=document.createElement("button");b.className="choice";b.type="button";
    b.innerHTML=`<span class="letter">${String.fromCharCode(65+i)}</span><span></span>`;
    b.querySelector("span:last-child").textContent=choice;
    b.addEventListener("click",()=>{selected=i;document.querySelectorAll(".choice").forEach((el,j)=>el.classList.toggle("selected",i===j));$("submit-btn").disabled=false;});
    $("choices").appendChild(b);
  });
  updateDashboard();showPanel("game-panel");
}
$("start-btn").addEventListener("click",()=>{current=0;score=0;totalDose=0;results=[];renderMission();});
$("submit-btn").addEventListener("click",()=>{
  if(selected===null)return;
  const m=missions[current], correct=selected===m.correct, earned=correct?m.points:40;
  score+=earned;totalDose+=m.dose;
  results.push({title:m.title,correct,earned});
  $("feedback").innerHTML=`<strong>${correct?"DECISION CORRECT":"REVIEW THE SCIENCE"}</strong><br>${m.feedback}`;
  $("feedback").classList.remove("hidden");
  $("selection-hint").textContent=correct?"Good work. Review the explanation before continuing.":"You can still earn learning points by reviewing the explanation.";
  $("submit-btn").disabled=true;
  document.querySelectorAll(".choice").forEach(b=>b.disabled=true);
  updateDashboard();
  $("submit-btn").textContent="DECISION RECORDED";
  $("submit-btn").onclick=null;
  $("submit-btn").style.display="none";
  $("next-btn").textContent=current===4?"VIEW FINAL DEBRIEF →":"MISSION DEBRIEF →";
  $("next-btn").onclick=showResult;
});
function showResult(){
  const m=missions[current], r=results[current];
  $("result-title").textContent=r.correct?"Well handled.":"Mission reviewed.";
  $("result-subtitle").textContent=`Mission ${current+1} · ${r.correct?"Correct decision":"Keep building your understanding"}`;
  $("result-score").textContent=`+${r.earned}`;
  $("debrief").textContent=m.feedback;$("concept").textContent=m.concept;
  $("next-btn").textContent=current===4?"VIEW FINAL DEBRIEF →":"CONTINUE TO NEXT MISSION →";
  $("next-btn").onclick=()=>{
    current++;
    if(current>=missions.length)showFinal();else{ $("submit-btn").style.display="";$("submit-btn").textContent="SUBMIT DECISION →";renderMission();}
  };
  showPanel("result-panel");
}
function showFinal(){
  $("final-score").textContent=score;
  $("final-dose").textContent="—";
  $("final-rating").textContent=score>=400?"EXCELLENT":score>=300?"STRONG":"DEVELOPING";
  $("review-list").innerHTML="";
  results.forEach((r,i)=>{
    const row=document.createElement("div");row.className="review-item";
    const a=document.createElement("span"),b=document.createElement("span");
    a.textContent=`${String(i+1).padStart(2,"0")}  ${r.title}`;
    b.textContent=`${r.correct?"CORRECT":"REVIEW"} · ${r.earned} PTS`;
    row.append(a,b);$("review-list").appendChild(row);
  });
  updateDashboard();showPanel("final-panel");
}
$("copy-reflection").addEventListener("click",async()=>{
  const value=$("reflection").value.trim();
  if(!value){$("copy-status").textContent="Write your reflection first.";return;}
  try{await navigator.clipboard.writeText(value);$("copy-status").textContent="Copied to clipboard.";}
  catch(e){$("reflection").select();$("copy-status").textContent="Select the text and copy it.";}
});
$("restart-btn").addEventListener("click",()=>{$("submit-btn").style.display="";$("submit-btn").textContent="SUBMIT DECISION →";$("reflection").value="";$("copy-status").textContent="";current=0;score=0;totalDose=0;results=[];updateDashboard();showPanel("intro-panel");});
updateDashboard();
