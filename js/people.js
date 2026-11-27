const sk=o=>`url(#s${o.id})`,hrg=o=>`url(#h${o.id})`,shg=o=>`url(#t${o.id})`;
function defs(o){const dk=(c)=>c;return `<defs><radialGradient id="s${o.id}" cx=".45" cy=".35" r=".8"><stop offset="0" stop-color="${o.sk}"/><stop offset="1" stop-color="${o.sd}"/></radialGradient>
<linearGradient id="d${o.id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fdfcfa"/><stop offset="1" stop-color="#e3dfd6"/></linearGradient>
<linearGradient id="h${o.id}" x1=".1" y1="0" x2=".9" y2="1"><stop offset="0" stop-color="${o.hl}"/><stop offset=".55" stop-color="${o.hr}"/><stop offset="1" stop-color="${o.hr}"/></linearGradient>
<linearGradient id="t${o.id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${o.sh}"/><stop offset="1" stop-color="${o.sh2||o.sh}"/></linearGradient>
<radialGradient id="i${o.id}" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="${o.ey||"#8a5a35"}"/><stop offset="1" stop-color="#2a170c"/></radialGradient></defs>`}
function hairBack(o){const h=hrg(o);
 if(o.st==="long")return `<path d="M42 38Q36 70 44 94L76 94Q84 70 78 38Q76 24 60 22Q44 24 42 38Z" fill="${h}"/>`;
 if(o.st==="wavy")return `<path d="M41 38Q32 62 40 80Q36 90 46 96L74 96Q84 90 80 80Q88 62 79 38Q76 22 60 21Q44 22 41 38Z" fill="${h}"/>`;
 if(o.st==="bob")return `<path d="M42 36Q38 62 46 70L74 70Q82 62 78 36Q74 22 60 21Q46 22 42 36Z" fill="${h}"/>`;return ""}
function hairFront(o){const h=hrg(o),hi=`<path d="M49 25q10-5 20 0" stroke="rgba(255,255,255,.28)" stroke-width="2.2" fill="none" stroke-linecap="round"/>`;
 const cap=`<path d="M42.5 40Q41 18 60 18.5Q79 18 77.5 40Q75 30 70 28Q64 33 52 31Q46 33 42.5 40Z" fill="${h}"/>`;
 if(o.st==="long"||o.st==="wavy")return `<path d="M42.5 42Q40 17 60 18Q80 17 77.5 42Q74 29 66 27Q56 34 46 36Q43 38 42.5 42Z" fill="${h}"/>`+hi;
 if(o.st==="bob")return `<path d="M42.5 42Q40 17 60 18Q80 17 77.5 42Q72 30 62 28Q50 34 45 38Z" fill="${h}"/>`+hi;
 if(o.st==="bun")return `<circle cx="60" cy="14" r="7.5" fill="${h}"/><path d="M42.5 40Q41 17 60 18Q79 17 77.5 40Q73 28 60 27Q47 28 42.5 40Z" fill="${h}"/>`+hi;
 if(o.st==="side")return `<path d="M42.5 40Q40 15 62 17Q80 17 77.5 40Q76 31 70 28Q58 26 50 31Q45 34 42.5 40Z" fill="${h}"/><path d="M52 29Q60 24 72 27" stroke="rgba(255,255,255,.22)" stroke-width="2" fill="none"/>`;
 return cap+hi}
function faceDeco(o){let s="";if(o.beard)s+=`<path d="M43.5 46Q45 66 60 67Q75 66 76.5 46Q73 57 60 58Q47 57 43.5 46Z" fill="${hrg(o)}" opacity=".92"/><path d="M54 53Q60 51 66 53Q60 55.5 54 53Z" fill="${o.hr}" opacity=".9"/>`;
 if(o.glasses)s+=`<g fill="rgba(255,255,255,.12)" stroke="#2b2b30" stroke-width="1.5"><rect x="46" y="36" width="13" height="10" rx="4"/><rect x="61" y="36" width="13" height="10" rx="4"/><path d="M59 40h2" fill="none"/></g>`;
 if(o.ear)s+=`<circle cx="43.5" cy="49" r="1.7" fill="#e8c06a"/><circle cx="76.5" cy="49" r="1.7" fill="#e8c06a"/>`;return s}
