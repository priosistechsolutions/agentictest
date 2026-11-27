const $=id=>document.getElementById(id),sleep=ms=>new Promise(r=>setTimeout(r,ms)),esc=t=>String(t).replace(/[&<>]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;"}[c]));
const srt=a=>[...a].sort((x,y)=>y.localeCompare(x,undefined,{numeric:true})),BAD=/whisper|guard|tts|orpheus|playai|compound|safeguard|embed|moderation|vision|image|audio|ocr|transcribe/i;
const PRI={ls(k,v){try{if(v===undefined)return localStorage.getItem(k)||"";localStorage.setItem(k,v)}catch(e){return""}}};
const gp=pref=>ids=>{const ok=ids.filter(i=>!BAD.test(i));return [...pref.filter(m=>ids.includes(m)),...srt(ok.filter(i=>!pref.includes(i)))]};
PRI.P=[
{id:"gem",n:"Gemini",pre:"G",slots:4,c:"#4f8cf7",base:"https://generativelanguage.googleapis.com/v1beta/openai",w:3,rpm:10,rpd:150,cc:2,iv:2500,json:1,link:"https://aistudio.google.com/apikey",dm:["gemini-flash-latest"],
 pick:ids=>{const g=ids.filter(i=>/^gemini-/.test(i)&&!/tts|image|live|embed|audio|robot|aqa|imagen|veo|computer|pro/i.test(i));return [...g.filter(i=>i==="gemini-flash-latest"),...srt(g.filter(i=>/flash/.test(i)&&!/lite/.test(i))),...srt(g.filter(i=>/flash-lite/.test(i)))]}},
{id:"groq",n:"Groq",pre:"Gr",slots:4,c:"#ee7a3c",base:"https://api.groq.com/openai/v1",w:3,rpm:30,rpd:1000,cc:3,iv:1500,json:1,link:"https://console.groq.com/keys",dm:["openai/gpt-oss-120b","openai/gpt-oss-20b"],pick:gp(["openai/gpt-oss-120b","openai/gpt-oss-20b"])},
{id:"or",n:"OpenRouter",pre:"O",slots:4,c:"#8b6fd6",base:"https://openrouter.ai/api/v1",w:1,rpm:18,rpd:50,cc:1,iv:3200,link:"https://openrouter.ai/keys",dm:["openrouter/free"],pick:ids=>["openrouter/free",...srt(ids.filter(i=>/:free$/.test(i)&&!BAD.test(i)))]},
{id:"cer",n:"Cerebras",pre:"C",slots:2,c:"#d4527a",base:"https://api.cerebras.ai/v1",w:2,rpm:5,rpd:100,cc:1,iv:12000,json:1,link:"https://cloud.cerebras.ai",dm:["gpt-oss-120b"],pick:gp(["gpt-oss-120b"])},
{id:"mis",n:"Mistral",pre:"M",slots:2,c:"#d9a21f",base:"https://api.mistral.ai/v1",w:1.5,rpm:30,rpd:300,cc:2,iv:2500,json:1,link:"https://console.mistral.ai/api-keys",dm:["mistral-small-latest"],pick:gp(["mistral-small-latest"])},
{id:"poll",n:"Pollinations",pre:"Pl",slots:1,nokey:1,c:"#a8872a",url:"https://text.pollinations.ai/openai",w:.3,rpm:3,rpd:80,cc:1,iv:20000,dm:["openai"],pick:()=>[]}];
PRI.M=[{id:"img",n:"Images",c:"#d86a8f"},{id:"tts",n:"Voice",c:"#2aa5b5"}];
PRI.K=[];PRI.P.forEach(p=>{for(let i=1;i<=p.slots;i++)PRI.K.push({id:p.pre+(p.slots>1?i:""),p,i})});PRI.kp={};PRI.K.forEach(k=>PRI.kp[k.id]=k.p);PRI.M.forEach(m=>PRI.kp[m.id]=m);
PRI.C=JSON.parse(PRI.ls("priosis_api")||"{}");[["gem","G1"],["groq","Gr1"],["or","O1"],["cer","C1"],["mis","M1"]].forEach(([a,b])=>{if(PRI.C[a]&&PRI.C[a].key&&!PRI.C[b])PRI.C[b]=PRI.C[a]});
PRI.S={};PRI.ev=[];PRI.warns=[];PRI.T={ok:0,fail:0};PRI.MD={};PRI.D=JSON.parse(PRI.ls("priosis_day")||"{}");
PRI.today=()=>new Date().toISOString().slice(0,10);
PRI.cfg=k=>PRI.C[k.id]||(PRI.C[k.id]={on:!!k.p.nokey,key:""});
PRI.save=()=>PRI.ls("priosis_api",JSON.stringify(PRI.C));
PRI.st=id=>PRI.S[id]||(PRI.S[id]={calls:0,ok:0,fail:0,retry:0,ms:0,err:"",note:"",cool:0,next:0,inflight:0,bad:0,hist:[],mc:{}});
PRI.usable=k=>{const c=PRI.cfg(k);return !!c.on&&(!!k.p.nokey||!!c.key)};
PRI.cnt=k=>{const d=PRI.D[k.id];if(!d||d.d!==PRI.today())PRI.D[k.id]={d:PRI.today(),n:0};PRI.D[k.id].n++;PRI.ls("priosis_day",JSON.stringify(PRI.D))};
PRI.u=k=>{const s=PRI.st(k.id),now=Date.now();s.hist=s.hist.filter(t=>t>now-60000);const d=PRI.D[k.id];return Math.max(s.hist.length/k.p.rpm,(d&&d.d===PRI.today()?d.n:0)/k.p.rpd)};
PRI.cap=k=>Math.max(0,1-PRI.u(k));
PRI.avail=(k,now)=>{const s=PRI.st(k.id);return PRI.usable(k)&&!s.bad&&s.cool<=now&&s.next<=now&&s.inflight<k.p.cc&&PRI.u(k)<.9};
PRI.mode=k=>{const s=PRI.st(k.id),now=Date.now();if(!PRI.usable(k))return"off";if(s.bad)return"bad";if(s.cool>now||PRI.u(k)>=.9)return"cool";if(s.inflight>0)return"work";return"rest"};
PRI.rec=(id,who,kind,ms,err)=>{const s=PRI.st(id);s.calls++;if(kind==="ok"){s.ok++;s.ms+=ms;s.err="";s.note=""}else if(kind==="fail"){s.fail++;s.err=err||""}else{s.retry++;s.note=err||""}
 PRI.ev.push({ts:Date.now(),id,kind});if(PRI.ev.length>900)PRI.ev.splice(0,300);PRI.upd&&PRI.upd()};
PRI.warn=m=>{if(PRI.warns.includes(m))return;PRI.warns.push(m);if(PRI.warns.length>4)PRI.warns.shift();PRI.onwarn&&PRI.onwarn(m);PRI.upd&&PRI.upd()};
PRI.url=p=>p.url||p.base+"/chat/completions";
PRI.mods=async k=>{const p=k.p;if(PRI.MD[p.id])return PRI.MD[p.id];let ids=[];
 try{if(p.base){const c=PRI.cfg(k),r=await fetch(p.base+"/models",{headers:c.key?{Authorization:"Bearer "+c.key}:{}});if(r.ok){const j=await r.json();ids=(j.data||j.models||[]).map(x=>String(x.id||x.name).replace(/^models\//,""))}}}catch(e){}
 return PRI.MD[p.id]=[...new Set([...(ids.length?p.pick(ids):[]).slice(0,4),...p.dm])]};
PRI.midnight=()=>{const d=new Date();d.setHours(24,0,5,0);return d.getTime()};
PRI.delay=e=>{if(e.ra)return e.ra*1000;const m=/retry(?:Delay)?\D{0,12}(\d+(?:\.\d+)?)\s*s/i.exec(e.message);return m?Math.ceil(m[1]*1000)+500:30000};
PRI.callP=async(k,who,sys,user,o={})=>{const p=k.p,s=PRI.st(k.id),c=PRI.cfg(k),t0=Date.now(),ms=await PRI.mods(k),now0=Date.now(),m=ms.find(x=>(s.mc[x]||0)<=now0);
 if(!m){s.cool=Math.min(...ms.map(x=>s.mc[x]||0));throw Object.assign(new Error("saare models cooldown par"),{code:429,quiet:1})}
 const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),o.timeout||90000);
 try{const h={"Content-Type":"application/json"};if(c.key)h.Authorization="Bearer "+c.key;
  const body={model:m,messages:[{role:"system",content:sys},{role:"user",content:user}]};if(o.json&&p.json)body.response_format={type:"json_object"};
  const go=()=>fetch(PRI.url(p),{method:"POST",headers:h,body:JSON.stringify(body),signal:ctl.signal});let r=await go();
  if((r.status===400||r.status===422)&&body.response_format){delete body.response_format;r=await go()}
  if(!r.ok){const e=new Error("HTTP "+r.status+" "+(await r.text()).slice(0,160));e.code=r.status;e.ra=+r.headers.get("retry-after")||0;throw e}
  const j=await r.json(),t=j.choices&&j.choices[0]&&j.choices[0].message&&j.choices[0].message.content;if(!t)throw Object.assign(new Error("Khaali jawab"),{code:204});
  PRI.rec(k.id,who,"ok",Date.now()-t0);return t}
 catch(e){const code=e.code,now=Date.now();if(e.quiet)throw e;
  if(e.name==="AbortError"){s.cool=now+6000;PRI.rec(k.id,who,"retry",0,"slow tha, dobara try");throw e}
  if(code===401||code===403){s.bad=1;s.cool=now+600000;PRI.rec(k.id,who,"fail",0,"key galat/permission ("+code+")");PRI.warn(k.id+" ("+p.n+"): key galat ya permission nahi ("+code+"). Nayi key lo.");throw e}
  if(code===404||(code===400&&/model/i.test(e.message))){s.mc[m]=now+3600000;PRI.rec(k.id,who,"retry",0,m+" nahi mila, model badal raha hai");if(ms.every(x=>(s.mc[x]||0)>now)){s.bad=1;PRI.warn(k.id+": koi model nahi chala")}throw e}
  if(code===402||code===429){const daily=/per.?day|daily/i.test(e.message),w=daily?PRI.midnight()-now:Math.max(PRI.delay(e),12000);s.mc[m]=now+w;
   if(ms.every(x=>(s.mc[x]||0)>now))s.cool=Math.min(...ms.map(x=>s.mc[x]));PRI.rec(k.id,who,"retry",0,(daily?"daily limit":"limit")+", "+Math.round(Math.min(w,3600000)/1000)+"s")
   ;throw e}
  s.cool=now+8000;PRI.rec(k.id,who,"retry",0,String(e.message).slice(0,60));throw e}
 finally{clearTimeout(to);}};
PRI.pick=async()=>{for(let n=0;;n++){const all=PRI.K.filter(PRI.usable);if(!all.length)throw new Error("Koi API key ON nahi hai. Right panel mein key daalo.");
 if(all.every(k=>PRI.st(k.id).bad))throw new Error("Saari keys galat/permission-less hain. Nayi key daalo.");
 const now=Date.now(),av=all.filter(k=>PRI.avail(k,now));
 if(av.length){av.sort((a,b)=>(PRI.cap(b)+.02*b.p.w)-(PRI.cap(a)+.02*a.p.w)+(Math.random()-.5)*.03);const k=av[0],s=PRI.st(k.id);s.inflight++;s.next=now+k.p.iv;s.hist.push(now);PRI.cnt(k);return k}
 if(all.every(k=>PRI.st(k.id).cool>now+900000))throw new Error("Saari APIs ki daily limit khatam. Kal dobara try karo ya nayi key jodo.");await sleep(500+Math.random()*400)}};
PRI.chat=async(who,sys,user,o={})=>{const t0=Date.now();let last="";
 for(let att=0;att<24;att++){if(Date.now()-t0>25*60000)break;const k=await PRI.pick(),s=PRI.st(k.id);
  try{const r=await PRI.callP(k,who,sys,user,o);s.inflight--;PRI.T.ok++;return r}catch(e){s.inflight--;last=e.message||""}}
 PRI.T.fail++;throw new Error("Saari APIs abhi busy/limit par hain. Thodi der baad Start dabao, kaam wahin se chalega. ("+String(last).slice(0,60)+")")};
PRI.parse=t=>{t=String(t).replace(/```json|```/g,"");const a=t.indexOf("{"),b=t.lastIndexOf("}");if(a<0)throw new Error("no json");const s=t.slice(a,b+1),f=s.replace(/[\u201c\u201d]/g,"'").replace(/,\s*([}\]])/g,"$1");
 for(const x of[s,f,f.replace(/\n/g," ")]){try{return JSON.parse(x)}catch(e){}}throw new Error("JSON galat")};
PRI.json=async(who,sys,user)=>{let note="";for(let i=0;i<3;i++){const t=await PRI.chat(who,sys+" Reply with ONLY one valid JSON object. Never use double quotes inside text values, use single quotes. No markdown."+note,user,{json:1});
 try{return PRI.parse(t)}catch(e){note=" IMPORTANT: your previous reply was invalid JSON. Return strictly valid JSON."}}throw new Error("AI se sahi JSON nahi mila (3 try)")};
PRI.ping=async k=>{const s=PRI.st(k.id);s.mc={};s.cool=0;s.bad=0;delete PRI.MD[k.p.id];
 for(let i=0;i<3;i++){try{const ms=await PRI.mods(k),t0=Date.now();s.inflight++;try{await PRI.callP(k,"Check","Reply with the single word OK","ping",{timeout:30000})}finally{s.inflight--}return{ok:true,ms:Date.now()-t0,model:ms.find(x=>(s.mc[x]||0)<=Date.now())||ms[0]}}
  catch(e){if(e.code===429||e.code===402)return{ok:true,limit:true,err:"limit lagi hai, key sahi hai"};if(e.code===401||e.code===403)return{ok:false,err:"key galat ya permission nahi"};if(i===2)return{ok:false,err:e.name==="AbortError"?"bahut slow":/fetch/i.test(e.message)?"browser ne roka (CORS) ya internet nahi":String(e.message).slice(0,80)}}}return{ok:false,err:"fail"}};
PRI.gk=()=>{const c=PRI.K.filter(k=>k.p.id==="gem"&&PRI.usable(k)&&!PRI.st(k.id).bad);if(!c.length)return null;c.sort((a,b)=>PRI.u(a)-PRI.u(b));return c[0]};
PRI.ttsModel=async()=>{const S=PRI.st("tts");if(S.model)return S.model;let m="gemini-2.5-flash-preview-tts";const k=PRI.gk();
 try{const r=await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=200",{headers:{"x-goog-api-key":PRI.cfg(k).key}});if(r.ok){const j=await r.json(),l=(j.models||[]).filter(x=>/tts/i.test(x.name)&&(x.supportedGenerationMethods||[]).includes("generateContent")).map(x=>x.name.replace(/^models\//,""));m=l.find(x=>/flash/.test(x)&&!/lite/.test(x))||l[0]||m}}catch(e){}S.model=m;return m};
PRI.gtts=async(text,spk)=>{const k=PRI.gk(),S=PRI.st("tts");if(!k||S.cool>Date.now())return null;const t0=Date.now();
 try{const m=await PRI.ttsModel(),sc=spk.length>1?{multiSpeakerVoiceConfig:{speakerVoiceConfigs:spk.map(s=>({speaker:s.name,voiceConfig:{prebuiltVoiceConfig:{voiceName:s.voice}}}))}}:{voiceConfig:{prebuiltVoiceConfig:{voiceName:spk[0].voice}}};
  PRI.st(k.id).hist.push(Date.now());const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${m}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":PRI.cfg(k).key},body:JSON.stringify({contents:[{parts:[{text}]}],generationConfig:{responseModalities:["AUDIO"],speechConfig:sc}})});
  if(!r.ok){if(r.status===429)S.cool=Date.now()+45000;throw new Error("HTTP "+r.status)}
  const j=await r.json(),d=j.candidates[0].content.parts.find(x=>x.inlineData).inlineData.data,bin=atob(d),n=bin.length>>1,f=new Float32Array(n);
  for(let i=0;i<n;i++){let v=bin.charCodeAt(2*i)|(bin.charCodeAt(2*i+1)<<8);if(v>32767)v-=65536;f[i]=v/32768}PRI.rec("tts","Voice","ok",Date.now()-t0);return f}
 catch(e){PRI.rec("tts","Voice","retry",0,e.message);return null}};
PRI.gsearch=async q=>{const k=PRI.gk();if(!k)return"";try{const ms=await PRI.mods(k),r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${ms[0]}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":PRI.cfg(k).key},body:JSON.stringify({contents:[{parts:[{text:q}]}],tools:[{google_search:{}}]})});
 if(!r.ok)return"";const j=await r.json();return(j.candidates[0].content.parts.map(x=>x.text||"").join(" ")).slice(0,1500)}catch(e){return""}};
/* ---------- dashboard ---------- */
PRI.mount=el=>{
 el.innerHTML=`<h3>API Dashboard</h3><div id="warn"></div><div class="chips"><div>Calls<b id="c1">0</b></div><div>Task success<b id="c2">-</b></div><div>Retries<b id="c4">0</b></div><div>Active keys<b id="c3">0</b></div></div><canvas id="gr"></canvas>`+
 PRI.P.filter(p=>!p.nokey).map((p,pi)=>`<details class="pv" ${pi<2?"open":""}><summary><span class="dt" style="background:${p.c}"></span><b>${p.n}</b><span class="sm mut" id="ps_${p.id}"></span></summary>`+
  PRI.K.filter(k=>k.p===p).map(k=>`<div class="kr"><span class="kid" style="background:${p.c}">${k.id}</span><input type="password" id="k_${k.id}" autocomplete="off" placeholder="${p.n} API ${k.i} key" value="${PRI.cfg(k).key}"><label class="sw"><input type="checkbox" id="on_${k.id}" ${PRI.cfg(k).on?"checked":""}><i></i></label></div><div class="ub"><i id="ub_${k.id}"></i></div><div class="ks" id="ks_${k.id}"></div>`).join("")+`</details>`).join("")+
 `<div class="ar"><span class="dt" style="background:#a8872a"></span><b>Pollinations</b><span class="as" id="ks_Pl" style="padding:0"></span></div>`+PRI.M.map(m=>`<div class="ar"><span class="dt" style="background:${m.c}"></span><b>${m.n}</b><span class="as" id="ks_${m.id}" style="padding:0"></span></div>`).join("")+
 `<div class="sm mut" style="margin-top:6px">Free key: `+PRI.P.filter(p=>p.link).map(p=>`<a target="_blank" rel="noopener" href="${p.link}">${p.n}</a>`).join(" · ")+` · <a href="#" id="kdel">saari keys delete</a></div>`;
 PRI.K.forEach(k=>{const c=PRI.cfg(k),i=$("k_"+k.id);if(i)i.oninput=()=>{c.key=i.value.trim();const s=PRI.st(k.id);s.bad=0;s.cool=0;s.mc={};delete PRI.MD[k.p.id];if(c.key&&!c.on){c.on=1;$("on_"+k.id).checked=1}PRI.save();PRI.upd()};const o=$("on_"+k.id);if(o)o.onchange=()=>{c.on=o.checked;PRI.save();PRI.upd()}});
 $("kdel").onclick=e=>{e.preventDefault();if(confirm("Saari API keys is browser se delete karni hain?")){PRI.C={};PRI.save();location.reload()}};PRI.upd();setInterval(PRI.upd,700);PRI.loop()};
PRI.tween=(id,v,suf="")=>{const e=$(id);if(!e)return;const cur=parseFloat(e.dataset.v||0),nv=typeof v==="number"?v:NaN;if(isNaN(nv)){e.textContent=v;return}if(cur===nv)return;e.dataset.v=nv;const t0=performance.now();(function f(t){const p=Math.min((t-t0)/500,1),x=cur+(nv-cur)*(1-Math.pow(1-p,3));e.textContent=Math.round(x)+suf;if(p<1)requestAnimationFrame(f)})(t0)};
PRI.upd=()=>{if(!$("c1"))return;let n=0,rt=0;const now=Date.now();
 [...PRI.K,...PRI.M].forEach(k=>{const s=PRI.st(k.id);n+=s.calls;rt+=s.retry;const e=$("ks_"+k.id);if(!e)return;const avg=s.ok?Math.round(s.ms/s.ok)+"ms":"-";
  if(!k.p){e.textContent=`${s.ok} ok · ${s.retry} retry · ${s.fail} fail`;return}
  if(!PRI.usable(k)&&!k.p.nokey){e.textContent="";const u=$("ub_"+k.id);if(u)u.style.width="0%";return}
  const m=PRI.mode(k),u=$("ub_"+k.id),pc=Math.round(PRI.u(k)*100);if(u){u.style.width=Math.min(100,pc)+"%";u.className=pc>=90?"hot":pc>=60?"mid":""}
  e.innerHTML=({work:"kaam par",rest:"rest",cool:`<span class="am">cooldown ${Math.max(0,Math.ceil((s.cool-now)/1000))||""}s</span>`,bad:`<span class="x">key galat</span>`,off:"off"})[m]+` · ${pc}% use · ${s.ok} ok · ${s.retry} retry${s.fail?` · <span class="x">${s.fail} fail</span>`:""} · ${avg}`+(s.err?` <span class="x">${esc(s.err.slice(0,40))}</span>`:s.note?` <span class="am">${esc(s.note.slice(0,36))}</span>`:"")});
 PRI.P.filter(p=>!p.nokey).forEach(p=>{const ks=PRI.K.filter(k=>k.p===p&&PRI.usable(k)),e=$("ps_"+p.id);if(e)e.textContent=ks.length?` ${ks.length}/${p.slots} keys · ${Math.round(ks.reduce((a,k)=>a+PRI.u(k),0)/ks.length*100)}% use`:` ${p.slots} slots`});
 const tt=PRI.T.ok+PRI.T.fail;PRI.tween("c1",n);PRI.tween("c2",tt?Math.round(PRI.T.ok/tt*100):"-","%");PRI.tween("c3",PRI.K.filter(k=>PRI.usable(k)&&!PRI.st(k.id).bad).length);PRI.tween("c4",rt);
 $("warn").innerHTML=PRI.warns.map(w=>`<div class="wn2">&#9888; ${esc(w)}</div>`).join("")};
PRI.loop=()=>{const c=$("gr");if(!c)return;const d=devicePixelRatio||1,N=36,B=5000,L=[...PRI.P,...PRI.M],disp={};let mx=3,last=0;
 (function f(t){requestAnimationFrame(f);if(t-last<33)return;last=t;const w=c.clientWidth,h=c.clientHeight;if(!w)return;if(c.width!==w*d){c.width=w*d;c.height=h*d}
  const x=c.getContext("2d");x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,w,h);const now=Date.now(),off=(now%B)/B,t0=now-N*B-(now%B);
  const data={};let tot=Array(N+1).fill(0),m2=3;L.forEach(p=>{const a=Array(N+1).fill(0);PRI.ev.forEach(e=>{if(e.kind==="ok"&&e.ts>=t0&&PRI.kp[e.id]===p)a[Math.min(N,Math.floor((e.ts-t0)/B))]++});const dd=disp[p.id]||(disp[p.id]=Array(N+1).fill(0));for(let i=0;i<=N;i++){dd[i]+=(a[i]-dd[i])*.2;tot[i]+=dd[i]}data[p.id]=dd});tot.forEach(v=>m2=Math.max(m2,v));mx+=(m2-mx)*.1;
  const X=i=>6+(i-off)*(w-12)/(N-1),Y=v=>h-8-(h-18)*v/mx;
  x.strokeStyle="rgba(120,100,80,.12)";for(let i=0;i<6;i++){const gx=6+((i*6-off)*(w-12)/(N-1));x.beginPath();x.moveTo(gx,0);x.lineTo(gx,h);x.stroke()}[.33,.66].forEach(f=>{x.beginPath();x.moveTo(0,h*f);x.lineTo(w,h*f);x.stroke()});
  const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,"rgba(215,154,124,.45)");g.addColorStop(1,"rgba(215,154,124,0)");x.beginPath();tot.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.lineTo(X(N),h);x.lineTo(X(0),h);x.fillStyle=g;x.fill();
  L.forEach(p=>{const a=data[p.id];if(!a.some(v=>v>.05))return;x.strokeStyle=p.c;x.lineWidth=1.8;x.shadowColor=p.c;x.shadowBlur=6;x.beginPath();a.forEach((v,i)=>i?x.lineTo(X(i),Y(v)):x.moveTo(X(i),Y(v)));x.stroke();x.shadowBlur=0});
  PRI.ev.forEach(e=>{if(e.kind!=="ok"&&e.ts>=t0){x.fillStyle=e.kind==="fail"?"#cf5d54":"#e0a030";x.beginPath();x.arc(X((e.ts-t0)/B),e.kind==="fail"?7:13,2.4,0,7);x.fill()}});
  const hx=X(N-1+off*0),hy=Y(tot[N-1]);x.fillStyle="#fff";x.strokeStyle="#d79a7c";x.lineWidth=2;x.beginPath();x.arc(w-8,Y(tot[N]),3+Math.sin(t/200)*1,0,7);x.fill();x.stroke()})(0)};
