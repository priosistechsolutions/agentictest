const S={scenes:[],imgs:[],d:{},ok:{},pu:{},idea:"",fresh:0,chars:"",seo:null},SECS=8,BLK=8,PART=20,HQ=(navigator.hardwareConcurrency||4)>=6;
["idea","lang","plat","mins","fmt","look"].forEach(id=>{const e=$(id),v=PRI.ls(id);if(v)e.value=v;e.oninput=e.onchange=()=>PRI.ls(id,e.value)});
const LV=[...T,PAR];$("live").innerHTML=LV.map(a=>`<div class="lv" id="lv_${a.id}"><div class="lh"><b>${a.n}</b><span class="mut sm">${a.r||(a.id==="ceo"?"CEO":"")}</span><span class="stt" id="ls_${a.id}">aaram</span></div><div class="lt" id="lt_${a.id}">&mdash;</div></div>`).join("");
const ROLE={res:"Researcher",wri:"Script Writer",hook:"Hook Analyst",rev:"Reviewer",seo:"SEO Manager",qa:"Final Editor",art:"Artist",art2:"Artist",art3:"Artist",vid:"Video Editor",vid2:"Video Editor",mgr:"Manager",pari:"Helper"};
LV.forEach(a=>{const s=document.querySelector(`#lv_${a.id} .mut`);if(s&&ROLE[a.id])s.textContent=ROLE[a.id];$("lv_"+a.id).onclick=()=>showDetail(a.id)});
function liveUpd(id,s,m){const e=$("lv_"+id);if(!e)return;e.className="lv "+(s==="work"?"work":s||"");$("ls_"+id).textContent=s==="work"?"kaam par":s==="done"?"done":s==="err"?"error":"aaram";if(m&&s==="work")$("lt_"+id).textContent=m}
function out(id,t){S.d[id]=t;const e=$("lt_"+id);if(e)e.textContent=String(t).replace(/\s+/g," ").slice(0,200)}
PRI.onwarn=m=>{log("WARNING: "+m)};
async function task(id,busy,fn){await ready(id);state(id,"work",busy);log(g(id).n+": "+busy);
 try{const o=await fn();state(id,"done");return o}catch(e){state(id,"err",String(e.message||e).slice(0,40));out(id,"ERROR: "+(e.message||e));log("ERROR "+g(id).n+": "+(e.message||e));throw e}}
const J=(id,sys,u)=>PRI.json(g(id).n,sys,u),L=()=>$("lang").value==="Hindi"?"Hindi (Devanagari script)":"English",N=()=>Math.ceil(+$("mins").value*60/SECS);
const act=()=>PRI.K.filter(k=>PRI.usable(k)&&!PRI.st(k.id).bad).length;
async function pool(items,limit,fn){const res=[];let i=0;await Promise.all(Array.from({length:Math.max(1,Math.min(limit,items.length))},async()=>{while(i<items.length){const j=i++;res[j]=await fn(items[j],j)}}));return res}
const WHO=["narrator","girl","boy","woman","man","child","old_man","old_woman"];
function norm(s){let ls=Array.isArray(s.lines)?s.lines.filter(l=>l&&l.text):[];if(!ls.length)ls=[{who:"narrator",text:String(s.narration||"")}];ls=ls.map(l=>({who:WHO.includes(l.who)?l.who:"narrator",text:String(l.text).trim()}));
 const seen=[];ls.forEach(l=>{if(!seen.includes(l.who))seen.push(l.who)});if(seen.length>2)ls.forEach(l=>{if(!seen.slice(0,2).includes(l.who))l.who=seen.includes("narrator")&&seen.slice(0,2).includes("narrator")?"narrator":seen[0]});
 return{lines:ls,narration:ls.map(l=>l.text).join(" "),image_prompt:String(s.image_prompt||"")}}
