// Página de Mailing: newsletters de San Saru (bucles animados y capturas).

const V_T = {
  es: {
    v_title: 'Mailing · Marta Vilaplana',
    v_h1: 'Mailing',
    v_intro: 'Newsletters para San Saru: campañas de Black Friday, Navidad, promociones y lanzamientos de producto, con GIFs animados para captar la atención en la bandeja de entrada.',
    v_filter: 'Filtrar por campaña', v_all: 'Todas', v_play: 'Reproducir', v_empty: 'No hay newsletters todavía.', v_back: 'Volver al inicio',
    v_team: 'Equipo', v_edit: 'Montaje', v_open: 'Ver en YouTube',
    v_more: 'Saber más del proyecto', v_reto: 'El reto', v_role: 'Mi papel', v_where: 'Plataforma', v_tools: 'Herramientas', v_kit: 'Material',
    v_blocked: 'Este reproductor no puede abrirse aquí.'
  },
  ca: {
    v_title: 'Mailing · Marta Vilaplana',
    v_h1: 'Mailing',
    v_intro: 'Newsletters per a San Saru: campanyes de Black Friday, Nadal, promocions i llançaments de producte, amb GIFs animats per captar l’atenció a la safata d’entrada.',
    v_filter: 'Filtra per campanya', v_all: 'Totes', v_play: 'Reprodueix', v_empty: 'Encara no hi ha newsletters.', v_back: 'Torna a l’inici',
    v_team: 'Equip', v_edit: 'Muntatge', v_open: 'Mira-ho a YouTube',
    v_more: 'Més sobre el projecte', v_reto: 'El repte', v_role: 'El meu paper', v_where: 'Plataforma', v_tools: 'Eines', v_kit: 'Material',
    v_blocked: 'Aquest reproductor no es pot obrir aquí.'
  }
};
Object.keys(V_T).forEach(l => Object.assign(T[l], V_T[l]));

const SECTORS = {
  sansaru: { es: 'Newsletters', ca: 'Newsletters', intro: { es: 'Diseño de newsletters para la tienda online de joyería San Saru.', ca: 'Disseny de newsletters per a la botiga en línia de joieria San Saru.' } }
};
const ORDER_V = ['sansaru'];
const TEAM = {}, TEAM_CA = {};
const L = (n, w, h) => ({ loop: 'mail-' + n, w, h });
const I = (n, w, h) => ({ img: 'mail-' + n, w, h });

const VPROJECTS = [
  { slug: 'novedades', sector: 'sansaru', client: 'San Saru', feat: 1,
    v: [L('10', 338, 1140), L('11', 338, 1358), I('15', 326, 1334)],
    es: ['Novedades y producto', 'Lanzamientos de colecciones y productos nuevos, como el joyero de cristal, presentados pieza a pieza.'],
    ca: ['Novetats i producte', 'Llançaments de col·leccions i productes nous, com el joier de vidre, presentats peça a peça.'] },
  { slug: 'navidad', sector: 'sansaru', client: 'San Saru',
    v: [L('01', 346, 768), L('02', 346, 874), L('03', 436, 992)],
    es: ['Navidad', 'Newsletters de Navidad: fechas límite para recibir los pedidos a tiempo, ideas de regalo por categorías y la joya de regalo con la compra.'],
    ca: ['Nadal', 'Newsletters de Nadal: dates límit per rebre les comandes a temps, idees de regal per categories i la joia de regal amb la compra.'] },
  { slug: 'promociones', sector: 'sansaru', client: 'San Saru',
    v: [L('08', 338, 1162), L('12', 338, 888), L('09', 338, 1016)],
    es: ['Halloween, promociones y outlet', 'Campañas de descuento como la de Halloween, los San Saru Days y el outlet, con la selección de joyas destacadas.'],
    ca: ['Halloween, promocions i outlet', 'Campanyes de descompte com la de Halloween, els San Saru Days i l’outlet, amb la selecció de joies destacades.'] },
  { slug: 'black-friday', sector: 'sansaru', client: 'San Saru',
    v: [L('04', 338, 922), L('05', 338, 592), L('07', 338, 542), I('13', 370, 1204), I('14', 302, 1338)],
    es: ['Black Friday', 'Serie de newsletters para el Black Friday: el anuncio del día, el recordatorio, la oferta exclusiva para clientas VIP y las últimas horas con cuenta atrás.'],
    ca: ['Black Friday', 'Sèrie de newsletters per al Black Friday: l’anunci del dia, el recordatori, l’oferta exclusiva per a clientes VIP i les últimes hores amb compte enrere.'] }
];

const PR = 'Premiere Pro', AE = 'After Effects', AI = 'Illustrator', PS = 'Photoshop';
const ROLE = ['Diseño de la newsletter y de los GIFs animados', 'Disseny de la newsletter i dels GIFs animats'];
const WHERE = ['Newsletter de San Saru a su base de clientas', 'Newsletter de San Saru a la seva base de clientes'];
const INFO = {
  'black-friday': { role: ROLE, where: WHERE, tools: ['Klaviyo', AI, AE] },
  'navidad': { role: ROLE, where: WHERE, tools: ['Klaviyo', AI, AE] },
  'promociones': { role: ROLE, where: WHERE, tools: ['Klaviyo', AI, AE] },
  'novedades': { role: ROLE, where: WHERE, tools: ['Klaviyo', AI, AE] }
};

let vfilter = 'all';
// En la previsualización de Claude los reproductores externos están bloqueados: allí el play abre YouTube
const CAN_EMBED = !/claude|anthropic/.test(location.hostname);
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';

function videoItem(p, x, i) {
  const t = T[lang];
  if (x.loop) return `<li><div class="vid vid--loop" style="--ar:${x.w}/${x.h};height:min(var(--mh), ${x.h}px)"><video data-src="${BASE}video/${x.loop}.mp4" poster="${BASE}img/video/${x.loop}.webp" muted loop playsinline preload="none" aria-label="${p[lang][0]}"></video></div></li>`;
  if (x.img) return `<li><div class="vid vid--loop" style="--ar:${x.w}/${x.h};height:min(var(--mh), ${x.h}px)"><img src="${BASE}img/video/${x.img}.webp" alt="${p[lang][0]}" loading="lazy" decoding="async"></div></li>`;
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
document.getElementById('page-icon').innerHTML = ICONS.sobre;
if (lang === 'en' && typeof enify === 'function') { enify(); }
document.title = T[lang].v_title;
document.querySelectorAll('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });

