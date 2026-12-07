const labs = [
{phase:"LAB 01 / ATOMIC STRUCTURE",title:"Read the atom",icon:"⚛",label:"ATOMIC IDENTIFICATION",
scenario:"A sample card shows an atom with 5 protons, 6 neutrons, and 5 electrons. Identify what the particle counts tell you about this atom.",
question:"What are the atomic number and mass number of this atom?",
answers:["Atomic number 5; mass number 11","Atomic number 6; mass number 11","Atomic number 5; mass number 6","Atomic number 11; mass number 5"],correct:0,points:100,
explain:"The atomic number is the number of protons, so it is 5. The mass number is protons plus neutrons: 5 + 6 = 11. A neutral atom has the same number of electrons as protons, which is why this example has 5 electrons.",
remember:"Atomic number = number of protons. Mass number = protons + neutrons. In a neutral atom, electrons = protons."},
{phase:"LAB 02 / ISOTOPES",title:"Boron isotope lab",icon:"B",label:"ISOTOPE ANALYSIS",
scenario:"Your lab is comparing three boron isotopes: boron-10, boron-11, and boron-12. Boron has atomic number 5. The isotopes are atoms of the same element, so each has the same number of protons.",
question:"How many neutrons are in boron-10, boron-11, and boron-12, respectively?",
answers:["5, 6, and 7","10, 11, and 12","5, 5, and 5","6, 5, and 4"],correct:0,points:100,
explain:"Neutrons = mass number − atomic number. Boron-10 has 10 − 5 = 5 neutrons; boron-11 has 6; boron-12 has 7. All three have 5 protons because they are all boron.",
remember:"Isotopes are atoms of the same element (same number of protons) that have different numbers of neutrons."},
{phase:"LAB 03 / RADIOISOTOPES",title:"Inside the nucleus",icon:"◎",label:"NUCLEAR STABILITY",
scenario:"Your notes explain that each element is stable with a certain ratio of neutrons to protons in its nucleus. A radioisotope has an unstable nucleus because its neutron-to-proton ratio is too high or too low.",
question:"What can happen when a nucleus is unstable?",
answers:["It can undergo a nuclear change to get a more stable neutron-to-proton ratio.","It changes into a different element by gaining electrons.","Its protons and neutrons disappear completely.","It becomes stable whenever it is heated."],correct:0,points:100,
explain:"A radioisotope is an isotope with an unstable nucleus. The nucleus can undergo a nuclear change in an effort to reach a more stable neutron-to-proton ratio. These changes can emit forms of radiation.",
remember:"Radioisotopes are unstable isotopes. Nuclear changes can alter the nucleus and emit radiation."},
{phase:"LAB 04 / ALPHA DECAY",title:"Complete the alpha decay",icon:"α",label:"NUCLEAR EQUATION",
scenario:"Uranium-238 undergoes alpha decay. An alpha particle is a helium nucleus containing 2 protons and 2 neutrons. Use conservation of mass number and atomic number to identify the daughter nucleus.",
question:"Which equation correctly represents uranium-238 alpha decay?",
answers:["²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He","²³⁸₉₂U → ²³⁸₉₃Np + ⁰₋₁e","²³⁸₉₂U → ²³⁴₉₂U + ⁴₂He","²³⁸₉₂U → ²³⁴₈₈Ra + ⁴₄Be"],correct:0,points:120,
explain:"An alpha particle carries away 4 from the mass number and 2 from the atomic number. The remaining nucleus has mass number 234 and atomic number 90: thorium-234. The totals balance: 234 + 4 = 238 and 90 + 2 = 92.",
remember:"During alpha decay, mass number decreases by 4 and atomic number decreases by 2."},
{phase:"LAB 05 / BETA & GAMMA",title:"Follow the decay",icon:"β",label:"BETA AND GAMMA",
scenario:"Your Unit 5 notes show carbon-14 undergoing beta and gamma decay. In beta-minus decay, a neutron changes into a proton and an electron (the beta particle) is emitted. Gamma radiation is energy emitted from the nucleus.",
question:"During beta-minus decay, what happens to the mass number and atomic number?",
answers:["Mass number stays the same; atomic number increases by 1.","Mass number decreases by 4; atomic number decreases by 2.","Mass number increases by 1; atomic number stays the same.","Both mass number and atomic number stay the same."],correct:0,points:120,
explain:"In beta-minus decay, a neutron changes into a proton. The total number of protons plus neutrons stays the same, so mass number is unchanged. The number of protons increases by one, so atomic number increases by one. Gamma emission releases energy and does not change either number.",
remember:"Beta-minus decay: mass number stays the same and atomic number increases by 1. Gamma radiation is energy only; it does not change mass number or atomic number."},
{phase:"LAB 06 / PENETRATING POWER",title:"Choose the barrier",icon:"γ",label:"RADIATION PENETRATION",
scenario:"A diagram in your Unit 5 notes compares how alpha particles, beta particles, and gamma rays pass through matter. The three types do not have the same penetrating strength.",
question:"Which order correctly describes penetrating power from lowest to highest?",
answers:["Alpha, beta, gamma","Gamma, beta, alpha","Beta, alpha, gamma","Alpha, gamma, beta"],correct:0,points:100,
explain:"Alpha has the lowest penetrating power and can be stopped by paper or the outer dead layer of skin. Beta penetrates farther and can be reduced by materials such as plastic or thin metal. Gamma rays are the most penetrating of these three and require dense, sufficiently thick shielding such as lead or concrete to reduce them.",
remember:"Penetrating power: alpha < beta < gamma. The best shielding depends on the radiation type and the situation."},
{phase:"LAB 07 / RADIATION RESPONSE",title:"Exposure or contamination?",icon:"☢",label:"FINAL RESPONSE",
scenario:"A final case study asks you to distinguish receiving radiation from having radioactive material present on or inside an object or person. The concepts help explain why radiation safety procedures depend on the situation.",
question:"Which statement best distinguishes exposure from contamination?",
answers:["Exposure is receiving radiation; contamination means radioactive material is on or inside a person or object.","Exposure and contamination always mean the same thing.","Exposure means radioactive material is on a person; contamination means energy passed through them.","Anyone exposed to radiation automatically becomes radioactive."],correct:0,points:100,
explain:"Exposure means radiation reaches a person or object. Contamination means radioactive material is present where it is not wanted, either on the outside or inside. A person can be exposed without becoming contaminated.",
remember:"Exposure is not the same as contamination. Being exposed to radiation does not automatically make a person radioactive."},
{phase:"LAB 08 / HALF-LIFE",title:"Define half-life",icon:"½",label:"RADIOACTIVE DECAY",
scenario:"Your next assignment is to explain what half-life means. Every radioisotope has its own characteristic half-life. Under ordinary conditions, the rate of nuclear decay cannot be changed by heating, cooling, or chemical reactions.",
question:"Which statement correctly defines half-life?",
answers:["The time required for half of a radioactive sample to decay.","The time required for all of a radioactive sample to decay.","The time it takes for the sample's temperature to be cut in half.","The time required for an atom to gain half of its electrons."],correct:0,points:100,
explain:"Half-life is the time required for half of a radioactive sample to decay. Each radioisotope has a characteristic half-life. The decay rate is a property of the nucleus and cannot be changed by ordinary physical or chemical conditions.",
remember:"Half-life = the time required for half of a radioactive sample to decay. Each radioisotope has a unique half-life; ordinary changes in conditions do not change its nuclear decay rate."},
{phase:"LAB 09 / HALF-LIFE CALCULATION",title:"How much is left?",icon:"Sr",label:"STRONTIUM-90 SAMPLE",
scenario:"A sample contains 40 grams of strontium-90. Its half-life is 28 years. Determine how much remains after 84 years.",
question:"How much of the original 40-g sample remains after 84 years?",
answers:["5 g","10 g","20 g","2.5 g"],correct:0,points:120,
explain:"First find the number of half-lives: 84 ÷ 28 = 3. The sample halves three times: 40 g → 20 g → 10 g → 5 g. Therefore, 5 grams remain.",
remember:"Elapsed time ÷ half-life = number of half-lives. After each half-life, half of the amount present at the start of that interval remains."},
{phase:"LAB 10 / HALF-LIFE CALCULATION",title:"How long will it take?",icon:"C",label:"CARBON-14 SAMPLE",
scenario:"A 100-g carbon-14 sample decays until only 6.25 g remains. Carbon-14 has a half-life of 5,700 years. Work backward to determine how many half-lives have passed.",
question:"How long does it take for 100 g of carbon-14 to decay to 6.25 g?",
answers:["22,800 years","17,100 years","11,400 years","28,500 years"],correct:0,points:120,
explain:"Follow the sample as it halves: 100 g → 50 g (1 half-life) → 25 g (2) → 12.5 g (3) → 6.25 g (4). Four half-lives have passed. 4 × 5,700 = 22,800 years.",
remember:"Count how many times the sample must be divided by two to reach the remaining amount. Multiply that number by the half-life."},
{phase:"LAB 11 / HALF-LIFE CALCULATION",title:"What is its half-life?",icon:"K",label:"POTASSIUM SAMPLE",
scenario:"A worksheet problem describes a 10-g sample that decreases to 2.5 g in 18 seconds. Treating the stated sample as the worksheet's decay example, determine the half-life from the amount change.",
question:"What half-life is indicated by a change from 10 g to 2.5 g in 18 seconds?",
answers:["9 seconds","18 seconds","6 seconds","4.5 seconds"],correct:0,points:120,
explain:"The amount halves twice: 10 g → 5 g → 2.5 g. That means two half-lives occurred in 18 seconds. 18 ÷ 2 = 9 seconds per half-life.",
remember:"Count the number of halvings, then divide the total elapsed time by that number to find the length of one half-life."}
,
{phase:"LAB 12 / DECAY PATTERNS",title:"Read the decay evidence",icon:"⌁",label:"DECAY CURVE ANALYSIS",
scenario:"In a radioactive decay investigation, the number of parent (radioactive) atoms decreases over time while daughter products form. The half-life describes the time for half of the radioactive parent atoms in a sample to decay.",
question:"After two half-lives, what has happened to the original radioactive atoms?",
answers:["25% remain radioactive and 75% have decayed into daughter products.","50% remain radioactive and 50% have decayed.","75% remain radioactive and 25% have decayed.","All of the original atoms have decayed."],correct:0,points:120,
explain:"After one half-life, 50% remain. After the second half-life, half of that 50% remains: 25%. Therefore, 75% of the original radioactive parent atoms have decayed. In a simplified decay model, those decays produce daughter products.",
remember:"After two half-lives, 1/4 (25%) of the original parent atoms remain and 3/4 (75%) have decayed."}

];

