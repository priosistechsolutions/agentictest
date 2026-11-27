async function systemCheck(){
 const ov=$("ck"),L=$("ckl"),S2=$("cks");ov.style.display="flex";L.innerHTML="";S2.textContent="";$("ckx").style.display="none";
 const row=t=>{const d=document.createElement("div");d.className="ck";d.innerHTML=`<span class="sp">&#9203;</span><b>${esc(t)}</b><small></small>`;L.appendChild(d);
  const set=(i,m)=>{d.querySelector(".sp").textContent=i;d.querySelector("small").textContent=m||""};return{ok:m=>set("\u2705",m),warn:m=>set("\u26a0\ufe0f",m),bad:m=>set("\u274c",m)}};
 const tmo=(u,ms)=>{const c=new AbortController();setTimeout(()=>c.abort(),ms);return fetch(u,{signal:c.signal,cache:"no-store"})};
 let r=row("Internet");try{await fetch("https://generativelanguage.googleapis.com/",{mode:"no-cors",cache:"no-store"});r.ok("connected")}catch(e){r.bad("internet nahi chal raha");S2.textContent="Internet check karo, phir dobara Start dabao.";$("ckx").style.display="";return false}
 const act=PRI.K.filter(PRI.usable);let llm=0;
 if(!act.length){r=row("API keys");r.bad("koi key ON nahi hai");PRI.warn("Koi API key ON nahi hai. Right panel mein key daalo.")}
 await Promise.all(act.map(async k=>{const rw=row(`${k.id} · ${k.p.n}`),x=await PRI.ping(k);if(x.ok){llm++;rw.ok(x.limit?x.err:`${x.model} · ${x.ms}ms`)}else{rw.bad(x.err);PRI.warn(`${k.id} (${k.p.n}): ${x.err}`)}}));
 r=row("Image service");try{const x=await tmo("https://image.pollinations.ai/prompt/test?width=64&height=64&nologo=true",25000);x.ok?r.ok("chal rahi hai"):r.warn("HTTP "+x.status+" (retry hoga)")}catch(e){r.warn("slow/band hai, retry hoga")}
 r=row("Narration voice");if(PRI.gk()){try{r.ok("Gemini multi-voice ("+await PRI.ttsModel()+")")}catch(e){r.warn("Gemini voice nahi mili")}}else r.warn("Gemini key nahi, Pollinations voice ya captions chalenge");
 r=row("Video recorder");window.MediaRecorder&&HTMLCanvasElement.prototype.captureStream?r.ok("supported"):r.bad("is browser mein video record nahi hoga, Chrome use karo");
 if(!llm){S2.textContent="Koi bhi API sahi nahi chali, isliye kaam aage nahi badhega. Right panel mein key daalo ya theek karo.";$("ckx").style.display="";return false}
 S2.textContent=`${llm} key ready. Kaam shuru!`;await sleep(900);ov.style.display="none";return true}
$("ckx").onclick=()=>{$("ck").style.display="none"};
