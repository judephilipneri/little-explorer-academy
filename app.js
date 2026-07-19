const $=s=>document.querySelector(s);
const main=$("#main"),modal=$("#modal"),modalTitle=$("#modalTitle"),modalBody=$("#modalBody");
const KEY="littleExplorerAcademy.v2";
let state=JSON.parse(localStorage.getItem(KEY)||"null")||{
 name:"Little Explorer",stars:0,level:1,difficulty:"easy",sound:true,
 worldStars:{jungle:0,ocean:0,dino:0,castle:0,space:0,music:0},
 completed:{},dailyIndex:0,stickers:[],art:[]
};
let currentView="adventure",currentWorld=null,currentColor="#ef6ca8";
const worlds=[
 {id:"jungle",title:"Cobra Jungle",icon:"🐍",pos:"node-0",story:"The baby cobras have lost their eggs. Help Coco count, match and find them.",unlock:0,color:"#76cf78",acts:["countEggs","letterSound","animalHomes","movement"]},
 {id:"ocean",title:"Ocean Bay",icon:"🐠",pos:"node-1",story:"The rainbow fish need help sorting shells and finding sea friends.",unlock:3,color:"#5fb7ef",acts:["tapCount","colors","memory","rhythm"]},
 {id:"dino",title:"Dinosaur Valley",icon:"🦕",pos:"node-2",story:"A baby dinosaur is preparing for a birthday. Help with sizes, patterns and numbers.",unlock:7,color:"#e9b957",acts:["dinoCount","bigSmall","patterns","art"]},
 {id:"castle",title:"Letter Castle",icon:"🏰",pos:"node-3",story:"The letter doors are locked. Find sounds and build tiny words to open them.",unlock:11,color:"#cf8ae7",acts:["findLetter","beginSound","wordBuild","trace"]},
 {id:"space",title:"Star Station",icon:"🚀",pos:"node-4",story:"The rocket needs stars, shapes and a correct launch sequence.",unlock:15,color:"#8087e8",acts:["shapeHunt","moreLess","spacePattern","sequence"]},
 {id:"music",title:"Music Mountain",icon:"🎵",pos:"node-5",story:"The mountain animals are preparing a concert. Play notes, copy rhythms and dance.",unlock:19,color:"#ee7fa8",acts:["music","rhythm","movement","freePlay"]}
];
const activities={
 countEggs:["🥚","Count the Cobra Eggs"],letterSound:["🐍","Coco's Letter Sound"],animalHomes:["🏡","Animal Homes"],movement:["🤸","Move Like an Animal"],
 tapCount:["☝️","Tap the Bubbles"],colors:["🎨","Shell Colour Match"],memory:["🧠","Ocean Memory"],rhythm:["🥁","Copy the Rhythm"],
 dinoCount:["🦕","Count the Dinosaurs"],bigSmall:["📏","Big and Small"],patterns:["🧩","Dinosaur Patterns"],art:["🖍️","Decorate an Egg"],
 findLetter:["🔤","Find the Letter"],beginSound:["👂","Beginning Sounds"],wordBuild:["🧱","Build a Word"],trace:["✍️","Letter Trail"],
 shapeHunt:["🔺","Shape Hunt"],moreLess:["⚖️","More or Less"],spacePattern:["⭐","Star Patterns"],sequence:["🚀","Rocket Sequence"],
 music:["🎹","Music Keys"],freePlay:["🎨","Creative Play"]
};
const daily=[["Story","📖"],["Learning Game","🎮"],["Creative Play","🎨"],["Movement","🤸"]];
function save(){localStorage.setItem(KEY,JSON.stringify(state))}
function esc(s){return String(s).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[m]))}
function speak(t){if(!state.sound||!("speechSynthesis"in window))return;speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(t);u.rate=.82;u.pitch=1.12;speechSynthesis.speak(u)}
function toast(t){const x=$("#toast");x.textContent=t;x.classList.remove("hidden");setTimeout(()=>x.classList.add("hidden"),2100)}
function celebrate(points=1){state.stars+=points;save();$("#confetti").classList.remove("hidden");setTimeout(()=>$("#confetti").classList.add("hidden"),900);toast(`⭐ ${points} star${points>1?"s":""} earned!`)}
function completedCount(){return Object.keys(state.completed).length}
function render(){
 document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.toggle("active",b.dataset.view===currentView));
 if(currentView==="adventure")renderAdventure();
 if(currentView==="playroom")renderPlayroom();
 if(currentView==="treasures")renderTreasures();
}
function renderAdventure(){
 $("#pageTitle").textContent="Rainbow Island";
 const next=worlds.find(w=>state.stars>=w.unlock && (state.worldStars[w.id]||0)<4)||worlds[0];
 main.innerHTML=`<section class="hero"><div class="guide"><div class="guide-face">🐍</div><div><small>COCO'S MESSAGE</small><h2>Hello, ${esc(state.name)}!</h2><p>Today we can visit <strong>${next.title}</strong>. Choose a world, listen to the story and complete playful learning missions.</p></div></div><div class="stats"><span class="chip">⭐ ${state.stars} stars</span><span class="chip">🎮 ${completedCount()} games completed</span><span class="chip">🏝️ Level ${Math.floor(state.stars/8)+1}</span></div></section>
 <div class="section-head"><div><h2>Today's little adventure</h2><p>Four short activities, about 20–30 minutes.</p></div><button class="btn warn" id="startDaily">Start today</button></div>
 <section class="daily-card"><div class="daily-steps">${daily.map((d,i)=>`<div class="daily-step ${i<state.dailyIndex?"done":i===state.dailyIndex?"active":""}"><span class="emoji">${i<state.dailyIndex?"✅":d[1]}</span><strong>${d[0]}</strong></div>`).join("")}</div></section>
 <div class="section-head"><div><h2>Adventure map</h2><p>Earn stars to unlock new places.</p></div></div>
 <section class="island-map">
  <span class="map-cloud">☁️</span><span class="map-cloud c2">☁️</span><span class="map-cloud c3">☁️</span>
  ${Array.from({length:14},(_,i)=>`<span class="path-dot" style="left:${15+(i%7)*11}%;top:${25+Math.floor(i/7)*47+(i%2)*5}%"></span>`).join("")}
  ${worlds.map(w=>`<button class="world-node ${w.pos} ${state.stars<w.unlock?"locked":""}" data-world="${w.id}">
   <span class="icon">${state.stars<w.unlock?"🔒":w.icon}</span><strong>${w.title}</strong><small>${state.stars<w.unlock?`${w.unlock} stars needed`:w.story.split(".")[0]}</small><span class="stars">${"⭐".repeat(state.worldStars[w.id]||0)}</span>
  </button>`).join("")}
 </section>`;
 document.querySelectorAll("[data-world]").forEach(b=>b.onclick=()=>{const w=worlds.find(x=>x.id===b.dataset.world);if(state.stars<w.unlock){toast(`Earn ${w.unlock-state.stars} more stars to unlock this world.`);return}openStory(w)});
 $("#startDaily").onclick=()=>startDaily(next);
}
function startDaily(w){
 if(state.dailyIndex===0){openStory(w,true)}
 else if(state.dailyIndex===1){startActivity(w.acts[0],w.id,true)}
 else if(state.dailyIndex===2){startActivity(w.acts.find(a=>["art","freePlay","music"].includes(a))||w.acts[1],w.id,true)}
 else {startActivity("movement",w.id,true)}
}
function advanceDaily(){state.dailyIndex=(state.dailyIndex+1)%4;save()}
function openStory(w,dailyMode=false){
 currentWorld=w;
 modalTitle.textContent=`${w.icon} ${w.title}`;
 modalBody.innerHTML=`<section class="story-scene" style="background:linear-gradient(#8fd7ff 0 56%,${w.color} 56%)">
  <div class="story-sun">☀️</div><div class="story-character">🐍</div><div class="story-prop">${w.icon}</div>
  <div class="speech"><strong>Coco says:</strong><br>${w.story}</div>
 </section><div class="next-row"><button class="btn good" id="hearStory">🔊 Hear the story</button> <button class="btn" id="chooseGame">Let's play!</button></div>`;
 modal.showModal();speak(w.story);
 $("#hearStory").onclick=()=>speak(w.story);
 $("#chooseGame").onclick=()=>{if(dailyMode)advanceDaily();openWorldMenu(w)};
}
function openWorldMenu(w){
 modalTitle.textContent=`${w.icon} ${w.title}`;
 modalBody.innerHTML=`<p class="prompt">${w.story}</p><div class="world-menu">${w.acts.map(a=>`<button class="activity-card" data-act="${a}"><div class="emoji">${activities[a][0]}</div><strong>${activities[a][1]}</strong><small>${state.completed[`${w.id}:${a}`]?"Completed ✓":"Tap to play"}</small></button>`).join("")}</div>`;
 document.querySelectorAll("[data-act]").forEach(b=>b.onclick=()=>startActivity(b.dataset.act,w.id));
}
function startActivity(type,world,dailyMode=false){
 currentWorld=worlds.find(w=>w.id===world)||worlds[0];
 const map={countEggs,letterSound,animalHomes,movement,tapCount,colors,memory,rhythm,dinoCount,bigSmall,patterns,art,findLetter,beginSound,wordBuild,trace,shapeHunt,moreLess,spacePattern,sequence,music,freePlay};
 map[type](dailyMode,type,world);
}
function finish(type,world,dailyMode=false){
 const key=`${world}:${type}`,first=!state.completed[key];
 state.completed[key]=true;
 if(first){state.worldStars[world]=Math.min(4,(state.worldStars[world]||0)+1);celebrate(2)}else celebrate(1);
 if(dailyMode)advanceDaily();save();
}
function gameShell(icon,title,prompt,body){
 modalTitle.textContent=title;modalBody.innerHTML=`<div class="game-head"><div class="big">${icon}</div><h3>${title}</h3></div><div class="prompt">${prompt}</div>${body}<div class="feedback" id="feedback" aria-live="polite"></div>`;
 modal.showModal();speak(prompt);
}
function bindChoices(answer,onDone){
 document.querySelectorAll(".answer").forEach(b=>b.onclick=()=>{if(b.dataset.value===String(answer)){b.classList.add("correct");$("#feedback").textContent="Wonderful! You got it.";speak("Wonderful! You got it.");onDone()}else{b.classList.add("wrong");$("#feedback").textContent="Good try. Look again.";speak("Good try. Look again.")}});
}
function countEggs(d=false,t="countEggs",w="jungle"){countObjects("🥚",rand(2,state.difficulty==="easy"?5:8),"How many cobra eggs do you see?",()=>finish(t,w,d))}
function dinoCount(d=false,t="dinoCount",w="dino"){countObjects("🦕",rand(2,state.difficulty==="easy"?5:8),"How many dinosaurs are at the party?",()=>finish(t,w,d))}
function countObjects(obj,n,prompt,onDone){
 const opts=shuffle([n,Math.max(1,n-1),n+1,Math.max(1,n-2)]).slice(0,4);
 gameShell(obj,"Count Together",prompt,`<div class="object-area">${Array.from({length:n},()=>`<span class="object">${obj}</span>`).join("")}</div><div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(n,onDone)
}
function tapCount(d=false,t="tapCount",w="ocean"){
 const n=rand(3,7);let count=0;
 gameShell("🫧","Tap the Bubbles","Tap every bubble. Count aloud as they pop.",`<div class="object-area">${Array.from({length:n},(_,i)=>`<button class="object tap" data-b="${i}">🫧</button>`).join("")}</div>`);
 document.querySelectorAll("[data-b]").forEach(b=>b.onclick=()=>{if(b.classList.contains("tapped"))return;b.classList.add("tapped");count++;speak(String(count));if(count===n){$("#feedback").textContent=`You popped and counted ${n} bubbles!`;finish(t,w,d)}})
}
function letterSound(d=false,t="letterSound",w="jungle"){
 const qs=[["S","snake","🐍"],["E","egg","🥚"],["L","leaf","🍃"],["C","cobra","🐍"]],q=qs[rand(0,qs.length-1)],opts=shuffle([q[2],"🐶","🚗","☀️"]);
 gameShell(q[2],"Coco's Letter Sound",`Which picture starts with the ${q[0]} sound?`,`<div class="letter-display">${q[0]}</div><div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(q[2],()=>finish(t,w,d))
}
function animalHomes(d=false,t="animalHomes",w="jungle"){
 const qs=[["Where does a bird build a nest?","🌳"],["Where does a fish live?","🌊"],["Where does a bee live?","🍯"],["Where does a polar bear live?","❄️"]],q=qs[rand(0,qs.length-1)],opts=shuffle([q[1],"🏰","🌵","🚗"]);
 gameShell("🏡","Animal Homes",q[0],`<div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(q[1],()=>finish(t,w,d))
}
function movement(d=false,t="movement",w=currentWorld?.id||"jungle"){
 const moves=[["Hop like a bunny!","🐰"],["Stomp like a dinosaur!","🦖"],["Wiggle like a snake!","🐍"],["Stretch tall like a giraffe!","🦒"],["Swing a pretend tennis racket!","🎾"]],m=moves[rand(0,moves.length-1)];
 gameShell(m[1],"Movement Adventure",m[0],`<div class="move-card"><div class="move-icon">${m[1]}</div><p>Move for 20 seconds. A grown-up can join too!</p><button class="btn good" id="doneMove">I did it!</button></div>`);$("#doneMove").onclick=()=>finish(t,w,d)
}
function colors(d=false,t="colors",w="ocean"){
 const data=[["red","🔴"],["blue","🔵"],["yellow","🟡"],["green","🟢"]],q=data[rand(0,3)];
 gameShell("🐚","Shell Colour Match",`Tap the ${q[0]} shell.`,`<div class="answer-grid">${shuffle(data).map(x=>`<button class="answer" data-value="${x[0]}">${x[1]}</button>`).join("")}</div>`);bindChoices(q[0],()=>finish(t,w,d))
}
function memory(d=false,t="memory",w="ocean"){
 const icons=shuffle(["🐠","🐙","🐬","🦀","🐠","🐙","🐬","🦀"]);let open=[],matched=0;
 gameShell("🧠","Ocean Memory","Find all the matching ocean friends.",`<div class="memory-grid">${icons.map((x,i)=>`<button class="memory-card" data-i="${i}" data-icon="${x}">❓</button>`).join("")}</div>`);
 document.querySelectorAll(".memory-card").forEach(b=>b.onclick=()=>{if(open.length===2||b.classList.contains("matched")||open.includes(b))return;b.classList.add("flipped");b.textContent=b.dataset.icon;open.push(b);if(open.length===2)setTimeout(()=>{if(open[0].dataset.icon===open[1].dataset.icon){open.forEach(x=>x.classList.add("matched"));matched+=2;speak("A match!");if(matched===8){$("#feedback").textContent="You found every pair!";finish(t,w,d)}}else{open.forEach(x=>{x.classList.remove("flipped");x.textContent="❓"})}open=[]},650)})
}
function rhythm(d=false,t="rhythm",w=currentWorld?.id||"ocean"){
 const seq=Array.from({length:3},()=>rand(0,1));let input=[];
 gameShell("🥁","Copy the Rhythm","Listen. Then tap drum and clap in the same order.",`<div class="answer-grid"><button class="answer" data-beat="0">🥁</button><button class="answer" data-beat="1">👏</button></div><div class="next-row"><button class="btn secondary" id="hear">Hear again</button></div>`);
 const play=()=>seq.forEach((x,i)=>setTimeout(()=>speak(x?"clap":"drum"),i*650));play();$("#hear").onclick=play;
 document.querySelectorAll("[data-beat]").forEach(b=>b.onclick=()=>{input.push(+b.dataset.beat);speak(b.dataset.beat==="1"?"clap":"drum");if(input.length===3){if(input.every((x,i)=>x===seq[i])){$("#feedback").textContent="Perfect rhythm!";finish(t,w,d)}else{$("#feedback").textContent="Listen and try one more time.";input=[];play()}}})
}
function bigSmall(d=false,t="bigSmall",w="dino"){
 const askBig=rand(0,1)===1;
 gameShell("📏","Big and Small",`Tap the ${askBig?"big":"small"} dinosaur.`,`<div class="answer-grid"><button class="answer" data-value="big" style="font-size:4.8rem">🦖</button><button class="answer" data-value="small" style="font-size:2.2rem">🦕</button></div>`);bindChoices(askBig?"big":"small",()=>finish(t,w,d))
}
function patterns(d=false,t="patterns",w="dino"){patternGame(["🦕","🥚"],"What comes next in the dinosaur pattern?",()=>finish(t,w,d))}
function spacePattern(d=false,t="spacePattern",w="space"){patternGame(["⭐","🚀"],"What comes next in the space pattern?",()=>finish(t,w,d))}
function patternGame(pair,prompt,onDone){
 const seq=[pair[0],pair[1],pair[0],pair[1],pair[0]],opts=shuffle([pair[0],pair[1],"🌙","☀️"]);
 gameShell("🧩","Finish the Pattern",prompt,`<div class="word-builder">${seq.map(x=>`<span style="font-size:3rem">${x}</span>`).join("")}<span style="font-size:3rem">❓</span></div><div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(pair[1],onDone)
}
function art(d=false,t="art",w="dino"){artGame("Decorate a Dinosaur Egg","🥚",()=>finish(t,w,d))}
function freePlay(d=false,t="freePlay",w="music"){artGame("Rainbow Art Studio","🌈",()=>finish(t,w,d))}
function artGame(title,icon,onDone){
 const colors=["#ef6ca8","#55a9f6","#ffd75e","#52c887","#8d68ec","#ff9a4f"];
 gameShell(icon,title,"Choose a colour and tap the squares to create your picture.",`<div class="art-board"><div class="palette">${colors.map((c,i)=>`<button class="color ${i===0?"active":""}" data-color="${c}" style="background:${c}" aria-label="Colour"></button>`).join("")}</div><div class="canvas">${Array.from({length:48},()=>`<button class="pixel"></button>`).join("")}</div><div class="next-row"><button class="btn good" id="saveArt">Save my picture</button></div></div>`);
 document.querySelectorAll("[data-color]").forEach(b=>b.onclick=()=>{currentColor=b.dataset.color;document.querySelectorAll(".color").forEach(x=>x.classList.remove("active"));b.classList.add("active")});
 document.querySelectorAll(".pixel").forEach(p=>p.onclick=()=>p.style.background=currentColor);$("#saveArt").onclick=()=>{state.art.push(Date.now());onDone()}
}
function findLetter(d=false,t="findLetter",w="castle"){
 const ls=["A","B","C","M","S","T"],target=ls[rand(0,ls.length-1)],opts=shuffle([target,...shuffle(ls.filter(x=>x!==target)).slice(0,3)]);
 gameShell("🔤","Find the Letter",`Tap the letter ${target}.`,`<div class="letter-display">${target}</div><div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(target,()=>finish(t,w,d))
}
function beginSound(d=false,t="beginSound",w="castle"){
 const q=[["B","ball","⚽"],["C","cat","🐱"],["D","dog","🐶"],["F","fish","🐟"],["S","sun","☀️"],["T","turtle","🐢"]][rand(0,5)];
 const all=["⚽","🐱","🐶","🐟","☀️","🐢"],opts=shuffle([q[2],...shuffle(all.filter(x=>x!==q[2])).slice(0,3)]);
 gameShell("👂","Beginning Sounds",`Which picture begins with ${q[0]}?`,`<div class="letter-display">${q[0]}</div><div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices(q[2],()=>finish(t,w,d))
}
function wordBuild(d=false,t="wordBuild",w="castle"){
 const words=[["CAT",["C","A","T"],"🐱"],["SUN",["S","U","N"],"☀️"],["DOG",["D","O","G"],"🐶"]],q=words[rand(0,2)],pool=shuffle([...q[1],"M"]);
 let built=[];
 gameShell(q[2],"Build a Tiny Word",`Build the word ${q[0]}. Tap the letters in order.`,`<div class="word-builder" id="slots">${q[1].map(()=>`<div class="word-slot"></div>`).join("")}</div><div class="word-builder">${pool.map(x=>`<button class="letter-tile" data-letter="${x}">${x}</button>`).join("")}</div>`);
 document.querySelectorAll("[data-letter]").forEach(b=>b.onclick=()=>{if(built.length>=q[1].length)return;built.push(b.dataset.letter);document.querySelectorAll(".word-slot")[built.length-1].textContent=b.dataset.letter;b.disabled=true;if(built.length===q[1].length){if(built.join("")===q[0]){$("#feedback").textContent=`You built ${q[0]}!`;finish(t,w,d)}else{$("#feedback").textContent="Good try. Tap the game again for a new word.";speak("Good try.")}}})
}
function trace(d=false,t="trace",w="castle"){
 const L=["A","B","C","M","S"][rand(0,4)];let hit=0;
 gameShell("✍️","Letter Trail",`Tap all the dots to trace the letter ${L}.`,`<div style="text-align:center"><div class="letter-display" style="opacity:.22">${L}</div><div class="word-builder">${Array.from({length:8},(_,i)=>`<button class="letter-tile" data-dot="${i}" style="border-radius:50%;width:54px;height:54px;padding:0">•</button>`).join("")}</div></div>`);
 document.querySelectorAll("[data-dot]").forEach(b=>b.onclick=()=>{if(b.classList.contains("correct"))return;b.classList.add("correct");hit++;speak(String(hit));if(hit===8){$("#feedback").textContent=`You traced ${L}!`;finish(t,w,d)}})
}
function shapeHunt(d=false,t="shapeHunt",w="space"){
 const shapes=["circle","square","triangle","star"],target=shapes[rand(0,3)];
 gameShell("🔺","Shape Hunt",`Tap the ${target}.`,`<div class="shape-stage">${shapes.map((s,i)=>`<button class="shape ${s}" data-shape="${s}" style="left:${10+i*23}%;top:${45+(i%2)*72}px;width:84px;height:84px">${s==="star"?"⭐":""}</button>`).join("")}</div>`);
 document.querySelectorAll("[data-shape]").forEach(b=>b.onclick=()=>{if(b.dataset.shape===target){b.style.opacity=.25;$("#feedback").textContent="You found it!";finish(t,w,d)}else speak("Try another shape.")})
}
function moreLess(d=false,t="moreLess",w="space"){
 const a=rand(1,4),b=rand(a+1,7),askMore=rand(0,1)===1;
 gameShell("⚖️","More or Less",`Tap the group with ${askMore?"more":"fewer"} stars.`,`<div class="answer-grid"><button class="answer" data-value="${a}">${"⭐".repeat(a)}</button><button class="answer" data-value="${b}">${"⭐".repeat(b)}</button></div>`);bindChoices(askMore?b:a,()=>finish(t,w,d))
}
function sequence(d=false,t="sequence",w="space"){
 const correct=["⛽","👩‍🚀","🚀"],opts=shuffle(correct);
 gameShell("🚀","Rocket Sequence","What happens first before a rocket launches? Tap the fuel.",`<div class="answer-grid">${opts.map(x=>`<button class="answer" data-value="${x}">${x}</button>`).join("")}</div>`);bindChoices("⛽",()=>finish(t,w,d))
}
function music(d=false,t="music",w="music"){
 gameShell("🎹","Music Keys","Tap the keys and make a little song.",`<div class="music-pad">${["C","D","E","F","G","A","B","C+"].map((x,i)=>`<button class="music-key" data-note="${i}">🎵<small style="display:block">${x}</small></button>`).join("")}</div><div class="next-row"><button class="btn good" id="songDone">My song is finished!</button></div>`);
 const AC=window.AudioContext||window.webkitAudioContext;let ctx;document.querySelectorAll("[data-note]").forEach(b=>b.onclick=()=>{ctx=ctx||new AC();const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.value=261.6*Math.pow(2,+b.dataset.note/12);g.gain.value=.12;o.connect(g);g.connect(ctx.destination);o.start();o.stop(ctx.currentTime+.26)});$("#songDone").onclick=()=>finish(t,w,d)
}
function renderPlayroom(){
 $("#pageTitle").textContent="Playroom";
 const cards=[
 ["🔢","Quick Counting","countEggs","jungle"],["🔤","Letter Hunt","findLetter","castle"],["🧠","Memory Match","memory","ocean"],
 ["🎹","Music Keys","music","music"],["🖍️","Art Studio","freePlay","music"],["🤸","Movement Break","movement","jungle"],
 ["🦕","Dinosaur Game","dinoCount","dino"],["🔺","Shape Hunt","shapeHunt","space"],["🥁","Rhythm Game","rhythm","music"]
 ];
 main.innerHTML=`<section class="hero"><h2>Choose any game</h2><p>The playroom is always open. Repeating favourite games builds confidence and fluency.</p><div class="stats"><span class="chip">⭐ ${state.stars} stars</span><span class="chip">🎨 ${state.art.length} pictures</span></div></section><div class="section-head"><div><h2>Free play</h2><p>No fixed order—follow your curiosity.</p></div></div><section class="play-grid">${cards.map(c=>`<button class="play-card" data-type="${c[2]}" data-world="${c[3]}"><div class="emoji">${c[0]}</div><strong>${c[1]}</strong><small>Tap to play</small></button>`).join("")}</section>`;
 document.querySelectorAll("[data-type]").forEach(b=>b.onclick=()=>startActivity(b.dataset.type,b.dataset.world))
}
function renderTreasures(){
 $("#pageTitle").textContent="Treasure Cave";const rewards=["🐣","🦄","🚂","🦖","🎨","🎾","🚀","👑","🏆","🌈","🐍","🛸","🐬","🏰","🎵","⭐"],unlocked=Math.min(rewards.length,Math.floor(state.stars/3)+1);
 main.innerHTML=`<section class="hero"><h2>${state.stars} stars collected!</h2><p>Every three stars unlocks a new treasure. Explore every world to fill the cave.</p><div class="progress" style="margin-top:14px"><span style="width:${Math.min(100,state.stars/45*100)}%"></span></div></section><div class="section-head"><div><h2>Your treasures</h2><p>${unlocked} of ${rewards.length} unlocked</p></div></div><section class="treasure-grid">${rewards.map((r,i)=>`<div class="treasure ${i>=unlocked?"locked":""}" style="${i>=unlocked?"filter:grayscale(1);opacity:.42":""}"><div class="emoji">${i>=unlocked?"❔":r}</div><strong>${i>=unlocked?`${i*3} stars needed`:"Unlocked!"}</strong></div>`).join("")}</section>`
}
function renderParent(){
 $("#pageTitle").textContent="Parent Area";
 main.innerHTML=`<section class="hero"><h2>Parent Area</h2><p>Personalize the app, adjust difficulty and review progress stored locally on this iPad.</p></section>
 <section class="card"><h3>Learning progress</h3><p><strong>${state.stars}</strong> stars earned</p><p><strong>${completedCount()}</strong> different activities completed</p><p><strong>${state.art.length}</strong> creative pictures made</p><div class="progress"><span style="width:${Math.min(100,completedCount()/24*100)}%"></span></div></section>
 <section class="card"><h3>World progress</h3>${worlds.map(w=>`<p>${w.icon} ${w.title}: ${state.worldStars[w.id]||0}/4 stars</p>`).join("")}</section>
 <section class="card"><h3>Settings</h3><div class="field"><label for="childName">Child's name</label><input id="childName" value="${esc(state.name)}"></div><div class="field"><label for="difficulty">Difficulty</label><select id="difficulty"><option value="easy" ${state.difficulty==="easy"?"selected":""}>Ages 3–4</option><option value="growing" ${state.difficulty==="growing"?"selected":""}>Ages 4–5</option></select></div><div class="field"><label><input id="soundSetting" type="checkbox" ${state.sound?"checked":""}> Read instructions aloud</label></div><button class="btn" id="saveSettings">Save settings</button></section>
 <section class="card"><h3>Reset progress</h3><p>This clears stars, worlds, art and completed activities on this device.</p><button class="btn danger" id="resetBtn">Reset everything</button></section>`;
 $("#saveSettings").onclick=()=>{state.name=$("#childName").value.trim()||"Little Explorer";state.difficulty=$("#difficulty").value;state.sound=$("#soundSetting").checked;save();toast("Settings saved")};
 $("#resetBtn").onclick=()=>{if(confirm("Clear all progress?")){localStorage.removeItem(KEY);location.reload()}}
}
function rand(a,b){return Math.floor(Math.random()*(b-a+1))+a}
function shuffle(a){return [...a].sort(()=>Math.random()-.5)}
$("#homeBtn").onclick=()=>{currentView="adventure";render()};$("#parentBtn").onclick=()=>{currentView="parent";renderParent()};$("#closeModal").onclick=()=>modal.close();$("#soundBtn").onclick=()=>speak(document.querySelector("main").innerText.slice(0,1200));
document.querySelectorAll("#bottomNav button").forEach(b=>b.onclick=()=>{currentView=b.dataset.view;render()});
if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("sw.js").catch(()=>{}));
render();