let index=0,score=0,results=[],selected=null,tries=0;
const el=id=>document.getElementById(id);
const panels=["welcome","challenge","debrief","decayLab","finish"];
function show(id){panels.forEach(p=>el(p).classList.toggle("hidden",p!==id));}
function rank(){return score>=labs.length*100?"TOP INVESTIGATOR":score>=labs.length*75?"FIELD READY":score>=labs.length*50?"IN TRAINING":"LAB TRAINEE";}
function update(){
 el("score").textContent=score;el("completed").textContent=`${results.length}/${labs.length}`;
 el("rank").textContent=results.length?rank():"—";el("rank-note").textContent=results.length?"Current standing":"Awaiting results";
 let pct=Math.round(results.length/labs.length*100);el("progress").style.width=pct+"%";el("progressText").textContent=pct+"%";
}
function render(){
 selected=null;tries=0;const m=labs[index];
 el("phase").textContent=m.phase;el("title").textContent=m.title;el("number").textContent=String(index+1).padStart(2,"0");
 el("scenario").textContent=m.scenario;el("visualCore").textContent=m.icon;el("visualLabel").textContent=m.label;
 el("question").textContent=m.question;el("answers").innerHTML="";el("feedback").classList.add("hidden");
 el("hint").textContent="Select the best answer.";el("submit").style.display="";el("submit").disabled=true;el("submit").textContent="CHECK ANSWER →";
 m.answers.forEach((answer,i)=>{
  const b=document.createElement("button");b.className="answer";b.type="button";
  const letter=document.createElement("span");letter.className="letter";letter.textContent=String.fromCharCode(65+i);
  const txt=document.createElement("span");txt.textContent=answer;b.append(letter,txt);
  b.addEventListener("click",()=>{if(results.length===index){selected=i;document.querySelectorAll(".answer").forEach((x,j)=>x.classList.toggle("selected",j===i));el("submit").disabled=false;}});
  el("answers").appendChild(b);
 });
 update();show("challenge");
}
el("start").addEventListener("click",()=>{index=0;score=0;results=[];render();});
el("submit").addEventListener("click",()=>{
 if(selected===null)return;
 const m=labs[index],correct=selected===m.correct;tries++;
 const earned=correct?(tries===1?m.points:Math.max(40,m.points-30)):0;
 if(correct){
  score+=earned;results.push({title:m.title,correct:true,firstTry:tries===1,earned});
  el("feedback").innerHTML=`<strong>${tries===1?"CORRECT — WELL DONE":"CORRECT — SECOND ATTEMPT"}</strong><br>${m.explain}`;
  el("hint").textContent="Answer recorded. Review the science, then continue.";
  el("submit").disabled=true;el("submit").style.display="none";
  document.querySelectorAll(".answer").forEach(b=>b.disabled=true);
  showDebrief();
 }else{
  el("feedback").innerHTML=`<strong>NOT QUITE — TRY AGAIN</strong><br>Re-read the scenario and think about the evidence. You can make another attempt.`;
  el("hint").textContent="Try again. You can still earn points.";
  el("submit").disabled=true;
 }
 el("feedback").classList.remove("hidden");update();
});
function showDebrief(){
 const m=labs[index],r=results[index];
 el("debriefTitle").textContent=m.title+" complete";
 el("debriefSub").textContent=r.firstTry?"Correct on the first attempt.":`Correct after ${tries} attempts.`;
 el("points").textContent="+"+r.earned;
 el("explanation").textContent=m.explain;el("remember").textContent=m.remember;
 el("continue").textContent=index===labs.length-1?"VIEW FINAL RESULTS →":"NEXT LAB →";
 el("continue").onclick=()=>{
  index++;
  if(index>=labs.length)renderDecayLab();
  else{el("submit").style.display="";render();}
 };
 show("debrief");
}

