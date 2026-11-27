const K=[["#f2cdaa","#d9a57e"],["#e4b38d","#c68a64"],["#c98f66","#a96f4a"],["#f5d5b8","#e0b08c"]],CX=[9,25.4,41.8,58.2,74.6,91];
const mk=(id,n,r,g,row,x,y,k,hr,hl,st,sh,sh2,o={})=>({id,n,r,g,row,x,y,sk:K[k][0],sd:K[k][1],hr,hl,st,sh,sh2,w:16.4,...o});
const T=[mk("ceo","Priosis","CEO","m","back",84,12.5,1,"#16110d","#463a30","side","#2f3b52","#1f283a",{top:"blazer",w:14,tie:"#b9785a"}),
mk("res","Anshika","","f","back",CX[0],36,3,"#3a2418","#7a5238","long","#6b8f71","#4d6e54",{top:"shirt",ear:1,ey:"#6b3f1e"}),mk("wri","Sagar","","m","back",CX[1],36,1,"#16120f","#463a30","short","#a14d4d","#7c3535",{top:"shirt",glasses:1}),
mk("hook","Tavisha","","f","back",CX[2],36,0,"#4a2a1c","#8a5a38","bun","#7d5ba6","#5d4380",{top:"tee"}),mk("rev","Ishika","","f","back",CX[3],36,2,"#1b1410","#43332a","wavy","#5b7c99","#3f5e7a",{top:"shirt",ear:1}),
mk("seo","Ananya","","f","back",CX[4],36,3,"#2a1c16","#5a4032","bob","#c58a3b","#9c6a22",{top:"kurta",ear:1}),mk("qa","Vikas","","m","back",CX[5],36,1,"#1a1512","#3d322b","side","#3a4a3a","#273427",{top:"blazer",beard:1,tie:"#c5a24b"}),
mk("mgr","Himanshu","Manager","m","front",CX[0],62,1,"#1a1512","#3d322b","side","#3d5a80","#2b4260",{top:"shirt"}),mk("art","Arora","","f","front",CX[1],62,2,"#2a1a12","#53382a","long","#d0707a","#a8505a"),
mk("art2","Naina","","f","front",CX[2],62,0,"#2a1c16","#5a4032","bun","#3f9a8c","#2c7066"),mk("art3","Dev","","m","front",CX[3],62,2,"#1a1512","#463a30","short","#c58a3b","#9c6a22"),
mk("vid","Kartik","","m","front",CX[4],62,0,"#15110e","#3a302a","short","#4a8f8c","#366b69"),mk("vid2","Rahul","","m","front",CX[5],62,1,"#1b1410","#463a30","side","#7d5ba6","#5d4380",{beard:1})];
const PAR={id:"pari",n:"Pari",r:"Helper",g:"f",sk:K[1][0],sd:K[1][1],hr:"#2a1812",hl:"#52382a",st:"bun",sh:"#2f9e8f",sh2:"#237a6e"},HOME=[60,90];let pp=HOME.slice();
const PAIR={res:"mgr",mgr:"res",wri:"art",art:"wri",hook:"art2",art2:"hook",rev:"art3",art3:"rev",seo:"vid",vid:"seo",qa:"vid2",vid2:"qa"};
const g=id=>T.find(a=>a.id===id)||PAR,P={};T.forEach(a=>P[a.id]={mode:"sit",away:0,lock:0,recall:0,chat:0,flag:""});P.pari={mode:"sit",away:1,lock:0,recall:0,chat:0,flag:""};
const plant=(x,y,s)=>`<svg class="pt" style="left:${x}%;top:${y}%;width:${s}%" viewBox="0 0 40 60"><path d="M20 60L13 40h14z" fill="#efe9df"/><path d="M20 42Q5 30 9 8Q21 22 20 42ZM20 42Q35 28 31 6Q19 20 20 42ZM20 42Q17 20 20 2Q25 22 20 42Z" fill="#6f9a73"/></svg>`;
const tag=a=>`<b>${a.n}</b>${a.id==="mgr"||a.id==="ceo"?" · "+(a.r):""}`;
$("off").innerHTML=`<div class="wall"></div><div class="wb"><b>PRIOSIS AGENTIC AI</b>Reels · Shorts · Long videos</div><div class="cab"></div>`+[18,50,82].map(x=>`<div class="pl" style="left:${x-8}%"></div>`).join("")+
 plant(36,17,3.4)+plant(64,17,3.4)+plant(2.5,50,4)+plant(97.5,56,4)+`<div class="sofa"></div><div class="cof">Coffee</div>`+
 T.map(a=>`<div class="ag ${a.row} ${P[a.id].mode}" id="a_${a.id}" style="left:${a.x}%;top:${a.y}%;width:${a.w}%"><div class="bb"></div>${a.row==="back"?stF(a):stB(a)}<div class="nm">${tag(a)}</div></div>`).join("")+
 [...T,PAR].map(a=>`<div class="wk" id="w_${a.id}" style="left:${a.id==="pari"?HOME[0]:a.x}%;top:${a.id==="pari"?HOME[1]:a.y}%;${a.id==="pari"?"opacity:1":""}"><div class="bb"></div>${walker(a)}<div class="wn">${a.n}</div></div>`).join("");
T.forEach(a=>$("a_"+a.id).onclick=()=>showDetail(a.id));
function showDetail(id){const a=g(id);$("dt").style.display="block";$("dt").innerHTML=`<b>${a.n}${a.r?" · "+a.r:""}</b><pre>${esc(S.d[id]||"Abhi isne koi kaam nahi kiya.")}</pre>`;$("dt").scrollIntoView({block:"nearest"})}
function render(id){const p=P[id];$("a_"+id).className=`ag ${g(id).row} ${p.mode}${p.away?" away":""}${p.flag?" "+p.flag:""}`;
 const n=T.filter(a=>P[a.id].mode==="work").length;$("tick").textContent=n?`${n} log kaam par`:"Sab free hain"}
function bubble(id,t,ms=2500){const e=P[id].away?$("w_"+id):$("a_"+id),b=e.querySelector(".bb");b.textContent=t;b.style.opacity=1;if(!P[id].away){e.classList.add("talk");setTimeout(()=>e.classList.remove("talk"),Math.min(ms,3500))}setTimeout(()=>{if(b.textContent===t)b.style.opacity=0},ms)}
function say(id,t,ms){bubble(id,t,ms);return speak(id,t)}
/* ---- API server room ---- */
const SK=[0,1,2,3],SH=["#2b2f3a"],HRC=[["#16110d","#463a30"],["#3a2418","#7a5238"],["#1b1410","#43332a"],["#4a2a1c","#8a5a38"]],STYL={m:["short","side"],f:["long","bun","bob","wavy"]};
const APIM=PRI.K.filter(k=>k.p.id!=="poll").map((k,i)=>{const row=["gem","groq","or"].indexOf(k.p.id),r=row<0?3:row,col=row<0?(k.p.id==="cer"?k.i-1:2+k.i-1):k.i-1,gd=i%3===1?"f":(i%2?"f":"m"),hc=HRC[i%4],c=k.p.c;
 return {id:"k_"+k.id,key:k,n:k.id,g:gd,row:"back",x:[13,38,63,88][col],y:[34,50,66,82][r],w:23,sk:K[i%4][0],sd:K[i%4][1],hr:hc[0],hl:hc[1],st:STYL[gd][i%STYL[gd].length],sh:c,sh2:c,top:i%3?"tee":"shirt",ear:gd==="f"?1:0,glasses:i%5===0?1:0}});
$("srv").innerHTML=`<div class="srvsign">API SERVER ROOM</div><div class="racks">${Array.from({length:7},(_,i)=>`<div class="rk">${Array.from({length:9},(_,j)=>`<i style="animation-delay:${((i*7+j*3)%11)/6}s"></i>`).join("")}</div>`).join("")}</div>`+
 APIM.map(a=>`<div class="ag api off" id="${a.id}" style="left:${a.x}%;top:${a.y}%;width:${a.w}%"><div class="bb"></div>${stF(a)}<div class="nm" style="border-bottom:3px solid ${a.key.p.c}"><b>${a.n}</b></div><div class="ub2"><i id="u_${a.id}"></i></div></div>`).join("");
const apiPrev={};
function srvUpd(){APIM.forEach(a=>{const e=$(a.id),m=PRI.mode(a.key),u=Math.round(PRI.u(a.key)*100);const cls={off:"off away",bad:"bad",cool:"cool",work:"work",rest:"sleep"}[m];e.className="ag api "+cls;const b=$("u_"+a.id);b.style.width=Math.min(100,u)+"%";b.className=u>=90?"hot":u>=60?"mid":"";
 if(apiPrev[a.id]!==m){if(m==="cool"&&apiPrev[a.id])bubble2(e,u>=90?"90% use, cooldown":"cooldown");if(m==="work")bubble2(e,"kaam mila!");apiPrev[a.id]=m}})}
function bubble2(e,t){const b=e.querySelector(".bb");b.textContent=t;b.style.opacity=1;setTimeout(()=>{if(b.textContent===t)b.style.opacity=0},2200)}
setInterval(srvUpd,500);srvUpd();
/* ---- walking, chat, helper ---- */
const DEST={cooler:[95,22,"paani pee raha hai"],board:[17,22,"plan dekh raha hai"],window:[48,22,"bahar dekh raha hai"],sofa:[10,88,"chai break"],coffee:[88,88,"coffee le raha hai"]};
function route(a,dx,dy){const A=g(a),side=A.x<50?3:97,pts=[];
 if(A.row==="back"){pts.push([A.x,22]);if(dy===22)pts.push([dx,22]);else pts.push([side,22],[side,84],[dx,84],[dx,dy])}
 else{pts.push([A.x,82]);if(dy>=82)pts.push([dx,dy]);else pts.push([side,82],[side,22],[dx,22])}return pts}
async function walk(a,pts){const w=$("w_"+a);w.classList.add("walk");for(const[x,y]of pts){const c=[parseFloat(w.style.left),parseFloat(w.style.top)],d=Math.hypot(x-c[0],(y-c[1])*.75),ms=Math.max(150,d*38);
 w.style.transition=`left ${ms}ms linear,top ${ms}ms linear`;w.style.left=x+"%";w.style.top=y+"%";await sleep(ms+20)}w.classList.remove("walk")}
async function standUp(a){const A=g(a),w=$("w_"+a);w.style.transition="none";w.style.left=A.x+"%";w.style.top=A.y+"%";w.style.opacity=1;P[a].away=1;P[a].mode="sit";render(a);await sleep(60)}
async function sitBack(a,pts){const A=g(a);await walk(a,pts.slice(0,-1).reverse().concat([[A.x,A.y]]));$("w_"+a).style.opacity=0;P[a].away=0;render(a)}
async function trip(a,d,stay){const D=DEST[d],pts=route(a,D[0],D[1]);P[a].lock=1;await standUp(a);await walk(a,pts);bubble(a,D[2],stay);
 for(let t=0;t<stay&&!P[a].recall;t+=250)await sleep(250);await sitBack(a,pts);P[a].lock=0}
async function ready(a){P[a].recall=1;while(P[a].away||P[a].chat)await sleep(200);P[a].recall=0;if(P[a].mode==="sleep"){P[a].mode="sit";render(a)}}
const AP=a=>{const A=g(a);return a==="ceo"?[A.x,24]:A.row==="back"?[A.x,22]:[A.x,82]};
async function pariTo(pt){const side=pp[0]<50?3:97,top=y=>y<50,pts=top(pp[1])===top(pt[1])?[pt]:[[side,pp[1]],[side,pt[1]],pt];await walk("pari",pts);pp=pt.slice()}
async function carry(a,b,line,reply){PAR.busy=1;if(a!=="ceo")await ready(a);if(line)await say(a,line,2600);
 await pariTo(AP(a));bubble("pari","Kaam de dijiye, main pahuncha deti hoon",1800);await sleep(700);
 await pariTo(AP(b));if(P[b].mode==="sleep"){P[b].mode="sit";render(b)}
 await say("pari",`${g(b).n}, ${g(a).n} ne ye bheja hai`,2200);if(reply)await say(b,reply,2000);PAR.busy=0}
