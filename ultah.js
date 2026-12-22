const $=s=>document.querySelector(s),root=$('#root');
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const DEF='Selamat ulang tahun! Semoga panjang umur, sehat selalu, bahagia, dan semua doa serta impianmu terkabul. Tuhan memberkati.';
const SIL='<svg viewBox="0 0 100 100"><rect width="100" height="100" fill="#3a2a6a"/><circle cx="50" cy="38" r="16" fill="#f2b84b"/><path d="M20 100a30 30 0 0 1 60 0z" fill="#f2b84b"/></svg>';
function renderCard(c,box){
  const ph=(c.photos||[]).filter(p=>p&&p.startsWith('data:image/')),d=c.date?new Date(c.date+'T00:00:00'):null,fut=d&&d>new Date();
  box.innerHTML=`<div class="pgw"><section class="in"><div class="sn">Selamat Ulang Tahun</div><h1>${esc(c.name)}</h1>${c.age?`<div class="age">${esc(c.age)} tahun</div>`:''}<div class="arch">${ph[0]?`<img src="${ph[0]}" alt="">`:SIL}</div>${d?`<p class="dt">${d.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'})}</p>`:''}</section><section><p class="msg">${esc(c.message||DEF)}</p>${c.from?`<p class="from">Dengan cinta,<br>${esc(c.from)}</p>`:''}</section>${fut?`<section><h2>Menuju hari istimewa</h2><div class="cdx" data-t="${esc(c.date)}"></div></section>`:''}${ph.length>1?`<section><h2>Momen Kenangan</h2><div class="gal">${ph.map(p=>`<img src="${p}" alt="" loading="lazy">`).join('')}</div></section>`:''}<section><div style="font-size:34px">🎂🎈🎁</div></section><div class="lb" hidden><button class="x">×</button><button class="p">‹</button><img alt=""><button class="n">›</button></div></div>`;
  wire(box);
}
function wire(box){
  const imgs=[...box.querySelectorAll('.gal img')],lb=box.querySelector('.lb'),im=lb.querySelector('img');let i=0,sx=0;
  const show=n=>{i=(n+imgs.length)%imgs.length;im.src=imgs[i].src};
  imgs.forEach((e,n)=>e.onclick=()=>{show(n);lb.hidden=false});
  lb.querySelector('.x').onclick=()=>lb.hidden=true;lb.querySelector('.p').onclick=()=>show(i-1);lb.querySelector('.n').onclick=()=>show(i+1);
  lb.onclick=e=>{if(e.target===lb)lb.hidden=true};
  lb.ontouchstart=e=>sx=e.touches[0].clientX;
  lb.ontouchend=e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>50)show(i+(d<0?1:-1))};
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  box.querySelectorAll('.pgw section').forEach(s=>io.observe(s));
  clearInterval(window.cdT);const cd=box.querySelector('.cdx');
  if(cd){const t=new Date(cd.dataset.t+'T00:00:00'),u=()=>{let s=Math.max(0,(t-new Date())/1000|0);cd.innerHTML=[['hari',86400],['jam',3600],['menit',60],['detik',1]].map(([l,k])=>{const n=s/k|0;s-=n*k;return `<div><b>${n}</b><small>${l}</small></div>`}).join('')};u();window.cdT=setInterval(u,1000)}
}
function confetti(){
  const cv=document.createElement('canvas');cv.style.cssText='position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:50';document.body.appendChild(cv);
  const x=cv.getContext('2d'),W=cv.width=innerWidth,H=cv.height=innerHeight,cs=['#e85d8a','#f2b84b','#5bb8e8','#7bd389','#ffffff','#b46be0'];
  const p=Array.from({length:150},()=>({x:Math.random()*W,y:-20-Math.random()*H*.6,vx:Math.random()*2-1,vy:2+Math.random()*3,s:6+Math.random()*6,c:cs[Math.random()*6|0],r:Math.random()*6}));
  let f=0;(function a(){x.clearRect(0,0,W,H);p.forEach(q=>{q.x+=q.vx;q.y+=q.vy;q.r+=.1;x.fillStyle=q.c;x.save();x.translate(q.x,q.y);x.rotate(q.r);x.fillRect(-q.s/2,-q.s/4,q.s,q.s/2);x.restore()});if(++f<280)requestAnimationFrame(a);else cv.remove()})();
}
/* Musik: Happy Birthday to You (domain publik), dibuat dengan Web Audio */
const NOTE={G4:392,A4:440,B4:493.88,C5:523.25,D5:587.33,E5:659.25,F5:698.46,G5:783.99};
const TUNE=[['G4',.75],['G4',.25],['A4',1],['G4',1],['C5',1],['B4',2],['G4',.75],['G4',.25],['A4',1],['G4',1],['D5',1],['C5',2],['G4',.75],['G4',.25],['G5',1],['E5',1],['C5',1],['B4',1],['A4',2],['F5',.75],['F5',.25],['E5',1],['C5',1],['D5',1],['C5',3]];
let AC=null,master=null,musicOn=false,loopT=null,AU=null;
function tone(f,t,d){const o=AC.createOscillator(),o2=AC.createOscillator(),g=AC.createGain();o.type='triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*2;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.22,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);o2.connect(g);g.connect(master);o.start(t);o2.start(t);o.stop(t+d+.05);o2.stop(t+d+.05)}
function playLoop(){if(!musicOn)return;const b=.5;let t=AC.currentTime+.1;TUNE.forEach(([n,l])=>{tone(NOTE[n],t,Math.max(l*b*.95,.3));t+=l*b});loopT=setTimeout(playLoop,(t-AC.currentTime+1.5)*1000)}
function startMusic(src){if(src){try{AU=AU||new Audio();AU.onerror=()=>{AU.onerror=null;AU=null;musicOn=false;startMusic()};AU.src=src;AU.loop=true;AU.play().catch(()=>{});musicOn=true}catch(e){musicOn=false}return}try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();AC.resume();master=AC.createGain();master.gain.value=.5;master.connect(AC.destination);musicOn=true;playLoop()}catch(e){musicOn=false}}
function stopMusic(){musicOn=false;clearTimeout(loopT);if(AU)AU.pause();try{master&&master.disconnect()}catch(e){}}
function muBtn(){const b=$('#mus');if(b)b.textContent=musicOn?'🔔':'🔇'}
