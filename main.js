/* Portafolio · animaciones con GSAP + Lenis (estilo estudio boutique) */
gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, CustomEase);
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const isTouch = matchMedia('(pointer: coarse)').matches;
const PRIMARY = '#de592f', BLUE = '#276ab8', AMBER = '#e4a052', GREEN = '#5bb086', SKY = '#8aaec7';
const WHITE = '#fdf8f5', BLACK = '#000';

/* ---------- Lenis (scroll suave) ---------- */
const lenis = new Lenis({ duration: isTouch ? 1 : 1.4, wheelMultiplier: .85, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) });
lenis.on('scroll', ScrollTrigger.update);
gsap.ticker.add(t => lenis.raf(t * 1000));
gsap.ticker.lagSmoothing(0);
lenis.stop();
$$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
  const t = $(a.getAttribute('href')); if (!t) return;
  e.preventDefault(); lenis.scrollTo(t, { offset: 0, duration: 1.6 });
}));

/* ---------- Ilustraciones provisionales (reemplazar por fotos) ---------- */
function rng(seed) { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; }
const PALS = [
  [PRIMARY, BLUE, WHITE, AMBER], [BLUE, PRIMARY, SKY, WHITE], [SKY, BLUE, PRIMARY, WHITE],
  [WHITE, BLUE, GREEN, AMBER], [AMBER, PRIMARY, BLUE, WHITE], [GREEN, BLUE, WHITE, SKY]
];
function art(seed, pal, w, h) {
  const r = rng(seed + 3); let out = `<rect width="${w}" height="${h}" fill="${pal[0]}"/>`;
  out += `<circle cx="${w * (.2 + r() * .6)}" cy="${h * (.14 + r() * .12)}" r="${w * (.08 + r() * .07)}" fill="${pal[3]}"/>`;
  let x = -w * .05; const base = h * .94;
  while (x < w) {
    const bw = w * (.16 + r() * .18), bh = h * (.28 + r() * .42), c = pal[1 + Math.floor(r() * 3)];
    const kind = r();
    if (kind < .3) out += `<path d="M${x} ${base}V${base - bh + bw / 2}a${bw / 2} ${bw / 2} 0 0 1 ${bw} 0V${base}Z" fill="${c}"/>`;
    else if (kind < .45) out += `<path d="M${x} ${base}L${x + bw / 2} ${base - bh}L${x + bw} ${base}Z" fill="${c}"/>`;
    else out += `<rect x="${x}" y="${base - bh}" width="${bw}" height="${bh}" fill="${c}"/>`;
    if (kind >= .45) {
      const wc = c === pal[0] ? pal[3] : pal[0];
      for (let yy = base - bh + bh * .12; yy < base - bh * .2; yy += bh * .2)
        for (let xx = x + bw * .15; xx < x + bw * .8; xx += bw * .3)
          out += `<rect x="${xx}" y="${yy}" width="${bw * .14}" height="${bh * .09}" fill="${wc}"/>`;
    }
    x += bw * (.9 + r() * .2);
  }
  out += `<rect y="${base}" width="${w}" height="${h - base}" fill="${pal[1]}"/>`;
  return out;
}

