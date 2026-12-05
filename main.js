// Proyectos (provisionales: reemplazar títulos, medidas e imágenes)
const proyectos=[...Array(8)].map((_,i)=>({t:'Proyecto 0'+(i+1),d:'Dimensiones por definir',c:['#2b5cff','#ff7ab8','#ffc94d','#7ad0a8','#9a7aff','#ff8a5c','#5cc8ff','#c0c0c0'][i]}));
const grid=document.getElementById('grid');
grid.innerHTML=proyectos.map(p=>`<article class="card"><div class="foto"><div style="--c:${p.c}"></div></div><h3>${p.t}</h3><small>${p.d}</small></article>`).join('');

// Titular letra por letra
document.querySelectorAll('.titular .linea').forEach((ln,li)=>{
  const wrap=(n)=>{[...n.childNodes].forEach(c=>{
    if(c.nodeType===3){const f=document.createDocumentFragment();[...c.textContent].forEach((ch,i)=>{const s=document.createElement('span');s.className='l';s.textContent=ch===' '?' ':ch;s.style.animationDelay=(li*.25+i*.04)+'s';f.appendChild(s)});c.replaceWith(f)}
    else wrap(c)})};
  wrap(ln);
});

// Palabras que se colorean con el scroll
const sw=document.querySelector('.scroll-words');
sw.innerHTML=sw.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
const words=[...sw.querySelectorAll('span')];
function pinta(){const r=sw.getBoundingClientRect(),h=innerHeight;
  const p=Math.min(1,Math.max(0,(h*.8-r.top)/(r.height+h*.3)));
  words.forEach((w,i)=>w.classList.toggle('on',i/words.length<p));}
addEventListener('scroll',pinta,{passive:true});pinta();

// Aparición al hacer scroll
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('vis');io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll('.card,.dim').forEach((el,i)=>{el.style.transitionDelay=(i%4)*.08+'s';io.observe(el)});

// Etiqueta "Ver proyecto" siguiendo el cursor
const tag=document.getElementById('cursorTag');
document.querySelectorAll('.foto').forEach(f=>{
  f.addEventListener('mousemove',e=>{tag.style.left=e.clientX+'px';tag.style.top=e.clientY+'px';tag.classList.add('on')});
  f.addEventListener('mouseleave',()=>tag.classList.remove('on'));
});
