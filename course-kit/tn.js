/* Too Nice to Notice · course kit (missions, badges, certificate, calm line card). Free, no tracking. */
(function(){
var C={
 course:"Too Nice to Notice",
 levels:[{n:1,name:"Notice it",emoji:"🔍",badge:"Noticer"},{n:2,name:"Say it",emoji:"💬",badge:"Calm Voice"},{n:3,name:"Stay safe",emoji:"🚪",badge:"Door Keeper"}],

 quiz:[
  {q:"He says: “You're being so intense right now.” Which move is that?",o:["Deny","Attack","Reverse"],a:1,why:"It goes after your tone, not the topic. Two words in your head: “that's the attack.”"},
  {q:"You said no to Sunday dinner. Mom says: “After everything I've done for you.” Whose guilt is it?",o:["Real: I did something wrong","Borrowed: I just said no"],a:1,why:"Saying no to a request is not a wrong. It's a no. That guilt was handed to you."},
  {q:"Why keep a tiny “What I Know” note?",o:["To prove them wrong later","As a handrail for my own memory","To post it online"],a:1,why:"It's for you, not for winning. When someone says “that never happened,” you can see it in your own words."},
  {q:"Which one is a calm line?",o:["“You ALWAYS do this!”","“I hear that, and I still want to talk about Saturday.”","“Fine. Whatever.”"],a:1,why:"Short, true, no attack. You can say it once, then again, like a broken record."},
  {q:"BIFF stands for…",o:["Brief, Informative, Friendly, Firm","Bold, Intense, Fast, Final","Breathe, Ignore, Forget, Forgive"],a:0,why:"Three sentences or fewer. Facts, warmth, and a clear ending."},
  {q:"Which boundary has a consequence YOU control?",o:["“If you yell, you have to apologize.”","“If the yelling starts, I'll end the call and try again tomorrow.”","“You need to stop yelling.”"],a:1,why:"A boundary is what you will do. You can't make them apologize, but you can end the call."},
  {q:"The 20-minute door works best when…",o:["You invent it in the middle of a fight","You planned your break line, your place and your return time","You leave without a word"],a:1,why:"Saying when you'll be back makes it a pause, not a punishment."},
  {q:"Which one points to a pattern, not normal conflict?",o:["You both snap sometimes on bad days","The same thing, mostly one way, again and again","One really bad argument"],a:1,why:"Normal conflict goes both ways. A pattern mostly goes one way and keeps coming back."},
  {q:"If someone has ever scared you, what comes first?",o:["Your calm line","Getting safe","Winning the argument"],a:1,why:"Safety comes before any script. Always."}
 ],
 missions:[
  {lv:1,t:"Spot the exact second it flipped (quick win)",min:12,win:"Name one move in two words, in your head.",next:"Tomorrow: sort guilt into two piles, real or borrowed."},
  {lv:1,t:"Know if this sorry is really yours",min:10,win:"Sort two guilt lines: R (real) or B (borrowed).",next:"Tomorrow: a tiny note that keeps your memory steady."},
  {lv:1,t:"Trust your own memory again",min:10,win:"Start your “What I Know” note with one line.",next:"Level 2 starts: you write your one calm line."},
  {lv:2,t:"Write your one calm line (20 words)",min:12,win:"Write your line (under 20 words) and say it out loud twice.",next:"Tomorrow: a 3-sentence reply for the text you dread."},
  {lv:2,t:"Answer the 11pm text in 3 sentences",min:12,win:"Draft one BIFF reply, 3 sentences or fewer.",next:"Tomorrow: one boundary you can actually keep."},
  {lv:2,t:"Set a boundary you'll actually keep",min:10,win:"Write one boundary + what you will do.",next:"Level 3 starts: your 20-minute door."},
  {lv:3,t:"Step out for 20 minutes, come back calm",min:10,win:"Write your break line, your place and your return time.",next:"Tomorrow: how to tell a rough patch from a pattern."},
  {lv:3,t:"Rough patch or pattern? The 12-box check",min:12,win:"Fill in the pattern checklist for one relationship.",next:"Last mission: your plan, your person, your place."},
  {lv:3,t:"Leave safely: 3 things to set up now",min:10,win:"Save one number and tell one safe person one true sentence.",next:"Next: the finish line. Your certificate and your secret bonus."}
 ]};
var KEY="tn-done-v1";
var MEM=false;function load(){try{return JSON.parse(localStorage.getItem(KEY)||"[]")}catch(e){MEM=true;return window.__tnmem||[]}}
function upTo(n){var a=[];for(var i=1;i<=n;i++)a.push(i);return a}
function save(a){try{localStorage.setItem(KEY,JSON.stringify(a))}catch(e){window.__tnmem=a}}
var css=".tnk{font-family:'TikTok Sans',system-ui,-apple-system,'Segoe UI',sans-serif;color:#141414;line-height:1.5;max-width:720px;margin:0 auto}"+
".tnk *{box-sizing:border-box}.tnk .card{background:#FAF2E9;border:1px solid #e3d3c2;border-radius:18px;padding:18px 20px}"+
".tnk .top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-bottom:10px}"+
".tnk .pill{background:#fff;border:1px solid #e3d3c2;border-radius:999px;padding:4px 12px;font-size:13px;font-weight:700}"+
".tnk .pill.r{background:#951415;border-color:#951415;color:#FAF2E9}"+
".tnk .win{font-size:18px;margin:4px 0 12px}.tnk .win b{display:block;font-size:12px;letter-spacing:.12em;text-transform:uppercase;color:#951415;margin-bottom:2px}"+
".tnk .dots{display:flex;gap:6px;align-items:center;flex-wrap:wrap}.tnk .dot{width:26px;height:26px;border-radius:50%;background:#fff;border:2px solid #e3d3c2;font-size:12px;display:flex;align-items:center;justify-content:center;font-weight:700;color:#85837B}"+
".tnk .dot.d{background:#951415;border-color:#951415;color:#fff}.tnk .dot.now{border-color:#141414;color:#141414}.tnk .sep{width:8px}"+
".tnk .btn{display:block;width:100%;border:0;cursor:pointer;background:#951415;color:#fff;font:700 18px/1.2 inherit;font-family:inherit;padding:16px;border-radius:14px;box-shadow:0 6px 16px rgba(149,20,21,.22)}"+
".tnk .btn.ok{background:#141414}.tnk .small{font-size:14px;color:#6a5d54;margin:8px 0 0;text-align:center}"+
".tnk .badge{display:none;text-align:center;padding:14px 10px 4px}.tnk .badge.on{display:block;animation:tnpop .5s ease}"+
".tnk .badge .e{font-size:54px;line-height:1}.tnk .badge h4{margin:6px 0 4px;font-size:22px}"+
".tnk input,.tnk textarea{width:100%;font:inherit;font-size:17px;padding:12px 14px;border:1px solid #d9c6b4;border-radius:12px;background:#fff;margin:6px 0 10px}"+
".tnk canvas{width:100%;height:auto;border-radius:14px;margin:10px 0;display:block}"+
"@keyframes tnpop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.05)}100%{transform:scale(1);opacity:1}}"+
".tnconf{position:fixed;top:-12px;width:10px;height:14px;z-index:99999;pointer-events:none;animation:tnfall 2.2s linear forwards}@keyframes tnfall{to{transform:translateY(105vh) rotate(720deg)}}";
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function confetti(){var cols=["#951415","#DD202F","#DC898B","#141414","#FAF2E9","#f2c14e"];for(var i=0;i<70;i++){var p=document.createElement("i");p.className="tnconf";p.style.left=Math.random()*100+"vw";p.style.background=cols[i%cols.length];p.style.animationDelay=(Math.random()*.6)+"s";p.style.borderRadius=Math.random()>.5?"50%":"2px";document.body.appendChild(p);setTimeout(function(x){return function(){x.remove()}}(p),3200)}}
function dots(cur){var d=load(),h='<div class="dots">';C.missions.forEach(function(m,i){if(i&&C.missions[i-1].lv!==m.lv)h+='<span class="sep"></span>';var k=i+1;h+='<span class="dot'+(d.indexOf(k)>-1?' d':'')+(k===cur?' now':'')+'" title="'+m.t+'">'+(d.indexOf(k)>-1?'✓':k)+'</span>'});return h+'</div>'}
function lvDone(lv){var d=load();return C.missions.every(function(m,i){return m.lv!==lv||d.indexOf(i+1)>-1})}
function lvOf(n){return C.levels[C.missions[n-1].lv-1]}
var R={
 quiz:function(el,n){var z=C.quiz[n-1];if(!z)return;var h='<div class="tnk"><div class="card"><p class="win"><b>⚡ 10-second check</b>'+z.q+'</p>';
  z.o.forEach(function(o,i){h+='<button class="btn ok" data-i="'+i+'" style="background:#fff;color:#141414;border:2px solid #e3d3c2;box-shadow:none;font-weight:500;font-size:16px;text-align:left;margin:0 0 8px">'+o+'</button>'});
  el.innerHTML=h+'<p class="small" data-r style="text-align:left;font-size:16px;color:#141414"></p></div></div>';
  el.querySelectorAll('[data-i]').forEach(function(b){b.onclick=function(){var i=+b.getAttribute('data-i'),ok=i===z.a;el.querySelectorAll('[data-i]').forEach(function(x){var j=+x.getAttribute('data-i');x.style.borderColor=j===z.a?'#2e7d32':(j===i?'#951415':'#e3d3c2');x.style.background=j===z.a?'#e8f5e9':'#fff'});
   el.querySelector('[data-r]').innerHTML=(ok?'✅ <b>Yes!</b> ':'💛 <b>Close.</b> ')+z.why;if(ok)confetti()}})},
 mission:function(el,n){var m=C.missions[n-1],L=lvOf(n),done=load().length;
  el.innerHTML='<div class="tnk"><div class="card"><div class="top"><span class="pill r">'+L.emoji+' Level '+L.n+': '+L.name+'</span><span class="pill">Mission '+n+' of 9</span><span class="pill">⏱ about '+m.min+' min</span></div>'+
  '<p class="win"><b>Today\'s win</b>'+m.win+'</p>'+dots(n)+'<p class="small" style="text-align:left">'+done+' of 9 missions done. One a day is perfect.</p></div></div>'},
 done:function(el,n){var m=C.missions[n-1],L=lvOf(n),last=(n===9||C.missions[n].lv!==m.lv);
  function paint(){var d=load(),is=d.indexOf(n)>-1;
   el.innerHTML='<div class="tnk"><div class="card">'+(is?'<button class="btn ok" data-u>✓ Mission '+n+' done</button><p class="small">Tap again to undo.</p>':'<button class="btn" data-d>✅ I did today\'s mission</button><p class="small">Even a messy version counts. Done beats perfect.</p>')+
   '<div class="badge'+(is?' on':'')+'"><div class="e">'+(lvDone(L.n)?'🏅':'⭐')+'</div><h4>'+(lvDone(L.n)?'Level '+L.n+' complete: '+L.badge+' badge':'Nice. '+d.length+' of 9 done.')+'</h4><p>'+m.next+'</p>'+dots(0)+'</div></div></div>';
   var b=el.querySelector('[data-d]');if(b)b.onclick=function(){var d=load();if(MEM)d=upTo(n);else if(d.indexOf(n)<0)d.push(n);save(d);confetti();paint()};
   var u=el.querySelector('[data-u]');if(u)u.onclick=function(){save(load().filter(function(x){return x!==n}));paint()};}
  paint()},
 map:function(el){var d=load();var h='<div class="tnk"><div class="card"><div class="top"><span class="pill r">Your quest map</span><span class="pill">'+(MEM?'9 missions · about 10 min each':d.length+' of 9 done')+'</span></div>'+(MEM?'<p class="small" style="text-align:left;margin:0">One mission a day. Each mission page lights up your dots as you finish it.</p>':'');
  C.levels.forEach(function(L){var ms=C.missions.map(function(m,i){return[m,i+1]}).filter(function(x){return x[0].lv===L.n});var all=ms.every(function(x){return d.indexOf(x[1])>-1});
   h+='<p style="margin:12px 0 6px;font-weight:700">'+L.emoji+' Level '+L.n+': '+L.name+(all?' · 🏅 '+L.badge:'')+'</p>';ms.forEach(function(x){h+='<div style="padding:4px 0 4px 6px">'+(MEM?'🎯':(d.indexOf(x[1])>-1?'✅':'⬜️'))+' Mission '+x[1]+': '+x[0].t+' <span style="color:#6a5d54;font-size:14px">· '+x[0].min+' min</span></div>'})});
  h+='<p style="margin:14px 0 0">🏁 Finish line: certificate + secret bonus</p></div></div>';el.innerHTML=h},
 cert:function(el){el.innerHTML='<div class="tnk"><div class="card"><p class="win"><b>Your certificate</b>Type your name the way you want it on your certificate.</p><input data-n placeholder="Your name" maxlength="40"><button class="btn" data-g>🎓 Make my certificate</button><canvas data-c width="1600" height="1130" style="display:none"></canvas><p class="small" data-h style="display:none">Press and hold (phone) or right-click (computer) to save it. Share it and tag @itsmeolivialee if you like.</p></div></div>';
  el.querySelector('[data-g]').onclick=function(){var nm=(el.querySelector('[data-n]').value||'').trim()||'A brave, kind person';var c=el.querySelector('[data-c]'),x=c.getContext('2d'),W=1600,H=1130;
   x.fillStyle='#FAF2E9';x.fillRect(0,0,W,H);x.strokeStyle='#951415';x.lineWidth=14;x.strokeRect(40,40,W-80,H-80);x.lineWidth=2;x.strokeRect(70,70,W-140,H-140);x.textAlign='center';x.fillStyle='#951415';x.font='700 30px system-ui';x.fillText('CERTIFICATE OF COMPLETION',W/2,220);
   x.fillStyle='#141414';x.font='italic 44px Georgia';x.fillText('This is to celebrate',W/2,330);x.font='700 96px Georgia';x.fillText(nm,W/2,470,W-240);x.font='italic 44px Georgia';x.fillText('who finished all 9 missions of',W/2,580);x.fillStyle='#951415';x.font='700 84px Georgia';x.fillText('Too Nice to Notice',W/2,690);
   x.fillStyle='#141414';x.font='36px system-ui';x.fillText('🔍 Noticer   ·   💬 Calm Voice   ·   🚪 Door Keeper',W/2,800);x.font='italic 34px Georgia';x.fillStyle='#6a5d54';x.fillText('You don\'t have to be quick. You have to be ready.',W/2,890);
   x.font='30px system-ui';x.fillText(new Date().toLocaleDateString(undefined,{year:'numeric',month:'long',day:'numeric'})+'   ·   itsmeolivialee.com',W/2,990);
   var img=new Image();img.src=c.toDataURL('image/png');img.style.cssText='width:100%;border-radius:14px;margin:10px 0';var old=el.querySelector('img');if(old)old.remove();el.querySelector('.card').insertBefore(img,el.querySelector('[data-h]'));el.querySelector('[data-h]').style.display='block';confetti()}},
 card:function(el){el.innerHTML='<div class="tnk"><div class="card"><p class="win"><b>Your calm line, on your lock screen</b>Type the line you wrote in mission 4. Keep it under 20 words.</p><textarea data-t rows="2" maxlength="140" placeholder="I hear that, and I still want to talk about Saturday."></textarea><button class="btn" data-g>📱 Make my phone wallpaper</button><canvas data-c width="1170" height="2532" style="display:none"></canvas><p class="small" data-h style="display:none">Press and hold to save, then set it as your lock screen.</p></div></div>';
  el.querySelector('[data-g]').onclick=function(){var t=(el.querySelector('[data-t]').value||'').trim()||'I hear that, and I still want to talk about Saturday.';var c=el.querySelector('[data-c]'),x=c.getContext('2d'),W=1170,H=2532;
   var g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#951415');g.addColorStop(1,'#540C0C');x.fillStyle=g;x.fillRect(0,0,W,H);x.fillStyle='#FAF2E9';x.textAlign='center';x.font='700 40px system-ui';x.fillText('MY ONE CALM LINE',W/2,1050);
   x.font='700 78px Georgia';var words=t.split(/\s+/),lines=[],cur='';words.forEach(function(w){var tr=cur?cur+' '+w:w;if(x.measureText(tr).width>W-200){lines.push(cur);cur=w}else cur=tr});lines.push(cur);
   lines.forEach(function(l,i){x.fillText(l,W/2,1180+i*100)});x.font='italic 44px Georgia';x.fillText('name it · say it once · know your door',W/2,1180+lines.length*100+120);
   var img=new Image();img.src=c.toDataURL('image/png');img.style.cssText='width:60%;margin:10px auto;display:block;border-radius:22px';var old=el.querySelector('img');if(old)old.remove();el.querySelector('.card').insertBefore(img,el.querySelector('[data-h]'));el.querySelector('[data-h]').style.display='block';confetti()}}
};
function run(){document.querySelectorAll('[data-tn]:not([data-tn-ok])').forEach(function(el){el.setAttribute('data-tn-ok','1');var f=R[el.getAttribute('data-tn')];if(f)f(el,parseInt(el.getAttribute('data-n')||'0',10))})}
if(document.readyState!=='loading')run();else document.addEventListener('DOMContentLoaded',run);setTimeout(run,800);
})();