/* ---------- Proyectos (provisional: cambiar nombres, categorías e imágenes) ---------- */
// Para usar tus imágenes: en "imgs" pon las rutas, p. ej. ['img/proyecto-01/1.jpg','img/proyecto-01/2.jpg'].
// Mientras esté vacío se muestran ilustraciones provisionales.
const proyectos = [
  { n: 'PROYECTO 01', c: 'Residencial', imgs: [], d: 'Una vivienda pensada desde la luz y el recorrido. El proyecto organiza sus espacios alrededor de un patio que ordena la vida cotidiana y conecta los ambientes con el entorno inmediato.' },
  { n: 'PROYECTO 02', c: 'Cultural', imgs: [], d: 'Un espacio para el encuentro y la expresión. La propuesta juega con volúmenes simples y color para crear un hito reconocible, abierto a la comunidad y flexible a distintos usos.' },
  { n: 'PROYECTO 03', c: 'Educativo', imgs: [], d: 'Un equipamiento educativo que entiende el aprendizaje como una experiencia espacial. Aulas, patios y circulaciones se mezclan para fomentar la curiosidad y la convivencia.' },
  { n: 'PROYECTO 04', c: 'Urbano', imgs: [], d: 'Una intervención urbana que recupera el espacio público como lugar de pausa. Con gestos mínimos, el proyecto redefine recorridos, bordes y puntos de encuentro en la ciudad.' },
  { n: 'PROYECTO 05', c: 'Paisaje', imgs: [], d: 'Un diseño de paisaje que dialoga con la topografía y la vegetación existentes. La forma sigue al terreno para generar sombra, permanencia y un vínculo cercano con la naturaleza.' },
  { n: 'PROYECTO 06', c: 'Comercial', imgs: [], d: 'Un proyecto comercial donde la forma comunica la marca. Fachada, programa y materialidad construyen una identidad clara, cómoda para el usuario y memorable desde la calle.' },
  { n: 'PROYECTO 07', c: 'Vivienda', imgs: [], d: 'Una propuesta de vivienda colectiva que equilibra lo privado y lo compartido. Su tipología permite luz, ventilación y espacios comunes pensados para la vida en comunidad.' },
  { n: 'PROYECTO 08', c: 'Equipamiento', imgs: [], d: 'Un equipamiento que responde a una necesidad concreta del barrio. Su morfología compacta y su estética cercana lo convierten en un punto de referencia accesible y flexible.' }
];
const BRUSH = 'M25.007 729.507C25.007 729.507 136.507 1065.7 290.007 969.007C506.711 832.495 -164.765 175.16 89.5069 44.5066C315.057 -71.3883 462.507 559.507 615.507 515.007C768.507 470.507 615.507 25.0068 615.507 25.0068';
$('#grid').innerHTML = proyectos.map(({ n, c }, i) => `
<a class="p-card" href="#" role="button" data-i="${i}" aria-label="Ver ${n}">
  <div class="p-img">
    <svg viewBox="0 0 709 1012" preserveAspectRatio="xMidYMid slice">${art(i * 7 + 1, PALS[i % 6], 709, 1012)}</svg>
    <svg viewBox="0 0 709 1012" preserveAspectRatio="xMidYMid slice" style="pointer-events:none;overflow:visible">
      <defs><mask id="bm${i}" maskUnits="userSpaceOnUse" x="-200" y="-200" width="1109" height="1412"><path class="brush" d="${BRUSH}" stroke="#fff" stroke-width="0" stroke-linecap="round" stroke-linejoin="round" fill="none"/></mask></defs>
      <g mask="url(#bm${i})">${art(i * 7 + 1, PALS[(i + 3) % 6], 709, 1012)}</g>
    </svg>
  </div>
  <div class="p-detail"><div><div class="p-name">${n}</div><div class="p-cat">${c}</div></div>
  <div class="p-arrow"><svg viewBox="0 0 16 16"><path d="M3 13L13 3M5 3h8v8"/></svg></div></div>
</a>`).join('');

/* showcase */
const slideSizes = [[560, 720], [720, 720], [520, 720], [800, 720], [600, 720], [680, 720]];
const showTrack = $('#showTrack');
const mkSlides = () => slideSizes.map(([w, h], i) => `<div class="slide"><svg viewBox="0 0 ${w} ${h}">${art(i * 11 + 5, PALS[(i + 1) % 6], w, h)}</svg></div>`).join('');
showTrack.innerHTML = mkSlides() + mkSlides() + mkSlides();

/* ---------- utilidades ---------- */
const maskLines = (el, cls) => {
  const split = new SplitText(el, { type: 'lines', linesClass: cls });
  split.lines.forEach(l => { const m = document.createElement('span'); m.className = cls + '-mask hl-mask'; m.style.cssText = 'display:block;overflow:hidden;padding:.04em 0'; l.parentNode.insertBefore(m, l); m.appendChild(l); });
  return split.lines;
};

