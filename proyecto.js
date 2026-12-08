/* Página individual de proyecto: se arma a partir de proyectos-data.js (?p=<slug>) */
gsap.registerPlugin(ScrollTrigger, SplitText);
const $ = (s, c = document) => c.querySelector(s), $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(hover: none)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const slug = new URLSearchParams(location.search).get('p') || location.hash.slice(1);
const idx = PROJECTS.findIndex(p => p.slug === slug);
if (idx < 0) { location.replace('index.html#proyectos'); throw new Error('Proyecto no encontrado'); }
const P = PROJECTS[idx], NEXT = PROJECTS[(idx + 1) % PROJECTS.length], isLast = idx === PROJECTS.length - 1;
const src = (p, s) => `img/proyectos/${p.f}/${s}.webp`;
const tagHTML = (p, cls = 'pj-tag') => p.dims.map(k => `<span class="${cls}" style="background:${DIMS[k].c};color:${DIMS[k].ink}">Dimensión ${DIMS[k].n.toLowerCase()}</span>`).join('');
const paras = p => (Array.isArray(p) ? p : [p]).map(t => `<p>${esc(t)}</p>`).join('');
document.title = `${P.title} · Why? Studio`;
$('meta[name=description]').content = `${P.title}: ${P.q} Proyecto de Daniela Váquiz · Why? Studio.`;

/* ---------- bloques editoriales ---------- */
const capHTML = c => { if (!c) return ''; const [a, ...r] = c.split(' · '); return r.length ? `<figcaption class="pj-cap"><b>${esc(a)}</b>${esc(r.join(' · '))}</figcaption>` : `<figcaption class="pj-cap">${esc(c)}</figcaption>`; };
const img = (s, alt, cls = '', cap = '') => `<figure class="pj-fig ${cls}" data-zoom data-alt="${esc(alt)}"><img src="${src(P, s)}" alt="${esc(alt)}" loading="lazy" decoding="async"></figure>`;
const altOf = (s, extra) => extra || `${P.title}${/^\d/.test(s) ? '' : ''} · imagen del proyecto`;
const blocks = P.blocks.map(b => {
  if (b.t === 'full') return `<div class="pj-blk pj-full">${img(b.s, b.alt || `${P.title} · vista principal`)}${capHTML(b.cap)}</div>`;
  if (b.t === 'lamina') return `<div class="pj-blk"><div class="pj-lam ${b.bg === 'white' ? 'white' : ''}">${img(b.s, b.alt || `${P.title} · lámina`)}</div>${capHTML(b.cap)}</div>`;
  if (b.t === 'split') {
    const txt = `<div class="pj-st"><h3>${esc(b.k)}</h3>${b.list ? `<ol>${b.list.map(x => `<li>${esc(x)}</li>`).join('')}</ol>` : ''}${paras(b.p)}</div>`;
    const cls = ['pj-blk pj-split', b.flip && 'flip', b.wide && 'wide', b.tall && 'tall', b.tint && 'tint'].filter(Boolean).join(' ');
    return `<div class="${cls}">${img(b.s, b.alt || `${P.title} · ${b.k}`)}${txt}</div>`;
  }
  if (b.t === 'duo' || b.t === 'trio') return `<div class="pj-blk"><div class="pj-row ${b.t}">${b.s.map(s => img(s, b.alt || `${P.title} · imagen`)).join('')}</div>${capHTML(b.cap)}</div>`;
  if (b.t === 'obj') return `<div class="pj-blk pj-obj">${b.k ? `<h3>${esc(b.k)}</h3>` : ''}${b.p ? `<p class="pj-op">${esc(b.p)}</p>` : ''}<div class="pj-items ${b.items.length === 1 ? 'one' : ''}">${b.items.map(it => `<figure>${img(it.s, it.cap || b.k || `${P.title} · imagen`, 'cut')}${capHTML(it.cap)}</figure>`).join('')}</div></div>`;
  return '';
}).join('');

