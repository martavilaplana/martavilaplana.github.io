// Página de UX/UI: caso Reciclapp (curso de Diseño de interfaces UX/UI, CIFO 2024).

const V_T = {
  es: {
    v_title: 'UX/UI · Marta Vilaplana',
    u_pdf: 'Ver la presentación completa (PDF)',
    v_h1: 'UX/UI',
    v_intro: 'Reciclapp, la WebApp que diseñé en el curso de Diseño de interfaces UX/UI del CIFO (2024): de la investigación al prototipo, con test de usuarios en cada fase.',
    v_filter: 'Filtrar', v_all: 'Todo', v_play: 'Reproducir', v_empty: '', v_back: 'Volver al inicio',
    v_team: 'Equipo', v_edit: 'Montaje', v_open: 'Ver en YouTube',
    v_more: 'Saber más del proyecto', v_reto: 'El reto', v_role: 'Mi papel', v_where: 'Contexto', v_tools: 'Herramientas', v_kit: 'Material',
    v_blocked: 'Este reproductor no puede abrirse aquí.'
  },
  ca: {
    v_title: 'UX/UI · Marta Vilaplana',
    u_pdf: 'Mira la presentació completa (PDF)',
    v_h1: 'UX/UI',
    v_intro: 'Reciclapp, la WebApp que vaig dissenyar al curs de Disseny d’interfícies UX/UI del CIFO (2024): de la recerca al prototip, amb test d’usuaris a cada fase.',
    v_filter: 'Filtra', v_all: 'Tot', v_play: 'Reprodueix', v_empty: '', v_back: 'Torna a l’inici',
    v_team: 'Equip', v_edit: 'Muntatge', v_open: 'Mira-ho a YouTube',
    v_more: 'Més sobre el projecte', v_reto: 'El repte', v_role: 'El meu paper', v_where: 'Context', v_tools: 'Eines', v_kit: 'Material',
    v_blocked: 'Aquest reproductor no es pot obrir aquí.'
  }
};
Object.keys(V_T).forEach(l => Object.assign(T[l], V_T[l]));

const SECTORS = {
  reciclapp: { es: 'Reciclapp', ca: 'Reciclapp', intro: { es: 'Una WebApp para facilitar el reciclaje en casa y crear una comunidad local comprometida con el medio ambiente.', ca: 'Una WebApp per facilitar el reciclatge a casa i crear una comunitat local compromesa amb el medi ambient.' } }
};
const ORDER_V = ['reciclapp'];
const TEAM = {}, TEAM_CA = {};
const C = 'CIFO';