function face(o){const f=o.g==="f";return `<g class="head"><circle cx="43.4" cy="42" r="3.4" fill="${sk(o)}"/><circle cx="76.6" cy="42" r="3.4" fill="${sk(o)}"/><path d="M42.6 41.5q-1.2 1.4 0 2.6M77.4 41.5q1.2 1.4 0 2.6" stroke="rgba(0,0,0,.18)" fill="none"/>
<path d="M60 21C71 21 77.5 29.5 77.5 40.5C77.5 52.5 70.5 61.5 60 61.5C49.5 61.5 42.5 52.5 42.5 40.5C42.5 29.5 49 21 60 21Z" fill="${sk(o)}"/>
<path d="M45 47Q46 58 55 61" stroke="rgba(120,60,30,.14)" stroke-width="3" fill="none"/>${hairFront(o)}
<path d="M49.5 33.4Q53.5 31 58 33M62 33Q66.5 31 70.5 33.4" stroke="${o.hr}" stroke-width="${f?1.5:2.1}" fill="none" stroke-linecap="round"/>
<g class="eo" style="animation-delay:${(o.id.length*1.3)%4}s"><ellipse cx="53.7" cy="40.4" rx="4.5" ry="3.8" fill="#fbfbf8"/><circle cx="54.2" cy="40.8" r="2.9" fill="url(#i${o.id})"/><circle cx="54.2" cy="40.8" r="1.35" fill="#0b0604"/><circle cx="55.4" cy="39.6" r="1.05" fill="#fff"/><circle cx="53" cy="42" r=".5" fill="#fff" opacity=".7"/>
<ellipse cx="66.3" cy="40.4" rx="4.5" ry="3.8" fill="#fbfbf8"/><circle cx="65.8" cy="40.8" r="2.9" fill="url(#i${o.id})"/><circle cx="65.8" cy="40.8" r="1.35" fill="#0b0604"/><circle cx="67" cy="39.6" r="1.05" fill="#fff"/><circle cx="64.6" cy="42" r=".5" fill="#fff" opacity=".7"/>
<path d="M48.8 39.2Q53.7 35.9 58.6 38.8M61.4 38.8Q66.3 35.9 71.2 39.2" stroke="#1c110b" stroke-width="${f?1.7:1.3}" fill="none" stroke-linecap="round"/>${f?`<path d="M48.6 39.4l-1.8-1.2M71.4 39.4l1.8-1.2" stroke="#1c110b" stroke-width="1.2" stroke-linecap="round"/>`:""}</g>
<g class="ec"><path d="M49.3 40.4Q53.7 43.6 58.1 40.4M61.9 40.4Q66.3 43.6 70.7 40.4" stroke="#241610" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>
<path d="M59.4 42.5q-2 5.6.3 7.2q1.9.8 3.3-.5" stroke="rgba(110,55,25,.5)" stroke-width="1.1" fill="none" stroke-linecap="round"/><path d="M60.8 38.5v5" stroke="rgba(255,255,255,.28)" stroke-width="1.6" stroke-linecap="round"/>
${f?`<ellipse cx="49" cy="49" rx="4.2" ry="2.6" fill="rgba(235,110,110,.28)"/><ellipse cx="71" cy="49" rx="4.2" ry="2.6" fill="rgba(235,110,110,.28)"/>`:""}
<g class="mo">${f?`<path d="M54.4 55.4Q57.4 53.4 60 54.7Q62.6 53.4 65.6 55.4Q62 60 60 60Q58 60 54.4 55.4Z" fill="#c4545f"/><path d="M57 56.4Q60 55.6 63 56.4" stroke="rgba(255,255,255,.5)" stroke-width="1" fill="none"/>`:`<path d="M54.8 56Q60 59.2 65.2 56" stroke="#8e4b45" stroke-width="1.7" fill="none" stroke-linecap="round"/>`}</g>${faceDeco(o)}</g>`}
function torso(o){const t=o.top||"shirt",sh=shg(o);let b=`<path d="M28 110Q28 70 60 66Q92 70 92 110Z" fill="${sh}"/>`;
 if(t==="blazer")b+=`<path d="M60 66L47 70L53 100L60 86L67 100L73 70Z" fill="#f4f1ec"/><path d="M47 70L40 76L52 104L53 100Z M73 70L80 76L68 104L67 100Z" fill="rgba(0,0,0,.28)"/><path d="M60 70L56 78L60 90L64 78Z" fill="${o.tie||"#8a2f3a"}"/>`;
 else if(t==="shirt")b+=`<path d="M60 68L49 70L60 82L71 70Z" fill="#f6f4ef"/><path d="M49 70L44 74L58 86L60 82Z M71 70L76 74L62 86L60 82Z" fill="rgba(255,255,255,.9)"/><path d="M60 84v22" stroke="rgba(0,0,0,.15)"/>`;
 else if(t==="kurta")b+=`<path d="M52 66Q60 78 68 66" fill="${sk(o)}"/><path d="M52 66Q60 78 68 66" stroke="#e8c06a" stroke-width="1.6" fill="none"/><path d="M60 76v28" stroke="rgba(255,255,255,.35)"/>`;
 else b+=`<path d="M51 66Q60 80 69 66" fill="${sk(o)}"/>`;
 return b+`<path d="M28 110Q28 70 60 66" stroke="rgba(255,255,255,.18)" stroke-width="2" fill="none"/>`}