const arrowSvg = '<svg viewBox="0 0 16 16"><path d="M3 13L13 3M5 3h8v8"/></svg>';
$('#pj').innerHTML = `
<header class="pj-hero">
  <div class="pj-intro">
    <div class="pj-kicker"><span class="n">${P.num}</span><span>Proyecto</span>${P.badge ? `<span class="pj-badge">★ ${esc(P.badge)}</span>` : ''}</div>
    <h1 class="pj-title" id="pjTitle">${esc(P.title)}</h1>
    <div class="pj-tags">${tagHTML(P)}</div>
    <p class="pj-sub" style="--bar:${DIMS[P.main].c}">${esc(P.sub)}</p>
    <dl class="pj-meta">
      <div><dt>Tipología</dt><dd>${esc(P.tipologia)}</dd></div>
      <div><dt>Modalidad</dt><dd>${esc(P.modalidad)}</dd></div>
      <div><dt>Año</dt><dd>${esc(P.year)}</dd></div>
    </dl>
  </div>
  <div class="pj-question">
    <div class="pj-eyebrow">La pregunta</div>
    <h2 class="pj-q" id="pjQ">${esc(P.q)}</h2>
    <div class="pj-desc">${P.desc.map(t => `<p>${esc(t)}</p>`).join('')}</div>
  </div>
</header>
<section class="pj-sheet" id="sheet">${blocks}</section>
<a class="pj-next" href="${'proyecto.html?p=' + NEXT.slug}" data-nav data-title="${esc(NEXT.title)}" aria-label="${isLast ? 'Volver al primer proyecto' : 'Siguiente proyecto'}: ${esc(NEXT.title)}">
  <div class="pj-next-l">${isLast ? 'Volver al primer proyecto' : 'Siguiente proyecto'}</div>
  <div class="pj-next-row">
    <div>
      <div class="pj-next-t"><span class="pj-next-n">${NEXT.num}</span>${esc(NEXT.title)}</div>
      <div class="pj-next-tags">${tagHTML(NEXT)}</div>
      <span class="pj-next-go">Ver proyecto<i>${arrowSvg}</i></span>
    </div>
    <div class="pj-next-img"><img src="${src(NEXT, NEXT.cover.s)}" alt="" style="object-position:${NEXT.cover.pos || '50% 50%'}" loading="lazy"></div>
  </div>
</a>
<footer class="pj-end"><a href="index.html?volver#proyectos" data-nav>Volver al índice de proyectos</a><small>Why? Studio · Daniela Váquiz</small></footer>`;

/* imágenes en fila: cada una ocupa ancho proporcional a su forma para que alineen en altura */
$$('.pj-row').forEach(row => $$('.pj-fig', row).forEach(f => {
  const i = $('img', f); const set = () => { f.style.flex = `${(i.naturalWidth / i.naturalHeight).toFixed(3)} 1 0`; };
  i.complete && i.naturalWidth ? set() : i.addEventListener('load', set);
}));

/* ---------- desplazamiento suave ---------- */
const lenis = new Lenis({ duration: isTouch ? 1 : 1.3, wheelMultiplier: .9 });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000)); gsap.ticker.lagSmoothing(0);

/* ---------- visor con zoom ---------- */
const lb = $('#lb'), lbStage = $('#lbStage'), lbImg = $('#lbImg'), lbCap = $('#lbCap');
const openLb = fig => {
  const im = $('img', fig); lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt; lbCap.textContent = fig.dataset.alt || '';
  lbStage.classList.remove('zoomed'); lb.classList.add('open'); lb.setAttribute('aria-hidden', 'false'); lenis.stop();
  gsap.fromTo(lbStage, { opacity: 0, scale: .96 }, { opacity: 1, scale: 1, duration: .4, ease: 'power3.out' }); $('#lbClose').focus({ preventScroll: true });
};
const closeLb = () => { if (!lb.classList.contains('open')) return; lb.classList.remove('open'); lb.setAttribute('aria-hidden', 'true'); lenis.start(); };
$$('[data-zoom]').forEach(f => f.addEventListener('click', () => openLb(f)));
lbImg.addEventListener('click', e => { lbStage.classList.toggle('zoomed'); if (lbStage.classList.contains('zoomed')) { const r = lbImg.getBoundingClientRect(); requestAnimationFrame(() => { lbStage.scrollLeft = (lbStage.scrollWidth - lbStage.clientWidth) / 2; lbStage.scrollTop = 0; }); } });
$('#lbClose').addEventListener('click', closeLb);
lb.addEventListener('click', e => { if (e.target === lb || e.target === lbStage) closeLb(); });
addEventListener('keydown', e => { if (e.key === 'Escape') closeLb(); });