PAR.q=Promise.resolve();function carryBg(a,b,line,reply){PAR.q=PAR.q.then(()=>carry(a,b,line,reply)).catch(()=>{PAR.busy=0});return PAR.q}
function topicLine(){const sc=(typeof S!=="undefined"&&S.scenes&&S.scenes.length)?S.scenes[Math.floor(Math.random()*S.scenes.length)]:null,txt=sc?(sc.narration||""):(typeof S!=="undefined"&&S.idea?S.idea:"");
 const sn=txt.replace(/\s+/g," ").split(/[.!?\u0964]/)[0].slice(0,38).trim();if(!sn)return["Naye project ke liye sab ready ho?","Is hafte ka target kaafi bada hai","Audience ko kaisi kahani pasand aati hai?"][Math.floor(Math.random()*3)];
 return[`"${sn}" wala hissa kaisa laga?`,`Is scene ka twist strong hai na?`,`Hook pe dhyan do, pehle 3 second sab kuch hain`,`Ending thodi aur suspense wali karte hain`,`"${sn}" ke liye visual kaisa rahega?`,`Iska character kaisa bolega, awaaz kaisi ho?`,`Thumbnail ke liye ye scene perfect hai`][Math.floor(Math.random()*7)]}
async function chat(a,b){P[a].chat=P[b].chat=1;for(const x of[a,b])if(P[x].mode==="sleep"){P[x].mode="sit";render(x)}
 for(let i=0;i<4&&!P[a].recall&&!P[b].recall;i++){await say(i%2?b:a,topicLine(),3000);await sleep(300)}P[a].chat=P[b].chat=0}
let lastTrip=0,lastCoffee=Date.now();
async function coffeeRun(){PAR.busy=1;const o=T[1+Math.floor(Math.random()*(T.length-1))].id;await pariTo(AP(o));await say("pari","Chai lo!",1800);await sleep(500);await pariTo(HOME);PAR.busy=0}
function idle(){const ok=a=>P[a].mode!=="work"&&!P[a].lock&&!P[a].away&&!P[a].chat,fr=T.filter(a=>ok(a.id));if(!fr.length)return;const a=fr[Math.floor(Math.random()*fr.length)].id,r=Math.random(),now=Date.now();
 if(!PAR.busy&&now-lastCoffee>110000){lastCoffee=now;coffeeRun();return}
 if(r<.07){P[a].mode=P[a].mode==="sleep"?"sit":"sleep";render(a)}
 else if(r<.5&&PAIR[a]&&ok(PAIR[a]))chat(a,PAIR[a]);
 else if(r<.56&&a!=="ceo"&&now-lastTrip>80000&&T.filter(x=>P[x.id].away).length<1){lastTrip=now;const k=Object.keys(DEST);trip(a,k[Math.floor(Math.random()*k.length)],4500+Math.random()*3500)}
 else if(P[a].mode==="sleep"&&Math.random()<.6){P[a].mode="sit";render(a)}}
setInterval(()=>{if(!document.hidden)idle()},2200);
function state(id,s,m){const p=P[id];p.flag=s==="done"?"done":s==="err"?"err":"";p.mode=s==="work"?"work":(s==="idle"?"sit":(p.mode==="work"?"sit":p.mode));render(id);if(typeof liveUpd==="function")liveUpd(id,s,m)}
const log=t=>$("log").insertAdjacentHTML("afterbegin",`<div>${new Date().toLocaleTimeString()} ${esc(t)}</div>`);
T.forEach(a=>render(a.id));