function stF(o){return `<svg class="ws" viewBox="0 0 120 120">${defs(o)}<rect x="30" y="48" width="60" height="58" rx="14" fill="#2f3138"/><rect x="34" y="52" width="52" height="8" rx="4" fill="#3b3e47"/>
<g class="v">${hairBack(o)}<g class="body">${torso(o)}<rect x="53" y="55" width="14" height="14" rx="6" fill="${sk(o)}"/><ellipse cx="60" cy="63" rx="9.5" ry="3.6" fill="rgba(60,25,10,.22)"/>${face(o)}
<rect class="a1" x="27" y="72" width="12" height="36" rx="6" fill="${shg(o)}"/><rect class="a2" x="81" y="72" width="12" height="36" rx="6" fill="${shg(o)}"/></g></g>
<rect x="37" y="74" width="46" height="30" rx="3" fill="#dcdee3" stroke="#b9bcc4"/><circle cx="60" cy="88" r="3.2" fill="#c3c6cc"/><circle class="led" cx="60" cy="100" r="1.4" fill="#6fdc8c"/>
<rect x="0" y="103" width="120" height="17" fill="url(#d${o.id})"/><path d="M0 103H120" stroke="#cfcac0"/><text class="zz" x="84" y="26" font-size="13" font-weight="700" fill="#8e8a82">Zzz</text></svg>`}
function stB(o){const h=hrg(o);return `<svg class="ws" viewBox="0 0 120 120">${defs(o)}<rect x="0" y="0" width="120" height="26" fill="url(#d${o.id})"/><path d="M0 26H120" stroke="#cfcac0"/>
<rect x="36" y="2" width="48" height="31" rx="3" fill="#1d1f24"/><rect class="scr" x="38" y="4" width="44" height="25" fill="#dbe9f4"/><path d="M42 9h20M42 14h30M42 19h24" stroke="#9db6c9" stroke-width="2"/><rect x="56" y="32" width="8" height="4" fill="#b8bbc1"/>
<g class="v"><g class="body">${o.st==="long"||o.st==="wavy"?`<path d="M42 38Q36 72 45 96L75 96Q84 72 78 38Z" fill="${h}"/>`:""}<path d="M29 120Q29 70 60 63Q91 70 91 120Z" fill="${shg(o)}"/><path d="M52 64Q60 70 68 64" stroke="rgba(255,255,255,.3)" stroke-width="2" fill="none"/>
<rect x="53" y="50" width="14" height="16" rx="6" fill="${sk(o)}"/><g class="head"><circle cx="43.6" cy="42" r="3" fill="${sk(o)}"/><circle cx="76.4" cy="42" r="3" fill="${sk(o)}"/><path d="M60 20.5C72 20.5 78.5 29 78.5 40C78.5 52 71 60 60 60C49 60 41.5 52 41.5 40C41.5 29 48 20.5 60 20.5Z" fill="${h}"/>${o.st==="bun"?`<circle cx="60" cy="16" r="7.5" fill="${h}"/>`:""}
<path d="M48 27q12-6 24 0" stroke="rgba(255,255,255,.3)" stroke-width="2.4" fill="none" stroke-linecap="round"/><path d="M60 24v30" stroke="rgba(0,0,0,.12)" stroke-width="1.2"/></g>
<rect class="a1" x="25" y="72" width="12" height="42" rx="6" fill="${shg(o)}"/><rect class="a2" x="83" y="72" width="12" height="42" rx="6" fill="${shg(o)}"/></g></g>
<rect x="36" y="78" width="48" height="40" rx="9" fill="#2f3138" opacity=".97"/><path d="M42 90H78M42 100H78M42 110H78" stroke="#444850" stroke-width="2"/><circle class="led" cx="80" cy="6" r="1.4" fill="#6fdc8c"/>
<text class="zz" x="84" y="22" font-size="13" font-weight="700" fill="#8e8a82">Zzz</text></svg>`}
function walker(o){const f=o.g==="f",h=hrg(o);return `<svg viewBox="0 0 40 92">${defs(o)}<ellipse cx="20" cy="89" rx="9" ry="2.5" fill="rgba(0,0,0,.16)"/>
<g class="l1"><rect x="12.5" y="52" width="6.5" height="34" rx="3" fill="#2f3440"/><rect x="11.5" y="83" width="8.5" height="5" rx="2.5" fill="#f1ede4"/></g><g class="l2"><rect x="21" y="52" width="6.5" height="34" rx="3" fill="#2f3440"/><rect x="20" y="83" width="8.5" height="5" rx="2.5" fill="#f1ede4"/></g>
${o.st==="long"||o.st==="wavy"?`<path d="M11.5 14Q9 36 13 46L27 46Q31 36 28.5 14Z" fill="${h}"/>`:""}<rect x="10" y="26" width="20" height="30" rx="8" fill="${shg(o)}"/><rect x="5" y="28" width="6" height="24" rx="3" fill="${shg(o)}"/><rect x="29" y="28" width="6" height="24" rx="3" fill="${shg(o)}"/>
<rect x="17" y="20" width="6" height="8" rx="2" fill="${sk(o)}"/><ellipse cx="20" cy="14" rx="7.8" ry="9.2" fill="${sk(o)}"/><path d="M12 14Q11 3 20 3Q29 3 28 14Q25 8 20 8Q15 8 12 14Z" fill="${h}"/>${o.st==="bun"?`<circle cx="20" cy="2.5" r="3.6" fill="${h}"/>`:""}
<ellipse cx="17" cy="14.5" rx="1.7" ry="1.9" fill="#fff"/><circle cx="17.2" cy="14.7" r="1.1" fill="#2a170c"/><ellipse cx="23" cy="14.5" rx="1.7" ry="1.9" fill="#fff"/><circle cx="22.8" cy="14.7" r="1.1" fill="#2a170c"/>
<path d="M17 19.4q3 2 6 0" stroke="${f?"#c4545f":"#8a4a44"}" fill="none" stroke-width="1" stroke-linecap="round"/>${f?`<ellipse cx="14.8" cy="18" rx="1.8" ry="1" fill="rgba(235,110,110,.3)"/><ellipse cx="25.2" cy="18" rx="1.8" ry="1" fill="rgba(235,110,110,.3)"/>`:""}</svg>`}