const decaySamples=[{name:"A",half:2000,color:"#d7f36c"},{name:"B",half:4000,color:"#74e1cd"},{name:"C",half:8000,color:"#ffbd78"},{name:"D",half:16000,color:"#b9a4ff"}];
const years=Array.from({length:17},(_,i)=>i*1000);
function remaining(half,t){return 100*Math.pow(0.5,t/half);}
function renderDecayLab(){
 const select=el("timeSelect");select.value="0";
 el("daughterAnswer").value="";el("harmAnswer").value="";
 ["halfA","halfB","halfC","halfD"].forEach(id=>el(id).value="");
 buildDecayTable();updateDecayReadout();buildDecayGraph();show("decayLab");
}
function buildDecayTable(){
 const body=el("decayTable");body.innerHTML="";
 years.forEach(t=>{
  const tr=document.createElement("tr");if(t===Number(el("timeSelect").value))tr.className="active-row";
  const vals=decaySamples.map(s=>Math.round(remaining(s.half,t)));
  [t.toLocaleString(),...vals].forEach(v=>{const td=document.createElement("td");td.textContent=typeof v==="number"?v.toLocaleString():v;tr.appendChild(td);});
  body.appendChild(tr);
 });
}
function updateDecayReadout(){
 const t=Number(el("timeSelect").value);
 el("labReadout").innerHTML=decaySamples.map(s=>{
  const n=Math.round(remaining(s.half,t));
  return `<div class="readout-card"><b style="color:${s.color}">ELEMENT ${s.name}</b><strong>${n}</strong><small>radioactive atoms remaining · model half-life ${s.half.toLocaleString()} yr</small></div>`;
 }).join("");
}
function buildDecayGraph(){
 const W=760,H=300,L=58,R=18,T=18,B=42,plotW=W-L-R,plotH=H-T-B;
 const x=t=>L+(t/16000)*plotW,y=v=>T+((100-v)/100)*plotH;
 let svg=`<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Four model decay curves"><rect width="${W}" height="${H}" fill="#0b1720"/>`;
 for(let v=0;v<=100;v+=20){svg+=`<line x1="${L}" y1="${y(v)}" x2="${W-R}" y2="${y(v)}" stroke="#29414b" stroke-width="1"/><text x="${L-10}" y="${y(v)+4}" fill="#9bb0b5" font-size="10" text-anchor="end">${v}</text>`;}
 for(let t=0;t<=16000;t+=2000){svg+=`<line x1="${x(t)}" y1="${T}" x2="${x(t)}" y2="${H-B}" stroke="#203741" stroke-width="1"/><text x="${x(t)}" y="${H-18}" fill="#9bb0b5" font-size="9" text-anchor="middle">${t/1000}k</text>`;}
 svg+=`<text x="14" y="14" fill="#9bb0b5" font-size="9">ATOMS</text><text x="${W/2}" y="${H-3}" fill="#9bb0b5" font-size="9" text-anchor="middle">TIME PASSED (YEARS)</text>`;
 decaySamples.forEach(s=>{
  const pts=years.map(t=>`${x(t)},${y(remaining(s.half,t))}`).join(" ");
  svg+=`<polyline points="${pts}" fill="none" stroke="${s.color}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`;
  years.forEach(t=>{svg+=`<circle cx="${x(t)}" cy="${y(remaining(s.half,t))}" r="2.3" fill="${s.color}"/>`;});
 });
 svg+=`</svg>`;el("decayGraph").innerHTML=svg;
}
el("timeSelect").addEventListener("change",()=>{buildDecayTable();updateDecayReadout();});
el("nextTime").addEventListener("click",()=>{
 const s=el("timeSelect"),next=Math.min(16000,Number(s.value)+1000);s.value=String(next);
 buildDecayTable();updateDecayReadout();
});
el("finishLab").addEventListener("click",()=>{
 const text=`ATOM / ALERT — Decay Research Lab\nAfter two half-lives: ${el("daughterAnswer").value}\nEstimated half-lives: A ${el("halfA").value}; B ${el("halfB").value}; C ${el("halfC").value}; D ${el("halfD").value}\nBiological risk explanation: ${el("harmAnswer").value}`;
 el("studentReflection").value=(el("studentReflection").value?el("studentReflection").value+"\n\n":"")+text;
 finish();
});

function finish(){
 el("finalScore").textContent=score;el("finalRank").textContent=rank();
 const first=results.filter(r=>r.firstTry).length;el("finalCorrect").textContent=first+"/"+labs.length;
 el("review").innerHTML="";
 results.forEach((r,i)=>{
  const row=document.createElement("div");row.className="review-row";
  const a=document.createElement("span"),b=document.createElement("span");
  a.textContent=String(i+1).padStart(2,"0")+" · "+r.title;
  b.textContent=(r.firstTry?"FIRST TRY":"REVIEWED")+" · "+r.earned+" PTS";
  row.append(a,b);el("review").appendChild(row);
 });
 update();show("finish");
}
el("copy").addEventListener("click",async()=>{
 const t=el("studentReflection").value.trim();if(!t){el("copyStatus").textContent="Write your reflection first.";return;}
 try{await navigator.clipboard.writeText(t);el("copyStatus").textContent="Copied.";}
 catch(e){el("studentReflection").select();el("copyStatus").textContent="Select the text and copy.";}
});
el("again").addEventListener("click",()=>{index=0;score=0;results=[];el("studentReflection").value="";el("copyStatus").textContent="";update();show("welcome");});
update();