const VPROJECTS = [
  { slug: 'prototipo', sector: 'reciclapp', client: C, feat: 1,
    v: [{ mp4: 'reciclapp-prototipo', w: 16, h: 9 }],
    es: ['El prototipo', 'Prototipo de alta fidelidad para móvil: tareas de reciclaje compartidas con el hogar, mapa de puntos limpios, escáner de residuos, vecindario y asistente virtual.'],
    ca: ['El prototip', 'Prototip d’alta fidelitat per a mòbil: tasques de reciclatge compartides amb la llar, mapa de punts nets, escàner de residus, veïnat i assistent virtual.'] },
  { slug: 'investigacion', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-03' }, { slide: 'reciclapp-04' }, { slide: 'reciclapp-05' }],
    es: ['Encargo e investigación', 'Diseñar una WebApp que haga del reciclaje un hábito accesible. Analicé apps similares con un benchmarking y un test heurístico: Reciclapp se diferencia por su enfoque educativo, la comunidad y el escáner de residuos.'],
    ca: ['Encàrrec i recerca', 'Dissenyar una WebApp que faci del reciclatge un hàbit accessible. Vaig analitzar apps semblants amb un benchmarking i un test heurístic: Reciclapp es diferencia pel seu enfocament educatiu, la comunitat i l’escàner de residus.'] },
  { slug: 'publico', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-06' }, { slide: 'reciclapp-07' }, { slide: 'reciclapp-08' }],
    es: ['Público objetivo', 'Dos perfiles muy distintos: Pau, un estudiante que comparte piso, y María, una jubilada con poca experiencia tecnológica. Sus user personas y journey maps marcaron las oportunidades: videotutoriales, progreso, comunidad y recordatorios.'],
    ca: ['Públic objectiu', 'Dos perfils molt diferents: en Pau, un estudiant que comparteix pis, i la Maria, una jubilada amb poca experiència tecnològica. Les seves user personas i journey maps van marcar les oportunitats: videotutorials, progrés, comunitat i recordatoris.'] },
  { slug: 'arquitectura', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-09' }, { slide: 'reciclapp-10' }],
    es: ['Arquitectura de la información', 'Un content map que organiza la app en secciones claras: gestión de residuos, información por barrio, usuario, comunidad, chatbot y equipo.'],
    ca: ['Arquitectura de la informació', 'Un content map que organitza l’app en seccions clares: gestió de residus, informació per barri, usuari, comunitat, xatbot i equip.'] },
  { slug: 'wireframes', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-11' }, { slide: 'reciclapp-12' }, { slide: 'reciclapp-13' }, { slide: 'reciclapp-14' }],
    es: ['Wireframes y test de usuarios', 'Wireframes de las pantallas principales y un primer test con usuarios, que señaló mejoras en el calendario, los logros, el buscador y los textos de apoyo de los iconos.'],
    ca: ['Wireframes i test d’usuaris', 'Wireframes de les pantalles principals i un primer test amb usuaris, que va assenyalar millores al calendari, els assoliments, el cercador i els textos de suport de les icones.'] },
  { slug: 'design-system', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-15' }, { slide: 'reciclapp-16' }, { slide: 'reciclapp-17' }],
    es: ['Identidad y design system', 'Logo, paleta (menta, bosque, música y carbón) y un design system con accesibilidad AAA para mantener la coherencia en toda la app.'],
    ca: ['Identitat i design system', 'Logo, paleta (menta, bosc, música i carbó) i un design system amb accessibilitat AAA per mantenir la coherència a tota l’app.'] },
  { slug: 'test-final', sector: 'reciclapp', client: C,
    v: [{ slide: 'reciclapp-18' }, { slide: 'reciclapp-19' }],
    es: ['Test del prototipo', 'El test final dio una satisfacción alta (4,5/5): la navegación y la búsqueda de residuos funcionan, con ajustes pendientes en la cuenta, el mapa y el asistente virtual.'],
    ca: ['Test del prototip', 'El test final va donar una satisfacció alta (4,5/5): la navegació i la cerca de residus funcionen, amb ajustos pendents al compte, el mapa i l’assistent virtual.'] }
];

const INFO = {
  'prototipo': { role: ['Proyecto individual: investigación, arquitectura, wireframes, test de usuarios, design system y prototipo', 'Projecte individual: recerca, arquitectura, wireframes, test d’usuaris, design system i prototip'], where: ['Curso de Diseño de interfaces UX/UI, CIFO (2024)', 'Curs de Disseny d’interfícies UX/UI, CIFO (2024)'], tools: ['Figma'] }
};

let vfilter = 'all';
// En la previsualización de Claude los reproductores externos están bloqueados: allí el play abre YouTube
const CAN_EMBED = !/claude|anthropic/.test(location.hostname);
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';

function videoItem(p, x, i) {
  const t = T[lang];
  if (x.loop) return `<li><div class="vid vid--loop" style="--ar:${x.w}/${x.h};height:min(var(--mh), ${x.h}px)"><video data-src="${BASE}video/${x.loop}.mp4" poster="${BASE}img/video/${x.loop}.webp" muted loop playsinline preload="none" aria-label="${p[lang][0]}"></video></div></li>`;
  if (x.slide) return `<li><a class="vid vid--loop vid--slide" style="--ar:16/9" href="${BASE}img/ux/${x.slide}.webp" target="_blank" rel="noopener" aria-label="${p[lang][0]} (${i + 1}/${p.v.length})"><img src="${BASE}img/ux/${x.slide}.webp" alt="" loading="lazy" decoding="async"></a></li>`;
  const name = x.label || `${p[lang][0]} ${p.v.length > 1 ? `(${i + 1}/${p.v.length})` : ''}`.trim();
  if (x.mp4) {
    return `<li><button type="button" class="vid vid--mp4" style="--ar:${x.w}/${x.h}" data-mp4="${BASE}video/${x.mp4}.mp4"${x.mute ? ' data-mute="1"' : ''} aria-label="${t.v_play}: ${name}">
      <img src="${BASE}img/video/${x.mp4}.webp" alt="" loading="lazy" decoding="async"><span class="vid__play">${PLAY}</span></button></li>`;
  }
  const thumb = x.safe === false
    ? `<span class="vid__card"><span>${x.label || p[lang][0]}</span></span>`
    : `<img src="https://i.ytimg.com/vi/${x.yt}/hqdefault.jpg" alt="" loading="lazy" decoding="async" onerror="this.outerHTML='<span class=&quot;vid__card&quot;><span>${(x.label || p[lang][0]).replace(/'/g, '’')}</span></span>'">`;
  if (!CAN_EMBED) return `<li><a class="vid vid--yt" style="--ar:${x.w ? x.w + '/' + x.h : '16/9'}" href="https://www.youtube.com/watch?v=${x.yt}" target="_blank" rel="noopener" aria-label="${t.v_play}: ${name}">${thumb}<span class="vid__play">${PLAY}</span></a></li>`;
  return `<li><button type="button" class="vid vid--yt" style="--ar:${x.w ? x.w + '/' + x.h : '16/9'}" data-yt="${x.yt}" aria-label="${t.v_play}: ${name}">${thumb}<span class="vid__play">${PLAY}</span></button></li>`;
}

