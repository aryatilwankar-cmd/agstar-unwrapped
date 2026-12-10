(function(){
var BASE='https://cdn.jsdelivr.net/gh/aryatilwankar-cmd/agstar-unwrapped@main/';
var D=window.UNWRAPPED||{};
var THEMES={
'Monsoon Neon':{bg:['#0B2E2B','#06201E','#103F3A'],a:'#C6F432',b:'#E5262D',c:'#7FE7D9'},
'Harvest Sunset':{bg:['#D81B60','#B5175A','#E2541F'],a:'#FFC93C',b:'#FF7A1A',c:'#FFE3A3',grad:'linear-gradient(160deg,#FF7A1A,#D81B60 70%)'},
'Field Day':{bg:['#10221A','#145C38','#0F4D6B'],a:'#FFD23F',b:'#4FC3F7',c:'#7BE3A3'},
'Midnight Mandi':{bg:['#141B3D','#0B1030','#2A2160'],a:'#7CF2C2',b:'#FF5A5F',c:'#B9A6FF'},
'Soil & Spice':{bg:['#3B1F14','#2A140C','#5A2A16'],a:'#F2B705',b:'#C1121F',c:'#F7D6A8'},
'Kharif Candy':{bg:['#3A1C71','#5B1E8C','#2B1456'],a:'#FFB000',b:'#FF6FB5',c:'#2DBE60'},
'Tractor Retro':{bg:['#1C1C1C','#127C7C','#B5451B'],a:'#E8A317',b:'#B5451B',c:'#5FD3C6'}
};
var names=Object.keys(THEMES);
var TN=THEMES[D.theme]?D.theme:names[Math.floor(Math.random()*names.length)];
var T=THEMES[TN];var RED='#9A1B1F';
function esc(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function fmt(s){return esc(s).replace(/\*\*(.+?)\*\*/g,function(m,x){return '<b class="hl">'+x.toUpperCase()+'</b>'}).replace(/\\n|\n/g,'<br>')}
var css=`
@import url('https://fonts.googleapis.com/css2?family=Archivo+Black&family=Bricolage+Grotesque:wght@500;700;800&display=swap');
*{box-sizing:border-box}html,body{margin:0;height:100%;background:#000;overflow:hidden;font-family:'Bricolage Grotesque',sans-serif;-webkit-tap-highlight-color:transparent}
#viewport{position:fixed;top:0;left:0;right:0;bottom:64px;display:flex;align-items:center;justify-content:center}
#stage{width:1080px;height:1920px;flex:none;position:relative;transform-origin:center center}
.slide{position:absolute;inset:0;overflow:hidden;opacity:0;pointer-events:none;transition:opacity .45s;color:#fff}
.slide.active{opacity:1;pointer-events:auto}
.decor{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.content{position:absolute;top:170px;bottom:230px;left:90px;right:90px;display:flex;flex-direction:column;justify-content:center;gap:38px}
.content p{overflow-wrap:break-word}
.content h1,.content h2,.content .big{white-space:nowrap;overflow-wrap:normal;word-break:keep-all}
h1,h2,h3,p{margin:0}
h1,h2,.big{text-shadow:0 4px 14px rgba(0,0,0,.25);font-family:'Archivo Black',sans-serif;line-height:.98;letter-spacing:-2px}
h1{font-size:150px}h2{font-size:96px}h3{font-size:60px;font-weight:800;line-height:1.05}
p{font-size:44px;line-height:1.18;font-weight:700}
.center{text-align:center;align-items:center}
.kicker{text-shadow:0 2px 6px rgba(0,0,0,.45);font-size:30px;font-weight:800;letter-spacing:6px;text-transform:uppercase;color:var(--a)}
.hl{color:var(--a);font-weight:800}
.accent{color:var(--a)}.accent2{color:var(--c)}
.outline{color:transparent;-webkit-text-stroke:3px var(--a)}
.chip{display:inline-block;align-self:flex-start;background:${RED};color:#fff;padding:14px 26px;border-radius:14px;font-size:32px;font-weight:800;transform:rotate(-3deg);box-shadow:6px 6px 0 rgba(0,0,0,.25)}
.center .chip{align-self:center}
.tag{position:absolute;top:92px;left:90px;font-size:24px;font-weight:800;letter-spacing:5px;color:rgba(255,255,255,.8);z-index:4}
.logo{position:absolute;bottom:64px;left:50%;transform:translateX(-50%);width:320px;z-index:4}
.biglogo{width:640px;max-width:100%}
.progress{position:absolute;top:44px;left:90px;right:90px;display:flex;gap:8px;z-index:5}
.progress span{flex:1;height:7px;border-radius:9px;background:rgba(255,255,255,.28);overflow:hidden}
.progress i{display:block;height:100%;width:0;background:#fff}
.progress .done i{width:100%}.slide.active .progress .cur i{animation:fill 7s linear forwards}
@keyframes fill{to{width:100%}}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:24px}
.stat{background:rgba(255,255,255,.1);border:3px solid rgba(255,255,255,.22);border-radius:30px;padding:28px 28px 30px;display:flex;flex-direction:column;gap:10px}
.stat b.n{display:block;overflow:hidden;font:88px 'Archivo Black';color:var(--a);line-height:1;white-space:nowrap}
.stat .l{font-size:30px;font-weight:800}.stat .s{font-size:26px;font-weight:600;opacity:.9;line-height:1.2}
.rank{display:flex;align-items:center;gap:26px;padding:20px 0;border-bottom:2px solid rgba(255,255,255,.2)}
.rank .r{font:64px 'Archivo Black';color:var(--c);width:120px;flex:none}
.rank .t{font-size:42px;font-weight:800;flex:1}.rank .pl{font-size:26px;color:var(--a);font-weight:700;white-space:nowrap}
.card{background:rgba(255,255,255,.1);border:3px solid rgba(255,255,255,.2);border-radius:30px;padding:28px 32px;display:flex;gap:28px;align-items:center}
.card .cv{width:150px;height:150px;flex:none;border-radius:20px;display:flex;align-items:center;justify-content:center;font:64px 'Archivo Black';color:#fff;box-shadow:8px 8px 0 rgba(0,0,0,.25)}
.card h3{font-size:50px}.card p{font-size:30px;margin-top:8px;font-weight:600}
.emoji{font-size:220px;line-height:1}
.poster{border:6px solid var(--a);border-radius:26px;padding:60px 50px;display:flex;flex-direction:column;gap:30px;align-items:center;text-align:center;background:rgba(0,0,0,.25)}
.poster .pres{font-size:28px;letter-spacing:8px;font-weight:800;color:var(--c)}
.poster .q{font-size:44px;font-style:italic;font-weight:700}
.float{position:absolute;font-size:96px;animation:bob 4s ease-in-out infinite}
@keyframes bob{50%{transform:translateY(-30px) rotate(10deg)}}
.blob{position:absolute;border-radius:50%;filter:blur(2px);opacity:.55}
.star{position:absolute;color:${RED};animation:spin 12s linear infinite}
@keyframes spin{to{transform:rotate(360deg)}}
.slide.active .content>*{animation:rise .7s both}
.slide.active .content>*:nth-child(2){animation-delay:.12s}.slide.active .content>*:nth-child(3){animation-delay:.24s}
.slide.active .content>*:nth-child(4){animation-delay:.36s}.slide.active .content>*:nth-child(5){animation-delay:.48s}.slide.active .content>*:nth-child(6){animation-delay:.6s}
@keyframes rise{from{opacity:0;transform:translateY(40px)}to{opacity:1;transform:none}}
.slide.active .reveal{animation:pop .8s 1.2s cubic-bezier(.2,1.6,.5,1) both!important}
@keyframes pop{from{opacity:0;transform:scale(.4)}to{opacity:1;transform:scale(1)}}
.conf{position:absolute;top:-40px;width:18px;height:30px;border-radius:4px;animation:fall linear forwards}
@keyframes fall{to{transform:translateY(2050px) rotate(720deg)}}
.small{font-size:28px;font-weight:700;opacity:.9}
#start{margin-top:10px;align-self:center;background:#fff;color:#111;border:0;border-radius:999px;padding:30px 60px;font:800 44px 'Bricolage Grotesque';box-shadow:0 0 0 12px rgba(255,255,255,.18);animation:pulse 1.6s infinite;cursor:pointer}
@keyframes pulse{50%{box-shadow:0 0 0 26px rgba(255,255,255,.05)}}
#bar{position:fixed;left:0;right:0;bottom:0;height:64px;display:flex;gap:12px;align-items:center;justify-content:center;background:#0a0a0a;z-index:20}
#bar button{border:0;border-radius:999px;padding:11px 22px;font:800 16px 'Bricolage Grotesque';cursor:pointer;background:var(--a);color:#111}
#bar #mute{background:#2a2a2a;color:#fff}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
document.documentElement.style.setProperty('--a',T.a);document.documentElement.style.setProperty('--c',T.c);
if(!document.querySelector('meta[name=viewport]')){var m=document.createElement('meta');m.name='viewport';m.content='width=device-width,initial-scale=1';document.head.appendChild(m)}
var LOGO=BASE+'agrostar-logo-white.png';
function img(cls){return '<img class="'+cls+'" src="'+LOGO+'" crossorigin="anonymous" alt="AgroStar">'}
var bgStyles=[
function(){return 'background:'+(T.grad||'linear-gradient(160deg,'+T.bg[0]+','+T.bg[2]+')')},
function(){return 'background:linear-gradient(135deg,'+T.b+' 0 34%,'+T.bg[0]+' 34% 100%)'},
function(){return 'background-color:'+T.bg[1]+';background-image:radial-gradient('+T.a+'55 3px,transparent 3px);background-size:40px 40px'},
function(){return 'background:repeating-linear-gradient(135deg,'+T.bg[0]+' 0 44px,'+T.bg[2]+' 44px 88px)'},
function(){return 'background:radial-gradient(circle at 50% 40%,'+T.bg[2]+','+T.bg[1]+' 70%)'},
function(){return 'background:linear-gradient(90deg,'+T.bg[0]+' 0 50%,'+T.bg[2]+' 50% 100%)'},
function(){return 'background:'+T.b}
];
var EM=['🌾','☀️','🚜','📱','☕','🌱','⭐','✨'];
function decor(i,extra){var h='';h+='<div class="blob" style="width:520px;height:520px;background:'+T.c+';right:-200px;top:'+(300+i*97%900)+'px;opacity:.18"></div>';
h+='<div class="star" style="font-size:150px;left:'+(i%2?60:860)+'px;top:'+(1380-(i*53%300))+'px">★</div>';
h+='<div class="star" style="font-size:70px;color:'+T.a+';left:'+(i%2?900:140)+'px;top:'+(260+(i*71%200))+'px">★</div>';
for(var k=0;k<2;k++){var e=EM[(i*3+k)%EM.length];h+='<span class="float" style="'+(k?'right:80px;bottom:330px':'left:70px;top:'+(330+(i*41%250))+'px')+';animation-delay:'+(k*1.3)+'s">'+e+'</span>'}
return h+(extra||'')}
var S=[];
var who=esc(D.name||'AgStar');
S.push({bg:0,big:true,html:'<div class="content center"><div class="kicker">Your year at AgroStar</div>'+img('biglogo')+'<h1>AgStar<br><span class="accent">UnWrapped</span><br>2026 🎁</h1><h3>'+who+'</h3><p class="small">'+esc([D.role,D.team].filter(Boolean).join(' · '))+'</p><button id="start">▶ Tap to start 🎧</button></div>',confetti:true});
var stats=(D.stats||[]).slice(0,6);
S.push({bg:2,html:'<div class="content"><div class="kicker">Your 2026 in numbers</div><h2>The year,<br><span class="accent">by numbers.</span></h2><div class="grid">'+stats.map(function(s){return '<div class="stat"><b class="n" data-n="'+esc(s.n)+'">'+esc(s.n)+'</b><div class="l">'+fmt(s.label)+'</div><div class="s">'+fmt(s.line)+'</div></div>'}).join('')+'</div><p class="small">est. = lovingly estimated 😉</p></div>'});
var tr=(D.tracks||[]).slice(0,5);
S.push({bg:1,html:'<div class="content"><div class="kicker">Your top tracks of 2026</div><h2>On repeat.<br><span class="accent2">All year.</span></h2><div>'+tr.map(function(t,i){return '<div class="rank"><div class="r">0'+(i+1)+'</div><div class="t">“'+esc(t.phrase||t)+'”</div><div class="pl">'+esc(t.plays||'')+'</div></div>'}).join('')+'</div></div>'});
S.push({bg:6,html:'<div class="content center"><div class="kicker" style="color:#fff">The phrase that owned your year</div><h2>You were in<br>the top 1%</h2><p>of AgStars saying...</p><div class="big reveal" style="font-size:120px;color:#fff;text-shadow:6px 6px 0 '+RED+'">“'+fmt(D.top1)+'”</div><div class="chip">Certified catchphrase 💥</div></div>',confetti:true});
S.push({bg:4,html:'<div class="content center"><div class="kicker">Your 2026 genre</div><div class="emoji">🎧</div><h1 class="accent">'+fmt((D.genre||{}).name)+'</h1><p>'+fmt((D.genre||{}).line)+'</p></div>'});
var pr=(D.projects||[]).slice(0,3);var cvs=[T.b,RED,T.bg[2]];
S.push({bg:5,html:'<div class="content"><div class="kicker">Your top artists (aka projects)</div><h2>Headliners<br><span class="accent">of 2026.</span></h2>'+pr.map(function(p,i){return '<div class="card"><div class="cv" style="background:'+cvs[i]+'">#'+(i+1)+'</div><div><h3>'+fmt(p.title)+'</h3><p>'+fmt(p.line)+'</p></div></div>'}).join('')+'</div>'});
S.push({bg:3,html:'<div class="content center"><div class="kicker">Only at AgroStar ✨</div><div class="emoji">'+esc((D.moment||{}).emoji||'🌟')+'</div><h2>'+fmt((D.moment||{}).title)+'</h2><p>'+fmt((D.moment||{}).line)+'</p></div>'});
S.push({bg:0,html:'<div class="content center"><div class="kicker">#HelpingFarmersWin</div><div class="emoji">🌾</div><h2>'+fmt((D.farmers||{}).headline)+'</h2><p>'+fmt((D.farmers||{}).line)+'</p><div class="chip">Farmers first. Always. 🧑‍🌾</div></div>'});
var mv=D.movie||{};
S.push({bg:2,html:'<div class="content center"><div class="kicker">Now showing 🎬</div><div class="poster"><div class="pres">AGROSTAR FILMS PRESENTS</div><h1 class="accent" style="font-size:110px">'+fmt(mv.title)+'</h1><div class="chip">'+esc(mv.genre)+'</div><p>'+fmt(mv.tagline)+'</p><div class="q">“'+fmt(mv.dialogue)+'”</div></div></div>'});
var sg=D.song||{};
S.push({bg:4,html:'<div class="content center"><div class="kicker">Your 2026 soundtrack 🎵</div><p>Because you '+fmt(sg.reason)+'...</p><p class="accent2">your song of the year is</p><h2 class="reveal accent">'+fmt(sg.name)+'</h2><p class="small">'+esc(sg.film||'')+'</p><div class="emoji" style="font-size:160px">🎶</div></div>'});
S.push({bg:0,big:true,html:'<div class="content center" style="bottom:120px"><div class="kicker">That’s a wrap, '+who+'</div><h1>See you<br><span class="accent">in 2027</span> 🚀</h1><p>'+fmt(D.closing||'Thank you for an amazing 2026.')+'</p><h3>Thank you for<br>#HelpingFarmersWin 🌾</h3>'+img('biglogo')+'<p class="small">Screenshot and share! 📸</p></div>',confetti:true});
var html='<div id="viewport"><div id="stage">'+S.map(function(s,i){return '<section class="slide" style="'+bgStyles[s.bg]()+'"><div class="decor">'+decor(i)+'</div><div class="progress"></div>'+(s.big?'':'<div class="tag">AGROSTAR ⭐ UNWRAPPED</div>'+img('logo'))+s.html+'</section>'}).join('')+'</div></div><div id="bar"><button id="mute">🔊 Music</button><button id="dl">📥 Download slide</button></div>';
document.body.innerHTML=html;
document.title='AgStar UnWrapped 2026 | '+(D.name||'');
var slides=[].slice.call(document.querySelectorAll('.slide'));var cur=0,timer,started=false;
slides.forEach(function(s){s.querySelector('.progress').innerHTML=slides.map(function(){return '<span><i></i></span>'}).join('')});
var audio=new Audio(BASE+'agstar-unwrapped-music.mp3');audio.loop=true;audio.volume=.7;var muted=false;
function confetti(s){var cols=[T.a,T.b,T.c,'#fff',RED];var d=s.querySelector('.decor');for(var k=0;k<70;k++){var c=document.createElement('i');c.className='conf';c.style.left=Math.random()*1080+'px';c.style.background=cols[k%5];c.style.animationDuration=(2.2+Math.random()*2.5)+'s';c.style.animationDelay=Math.random()*.8+'s';d.appendChild(c);setTimeout(function(x){return function(){x.remove()}}(c),5200)}}
function count(s){[].forEach.call(s.querySelectorAll('b.n'),function(b){var raw=b.getAttribute('data-n');if(!/^\d[\d,]*$/.test(raw))return;var n=+raw.replace(/,/g,''),t0=null;function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/1400);b.textContent=Math.round(n*(1-Math.pow(1-p,3))).toLocaleString('en-IN');if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)})}
function show(n){cur=(n+slides.length)%slides.length;slides.forEach(function(s,i){s.classList.toggle('active',i===cur);[].forEach.call(s.querySelectorAll('.progress span'),function(b,j){b.className=j<cur?'done':(j===cur?'cur':'')})});var s=slides[cur];count(s);if(S[cur].confetti)confetti(s);clearInterval(timer);if(started)timer=setInterval(function(){show(cur+1)},7000)}
function begin(){if(started)return;started=true;var b=document.getElementById('start');if(b)b.style.display='none';audio.play().catch(function(){});show(1)}
document.getElementById('start').addEventListener('click',function(e){e.stopPropagation();begin()});
document.getElementById('viewport').addEventListener('click',function(e){if(!started){begin();return}if(e.clientX>innerWidth/2)show(cur+1);else show(cur-1)});
document.addEventListener('keydown',function(e){if(!started&&(e.key==='ArrowRight'||e.key===' ')){begin();return}if(e.key==='ArrowRight')show(cur+1);if(e.key==='ArrowLeft')show(cur-1)});
document.getElementById('mute').addEventListener('click',function(){muted=!muted;audio.muted=muted;this.textContent=muted?'🔇 Music':'🔊 Music';if(!muted&&audio.paused)audio.play().catch(function(){})});
var stage=document.getElementById('stage');
function fit(){var s=Math.min(innerWidth/1080,(innerHeight-64)/1920);stage.style.transform='scale('+s+')'}
addEventListener('resize',fit);fit();
function autofit(){[].forEach.call(document.querySelectorAll('.content'),function(c){var els=c.querySelectorAll('h1,h2,h3,p,.big,.t,.l,.s,b.n,.q');var i=0;while(i<30&&(c.scrollHeight>c.clientHeight+2||[].some.call(els,function(e){return e.scrollWidth>e.clientWidth+2||e.scrollWidth>c.clientWidth+2}))){[].forEach.call(els,function(e){e.style.fontSize=parseFloat(getComputedStyle(e).fontSize)*0.93+'px'});i++}})}
(document.fonts?document.fonts.ready:Promise.resolve()).then(function(){setTimeout(autofit,50)});
show(0);
var h2c=document.createElement('script');h2c.src='https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js';document.head.appendChild(h2c);
document.getElementById('dl').addEventListener('click',function(){if(!window.html2canvas)return;var s=slides[cur];html2canvas(s,{width:1080,height:1920,scale:1,useCORS:true,onclone:function(d){d.getElementById('stage').style.transform='none'}}).then(function(cv){var a=document.createElement('a');a.download='AgStar-UnWrapped-2026-'+(cur+1)+'.png';a.href=cv.toDataURL('image/png');a.click()})});
})();