/* ---------- transición entre páginas ---------- */
const curtain = $('#curtain'), curtainTxt = $('#curtainTxt');
let leaving = false;
gsap.set(curtain, { y: 0, yPercent: sessionStorage.getItem('pjT') !== null && !reduce ? 0 : 101 }); // y:0 anula el translate del CSS
$$('[data-nav]').forEach(a => a.addEventListener('click', e => {
  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
  e.preventDefault(); if (leaving) return; leaving = true;
  const go = () => { sessionStorage.setItem('pjT', a.dataset.title || ''); location.href = a.href; };
  if (reduce) return go();
  curtainTxt.textContent = a.dataset.title || '';
  gsap.fromTo(curtain, { yPercent: 101 }, { yPercent: 0, duration: .75, ease: 'power3.inOut', onComplete: go });
  gsap.fromTo(curtainTxt, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .5, delay: .35, ease: 'power3.out' });
}));
addEventListener('pageshow', e => { if (e.persisted) { leaving = false; gsap.set(curtain, { y: 0, yPercent: 101 }); } });

/* ---------- animaciones de entrada ---------- */
function intro() {
  const lines = (el, cls) => { const sp = new SplitText(el, { type: 'lines', linesClass: cls }); sp.lines.forEach(l => { const m = document.createElement('span'); m.className = 'hl-mask'; l.parentNode.insertBefore(m, l); m.appendChild(l); }); return sp.lines; };
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  const tLines = lines('#pjTitle', 'pjt'), qLines = lines('#pjQ', 'pjq');
  tl.from('.pj-kicker', { y: 20, opacity: 0, duration: .6 }, 0)
    .from(tLines, { yPercent: 115, duration: 1, stagger: .1, ease: 'back.out(1.3)' }, .1)
    .from('.pj-tag', { scale: .5, opacity: 0, stagger: .12, duration: .6, ease: 'back.out(2.5)' }, .55)
    .from('.pj-sub', { y: 24, opacity: 0, duration: .7 }, .7)
    .from('.pj-meta > div', { y: 20, opacity: 0, stagger: .08, duration: .6 }, .8)
    .from('.pj-eyebrow', { y: 20, opacity: 0, duration: .6 }, .35)
    .from(qLines, { yPercent: 115, duration: .9, stagger: .09, ease: 'back.out(1.2)' }, .45)
    .from('.pj-desc p', { y: 26, opacity: 0, stagger: .12, duration: .8 }, .85)
    .from('.pj-sheet', { y: 70, opacity: 0, duration: 1 }, .6);
}
const revealOnScroll = () => {
  $$('.pj-blk').forEach(b => {
    const figs = $$('.pj-fig', b);
    gsap.from(b, { y: 70, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: b, start: 'top 88%', once: true } });
    figs.forEach(f => { const im = $('img', f); if (!f.classList.contains('cut')) gsap.from(im, { scale: 1.12, duration: 1.5, ease: 'power3.out', scrollTrigger: { trigger: f, start: 'top 92%', once: true } }); });
  });
  gsap.from('.pj-next-img', { clipPath: 'inset(0 0 100% 0 round 18px)', duration: 1.2, ease: 'power4.inOut', scrollTrigger: { trigger: '.pj-next', start: 'top 65%', once: true } });
  gsap.from('.pj-next-t,.pj-next-tags,.pj-next-go', { y: 50, opacity: 0, stagger: .1, duration: .9, ease: 'power3.out', scrollTrigger: { trigger: '.pj-next', start: 'top 65%', once: true } });
};

const start = () => {
  const came = sessionStorage.getItem('pjT'); sessionStorage.removeItem('pjT');
  if (!reduce) {
    if (came !== null) { // llegada desde otra página: la cortina se levanta
      curtainTxt.textContent = came || ''; gsap.set(curtain, { yPercent: 0 });
      gsap.to(curtain, { yPercent: -101, duration: .8, delay: .25, ease: 'power3.inOut', onStart: intro });
    } else intro();
    revealOnScroll();
  }
  ScrollTrigger.refresh();
};
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : Promise.resolve()).then(start);