function renderPage() {
  if (lang === 'en' && typeof enify === 'function') enify();
  const t = T[lang];
  const used = ORDER_V.filter(k => VPROJECTS.some(p => p.sector === k));
  document.getElementById('filters').innerHTML = ['all', ...used].map(k =>
    `<button type="button" data-filter="${k}" aria-pressed="${k === vfilter}">${k === 'all' ? t.v_all : SECTORS[k][lang]}</button>`).join('');
  document.getElementById('projects').innerHTML = used.filter(k => vfilter === 'all' || vfilter === k).map(k => `
    <li class="group" ${k === 'nova' ? 'id="nova-media"' : ''}>
      <div class="group__head">
        <h2 class="group__title">${SECTORS[k][lang]}</h2>
        <p class="group__intro">${SECTORS[k].intro[lang]}</p>
      </div>
      <ul class="group__list">${VPROJECTS.filter(p => p.sector === k).map(p => {
        const I = INFO[p.slug] || {}, L = ({ es: 0, ca: 1, en: 2 })[lang];
        const rows = [
          I.reto && [t.v_reto, I.reto[L]],
          I.role && [t.v_role, I.role[L]],
          I.where && [t.v_where, I.where[L]],
          p.team && [t.v_team, p.team.map(y => (lang === 'ca' ? TEAM_CA : lang === 'en' ? TEAM_EN : TEAM)[y]).join(' · ')],
          p.edit && [t.v_edit, p.edit],
          I.tools && [t.v_tools, I.tools.join(' · ')],
          I.kit && [t.v_kit, I.kit[L]]
        ].filter(Boolean);
        const credits = rows.length ? `<details class="more"><summary>${t.v_more}</summary><dl class="facts">${rows.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl></details>` : '';
        return `<li class="case-row${p.feat ? ' case-row--feat' : ''}">
          <div class="case-row__head">
            <p class="case-row__client">${typeof clEN === 'function' ? clEN(p.client) : p.client} · ${SECTORS[k][lang]}</p>
            <h3 class="case-row__title">${p[lang][0]}</h3>
          </div>
          <div class="reel-strip reel-strip--video">
            <button type="button" class="reel-strip__arrow" data-dir="-1" aria-label="${t.prev || '←'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <ul class="reel-strip__track">${p.v.map((x, i) => videoItem(p, x, i)).join('')}</ul>
            <button type="button" class="reel-strip__arrow" data-dir="1" aria-label="${t.next || '→'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
          </div>
          <p class="case-row__desc">${p[lang][1]}</p>
          ${credits}
        </li>`;
      }).join('')}</ul>
    </li>`).join('') || `<li class="proj__empty">${t.v_empty}</li>`;
  document.querySelectorAll('.reel-strip').forEach(initVStrip);
  document.getElementById('filters').style.display = used.length < 2 ? 'none' : '';
  // Las newsletters animadas se reproducen solas cuando están a la vista
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { if (!v.src) v.src = v.dataset.src; v.play().catch(() => {}); } else v.pause();
  }), { rootMargin: '200px' });
  document.querySelectorAll('.vid--loop video').forEach(v => io.observe(v));
}