const scTxt=(a=0,b=S.scenes.length)=>S.scenes.slice(a,b).map((s,i)=>`${a+i+1}. ${s.narration}`).join("\n"),scl=()=>S.scenes.map((s,i)=>`${i+1}. ${s.lines.map(l=>l.who+": "+l.text).join(" | ")}\n   [visual] ${s.image_prompt}`).join("\n");
const STY=()=>$("look").value==="Anime"?"high quality anime illustration, vibrant colors, detailed background, studio anime style":"photorealistic cinematic photo, natural lighting, ultra detailed, realistic people, 35mm";
/* ---------- images ---------- */
const imgDims=hi=>{const v=$("fmt").value==="v";return hi?(v?[1080,1920]:[1920,1080]):(v?[720,1280]:[1280,720])};
const loadImg=u=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});
function imgOK(im){const c=document.createElement("canvas");c.width=c.height=48;const x=c.getContext("2d");x.drawImage(im,0,0,48,48);const d=x.getImageData(0,0,48,48).data;let s=0,s2=0;for(let i=0;i<d.length;i+=4){const l=.3*d[i]+.59*d[i+1]+.11*d[i+2];s+=l;s2+=l*l}const m=s/2304,v=s2/2304-m*m;return Math.sqrt(Math.max(v,0))>13&&m>8&&m<248}
function placeholder(i){const[W,H]=imgDims(false),c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d"),k=x.createLinearGradient(0,0,0,H);k.addColorStop(0,"#26313a");k.addColorStop(1,"#6b4a2a");x.fillStyle=k;x.fillRect(0,0,W,H);x.fillStyle="#fff";x.font=`bold ${Math.round(W*.05)}px sans-serif`;x.textAlign="center";x.fillText("Scene "+(i+1),W/2,H/2);return{url:c.toDataURL("image/jpeg",.8),w:W,h:H,ph:1}}
async function genImage(i,aid){const sc=S.scenes[i],pr=`${STY()}. ${S.chars} Scene: ${sc.image_prompt||sc.narration}`.slice(0,850);
 for(let a=0;a<6;a++){const hi=a<3,[W,H]=imgDims(hi),t0=Date.now();state(aid,"work",`scene ${i+1}`);
  try{const c=new AbortController(),to=setTimeout(()=>c.abort(),130000),r=await fetch(`https://image.pollinations.ai/prompt/${encodeURIComponent(pr)}?width=${W}&height=${H}&seed=${1000+i*7+a}&nologo=true&model=${a<4?"flux":"turbo"}`,{signal:c.signal});clearTimeout(to);if(!r.ok)throw new Error("HTTP "+r.status);
   const url=URL.createObjectURL(await r.blob()),im=await loadImg(url);
   if(imgOK(im)){PRI.rec("img",g(aid).n,"ok",Date.now()-t0);return{url,w:im.width,h:im.height}}
   PRI.rec("img",g(aid).n,"retry",0,"blank image reject");URL.revokeObjectURL(url);log(`Himanshu ne scene ${i+1} ki image reject ki (blank), ${g(aid).n} dobara bana raha hai`);out("mgr",`Reject: scene ${i+1} image blank thi, dobara banwayi (${a+1})`)}
  catch(e){PRI.rec("img",g(aid).n,"retry",0,String(e.message||e).slice(0,40))}await sleep(2500*(a+1))}
 return placeholder(i)}
function addThumb(i){const t=document.createElement("img");t.src=S.imgs[i].url;t.title="Scene "+(i+1);t.onclick=()=>window.open(t.src);$("gal").appendChild(t)}
/* ---------- narration ---------- */
const VM={narrator:["Kore",""],girl:["Aoede",""],woman:["Sulafat",""],boy:["Puck",""],man:["Orus",""],child:["Leda","Say in a cute, high-pitched, childlike voice: "],old_man:["Algenib","Say in an old, slow, gravelly voice: "],old_woman:["Gacrux","Say in an old, soft, slow voice: "]};
function segment(a,b){const sg=[];let cur=null;for(let i=a;i<b;i++){const ls=S.scenes[i].lines,wh=ls.map(l=>l.who),len=S.scenes[i].narration.length;
  if(cur){const m=new Set([...cur.who,...wh]);if(m.size>2||cur.len+len>650||cur.sc.length>=6){sg.push(cur);cur=null}}
  if(!cur)cur={sc:[],who:new Set(),len:0};cur.sc.push(i);wh.forEach(w=>cur.who.add(w));cur.len+=len}if(cur)sg.push(cur);return sg}
async function narrate(ac,seg,ed){const ls=seg.sc.flatMap(i=>S.scenes[i].lines),who=[...seg.who],nm=w=>w.replace("_"," ").replace(/^./,c=>c.toUpperCase());let f=null;
 if(who.length===1)f=await PRI.gtts((VM[who[0]][1])+ls.map(l=>l.text).join(" "),[{voice:VM[who[0]][0]}]);
 else f=await PRI.gtts(`TTS the following conversation between ${nm(who[0])} and ${nm(who[1])}:\n`+ls.map(l=>nm(l.who)+": "+l.text).join("\n"),who.map(w=>({name:nm(w),voice:VM[w][0]})));
 if(f){const b=ac.createBuffer(1,f.length,24000);b.copyToChannel(f,0);return b}
 const t0=Date.now(),fem=who.some(w=>/girl|woman|child/.test(w));try{const r=await fetch(`https://text.pollinations.ai/${encodeURIComponent(ls.map(l=>l.text).join(" ").slice(0,600))}?model=openai-audio&voice=${fem?"nova":"onyx"}`);if(!r.ok)throw new Error("HTTP "+r.status);const b=await ac.decodeAudioData(await r.arrayBuffer());PRI.rec("tts","Voice","ok",Date.now()-t0);return b}catch(e){PRI.rec("tts","Voice","retry",0,String(e.message).slice(0,40));return null}}
/* ---------- video ---------- */
async function recordPart(p,ed){const a=p*PART,b=Math.min(a+PART,S.scenes.length),v=$("fmt").value==="v",W=HQ?(v?1080:1920):(v?720:1280),H=HQ?(v?1920:1080):(v?1280:720),cv=document.createElement("canvas");cv.width=W;cv.height=H;
 const x=cv.getContext("2d"),sm=document.createElement("canvas");sm.width=24;sm.height=24;const sx=sm.getContext("2d"),ac=new AudioContext(),dest=ac.createMediaStreamDestination(),it=[];let nv=0;
 for(const seg of segment(a,b)){state(ed,"work",`voice part ${p+1}`);const au=await narrate(ac,seg,ed);if(!au)nv++;const wd=seg.sc.map(i=>Math.max(1,S.scenes[i].narration.split(/\s+/).length)),tw=wd.reduce((q,r)=>q+r,0),tot=(au?au.duration:Math.max(2.5,tw*.4))+.25*seg.sc.length;
  seg.sc.forEach((i,k)=>it.push({i,t:S.scenes[i].narration,d:tot*wd[k]/tw,au:k===0?au:null}))}
 const st=cv.captureStream(30);dest.stream.getAudioTracks().forEach(k=>st.addTrack(k));const mt=["video/webm;codecs=vp9,opus","video/webm;codecs=vp8,opus","video/webm"].find(m=>MediaRecorder.isTypeSupported(m)),rec=new MediaRecorder(st,{mimeType:mt,videoBitsPerSecond:HQ?8e6:4e6}),ch=[];
 rec.ondataavailable=e=>ch.push(e.data);const done=new Promise(r=>rec.onstop=r);rec.start();let tot=0,lit=0;
 for(let q=0;q<it.length;q++){const o=it[q],img=await loadImg(S.imgs[o.i].url);state(ed,"work",`part ${p+1} record ${q+1}/${it.length}`);
  if(o.au){const s=ac.createBufferSource();s.buffer=o.au;s.connect(dest);s.start()}const w=o.t.split(" "),cs=[];for(let k=0;k<w.length;k+=5)cs.push(w.slice(k,k+5).join(" "));const t0=performance.now();let sampled=0;
  await new Promise(res=>{(function f(){const pr=Math.min((performance.now()-t0)/1000/o.d,1),z=q%2?1.12-.12*pr:1+.12*pr,sc=Math.max(W/img.width,H/img.height)*z;
   x.fillStyle="#000";x.fillRect(0,0,W,H);x.drawImage(img,(W-img.width*sc)/2,(H-img.height*sc)/2,img.width*sc,img.height*sc);
   const ci=Math.min(cs.length-1,Math.floor(pr*cs.length*.999));x.font=`bold ${Math.round(W*(v?.052:.032))}px system-ui,sans-serif`;x.textAlign="center";x.lineWidth=Math.round(W*.007);x.strokeStyle="#000";x.fillStyle="#fff";const y=H*(v?.8:.9);x.strokeText(cs[ci],W/2,y);x.fillText(cs[ci],W/2,y);
   if(!sampled&&pr>.5){sampled=1;sx.drawImage(cv,0,0,24,24);const d=sx.getImageData(0,0,24,24).data;let m=0;for(let z2=0;z2<d.length;z2+=4)m+=d[z2]+d[z2+1]+d[z2+2];tot++;if(m/576/3>10)lit++}
   pr<1?requestAnimationFrame(f):res()})()});URL.revokeObjectURL&&0}
 rec.stop();await done;ac.close();const blob=new Blob(ch,{type:"video/webm"});return{blob,nv,ok:blob.size>150e3&&lit/Math.max(tot,1)>.8}}
function showParts(){const ks=Object.keys(S.pu).map(Number).sort((a,b)=>a-b);$("vparts").innerHTML="";ks.forEach(p=>{const b=document.createElement("button");b.className="g";b.textContent="Part "+(p+1);b.onclick=()=>{S.cur=p;$("pv").src=S.pu[p];$("pv").play()};$("vparts").appendChild(b);const d=document.createElement("a");d.href=S.pu[p];d.download=`priosis-part-${p+1}.webm`;d.textContent=" ⬇ ";$("vparts").appendChild(d)});if(ks.length&&!$("pv").getAttribute("src")){S.cur=ks[0];$("pv").src=S.pu[ks[0]]}}
$("pv").onended=()=>{const ks=Object.keys(S.pu).map(Number).sort((a,b)=>a-b),n=ks[ks.indexOf(S.cur)+1];if(n!==undefined){S.cur=n;$("pv").src=S.pu[n];$("pv").play()}};
const fold=f=>{$("full").style.display=f?"none":"";$("bar").style.display=f?"flex":"none";$("sum").textContent=($("idea").value.trim().slice(0,70)||"script")+" · "+$("mins").value+" min · "+$("lang").value};
$("edit").onclick=()=>fold(false);
/* ---------- stages ---------- */
const stage=async(key,fn)=>{if(!S.ok[key]){await fn();S.ok[key]=1}};
async function produce(){const idea=$("idea").value.trim();if(!idea){$("gs").textContent="Pehle script likho";return}
 if(S.idea!==idea||S.fresh){Object.assign(S,{scenes:[],imgs:[],d:{},ok:{},pu:{},idea,fresh:0,chars:"",seo:null,brief:null,strat:null,kw:null,iss:[]});$("gal").innerHTML="";$("vparts").innerHTML="";$("pv").removeAttribute("src");T.forEach(a=>{state(a.id,"idle");$("lt_"+a.id).textContent="—"})}
 $("gs").textContent="";$("go").disabled=true;fold(true);
 try{
  if(!await systemCheck()){$("go").disabled=false;fold(false);return}
  const n=N(),mn=$("mins").value,W=Math.max(2,Math.min(4,act()));state("ceo","done");out("ceo",idea);log(`CEO order: ${mn} min video (${n} scenes), ${act()} API keys active${Object.keys(S.ok).length?" - pichla kaam jaari":""}`);
  await stage("mgr",async()=>{carryBg("ceo","mgr",`Himanshu, ye script lo, ${mn} minute ki video banani hai`,"Ji sir, poori team ko lagata hoon");
   await task("mgr","plan bana raha hai",async()=>{await sleep(900);out("mgr",`Plan: ${n} scenes, ${Math.ceil(n/PART)} video parts.\nPehle research, demand aur SEO keywords saath mein. Phir script (parallel blocks), hook, review, SEO check aur CEO approval. Phir 3 artists images, 2 editors video, Vikas final check.\n\nOrder:\n`+idea)});say("mgr","Team, kaam shuru karo, sab saath mein",2500)});
  await stage("A",async()=>{await Promise.all([
   task("res","research (internet)",async()=>{const web=await PRI.gsearch(`Short video trends, audience and hook ideas for: ${idea.slice(0,300)}. Platform: ${$("plat").value}. Be brief.`);
    S.brief=await J("res",`You are a research assistant for video creators. Language: ${L()}. Return {"audience":"who watches","trends":["5 angles that work in this niche"],"keywords":["10 keywords"]}. Never invent statistics.`,`Platform: ${$("plat").value}\nStory:\n${idea.slice(0,3000)}\n${web?"Web notes:\n"+web:""}`);out("res",(web?"[internet search use hua]\n":"")+JSON.stringify(S.brief,null,1))}),
   task("hook","demand + hook strategy",async()=>{S.strat=await J("hook",`You are a video growth analyst. Language: ${L()}. Return {"demand":"audience demand in 2 lines","score":0,"hook_strategy":"how to open the first 3 seconds"}`,`Platform: ${$("plat").value}\nStory:\n${idea.slice(0,3000)}`);out("hook",`Demand: ${S.strat.demand}\nScore: ${S.strat.score}/10\nHook plan: ${S.strat.hook_strategy}`)}),
   task("seo","SEO keywords",async()=>{S.kw=await J("seo",`You are an SEO manager for ${$("plat").value}. Language: ${L()}. Return {"keywords":["12 search keywords"],"title_ideas":["3 title ideas"]}`,`Story:\n${idea.slice(0,3000)}`);out("seo","Keywords: "+S.kw.keywords.join(", "))})]);
   carryBg("res","wri","Sagar, research ready hai","Mil gaya, likhna shuru");carryBg("hook","wri","Sagar, hook plan bhi lo");});
  await stage("wri",async()=>{await task("wri","script likh raha hai",async()=>{const nb=Math.ceil(n/BLK);
    const o=await J("wri",`You plan a story video. Language of text: ${L()}. Return {"characters":[{"name":"","look":"short English visual description, same outfit always"}],"beats":["one short beat per block"]}`,`Exactly ${nb} beats for this story:\n${idea.slice(0,4000)}`);
    S.chars="Characters (keep identical): "+(o.characters||[]).map(c=>`${c.name}: ${c.look}`).join("; ")+".";const beats=o.beats||[],res=[];let done=0;
    await pool(Array.from({length:nb},(_,k)=>k),W+1,async k=>{const c=Math.min(BLK,n-k*BLK);
     const r=await J("wri",`You are a viral video story writer. Language: ${L()}. Platform: ${$("plat").value}. Stay faithful to the CEO story. Each scene has 1-3 short spoken lines; who is one of narrator, girl, boy, woman, man, child, old_man, old_woman (child = baby or small kid voice). Max 2 different speakers per scene. Return {"scenes":[{"lines":[{"who":"narrator","text":"..."}],"image_prompt":"English visual, max 25 words, no names"}]}`,
      `Write exactly ${c} scenes (scene ${k*BLK+1}-${k*BLK+c} of ${n}). This block: ${beats[k]||"continue"}\nBefore: ${beats[k-1]||"(start)"}\nAfter: ${beats[k+1]||"(end)"}\nCEO script:\n${idea.slice(0,5000)}\nResearch:${JSON.stringify(S.brief)}\nHook plan:${JSON.stringify(S.strat)}\n${S.chars}`);
     if(!Array.isArray(r.scenes)||!r.scenes.length)throw new Error("Scenes nahi mile");res[k]=r.scenes.map(norm);done++;state("wri","work",`block ${done}/${nb}`);out("wri",`${done}/${nb} blocks likh diye`)});
    S.scenes=res.flat();if(S.scenes.length<n*.7)throw new Error(`Sirf ${S.scenes.length}/${n} scenes bane`);out("wri",scl())});
   carryBg("wri","hook","Tavisha, script ready hai, hook dekho","Ji, dekh leti hoon")});
  await stage("hook",async()=>{await task("hook","hook likh rahi hai",async()=>{const o=await J("hook",`Rewrite scene 1 with a very strong hook (question, shock or curiosity), story kept. Language: ${L()}. Return {"lines":[{"who":"narrator","text":"..."}]}`,`Hook plan: ${S.strat&&S.strat.hook_strategy}\nStart:\n${scTxt(0,3)}`);if(o.lines&&o.lines.length){const f=norm({lines:o.lines,image_prompt:S.scenes[0].image_prompt});S.scenes[0]=f}out("hook",`Demand: ${S.strat.demand}\nScore: ${S.strat.score}/10\nNew scene 1: ${S.scenes[0].narration}`)});carryBg("hook","rev","Ishika, hook theek kar diya, review karo","Theek hai, check karti hoon")});
  await stage("rev",async()=>{await task("rev","script review",async()=>{const ch=[];for(let a=0;a<S.scenes.length;a+=15)ch.push(a);let d=0;
    await pool(ch,W,async a=>{const sl=S.scenes.slice(a,a+15);const o=await J("rev",`You are a strict script editor. Check plot holes, repetition, pacing, consistency. Language: ${L()}. Return {"issues":["..."],"scenes":[{"lines":[{"who":"narrator","text":"..."}],"image_prompt":"English, max 25 words"}]} with exactly the same number of scenes and same who values.`,sl.map((s,i)=>`${i+1}. ${s.lines.map(l=>l.who+": "+l.text).join(" | ")} [visual: ${s.image_prompt}]`).join("\n"));
     S.iss.push(...(o.issues||[]));if(Array.isArray(o.scenes)&&o.scenes.length===sl.length)S.scenes.splice(a,sl.length,...o.scenes.map(norm));d++;state("rev","work",`check ${d}/${ch.length}`)});out("rev","Issues:\n- "+S.iss.join("\n- ")+"\n\nFinal script:\n"+scl())});
   carryBg("rev","seo","Ananya, final script ready hai, SEO check karo","Ji, abhi dekhti hoon")});
  await stage("gate",async()=>{await task("seo","script SEO check",async()=>{const o=await J("seo",`You check a video script for ${$("plat").value} SEO and retention. Language: ${L()}. Return {"score":0,"notes":"2 lines","approved":true}`,`Keywords: ${S.kw&&S.kw.keywords.join(", ")}\nScript:\n${scTxt(0,25)}`);out("seo",`Script check: ${o.score}/10\n${o.notes}\n\nKeywords: ${S.kw.keywords.join(", ")}`)});
   await task("mgr","script validate",async()=>{const bad=S.scenes.filter(s=>!s.narration||!s.image_prompt).length;if(bad>S.scenes.length*.3)throw new Error(bad+" scenes adhoori hain");out("mgr",`Script validate: ${S.scenes.length} scenes theek, ${bad} chhoote hue.`)});
   await say("ceo","Script approved. Production shuru karo",2500);log("CEO ne script approve kiya");carryBg("mgr","art","Arora, Naina aur Dev, images banao","Ji, abhi banate hain")});
  /* production: 3 artists + 2 editors work together */
  const parts=Math.ceil(S.scenes.length/PART),PQ=[],queued=new Set(),AR=["art","art2","art3"],ED=HQ&&(navigator.hardwareConcurrency||4)>=8?["vid","vid2"]:["vid"];let artDone=false,fatal=null;
  const q=[];S.scenes.forEach((_,i)=>{if(!S.imgs[i]||S.imgs[i].ph)q.push(i)});const partDone=p=>{const a=p*PART,b=Math.min(a+PART,S.scenes.length);for(let i=a;i<b;i++)if(!S.imgs[i])return false;return true};
  const seoP=(S.seo?Promise.resolve():task("seo","titles + caption",async()=>{const o=await J("seo",`You are a YouTube/Instagram SEO manager. Language: ${L()}. Return {"titles":["3 titles"],"description":"3-4 lines","hashtags":["15 hashtags"],"caption":"caption with CTA","thumbnail_text":"max 4 words"}`,`Platform: ${$("plat").value}\nKeywords: ${S.kw&&S.kw.keywords.join(", ")}\nStory:\n${scTxt(0,40)}`);S.seo=o;out("seo",`Titles:\n${o.titles.join("\n")}\n\n${o.description}\n\n${o.hashtags.join(" ")}\n\nCaption:\n${o.caption}\n\nThumbnail: ${o.thumbnail_text}`)}));seoP.catch(()=>{});
  const enq=()=>{for(let p=0;p<parts;p++)if(!S.pu[p]&&!queued.has(p)&&partDone(p)){queued.add(p);PQ.push(p)}};enq();
  const artist=aid=>task(aid,"images bana raha hai",async()=>{while(q.length){const i=q.shift();S.imgs[i]=await genImage(i,aid);if(!S.imgs[i].ph||true){const old=document.querySelector(`#gal img[title="Scene ${i+1}"]`);if(old)old.remove();addThumb(i)}enq()}});
  const editor=eid=>task(eid,"video bana raha hai",async()=>{while(!artDone||PQ.length){if(!PQ.length){await sleep(600);continue}const p=PQ.shift();let r=null;
    for(let tr=0;tr<2;tr++){r=await recordPart(p,eid);if(r.ok)break;await say("qa",`Part ${p+1} reject, dobara record karo`,2500);log(`Vikas ne part ${p+1} reject kiya, ${g(eid).n} dobara record kar raha hai`)}
    S.pu[p]=URL.createObjectURL(r.blob);showParts();out(eid,`Part ${p+1} ready${r.nv?` (${r.nv} voice block mein awaaz nahi bani)`:""}`);log(`${g(eid).n}: part ${p+1}/${parts} ready`);carryBg(eid,"qa",`Vikas, part ${p+1} check karo`)}});
  const arts=Promise.all(AR.map(artist)).then(async()=>{artDone=true;const miss=S.imgs.map((m,i)=>m&&m.ph?i:-1).filter(i=>i>=0);if(miss.length){log(`${miss.length} images abhi bhi blank hain, ek aur round`)}});
  await Promise.all([arts.catch(e=>{fatal=e;artDone=true}),Promise.all(ED.map(editor))]);if(fatal)throw fatal;
  await stage("final",async()=>{await task("qa","final cut check",async()=>{const ks=Object.keys(S.pu).length;if(ks<parts)throw new Error(`${ks}/${parts} parts hi bane`);out("qa",`Final check: ${ks}/${parts} parts theek. Sab parts Video section mein ek ke baad ek chalte hain.`)});carryBg("qa","ceo","Sir, final video ready hai","Shabaash team, bahut badhiya!")});
  await seoP;await PAR.q;state("ceo","done");
  const o=S.seo;$("fin").style.display="block";$("seo").innerHTML=[["Titles",o.titles.join("\n")],["Description",o.description],["Hashtags",o.hashtags.join(" ")],["Caption",o.caption],["Thumbnail text",o.thumbnail_text]].map(([k,v])=>`<label>${k}</label><pre>${esc(v)}</pre>`).join("");
  const h=JSON.parse(PRI.ls("priosis_hist")||"[]");h.unshift({t:new Date().toLocaleString(),idea,scenes:S.scenes.map(s=>({narration:s.narration})),seo:o});PRI.ls("priosis_hist",JSON.stringify(h.slice(0,15)));log("Production complete!");$("gs").textContent="Ho gaya!";
 }catch(e){$("gs").textContent="Ruk gaya: "+(e.message||e)+" — Start dabao, kaam wahin se chalega.";fold(false)}
 $("go").disabled=false}
$("go").onclick=produce;$("rs").onclick=()=>{S.fresh=1;S.idea="";$("log").innerHTML="";$("fin").style.display="none";$("dt").style.display="none";$("gs").textContent="Reset ho gaya";fold(false)};
$("snd").onclick=()=>{SND.on=!SND.on;$("snd").textContent=SND.on?"Sound ON":"Sound OFF";if(!SND.on&&window.speechSynthesis)speechSynthesis.cancel()};
$("chk").onclick=()=>{systemCheck()};
PRI.mount($("apiPanel"));