/* ---------- Intro: el logotipo principal es una puerta ---------- */
const INTRO_SOLO_PRIMERA_VISITA = false; // true = solo se muestra una vez por sesión
function runIntro() {
  const intro = $('#intro'), cam = $('#cam'), world = $('#world'), leaf = $('#leaf'), frame = $('#frame'), wall = $('#wall'), glow = $('#glow');
  const fx = $('#fx'), hint = $('#introHint'), ring = $('#knobRing'), hit = $('#doorHit');
  let finished = false, started = false, tl = null, idle = null;

  const finish = () => {
    if (finished) return; finished = true;
    intro.classList.add('done'); document.body.classList.remove('loading');
    lenis.start(); lenis.scrollTo(0, { immediate: true });
    document.dispatchEvent(new Event('ready'));
  };
  const seen = INTRO_SOLO_PRIMERA_VISITA && sessionStorage.getItem('introVista');
  if (reduce || seen || location.hash === '#sin-intro') { intro.classList.add('done'); finished = true; document.body.classList.remove('loading'); lenis.start(); document.dispatchEvent(new Event('ready')); return; }
  document.body.classList.add('loading');
  if (INTRO_SOLO_PRIMERA_VISITA) sessionStorage.setItem('introVista', '1');

  /* encuadre: el arco del logotipo (602 x 890) centrado y ajustado a la pantalla */
  let S = 1;
  const fit = () => { if (started) return; S = Math.min(innerWidth * .82 / 602, innerHeight * .78 / 890); gsap.set(cam, { scale: S, x: 60 * (1 - S), y: -110 * (1 - S), transformOrigin: '-60px 110px' }); };
  gsap.set(leaf, { transformOrigin: '373px 0px' });
  fit(); addEventListener('resize', fit);

  /* entrada suave + respiración mientras espera */
  gsap.from(world, { opacity: 0, scale: .94, duration: 1.1, ease: 'power3.out' });
  idle = gsap.to(world, { scale: 1.012, duration: 2.6, delay: 1.2, ease: 'sine.inOut', yoyo: true, repeat: -1 });
  hit.addEventListener('mouseenter', () => { if (!started) gsap.to(leaf, { rotationY: -2.2, duration: .5, ease: 'power2.out', overwrite: 'auto' }); });
  hit.addEventListener('mouseleave', () => { if (!started) gsap.to(leaf, { rotationY: 0, duration: .5, ease: 'power2.out', overwrite: 'auto' }); });

  /* ---- sonido sintetizado (sin archivos), con opción de silenciar ---- */
  let actx = null, master = null, muted = false;
  const audio = () => { try { return audio_(); } catch (e) { muted = true; return null; } };
  const audio_ = () => { if (!actx) { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null; actx = new AC(); master = actx.createGain(); master.gain.value = .8; master.connect(actx.destination); } if (actx.state === 'suspended') actx.resume(); return actx; };
  const noise = (dur) => { const b = actx.createBuffer(1, Math.ceil(actx.sampleRate * dur), actx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; const s = actx.createBufferSource(); s.buffer = b; return s; };
  const sonidoGolpe = (v = 1) => {
    if (muted || !audio()) return; const t = actx.currentTime;
    const o = actx.createOscillator(), g = actx.createGain(); o.type = 'sine';
    o.frequency.setValueAtTime(185, t); o.frequency.exponentialRampToValueAtTime(52, t + .13);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.95 * v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + .26);
    o.connect(g).connect(master); o.start(t); o.stop(t + .28);
    const n = noise(.08), f = actx.createBiquadFilter(), ng = actx.createGain(); f.type = 'lowpass'; f.frequency.value = 1100;
    ng.gain.setValueAtTime(.5 * v, t); ng.gain.exponentialRampToValueAtTime(.0001, t + .07);
    n.connect(f).connect(ng).connect(master); n.start(t);
  };
  const sonidoApertura = () => {
    if (muted || !audio()) return; const t = actx.currentTime;
    const o = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain(); o.type = 'sawtooth';
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(240, t + 1.1); f.type = 'bandpass'; f.frequency.value = 420; f.Q.value = 6;
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.06, t + .25); g.gain.linearRampToValueAtTime(.0001, t + 1.2);
    o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + 1.3);
  };
  const sonidoEntrada = () => {
    if (muted || !audio()) return; const t = actx.currentTime;
    const n = noise(1.8), f = actx.createBiquadFilter(), g = actx.createGain(); f.type = 'bandpass'; f.Q.value = .7;
    f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(2400, t + 1.6);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.22, t + 1.1); g.gain.linearRampToValueAtTime(.0001, t + 1.8);
    n.connect(f).connect(g).connect(master); n.start(t);
  };
  const btnSound = $('#introSound');
  btnSound.addEventListener('click', () => { muted = !muted; btnSound.setAttribute('aria-pressed', muted); btnSound.setAttribute('aria-label', muted ? 'Activar sonido' : 'Silenciar sonido'); $('#introSoundTxt').textContent = muted ? 'Silencio' : 'Sonido'; });

  /* ---- efectos de cada golpe: onda + polvo, en el punto tocado ---- */
  let tx = 574, ty = 520;
  const golpeFx = () => {
    const ondas = document.createElement('i'); ondas.style.cssText = `left:${tx - 40}px;top:${ty - 40}px;width:80px;height:80px;border:4px solid #fdf8f5`;
    fx.appendChild(ondas);
    gsap.fromTo(ondas, { scale: .2, opacity: .9 }, { scale: 3.2, opacity: 0, duration: .7, ease: 'power2.out', onComplete: () => ondas.remove() });
    for (let i = 0; i < 9; i++) {
      const p = document.createElement('i'), s = 5 + Math.random() * 9;
      p.style.cssText = `left:${tx}px;top:${ty}px;width:${s}px;height:${s}px;background:${['#fdf8f5', '#e4a052', '#8aaec7'][i % 3]}`;
      fx.appendChild(p);
      gsap.to(p, { x: (Math.random() - .5) * 220, y: (Math.random() - .3) * 200, opacity: 0, scale: .2, duration: .8 + Math.random() * .4, ease: 'power3.out', onComplete: () => p.remove() });
    }
  };
  const golpe = (v = 1) => {
    sonidoGolpe(v); golpeFx();
    gsap.fromTo(leaf, { rotationY: 0 }, { rotationY: -3.2 * v, duration: .05, yoyo: true, repeat: 3, ease: 'sine.inOut', overwrite: 'auto' });
    gsap.fromTo(world, { x: 0, rotation: 0 }, { x: (Math.random() < .5 ? -1 : 1) * 5 * v, rotation: .35 * v, duration: .05, yoyo: true, repeat: 3, ease: 'sine.inOut', onComplete: () => gsap.set(world, { x: 0, rotation: 0 }) });
    gsap.fromTo(leaf.firstElementChild, { filter: 'brightness(1.18)' }, { filter: 'brightness(1)', duration: .35, ease: 'power2.out' });
  };

  /* ---- secuencia completa ---- */
  const abrir = (cx, cy) => {
    if (started) return; started = true;
    audio(); idle.kill(); gsap.set(world, { scale: 1 });
    hit.disabled = true; hit.style.cursor = 'default';
    // punto del golpe en coordenadas del logotipo
    if (cx != null) { const r = world.getBoundingClientRect(), k = r.width / 1426; tx = Math.min(760, Math.max(390, (cx - r.left) / k)); ty = Math.min(880, Math.max(170, (cy - r.top) / k)); }
    hint.classList.add('gone'); ring.classList.add('gone');
    intro.classList.add('open'); // el fondo de la pantalla ya es el muro con la puerta recortada

    const kx = innerWidth / (400 * S), ky = innerHeight / (620 * S), K = 1.3 * Math.max(kx, ky);
    tl = gsap.timeline({ onComplete: finish });
    tl.call(() => golpe(.8), null, 0).call(() => golpe(1), null, .38).call(() => golpe(1.15), null, .9)
      // la puerta cruje y se abre hacia nosotros desde su bisagra
      .call(sonidoApertura, null, 1.45)
      .to(leaf, { rotationY: -7, duration: .35, ease: 'power2.out' }, 1.4)
      .to(leaf, { rotationY: -104, duration: 1.35, ease: 'power2.inOut' }, 1.75)
      .to(leaf.firstElementChild, { filter: 'brightness(.7)', duration: 1.35, ease: 'power1.inOut' }, 1.75)
      .fromTo(glow, { filter: 'brightness(.9)' }, { filter: 'brightness(1.12)', duration: 1.35, ease: 'sine.inOut' }, 1.75)
      // cámara: atravesamos el umbral
      .call(sonidoEntrada, null, 2.4)
      .to(cam, { scale: S * K, x: 60, y: -110, duration: 1.9, ease: 'power2.in' }, 2.4)
      .to(glow, { opacity: 0, duration: .8, ease: 'power1.inOut' }, 3.5)
      .call(() => document.dispatchEvent(new Event('ready')), null, 3.6)
      .to([wall, frame, leaf], { opacity: 0, duration: .55, ease: 'power1.inOut' }, 3.8);
  };
  hit.addEventListener('click', e => abrir(e.detail ? e.clientX : null, e.detail ? e.clientY : null));

  /* ---- saltar intro: la página principal carga igual ---- */
  const saltar = () => {
    if (finished) return;
    if (tl) tl.kill(); if (idle) idle.kill(); started = true; finished = true;
    gsap.killTweensOf([world, leaf, cam, glow, wall, frame]);
    document.body.classList.remove('loading'); lenis.start();
    document.dispatchEvent(new Event('ready'));
    gsap.to(intro, { opacity: 0, duration: .6, ease: 'power2.out', onComplete: () => intro.classList.add('done') });
  };
  $('#introSkip').addEventListener('click', saltar);
  addEventListener('keydown', e => { if (e.key === 'Escape' && !finished) saltar(); });
  addEventListener('pagehide', () => { if (actx) actx.close(); });
}