function initVStrip(strip) {
  const track = strip.querySelector('.reel-strip__track');
  const [prev, next] = strip.querySelectorAll('.reel-strip__arrow');
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 8; next.disabled = track.scrollLeft >= max;
    strip.classList.toggle('reel-strip--static', max <= 0);
    if (!touched) track.scrollLeft = 0; // empieza siempre por la primera pieza
  };
  let touched = false;
  ['pointerdown', 'wheel', 'touchstart', 'keydown'].forEach(ev => track.addEventListener(ev, () => { touched = true; }, { passive: true }));
  [prev, next].forEach(b => b.addEventListener('pointerdown', () => { touched = true; }));
  [prev, next].forEach(b => b.addEventListener('click', () => track.scrollBy({ left: b.dataset.dir * track.clientWidth * 0.8, behavior: 'smooth' })));
  track.addEventListener('scroll', update, { passive: true });
  track.querySelectorAll('img').forEach(img => img.addEventListener('load', update));
  addEventListener('resize', update);
  update();
}


// Visor a pantalla completa para newsletters y diapositivas
const visor = document.createElement('dialog');
visor.className = 'visor';
visor.innerHTML = `<button type="button" class="visor__close" aria-label="×">×</button><button type="button" class="visor__arrow" data-dir="-1" aria-label="←"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button><div class="visor__media"></div><button type="button" class="visor__arrow" data-dir="1" aria-label="→"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>`;
document.body.appendChild(visor);
let vList = [], vIdx = 0;
const vShow = i => {
  vIdx = (i + vList.length) % vList.length;
  const el = vList[vIdx], v = el.querySelector('video'), im = el.querySelector('img');
  visor.querySelector('.visor__media').innerHTML = v
    ? `<video src="${v.dataset.src || v.src}" autoplay muted loop playsinline></video>`
    : `<img src="${im.src}" alt="">`;
  visor.querySelectorAll('.visor__arrow').forEach(a => { a.hidden = vList.length < 2; });
};
visor.addEventListener('click', e => {
  const a = e.target.closest('[data-dir]');
  if (a) return vShow(vIdx + +a.dataset.dir);
  if (e.target.closest('.visor__close') || e.target === visor) visor.close();
});
visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight') vShow(vIdx + 1); if (e.key === 'ArrowLeft') vShow(vIdx - 1); });
visor.addEventListener('close', () => { visor.querySelector('.visor__media').innerHTML = ''; });

// Al pulsar: se sustituye la miniatura por el reproductor
document.getElementById('projects').addEventListener('click', e => {
  const big = e.target.closest('.vid--loop');
  if (big) {
    e.preventDefault();
    vList = [...big.closest('.reel-strip__track').querySelectorAll('.vid--loop')];
    vShow(vList.indexOf(big)); visor.showModal();
    return;
  }
  const b = e.target.closest('.vid');
  if (!b || b.classList.contains('vid--on')) return;
  const box = document.createElement('div');
  box.className = 'vid vid--on';
  box.style.cssText = b.getAttribute('style');
  if (b.dataset.yt) {
    box.innerHTML = `<iframe src="https://www.youtube.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1" title="${b.getAttribute('aria-label')}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><a class="vid__yt" href="https://www.youtube.com/watch?v=${b.dataset.yt}" target="_blank" rel="noopener">${T[lang].v_open}</a>`;
  } else {
    box.innerHTML = `<video src="${b.dataset.mp4}" controls autoplay playsinline${b.dataset.mute ? ' muted loop' : ''}></video>`;
  }
  b.replaceWith(box);
});
document.addEventListener('securitypolicyviolation', e => {
  if (!/youtube/.test(e.blockedURI)) return;
  document.querySelectorAll('.vid--on iframe').forEach(f => {
    const id = (f.src.match(/embed\/([^?]+)/) || [])[1];
    f.parentNode.innerHTML = `<a class="vid__fallback" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener"><span>${T[lang].v_blocked}</span><strong>${T[lang].v_open} →</strong></a>`;
  });
});
document.getElementById('filters').addEventListener('click', e => {
  const b = e.target.closest('[data-filter]');
  if (!b) return;
  vfilter = b.dataset.filter;
  renderPage();
});

renderPage();
document.getElementById('page-icon').innerHTML = ICONS.flecha;
if (lang === 'en' && typeof enify === 'function') { enify(); }
document.title = T[lang].v_title;
document.querySelectorAll('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });

