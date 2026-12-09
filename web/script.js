'use strict';
const $=(s,c=document)=>c.querySelector(s), $$=(s,c=document)=>[...c.querySelectorAll(s)];
const root=document.documentElement;
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const sleep=ms=>new Promise(r=>setTimeout(r,ms));

let toastTimer;
function toast(msg){const el=$('#toast');el.textContent=msg;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2400);}

const loader=$('#loader');
function hideLoader(){if(!loader||loader.classList.contains('done'))return;loader.classList.add('done');setTimeout(()=>loader.remove(),700);}
window.addEventListener('load',()=>setTimeout(hideLoader,reduceMotion?0:850));
setTimeout(hideLoader,2600);

const btnDark=$('#btnDark'),btnLight=$('#btnLight'),metaTheme=$('#metaTheme');
function applyTheme(t,announce=false){root.dataset.theme=t;btnDark.setAttribute('aria-pressed',t==='dark');btnLight.setAttribute('aria-pressed',t==='light');metaTheme.setAttribute('content',t==='dark'?'#05060A':'#F3F0E9');try{localStorage.setItem('rwp-theme',t)}catch(e){}if(announce)toast(t==='dark'?'☾ Mode gelap aktif':'☀ Mode terang aktif');}
btnDark.addEventListener('click',e=>switchTheme('dark',e));
btnLight.addEventListener('click',e=>switchTheme('light',e));
applyTheme(root.dataset.theme||'dark');

const swatches=$$('.swatch'),accentNames={amber:'Amber',red:'Merah',blue:'Biru',green:'Hijau'};
function applyAccent(a,announce=false){root.dataset.accent=a;swatches.forEach(s=>s.classList.toggle('active',s.dataset.accent===a));try{localStorage.setItem('rwp-accent',a)}catch(e){}if(announce)toast('🎨 Aksen diganti: '+accentNames[a]);}
swatches.forEach(s=>s.addEventListener('click',()=>applyAccent(s.dataset.accent,true)));
applyAccent(root.dataset.accent||'amber');
$$('.tool-btn').forEach(b=>b.addEventListener('click',()=>{$$('.tool-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');}));

const btnMenu=$('#btnMenu'),mobileMenu=$('#mobileMenu');
function setMenu(open){btnMenu.classList.toggle('open',open);btnMenu.setAttribute('aria-expanded',open);mobileMenu.classList.toggle('open',open);mobileMenu.setAttribute('aria-hidden',!open);document.body.classList.toggle('menu-open',open);}
btnMenu.addEventListener('click',()=>setMenu(!mobileMenu.classList.contains('open')));
$$('.mobile-menu a').forEach(a=>a.addEventListener('click',()=>setMenu(false)));

$('#explorerClose').addEventListener('click',()=>document.body.classList.add('explorer-closed'));
$('#explorerFab').addEventListener('click',()=>document.body.classList.remove('explorer-closed'));
$$('.exp-dot').forEach(d=>d.addEventListener('click',()=>document.getElementById(d.dataset.target)?.scrollIntoView({behavior:reduceMotion?'auto':'smooth'})));

const sections=$$('main section[id]'),spyLinks=$$('[data-spy]'),dots=$$('.exp-dot');
const spy=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const id=en.target.id;spyLinks.forEach(l=>l.classList.toggle('active',l.dataset.spy===id));dots.forEach(d=>d.classList.toggle('active',d.dataset.target===id));}),{rootMargin:'-40% 0px -55% 0px'});
sections.forEach(s=>spy.observe(s));

const revealer=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('visible');revealer.unobserve(en.target);}}),{threshold:.12});
$$('.reveal').forEach(el=>revealer.observe(el));

const progressBar=$('#progressBar'),pctEl=$('#scrollPct'),lnEl=$('#statLn'),toTop=$('#toTop');
let ticking=false;
function onScroll(){if(ticking)return;ticking=true;requestAnimationFrame(()=>{const max=root.scrollHeight-innerHeight;const pct=max>0?Math.min(100,Math.round(scrollY/max*100)):0;progressBar.style.width=pct+'%';pctEl.textContent=String(pct).padStart(2,'0')+'%';lnEl.textContent=Math.max(1,pct);toTop.classList.toggle('show',scrollY>600);ticking=false;});}
addEventListener('scroll',onScroll,{passive:true});onScroll();
toTop.addEventListener('click',()=>scrollTo({top:0,behavior:reduceMotion?'auto':'smooth'}));

$$('.flip-card').forEach(card=>{
  const toggle=()=>{const f=card.classList.toggle('flipped');card.setAttribute('aria-pressed',f);};
  card.addEventListener('click',e=>{if(e.target.closest('a'))return;toggle();});
  card.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle();}});
});

