const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const COLORES=['#2f4bff','#ff6fb5','#ffd23f','#3ddc97','#ff7a3d','#a78bfa'];

/* ---- Proyectos (provisional: cambiar títulos, medidas e imágenes) ---- */
const proyectos=[...Array(8)].map((_,i)=>({t:'Proyecto 0'+(i+1),d:'Dimensiones por definir',c:COLORES[i%6]}));
$('#grid').innerHTML=proyectos.map((p,i)=>`<article class="card" style="--rot:${(i%2?1:-1)*(1+i%3)}deg"><div class="foto"><div style="--c:${p.c}">0${i+1}</div></div><h3>${p.t}</h3><small>${p.d}</small></article>`).join('');

/* ---- Titular letra por letra ---- */
$$('.titular .linea').forEach((ln,li)=>{
  let n=0;
  const wrap=node=>[...node.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();
      [...c.textContent].forEach(ch=>{const s=document.createElement('span');s.className='l';s.textContent=ch===' '?' ':ch;s.style.animationDelay=(li*.3+n++*.045)+'s';f.appendChild(s)});
      c.replaceWith(f)}else wrap(c)});
  wrap(ln);
});

/* ---- Barra de progreso + efectos ligados al scroll ---- */
const barra=$('#barra');
const words=(()=>{const sw=$('.scroll-words');sw.innerHTML=sw.textContent.trim().split(' ').map(w=>`<span>${w}</span>`).join(' ');return $$('span',sw)})();
const sw=$('.scroll-words');
const portada=$('#portada'), pw=$('#portadaWrap'), ptxt=$('.portada-txt');
const calle=$('#calle'), dims=$('#dims'), dimEls=$$('.dim');
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));

/* siluetas originales (SVG con piernas y brazos animados) */
const caras=['#ff6fb5','#2f4bff','#3ddc97','#ff7a3d','#a78bfa'];
const walkers=caras.map((c,i)=>{
  const d=document.createElement('div');d.className='walker';
  d.innerHTML=`<svg viewBox="0 0 100 130"><g class="cuerpo">
    <g class="brazo b"><rect x="45" y="58" width="9" height="34" rx="4.5" fill="${c}" opacity=".8"/></g>
    <g class="pierna b"><rect x="44" y="96" width="12" height="32" rx="6" fill="${c}" opacity=".8"/></g>
    <rect x="34" y="52" width="32" height="52" rx="14" fill="${c}"/>
    <circle cx="50" cy="32" r="17" fill="${c}"/>
    <g class="pierna"><rect x="44" y="96" width="12" height="32" rx="6" fill="${c}"/></g>
    <g class="brazo"><rect x="45" y="58" width="9" height="34" rx="4.5" fill="${c}"/></g>
  </g></svg>`;
  d.style.bottom=(12+(i%2)*1.5)+'vh';document.body.appendChild(d);return d;
});

function alScroll(){
  const h=innerHeight, y=scrollY, total=document.documentElement.scrollHeight-h;
  barra.style.width=(y/total*100)+'%';

  // palabras que se colorean
  const r=sw.getBoundingClientRect();
  const p=clamp((h*.75-r.top)/(r.height+h*.25));
  words.forEach((w,i)=>w.classList.toggle('on',i/words.length<p));

  // portada que se expande
  const rp=pw.getBoundingClientRect();
  const q=clamp(-rp.top/(rp.height-h));
  const e=1-Math.pow(1-clamp(q*1.6),3);
  const W=innerWidth,H=h;
  portada.style.width=(W*.34+(W-W*.34)*e)+'px';
  portada.style.height=(W*.26+(H-W*.26)*e)+'px';
  portada.style.borderRadius=(40*(1-e))+'px';
  portada.style.transform=`rotate(${(1-e)*-4}deg)`;
  ptxt.classList.toggle('on',e>.85);

  // siluetas cruzando la pantalla mientras se pasa por la calle
  const rc=calle.getBoundingClientRect();
  const c=clamp((h-rc.top)/(rc.height+h*.0));
  const activo=rc.top<h*.6&&rc.bottom>h*.35;
  walkers.forEach((w,i)=>{
    const v=clamp(c*1.5-i*.12,0,1.0);
    w.classList.toggle('on',activo&&v>0&&v<1);
    const dir=i%2?-1:1;
    const x=dir>0?-120+v*(innerWidth+240):innerWidth+120-v*(innerWidth+240);
    w.style.transform=`translateX(${x}px) scaleX(${dir})`;
  });

  // dimensiones una por una
  const rd=dims.getBoundingClientRect();
  const t=clamp(-rd.top/(rd.height-h));
  const n=Math.min(2,Math.floor(t*3.0));
  dimEls.forEach((el,i)=>el.classList.toggle('up',i<=n&&t>0.02));
}
addEventListener('scroll',alScroll,{passive:true});addEventListener('resize',alScroll);alScroll();

/* ---- Aparición de tarjetas ---- */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.12});
$$('.card').forEach((el,i)=>{el.style.transitionDelay=(i%3)*.1+'s';io.observe(el)});