/* ---------- Hero ---------- */
function setupHero() {
  const lines = maskLines($('#heroHeading'), 'hero-line');
  const pills = $$('.hero .pill');
  const paths = $$('.hero-path path');
  gsap.set(lines, { y: '115%', opacity: 0 });
  gsap.set(pills, { opacity: 0, scale: .4, y: 20 });
  gsap.set($$('.hero .pill-t'), { y: '105%', opacity: 0 });
  gsap.set(paths, { drawSVG: '0%', strokeWidth: 0 });
  gsap.set('.hero-art svg', { scale: 1.15 });
  gsap.set('#header', { yPercent: -120 });

  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } }).timeScale(.75);
  tl.to(lines, { y: '0%', opacity: 1, duration: .85, stagger: .12, ease: 'back.out(1.4)' }, 0);
  pills.forEach((p, i) => {
    const t = .3 + i * .35;
    tl.to(p, { opacity: 1, scale: 1, y: 0, duration: .55, ease: 'back.out(2.5)' }, t)
      .to($('.pill-t', p), { y: '0%', opacity: 1, duration: .5, ease: 'back.out(1.6)' }, t + .15);
  });
  paths.forEach((p, i) => {
    tl.to(p, { drawSVG: '100%', duration: .9 }, .6 + i * .2).to(p, { strokeWidth: 30, duration: .9 }, .6 + i * .2);
  });
  tl.to('.hero-art svg', { scale: 1, duration: 1.6, ease: 'power3.out' }, 0)
    .to('#header', { yPercent: 0, duration: .8, ease: 'power3.out' }, .3);
  document.addEventListener('ready', () => tl.play(), { once: true });

  // parallax suave del arte
  gsap.to('.hero-art svg', { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.hero-art', start: 'top bottom', end: 'bottom top', scrub: true } });
  // trazos laterales se "respiran" al hacer scroll
  gsap.to('.hero-path', { y: 120, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
}

/* ---------- Franja curva de texto ---------- */
function setupMarquee() {
  const tp = $('#mqTP'); const unit = 'ESPACIO / FORMA / COLOR / TIPOLOGÍA / ';
  tp.textContent = unit.repeat(8);
  const len = tp.getComputedTextLength() / 8 || 1200;
  gsap.to(tp, { attr: { startOffset: -len }, duration: len / 75, ease: 'none', repeat: -1 });
  gsap.set(['.mq-bg', '.mq-mask'], { drawSVG: '100% 100%' });
  gsap.to(['.mq-bg', '.mq-mask'], { drawSVG: '0% 100%', duration: 1.3, ease: 'power2.out', scrollTrigger: { trigger: '#heroMarquee', start: 'top 95%', once: true },
    onComplete: () => $('.mq-group').removeAttribute('mask') });
}

/* ---------- Sobre mí: letras que se pintan con el scroll ---------- */
function setupAbout() {
  const para = $('#aboutPara'); const pills = $$('.about .pill');
  const split = new SplitText(para, { type: 'chars,words', charsClass: 'about-char' });
  const chars = split.chars;
  gsap.set(chars, { color: 'rgba(222,89,47,.45)' });
  gsap.set(pills, { opacity: 0, scale: .6, y: 24 });
  const dist = () => innerWidth < 480 ? 1150 : innerWidth < 992 ? 1550 : 2200;
  const tl = gsap.timeline({ scrollTrigger: { trigger: '.about', start: 'top top', end: () => '+=' + dist(), pin: true, scrub: .8, anticipatePin: 1, invalidateOnRefresh: true } });
  chars.forEach((c, i) => {
    const t = (i / chars.length) * 85;
    tl.to(c, { color: PRIMARY, scale: 1.12, rotation: () => gsap.utils.random(-4, 4), duration: 3.5, ease: 'power1.out' }, t)
      .to(c, { color: BLACK, scale: 1, rotation: 0, duration: 3.5, ease: 'power1.inOut' }, t + 3.5);
  });
  [35, 72, 96].forEach((at, i) => pills[i] && tl.to(pills[i], { opacity: 1, scale: 1, y: 0, duration: 6, ease: 'back.out(2)' }, at));
}

/* ---------- Carrusel infinito ---------- */
function setupShowcase() {
  let x = 0, setW = 0;
  const measure = () => { const s = $$('.slide', showTrack); setW = s[s.length / 3].offsetLeft - s[0].offsetLeft; };
  measure(); addEventListener('resize', measure); addEventListener('load', measure);
  let dir = -1;
  gsap.ticker.add((t, dt) => {
    const v = lenis.velocity || 0;
    if (Math.abs(v) > .1) dir = v > 0 ? -1 : 1;
    x += dir * (1.5 + Math.min(Math.abs(v) * .6, 14)) * (dt / 16.6);
    if (x <= -setW) x += setW; if (x > 0) x -= setW;
    gsap.set(showTrack, { x });
  });
  gsap.from('.slide', { yPercent: 12, opacity: 0, stagger: .08, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: '#showcase', start: 'top 85%', once: true } });
}

/* ---------- Proyectos ---------- */
function setupProjects() {
  maskLines($('#proyectos .sec-heading'), 'sh').forEach(l => gsap.from(l, { yPercent: 115, duration: .9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#proyectos .sec-head', start: 'top 80%' } }));
  ScrollTrigger.batch('.p-card', { start: 'top 90%', onEnter: els => gsap.fromTo(els, { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: .9, stagger: .12, ease: 'power3.out' }) });
  gsap.set('.p-card', { opacity: 0 });

  const tag = $('#cursorTag'); const qx = gsap.quickTo(tag, 'x', { duration: .35, ease: 'power3' }), qy = gsap.quickTo(tag, 'y', { duration: .35, ease: 'power3' });
  $$('.p-card').forEach(card => {
    const brush = $('.brush', card);
    const tl = gsap.timeline({ paused: true });
    tl.fromTo(brush, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: .8, ease: 'power2.out' }, 0).to(brush, { strokeWidth: 1200, duration: .8, ease: 'power2.out' }, 0);
    card.addEventListener('mouseenter', () => { tl.timeScale(1).play(); gsap.to(tag, { opacity: 1, scale: 1, duration: .3, ease: 'back.out(2)' }); });
    card.addEventListener('mouseleave', () => { tl.timeScale(1.6).reverse(); gsap.to(tag, { opacity: 0, scale: .5, duration: .2 }); });
    card.addEventListener('mousemove', e => { qx(e.clientX); qy(e.clientY); });
  });

  const end = $$('.projects-end .pill');
  gsap.set(end, { opacity: 0, scale: .5 });
  gsap.to(end, { opacity: 1, scale: 1, stagger: .18, duration: .6, ease: 'back.out(2.5)', scrollTrigger: { trigger: '.projects-end', start: 'top 60%' } });
  maskLines($('.end-para'), 'ep').forEach((l, i) => gsap.from(l, { yPercent: 115, duration: .9, delay: i * .1, ease: 'back.out(1.4)', scrollTrigger: { trigger: '.projects-end', start: 'top 70%' } }));
}


/* ---------- Ventana de proyecto con zoom ---------- */
function setupModal() {
  const modal = $('#modal'), panel = $('#modalPanel'), stage = $('#zoomStage'), inner = $('#zoomInner');
  let cur = 0, idx = 0, opener = null, open = false;
  const VIEWS = 3; // vistas provisionales por proyecto si no hay imágenes
  const count = p => p.imgs.length || VIEWS;
  const media = (p, i, thumb) => p.imgs.length
    ? `<img src="${p.imgs[i]}" alt="${p.n} - imagen ${i + 1}" ${thumb ? '' : 'draggable="false"'}>`
    : `<svg viewBox="0 0 709 1012" preserveAspectRatio="xMidYMid slice">${art(cur * 7 + 1 + i * 13, PALS[(cur + i * 2) % 6], 709, 1012)}</svg>`;

  function show(i, animate = true) {
    const p = proyectos[cur], n = count(p);
    idx = (i + n) % n;
    stage.classList.remove('zoomed');
    inner.style.transformOrigin = '50% 50%';
    inner.innerHTML = media(p, idx);
    if (animate) gsap.fromTo(inner.firstElementChild, { opacity: 0, x: 30 }, { opacity: 1, x: 0, duration: .45, ease: 'power3.out' });
    $('#mCount').textContent = `${idx + 1} / ${n}`;
    $$('.m-thumb').forEach((t, k) => t.classList.toggle('on', k === idx));
  }
  function openProject(i, from) {
    cur = i; opener = from; const p = proyectos[i];
    $('#mCat').textContent = p.c; $('#mTitle').textContent = p.n; $('#mDesc').textContent = p.d;
    $('#mMeta').innerHTML = `<dt>Tipología</dt><dd>${p.c}</dd><dt>Año</dt><dd>Por definir</dd><dt>Ubicación</dt><dd>Por definir</dd><dt>Superficie</dt><dd>Por definir</dd>`;
    $('#mThumbs').innerHTML = Array.from({ length: count(p) }, (_, k) => `<button class="m-thumb" aria-label="Imagen ${k + 1}" data-k="${k}">${media(p, k, true)}</button>`).join('');
    $$('.m-thumb').forEach(t => t.addEventListener('click', () => show(+t.dataset.k)));
    $('#mPrev').style.display = $('#mNext').style.display = count(p) > 1 ? '' : 'none';
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); open = true;
    lenis.stop(); gsap.to('#cursorTag', { opacity: 0, duration: .1 });
    show(0, false);
    // zoom desde la tarjeta: la ventana crece desde la posición de la imagen
    const pr = panel.getBoundingClientRect(), cr = from.querySelector('.p-img').getBoundingClientRect();
    const inset = `inset(${Math.max(0, cr.top - pr.top)}px ${Math.max(0, pr.right - cr.right)}px ${Math.max(0, pr.bottom - cr.bottom)}px ${Math.max(0, cr.left - pr.left)}px round 12px)`;
    gsap.fromTo('.modal-bg', { opacity: 0 }, { opacity: 1, duration: .5 });
    gsap.fromTo(panel, { clipPath: inset }, { clipPath: 'inset(0px 0px 0px 0px round 22px)', duration: .9, ease: 'power4.inOut', clearProps: 'clipPath' });
    gsap.fromTo(inner.firstElementChild, { scale: 1.25 }, { scale: 1, duration: 1.1, ease: 'power3.out', clearProps: 'transform' });
    gsap.from('.modal-info > *', { y: 30, opacity: 0, stagger: .08, duration: .7, delay: .45, ease: 'power3.out' });
    $('.modal-close').focus({ preventScroll: true });
  }
  function close() {
    if (!open) return; open = false;
    gsap.to(panel, { opacity: 0, y: 40, scale: .97, duration: .35, ease: 'power2.in' });
    gsap.to('.modal-bg', { opacity: 0, duration: .4, onComplete: () => {
      modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true');
      gsap.set(panel, { clearProps: 'all' }); lenis.start(); if (opener) opener.focus({ preventScroll: true });
    } });
  }
  $$('.p-card').forEach(card => card.addEventListener('click', e => { e.preventDefault(); openProject(+card.dataset.i, card); }));
  $$('[data-close]').forEach(b => b.addEventListener('click', close));
  $('#mPrev').addEventListener('click', () => show(idx - 1));
  $('#mNext').addEventListener('click', () => show(idx + 1));
  addEventListener('keydown', e => {
    if (!open) return;
    if (e.key === 'Escape') close();
    else if (e.key === 'ArrowRight') show(idx + 1);
    else if (e.key === 'ArrowLeft') show(idx - 1);
  });
  // zoom: clic alterna, el raton mueve el encuadre
  const origin = e => { const r = stage.getBoundingClientRect(); inner.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; };
  stage.addEventListener('click', e => { origin(e); stage.classList.toggle('zoomed'); });
  stage.addEventListener('mousemove', e => { if (stage.classList.contains('zoomed')) origin(e); });
}

/* ---------- Dimensiones: trazo negro + capas que se abren ---------- */
function setupServices() {
  maskLines($('#dims .sec-heading'), 'sv').forEach(l => gsap.from(l, { yPercent: 115, duration: .9, ease: 'back.out(1.4)', scrollTrigger: { trigger: '#dims .sec-head', start: 'top 80%' } }));
  const body = $('#servBody'), path = $('#servPath'), layers = $$('.layer', body);
  gsap.set(path, { drawSVG: '0%' });
  const data = layers.map(l => {
    const icon = $('.s-icon', l), para = $('.s-para', l);
    const w = icon.getBoundingClientRect().width;
    gsap.set(icon, { width: 0, scale: 0, opacity: 0 });
    gsap.set(para, { xPercent: -50, scale: 0, opacity: 0, rotation: 0 });
    return { icon, para, w };
  });
  const tl = gsap.timeline({ scrollTrigger: { trigger: body, start: 'top 70%', end: 'bottom 70%', scrub: 1.2, invalidateOnRefresh: true } });
  tl.to(path, { drawSVG: '100%', ease: 'none', duration: 1 }, 0);
  data.forEach((d, i) => {
    const t = .08 + (i / (data.length - 1)) * .62;
    tl.to(d.icon, { width: d.w, scale: 1, opacity: 1, duration: .14, ease: 'back.out(1.6)' }, t)
      .to(d.para, { scale: 1, opacity: 1, rotation: gsap.utils.random(-4, 4), duration: .14, ease: 'back.out(2)' }, t + .08);
  });
}

/* ---------- Footer ---------- */
function setupFooter() {
  const heads = $$('.footer-heading'); const inner = heads.map(h => { const m = document.createElement('span'); m.className = 'fh-mask'; const s = document.createElement('span'); s.style.display = 'block'; s.innerHTML = h.innerHTML; h.innerHTML = ''; m.appendChild(s); h.appendChild(m); return s; });
  gsap.set(inner, { yPercent: 115, opacity: 0 });
  gsap.to(inner, { yPercent: 0, opacity: 1, duration: .8, stagger: .1, ease: 'back.out(1.6)', scrollTrigger: { trigger: '.footer', start: 'top 80%' } });
  gsap.from('.footer-sub,.f-item', { y: 30, opacity: 0, stagger: .1, duration: .8, scrollTrigger: { trigger: '.footer', start: 'top 70%' } });

  const logo = $('#footerBtm'); let bounced = false;
  gsap.set(logo, { scaleY: .15 });
  ScrollTrigger.create({ trigger: '.footer', start: 'top bottom', end: 'bottom bottom',
    onUpdate: self => {
      const vel = Math.min(Math.abs(self.getVelocity() || 0) / 1500, .25);
      if (self.progress >= .9) { if (!bounced) { bounced = true; gsap.killTweensOf(logo); gsap.to(logo, { scaleY: 1, duration: 1.4, ease: 'elastic.out(1.2,.35)', overwrite: 'auto' }); } }
      else { bounced = false; const base = self.direction === 1 ? .15 + self.progress * 1.15 + vel : .15 + self.progress * .95;
        gsap.to(logo, { scaleY: Math.max(.15, Math.min(base, 1.4)), duration: .1, ease: 'power1.out', overwrite: 'auto' }); }
    },
    onLeaveBack: () => { bounced = false; gsap.to(logo, { scaleY: .15, duration: .25, overwrite: 'auto' }); } });
}

/* ---------- Botones y menú ---------- */
function setupButtons() {
  $$('.nav-pill').forEach(p => { const path = $('path', p); gsap.set(path, { drawSVG: '0% 0%' });
    p.addEventListener('mouseenter', () => gsap.fromTo(path, { drawSVG: '0% 0%' }, { drawSVG: '0% 100%', duration: .5, ease: 'power2.out', overwrite: true }));
    p.addEventListener('mouseleave', () => gsap.to(path, { drawSVG: '100% 100%', duration: .35, ease: 'power2.in', overwrite: true })); });
  $$('.cta').forEach(b => { const a = $('.cta-arrow', b);
    b.addEventListener('mouseenter', () => gsap.fromTo(a, { rotation: 0 }, { rotation: 45, duration: .4, ease: 'back.out(2)' }));
    b.addEventListener('mouseleave', () => gsap.to(a, { rotation: 0, duration: .3 })); });
}

/* ---------- Arranque ---------- */
(document.fonts && document.fonts.ready ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 2500))]) : Promise.resolve()).then(() => {
  setupHero(); setupMarquee(); setupAbout(); setupShowcase(); setupProjects(); setupModal(); setupServices(); setupFooter(); setupButtons();
  ScrollTrigger.refresh();
  runIntro();
});