const termBody=$('#terminalBody');
const TERM_LINES=[
 {p:'➜ ~',t:'g++ rizky.cpp -O2 -o rizky',c:'t-cmd',type:true},
 {t:'✓ compile sukses — 0 warnings (0.42s)',c:'t-ok'},
 {p:'➜ ~',t:'./rizky --whoami',c:'t-cmd',type:true},
 {t:'Rizky Wisnu Perdana',c:'t-hl'},
 {t:'umur  : 18 tahun',c:'t-out'},
 {t:'kuliah: S1 Ilmu Komputer — Universitas Lampung',c:'t-out'},
 {t:'minat : low-level programming & jaringan',c:'t-out'},
 {t:'gaya  : terukur secara kompleksitas waktu',c:'t-out'},
 {t:"sekarang giliranmu — ketik 'help' lalu Enter ↓",c:'t-ok'}
];
let termRun=0,termInput=null;const termHist=[];let histIdx=0;
function tLine(text,cls='t-out',prompt){const d=document.createElement('div');d.className='t-line';if(prompt){const p=document.createElement('span');p.className='t-p';p.textContent=prompt;d.appendChild(p);}const s=document.createElement('span');s.className=cls;s.textContent=text;d.appendChild(s);termBody.appendChild(d);termBody.scrollTop=termBody.scrollHeight;}
async function runTerminal(){
  const id=++termRun;termBody.innerHTML='';
  for(const l of TERM_LINES){
    if(id!==termRun)return;
    const d=document.createElement('div');d.className='t-line';
    if(l.p){const p=document.createElement('span');p.className='t-p';p.textContent=l.p;d.appendChild(p);}
    const s=document.createElement('span');s.className=l.c;d.appendChild(s);termBody.appendChild(d);
    if(l.type&&!reduceMotion){for(const ch of l.t){if(id!==termRun)return;s.textContent+=ch;await sleep(24);}await sleep(260);}
    else{s.textContent=l.t;if(!reduceMotion)await sleep(140);}
    termBody.scrollTop=termBody.scrollHeight;
  }
  if(id!==termRun)return;
  const line=document.createElement('div');line.className='t-line t-inputline';line.innerHTML='<span class="t-p">➜ ~</span>';
  termInput=document.createElement('input');termInput.className='t-input';termInput.placeholder="ketik 'help'…";
  termInput.setAttribute('autocomplete','off');termInput.setAttribute('spellcheck','false');termInput.setAttribute('aria-label','Input perintah terminal');
  line.appendChild(termInput);termBody.appendChild(line);termInput.addEventListener('keydown',onTermKey);termBody.scrollTop=termBody.scrollHeight;
}
function onTermKey(e){
  if(e.key==='Enter'){
    const cmd=termInput.value.trim();termInput.value='';
    const line=termInput.parentElement;line.remove();
    tLine(cmd,'t-cmd','➜ ~');
    if(cmd){termHist.push(cmd);histIdx=termHist.length;}
    execTerm(cmd);
    termBody.appendChild(line);termBody.scrollTop=termBody.scrollHeight;termInput.focus();
  }else if(e.key==='ArrowUp'&&termHist.length){e.preventDefault();histIdx=Math.max(0,histIdx-1);termInput.value=termHist[histIdx]||'';}
  else if(e.key==='ArrowDown'&&termHist.length){e.preventDefault();histIdx=Math.min(termHist.length,histIdx+1);termInput.value=termHist[histIdx]||'';}
}
function execTerm(raw){
  const [c,...rest]=raw.toLowerCase().split(/\s+/);const arg=rest.join(' ');const out=(t,k)=>tLine(t,k);
  switch(c){
    case '':break;
    case 'help':out('perintah: help · whoami · skills · tools · ls · cat about.md · contact · date · theme dark|light · matrix · sudo hire-me · clear');break;
    case 'whoami':out('Rizky Wisnu Perdana — 18 tahun','t-hl');out('S1 Ilmu Komputer, Universitas Lampung');out('minat: low-level programming | gaya: Big-O first');break;
    case 'skills':out('C++       ██████░░░░ 65%');out('Python    ██████░░░░ 60%');out('Big-O     ███████░░░ 75%');out('low-level ████░░░░░░ 45% (learning)');out('MikroTik  █████░░░░░ 50% (basic networking)','t-hl');break;
    case 'tools':out('AI       ████████░░ 85% — partner brainstorm & debugging','t-hl');out('VS Code  █████████░ 90% — editor utama C++/Python');out('Canva    ███████░░░ 70% — presentasi & konten visual');break;
    case 'ls':out('about.md  skills.py  work/  experience/  hobbies.json  contact.sh');break;
    case 'cat':if(arg==='about.md'){out('Mahasiswa 18 tahun yang penasaran dengan cara kerja mesin.');out('Prinsip: kode yang baik bukan cuma jalan — tapi terukur.');}else out('cat: '+(arg||'?')+': No such file');break;
    case 'contact':out('email    : ganswisnu142@gmail.com','t-hl');out('github   : github.com/Wisnu032');out('instagram: @nuuprdn');out('whatsapp : wa.me/qr/KBTVC7OT7SCNK1');break;
    case 'date':out(new Date().toString());break;
    case 'theme':if(arg==='dark'||arg==='light'){applyTheme(arg,true);out('tema → '+arg+' ✓','t-ok');}else out('pakai: theme dark | theme light');break;
    case 'matrix':out('entering low-level mode… (klik / ESC untuk keluar)','t-ok');startMatrix();break;
    case 'sudo':if(arg==='hire-me'){out('[sudo] password: ********');out('Permission granted ✓','t-ok');out('Silakan kirim penawaran ke ganswisnu142@gmail.com 😄','t-hl');}else out('sudo: '+(arg||'?')+': command not found');break;
    case 'clear':termBody.innerHTML='';break;
    default:out(c+': command not found — coba \'help\'');
  }
}
termBody.addEventListener('click',e=>{if(termInput&&e.target!==termInput&&String(window.getSelection())==='')termInput.focus();});
const termStarter=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){runTerminal();termStarter.disconnect();}}),{threshold:.3});
termStarter.observe(termBody);
$('#terminalReplay').addEventListener('click',runTerminal);