/* ---- Color de fondo que cambia por sección ---- */
const secs=$$('[data-bg]');
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){document.body.style.background=e.target.dataset.bg;document.body.style.color=e.target.dataset.fg}}),{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>io2.observe(s));
// las dimensiones traen su propio color
$$('.dim').forEach(d=>d.style.pointerEvents='none');

/* ---- Etiqueta "Ver proyecto" que sigue al cursor ---- */
const tag=$('#cursorTag');
$$('.foto').forEach(f=>{
  f.addEventListener('mousemove',e=>{
    tag.style.left=e.clientX+'px';tag.style.top=e.clientY+'px';tag.classList.add('on');
    const b=f.getBoundingClientRect(),x=(e.clientX-b.left)/b.width-.5,y=(e.clientY-b.top)/b.height-.5;
    f.style.transform=`perspective(700px) rotateY(${x*14}deg) rotateX(${-y*14}deg)`;
  });
  f.addEventListener('mouseleave',()=>{tag.classList.remove('on');f.style.transform=''});
});

/* ---- Botones magnéticos ---- */
$$('.imán').forEach(b=>{
  b.addEventListener('mousemove',e=>{const r=b.getBoundingClientRect();
    b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.3}px,${(e.clientY-r.top-r.height/2)*.4}px)`});
  b.addEventListener('mouseleave',()=>b.style.transform='');
});

/* ---- Etiquetas arrastrables (y lanzan confeti al soltarse) ---- */
$$('[data-drag]').forEach(el=>{
  let sx,sy,ox=0,oy=0,drag=false;
  el.addEventListener('pointerdown',e=>{drag=true;sx=e.clientX;sy=e.clientY;el.setPointerCapture(e.pointerId);el.style.animation='none';el.style.opacity=1});
  el.addEventListener('pointermove',e=>{if(!drag)return;el.style.transform=`translate(${ox+e.clientX-sx}px,${oy+e.clientY-sy}px) rotate(${(e.clientX-sx)*.05}deg) scale(1.1)`});
  el.addEventListener('pointerup',e=>{if(!drag)return;drag=false;ox+=e.clientX-sx;oy+=e.clientY-sy;
    el.style.transition='transform .5s cubic-bezier(.3,1.8,.5,1)';el.style.transform=`translate(${ox}px,${oy}px) scale(1)`;
    setTimeout(()=>el.style.transition='',500);confeti(e.clientX,e.clientY,26)});
});

/* ---- Confeti ---- */
const cv=$('#confeti'),cx=cv.getContext('2d');let piezas=[],corre=false;
function ajusta(){cv.width=innerWidth;cv.height=innerHeight}ajusta();addEventListener('resize',ajusta);
function confeti(x,y,n=60){
  for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,v=4+Math.random()*9;
    piezas.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-6,r:Math.random()*6,vr:(Math.random()-.5)*.4,s:6+Math.random()*10,c:COLORES[i%6],f:Math.random()<.4?'c':'r',vida:110+Math.random()*60})}
  if(!corre){corre=true;requestAnimationFrame(paso)}
}
function paso(){
  cx.clearRect(0,0,cv.width,cv.height);
  piezas=piezas.filter(p=>p.vida-->0);
  piezas.forEach(p=>{p.vy+=.35;p.x+=p.vx;p.y+=p.vy;p.vx*=.99;p.r+=p.vr;
    cx.save();cx.translate(p.x,p.y);cx.rotate(p.r);cx.fillStyle=p.c;cx.globalAlpha=Math.min(1,p.vida/40);
    if(p.f==='c'){cx.beginPath();cx.arc(0,0,p.s/2,0,7);cx.fill()}else cx.fillRect(-p.s/2,-p.s/4,p.s,p.s/2);cx.restore()});
  if(piezas.length)requestAnimationFrame(paso);else{corre=false;cx.clearRect(0,0,cv.width,cv.height)}
}
$('#contacto').addEventListener('click',e=>{if(!e.target.closest('a'))confeti(e.clientX,e.clientY,90)});
$('.sticker').addEventListener('click',e=>confeti(e.clientX,e.clientY,70));

/* ---- Huevo de pascua: clic en el nombre cambia la paleta ---- */
let giro=0;
$('#nombre').addEventListener('click',()=>{giro=(giro+60)%360;document.documentElement.style.filter=`hue-rotate(${giro}deg)`;});

/* ---- Rastro de formas al mover el ratón por la portada ---- */
const hero=$('.hero');let ult=0;
hero.addEventListener('mousemove',e=>{
  const n=performance.now();if(n-ult<70)return;ult=n;
  const s=document.createElement('i');const sz=10+Math.random()*22;
  s.style.cssText=`position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:${sz}px;height:${sz}px;background:${COLORES[Math.random()*6|0]};border-radius:${Math.random()<.5?'50%':'4px'};pointer-events:none;z-index:1;transition:transform 1s,opacity 1s;transform:translate(-50%,-50%) rotate(0);opacity:.9`;
  document.body.appendChild(s);
  requestAnimationFrame(()=>{s.style.transform=`translate(-50%,${40+Math.random()*60}px) rotate(${Math.random()*360}deg) scale(.2)`;s.style.opacity=0});
  setTimeout(()=>s.remove(),1000);
});