const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
async function loadRepos(){
  const grid=$('#repoGrid');if(!grid)return;
  const KEY='rwp-repos';let repos=null;
  try{const c=JSON.parse(sessionStorage.getItem(KEY));if(c&&Date.now()-c.t<6e5)repos=c.data;}catch(e){}
  if(!repos){
    try{
      const r=await fetch('https://api.github.com/users/Wisnu032/repos?per_page=100&sort=updated');
      if(!r.ok)throw 0;repos=await r.json();
      try{sessionStorage.setItem(KEY,JSON.stringify({t:Date.now(),data:repos}))}catch(e){}
    }catch(e){grid.innerHTML='<div class="work-empty"><p>Repo sedang tidak bisa dimuat (offline / rate-limit GitHub).</p><a class="btn btn-ghost mono" href="https://github.com/Wisnu032" target="_blank" rel="noopener">Lihat langsung di GitHub ↗</a></div>';return;}
  }
  const list=repos.filter(r=>!r.fork).slice(0,6);
  if(!list.length){grid.innerHTML='<div class="work-empty"><p>🚧 Repo publik segera hadir — lagi saya compile!</p><a class="btn btn-ghost mono" href="https://github.com/Wisnu032" target="_blank" rel="noopener">Follow GitHub saya ↗</a></div>';return;}
  const lc={'C++':'#f34b7d',Python:'#3572A5',C:'#555555',JavaScript:'#f1e05a',HTML:'#e34c26',CSS:'#563d7c',Java:'#b07219'};
  grid.innerHTML=list.map((r,i)=>`<a class="repo-card" style="animation-delay:${i*70}ms" href="${esc(r.html_url)}" target="_blank" rel="noopener"><div class="repo-top"><span class="repo-name mono">${esc(r.name)}</span><svg class="icon repo-arrow"><use href="#i-arrow-ur"/></svg></div><p class="repo-desc">${esc(r.description||'Eksperimen & latihan koding.')}</p><div class="repo-meta mono"><span><i class="lang-dot" style="--lc:${lc[r.language]||'#8b949e'}"></i>${esc(r.language||'Text')}</span><span>★ ${r.stargazers_count}</span><span>${new Date(r.updated_at).toLocaleDateString('id-ID',{month:'short',year:'numeric'})}</span></div></a>`).join('');
}
loadRepos();

const bigoSlider=$('#bigoSlider');
if(bigoSlider){
  const fmt=new Intl.NumberFormat('id-ID');
  const fns={'1':()=>1,logn:n=>Math.log2(n),n:n=>n,nlogn:n=>n*Math.log2(n),n2:n=>n*n};
  const rows=$$('.bo-row');
  const updateBigo=()=>{
    const n=+bigoSlider.value,max=n*n;
    $('#bigoN').textContent=fmt.format(n);
    rows.forEach(r=>{const ops=fns[r.dataset.fn](n);r.querySelector('.bo-bar').style.width=Math.max(2,Math.log10(ops+1)/Math.log10(max+1)*100)+'%';r.querySelector('.bo-val').textContent=fmt.format(Math.ceil(ops))+' op';});
    $('#bigoVerdict').textContent=bigoVerdictText(n,max);
  };
  bigoSlider.addEventListener('input',updateBigo);updateBigo();
}

const typerEl=$('#roleTyper');
const TYPER={id:['MAHASISWA ILMU KOMPUTER · 18 THN','LOW-LEVEL ENTHUSIAST','C++ · PYTHON · MIKROTIK','BIG-O MINDED · AI + VSCODE + CANVA'],en:['COMPUTER SCIENCE STUDENT · 18 Y.O.','LOW-LEVEL ENTHUSIAST','C++ · PYTHON · MIKROTIK','BIG-O MINDED · AI + VSCODE + CANVA']};
let typerToken=0;
async function startTyper(){
  if(!typerEl)return;const tok=++typerToken;const list=TYPER[root.lang==='en'?'en':'id'];
  if(reduceMotion){typerEl.textContent=list[0];return;}
  let i=0;
  while(tok===typerToken){
    const s=list[i%list.length];
    for(let n=0;n<=s.length;n++){if(tok!==typerToken)return;typerEl.textContent=s.slice(0,n);await sleep(34);}
    await sleep(1700);
    for(let n=s.length;n>=0;n--){if(tok!==typerToken)return;typerEl.textContent=s.slice(0,n);await sleep(16);}
    await sleep(260);i++;
  }
}
startTyper();

const go=id=>document.getElementById(id)?.scrollIntoView({behavior:reduceMotion?'auto':'smooth'});
const paletteItems=[
 {icon:'i-file',label:'Ke: Home',hint:'Navigasi',run:()=>go('home')},
 {icon:'i-doc',label:'Ke: About',hint:'Navigasi',run:()=>go('about')},
 {icon:'i-code',label:'Ke: Skills',hint:'Navigasi',run:()=>go('skills')},
 {icon:'i-ai',label:'Lihat tools harian',hint:'Navigasi',run:()=>go('skills')},
 {icon:'i-folder',label:'Ke: Work / Proyek',hint:'Navigasi',run:()=>go('work')},
 {icon:'i-folder',label:'Ke: Experience',hint:'Navigasi',run:()=>go('experience')},
 {icon:'i-file',label:'Ke: Hobbies',hint:'Navigasi',run:()=>go('hobbies')},
 {icon:'i-terminal',label:'Ke: Contact',hint:'Navigasi',run:()=>go('contact')},
 {icon:'i-sun',label:'Toggle tema gelap / terang',hint:'Tampilan',run:()=>switchTheme(root.dataset.theme==='dark'?'light':'dark')},
 {icon:'i-layers',label:'Ganti warna aksen',hint:'Tampilan',run:()=>{const o=['amber','red','blue','green'];applyAccent(o[(o.indexOf(root.dataset.accent)+1)%4],true);}},
 {icon:'i-copy',label:'Salin email',hint:'Aksi',run:()=>$('#copyEmail').click()},
 {icon:'i-github',fill:1,label:'Buka GitHub',hint:'Sosial',run:()=>window.open('https://github.com/Wisnu032','_blank','noopener')},
 {icon:'i-instagram',label:'Buka Instagram',hint:'Sosial',run:()=>window.open('https://www.instagram.com/nuuprdn/','_blank','noopener')},
 {icon:'i-youtube',fill:1,label:'Buka YouTube',hint:'Sosial',run:()=>window.open('https://www.youtube.com/@wisnuperdana7584','_blank','noopener')},
 {icon:'i-spotify',fill:1,label:'Buka profil Spotify',hint:'Sosial',run:()=>window.open('https://open.spotify.com/user/xmyjsqo7an3xij6htt41sgwnl?si=d18f6691b4204e95','_blank','noopener')},
 {icon:'i-headphones',label:'Buka playlist ngoding',hint:'Musik',run:()=>window.open('https://open.spotify.com/playlist/37i9dQZEVXgAaQrMOHhGqi?si=6aebcb85349c48d6','_blank','noopener')},
 {icon:'i-whatsapp',fill:1,label:'Buka WhatsApp',hint:'Sosial',run:()=>window.open('https://wa.me/qr/KBTVC7OT7SCNK1','_blank','noopener')},
 {icon:'i-cpu',label:'Mode Matrix (low-level)',hint:'Easter egg',run:()=>startMatrix()},
 {icon:'i-rotate',label:'Replay terminal',hint:'Aksi',run:()=>{go('about');runTerminal();}}
];
const palette=$('#palette'),pInput=$('#paletteInput'),pList=$('#paletteList');
let pVisible=[],pIdx=0,lastFocus=null;
function renderPalette(){
  const q=pInput.value.trim().toLowerCase();
  pVisible=paletteItems.filter(i=>i.label.toLowerCase().includes(q));pIdx=0;
  pList.innerHTML=pVisible.length?pVisible.map((i,n)=>`<li class="${n===0?'active':''}" data-i="${n}"><svg class="icon ${i.fill?'icon-fill':''}"><use href="#${i.icon}"/></svg><span>${i.label}</span><span class="p-hint mono">${i.hint}</span></li>`).join(''):'<li class="palette-empty">Tidak ada hasil 🤔</li>';
}
function setPIdx(n){if(!pVisible.length)return;pIdx=(n+pVisible.length)%pVisible.length;$$('li',pList).forEach((li,i)=>li.classList.toggle('active',i===pIdx));$$('li',pList)[pIdx]?.scrollIntoView({block:'nearest'});}
function openPalette(){lastFocus=document.activeElement;setMenu(false);palette.classList.add('open');palette.setAttribute('aria-hidden','false');pInput.value='';renderPalette();requestAnimationFrame(()=>pInput.focus());}
function closePalette(){palette.classList.remove('open');palette.setAttribute('aria-hidden','true');lastFocus?.focus?.();}
function runP(){const it=pVisible[pIdx];if(!it)return;closePalette();it.run();}
$('#btnPalette').addEventListener('click',openPalette);
$('.palette-backdrop').addEventListener('click',closePalette);
pInput.addEventListener('input',renderPalette);
pInput.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();setPIdx(pIdx+1);}else if(e.key==='ArrowUp'){e.preventDefault();setPIdx(pIdx-1);}else if(e.key==='Enter')runP();});
pList.addEventListener('click',e=>{const li=e.target.closest('li[data-i]');if(li){pIdx=+li.dataset.i;runP();}});
pList.addEventListener('mousemove',e=>{const li=e.target.closest('li[data-i]');if(li&&+li.dataset.i!==pIdx)setPIdx(+li.dataset.i);});
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();palette.classList.contains('open')?closePalette():openPalette();}
  else if(e.key==='Escape'){if(palette.classList.contains('open'))closePalette();setMenu(false);}
});

let matrixStop=null;
function startMatrix(){
  if(matrixStop)return;
  const cv=document.createElement('canvas');cv.className='matrix-canvas';
  const hint=document.createElement('div');hint.className='matrix-hint mono';hint.textContent='LOW-LEVEL MODE — klik / ESC untuk keluar';
  document.body.append(cv,hint);
  const ctx=cv.getContext('2d'),size=15,chars='01{}<>[]/*+-=;:$#ABCDEF0123456789';
  let W,H,drops;
  const resize=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight;drops=Array.from({length:Math.ceil(W/size)},()=>Math.random()*-H/size);};
  resize();addEventListener('resize',resize);
  const accent=getComputedStyle(root).getPropertyValue('--accent').trim()||'#F2A33C';
  let last=0,raf;
  const draw=t=>{raf=requestAnimationFrame(draw);if(t-last<33)return;last=t;ctx.fillStyle='rgba(8,8,10,.14)';ctx.fillRect(0,0,W,H);ctx.fillStyle=accent;ctx.font=size+'px "JetBrains Mono",monospace';drops.forEach((y,i)=>{ctx.fillText(chars[Math.random()*chars.length|0],i*size,y*size);drops[i]=(y*size>H&&Math.random()>.975)?0:y+1;});};
  raf=requestAnimationFrame(draw);
  const escKey=e=>{if(e.key==='Escape')stop();};
  function stop(){cancelAnimationFrame(raf);removeEventListener('resize',resize);document.removeEventListener('keydown',escKey);cv.remove();hint.remove();matrixStop=null;}
  cv.addEventListener('click',stop);document.addEventListener('keydown',escKey);matrixStop=stop;
}

if(window.matchMedia('(hover:hover) and (pointer:fine)').matches&&!reduceMotion){
  const dot=document.createElement('div');dot.className='cursor-dot';
  const ring=document.createElement('div');ring.className='cursor-ring';
  document.body.append(dot,ring);document.body.classList.add('has-cursor','cursor-glow-on');
  let x=innerWidth/2,y=innerHeight/2,rx=x,ry=y,gx=x,gy=y;
  const glowEl=$('.cursor-glow');
  addEventListener('mousemove',e=>{x=e.clientX;y=e.clientY;dot.style.transform=`translate(${x}px,${y}px)`;},{passive:true});
  (function loop(){rx+=(x-rx)*.16;ry+=(y-ry)*.16;ring.style.transform=`translate(${rx}px,${ry}px)`;gx+=(x-gx)*.08;gy+=(y-gy)*.08;if(glowEl)glowEl.style.transform=`translate(${gx}px,${gy}px) translate(-50%,-50%)`;requestAnimationFrame(loop);})();
  document.addEventListener('mouseover',e=>ring.classList.toggle('is-hover',!!e.target.closest('a,button,.flip-card,input,[role="button"]')));
  addEventListener('mousedown',()=>ring.classList.add('is-down'));
  addEventListener('mouseup',()=>ring.classList.remove('is-down'));
  root.addEventListener('mouseleave',()=>{dot.style.opacity=ring.style.opacity=0;if(glowEl)glowEl.style.opacity=0;});
  root.addEventListener('mouseenter',()=>{dot.style.opacity=ring.style.opacity=1;if(glowEl)glowEl.style.opacity='';});
  $$('.btn, #toTop').forEach(el=>{
    el.addEventListener('mousemove',e=>{const r=el.getBoundingClientRect();el.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.18}px)`;});
    el.addEventListener('mouseleave',()=>{el.style.transform='';});
  });
}

const statIO=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting)return;statIO.unobserve(en.target);
  const el=en.target,end=parseInt(el.textContent,10);
  if(isNaN(end)||reduceMotion)return;
  const t0=performance.now();
  (function tick(t){const p=Math.min(1,(t-t0)/900);el.textContent=String(Math.round(end*(1-Math.pow(1-p,3)))).padStart(2,'0');if(p<1)requestAnimationFrame(tick);})(t0);
}),{threshold:.6});
$$('.stat-num').forEach(el=>statIO.observe(el));

function switchTheme(t,evt){
  if(!document.startViewTransition||reduceMotion){applyTheme(t,true);return;}
  const x=evt?.clientX||innerWidth-70,y=evt?.clientY||36;
  const r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
  const vt=document.startViewTransition(()=>applyTheme(t));
  vt.ready.then(()=>{try{root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:550,easing:'cubic-bezier(.2,.7,.2,1)',pseudoElement:'::view-transition-new(root)'});}catch(e){}}).catch(()=>{});
  toast(t==='dark'?'☾ Mode gelap aktif':'☀ Mode terang aktif');
}

function bigoVerdictText(n,max){
  const en=root.lang==='en',f=new Intl.NumberFormat(en?'en-US':'id-ID');
  return en?`n = ${f.format(n)} → O(n²) needs ${f.format(max)} operations, ${f.format(n)}× more expensive than O(n). That's why I always ask first: "what's the complexity?"`
           :`n = ${f.format(n)} → O(n²) butuh ${f.format(max)} operasi, ${f.format(n)}× lebih boros dari O(n). Itulah kenapa saya selalu tanya dulu: "kompleksitasnya berapa?"`;
}

$('#cvDate').textContent=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
$('#btnCV').addEventListener('click',()=>{toast('🖨️ Di dialog print, pilih tujuan "Save as PDF"');setTimeout(()=>window.print(),400);});
paletteItems.push({icon:'i-download',label:'Download CV (PDF)',hint:'Aksi',run:()=>$('#btnCV').click()});

const I18N_EN={
 '.hero-tagline':`ALGORITHMS, LOGIC &amp; EFFICIENT CODE.`,
 '.hero-cta .btn-accent':`Contact Me`,
 '#about .section-head h2':`About <em>Me</em>`,
 '#about .about-bio > p:nth-of-type(1)':`Hi! I'm <strong>Rizky Wisnu Perdana</strong>, <strong>18 years old</strong> — a Computer Science undergraduate at <strong>Universitas Lampung</strong>, curious about what happens "behind the scenes" of a program.`,
 '#about .about-bio > p:nth-of-type(2)':`I'm into <strong>low-level programming</strong>: how memory is managed, how pointers work, and why one algorithm can be far faster than another. For me, good code doesn't just run — it's <em>measurable</em>.`,
 '#about .about-bio > p:nth-of-type(3)':`My work style is simple: every solution must justify its time complexity. <span class="mono accent-text">O(n)</span> when possible, <span class="mono accent-text">O(n²)</span> when forced — always with a note explaining why.`,
 '.info-list div:nth-child(1) dt':`Name`,
 '.info-list div:nth-child(2) dt':`Age`,
 '.info-list div:nth-child(2) dd':`18 years old`,
 '.info-list div:nth-child(3) dt':`Campus`,
 '.info-list div:nth-child(4) dt':`Focus`,
 '.info-list div:nth-child(5) dt':`Work Style`,
 '.info-list div:nth-child(5) dd':`Measured via Big-O`,
 '.info-list div:nth-child(6) dt':`Status`,
 '.stats .stat:nth-child(1) .mono':`Main Languages`,
 '.stats .stat:nth-child(2) .mono':`Internship Exp.`,
 '.stats .stat:nth-child(3) .mono':`Age (Years)`,
 '.stats .stat:nth-child(4) .mono':`Curiosity`,
 '#skills .section-head h2':`Skills <em>&amp;</em> Work Style`,
 '#skills .sec-sub':`Hover or click a card to flip it — like inspecting the other side of an algorithm.`,
 '#skills .flip-card:nth-child(1) .lvl':`Foundation`,
 '#skills .flip-card:nth-child(2) .lvl':`Foundation`,
 '#skills .flip-card:nth-child(3) .lvl':`Work Style`,
 '#skills .flip-card:nth-child(4) .lvl':`Learning`,
 '#skills .flip-card:nth-child(5) .lvl':`Basic · Networking`,
 '.flip-hint span':`click for details`,
 '#skills .flip-card:nth-child(1) .back-label':`// C++ — main language`,
 '#skills .flip-card:nth-child(2) .back-label':`// Python — fast &amp; flexible`,
 '#skills .flip-card:nth-child(3) .back-label':`// measure first, claim later`,
 '#skills .flip-card:nth-child(4) .back-label':`// behind the machine`,
 '#skills .flip-card:nth-child(5) .back-label':`// mikrotik — networking basics`,
 '#skills .flip-card:nth-child(1) .flip-back ul':`<li>Basic syntax &amp; OOP</li><li>STL: vector, map, sort</li><li>Pointers &amp; memory (learning)</li><li>Complexity-first thinking</li>`,
 '#skills .flip-card:nth-child(2) .flip-back ul':`<li>Basic syntax &amp; scripting</li><li>Built-in data structures</li><li>Small task automation</li><li>Algorithm experiments</li>`,
 '#skills .flip-card:nth-child(3) .flip-back ul':`<li>Big-O time &amp; space</li><li>Compare approaches first</li><li>Right structure for the case</li><li>Evidence-based optimization</li>`,
 '#skills .flip-card:nth-child(4) .flip-back ul':`<li>Data representation &amp; binary</li><li>Stack vs heap</li><li>Pointers &amp; references</li><li>Compile &amp; execution flow</li>`,
 '#skills .flip-card:nth-child(5) .flip-back ul':`<li>Routing &amp; switching concepts</li><li>Basic IP addressing &amp; subnetting</li><li>Winbox: basic configuration</li><li>Simple DHCP &amp; NAT</li>`,
 '#skills .flip-card:nth-child(1) .bar-note':`self-assessment: 65% — climbing`,
 '#skills .flip-card:nth-child(2) .bar-note':`self-assessment: 60% — climbing`,
 '#skills .flip-card:nth-child(3) .bar-note':`core mindset: 75%`,
 '#skills .flip-card:nth-child(4) .bar-note':`learning mode: 45% 🚀`,
 '#skills .flip-card:nth-child(5) .bar-note':`self-assessment: 50% — keep learning`,
 '#trNote':`the tools I use every day`,
 '.tool-card:nth-child(1) .tc-role':`thinking partner`,
 '.tool-card:nth-child(1) .tc-desc':`Brainstorming, debugging, and refactoring through vibe coding — AI speeds up iteration, the final call stays with me.`,
 '.tool-card:nth-child(2) .tc-role':`main editor`,
 '.tool-card:nth-child(2) .tc-desc':`Home for C++ &amp; Python: integrated terminal, extensions, and shortcuts that make my fingers faster than my thoughts.`,
 '.tool-card:nth-child(3) .tc-role':`visual studio`,
 '.tool-card:nth-child(3) .tc-desc':`Presentations, social content, and visual assets — the design side that balances the logic side.`,
 '.tc-val':`daily usage`,
 '.bl-head span:first-child':`// complexity.lab — slide n, see the cost`,
 '#work .section-head h2':`Projects <em>&amp;</em> Experiments`,
 '#work .sec-sub':`Pulled live from my GitHub — proof, not promises. 😄`,
 '#work > div:last-child .btn-ghost':`All repos on GitHub <svg class="icon"><use href="#i-arrow-ur"/></svg>`,
 '#experience .section-head h2':`Experience <em>&amp;</em> Education`,
 '#experience .tl-item:nth-child(1) .tl-badge':`B.Sc. · Education`,
 '#experience .tl-item:nth-child(1) .tl-org':`B.Sc. in Computer Science`,
 '#experience .tl-item:nth-child(1) .tl-card > p:not(.tl-org)':`Studying algorithms &amp; data structures, core programming, and computer systems — while building a passion for low-level programming.`,
 '#experience .tl-item:nth-child(1) .tl-tags':`<span>Algorithms</span><span>Data Structures</span><span>C++</span><span>Python</span>`,
 '#experience .tl-item:nth-child(2) .tl-badge':`Internship`,
 '#experience .tl-item:nth-child(2) .tl-org':`Field Work Practice (PKL)`,
 '#experience .tl-item:nth-child(2) .tl-card > p:not(.tl-org)':`Experienced professional digital workflows: team collaboration, deadline discipline, and contributions to technical project tasks.`,
 '#hobbies .section-head h2':`Beyond <em>Code</em>`,
 '#hobbies .sec-sub':`Because life isn't just O(n) — sometimes you need O(fun).`,
 '#hobbies .flip-card:nth-child(2) h3':`Listening to Music`,
 '#hobbies .flip-card:nth-child(3) h3':`Gaming`,
 '#hobbies .flip-card:nth-child(1) .lvl':`Team &amp; Strategy`,
 '#hobbies .flip-card:nth-child(2) .lvl':`Focus &amp; Mood`,
 '#hobbies .flip-card:nth-child(3) .lvl':`Reflex &amp; Strategy`,
 '#hobbies .flip-card:nth-child(1) .hobby-quote':`"Running, passing, scoring — training coordination and fast decisions, just like picking an algorithm."`,
 '#hobbies .flip-card:nth-child(2) .hobby-quote':`"Playlist on, focus up. Music accompanies every coding session."`,
 '#hobbies .flip-card:nth-child(3) .hobby-quote':`"Training reflexes and a never-give-up mentality — every bug is a boss fight to defeat."`,
 '#hobbies .flip-card:nth-child(2) .btn':`<svg class="icon icon-fill"><use href="#i-spotify"/></svg> My Playlist`,
 '.sp-art-sub':`Rizky's personal playlist`,
 '.sp-art-by':`one playlist · no lag`,
 '.sp-hint':`▶ hit play — full tracks need a (free) Spotify login`,
 '.sp-open':`Open in Spotify <svg class="icon icon-fill"><use href="#i-spotify"/></svg>`,
 '#contact .section-head h2':`Let's <em>Connect</em>`,
 '#contact .sec-sub':`Open for collaborations, small projects, or just a chat about code and complexity.`,
 '.social-tile:nth-child(4) .s-handle':`daily playlist`,
 '.social-tile:nth-child(5) .s-handle':`chat directly`
};
const btnID=$('#btnID'),btnEN=$('#btnEN'),i18nSnap=new Map();
for(const sel in I18N_EN)i18nSnap.set(sel,$$(sel).map(el=>el.innerHTML));
function applyLang(l,announce=false){
  root.lang=l;
  for(const sel in I18N_EN){const els=$$(sel),orig=i18nSnap.get(sel)||[];els.forEach((el,i)=>{el.innerHTML=l==='en'?I18N_EN[sel]:(orig[i]??el.innerHTML);});}
  btnID.setAttribute('aria-pressed',l==='id');btnEN.setAttribute('aria-pressed',l==='en');
  try{localStorage.setItem('rwp-lang',l)}catch(e){}
  bigoSlider?.dispatchEvent(new Event('input'));startTyper();
  if(announce)toast(l==='en'?'🌐 Language: English':'🌐 Bahasa: Indonesia');
}
btnID.addEventListener('click',()=>applyLang('id',true));
btnEN.addEventListener('click',()=>applyLang('en',true));
let savedLang='id';try{savedLang=localStorage.getItem('rwp-lang')||'id'}catch(e){}
if(savedLang==='en')applyLang('en');
paletteItems.push({icon:'i-doc',label:'Switch language ID / EN',hint:'Bahasa',run:()=>applyLang(root.lang==='id'?'en':'id',true)});

const copyBtn=$('#copyEmail');
copyBtn.addEventListener('click',async()=>{
  const email='ganswisnu142@gmail.com';
  try{await navigator.clipboard.writeText(email);}catch(e){const ta=document.createElement('textarea');ta.value=email;document.body.appendChild(ta);ta.select();document.execCommand('copy');ta.remove();}
  copyBtn.classList.add('copied');toast('📋 Email disalin ke clipboard!');setTimeout(()=>copyBtn.classList.remove('copied'),2000);
});

const heroPhoto=$('#heroPhoto');
function photoFallback(){$('#heroPhotoWrap').classList.add('no-img');}
heroPhoto.addEventListener('error',photoFallback);
if(heroPhoto.complete&&heroPhoto.naturalWidth===0)photoFallback();

if(window.matchMedia('(hover:hover)').matches&&!reduceMotion){
  const stage=$('#heroStage'),wrap=$('#heroPhotoWrap');let raf=null;
  stage.addEventListener('mousemove',e=>{if(raf)return;raf=requestAnimationFrame(()=>{const r=stage.getBoundingClientRect();const nx=(e.clientX-r.left)/r.width-.5,ny=(e.clientY-r.top)/r.height-.5;wrap.style.transform=`translate(${nx*10}px,${ny*7}px)`;raf=null;});});
  stage.addEventListener('mouseleave',()=>{wrap.style.transform='';});
}

setTimeout(()=>{try{if(!sessionStorage.getItem('rwp-tip')){toast('💡 Tip: tekan Ctrl+K untuk command palette');sessionStorage.setItem('rwp-tip','1');}}catch(e){}},3200);
$('#year').textContent=new Date().getFullYear();