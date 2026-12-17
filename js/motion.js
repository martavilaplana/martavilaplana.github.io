// Página de Motion graphics. Usa el mismo sistema que Edición de vídeo (miniatura + play).

const V_T = {
  es: {
    v_title: 'Motion graphics · Marta Vilaplana',
    v_h1: 'Motion graphics',
    v_intro: 'Anuncios y creatividades animadas para redes sociales, piezas informativas y resúmenes de datos animados para marcas.',
    v_filter: 'Filtrar por sector', v_all: 'Todos', v_play: 'Reproducir', v_empty: 'No hay proyectos en este sector todavía.', v_back: 'Volver al inicio',
    v_team: 'Equipo', v_edit: 'Montaje', v_open: 'Ver en YouTube',
    v_more: 'Saber más del proyecto', v_reto: 'El reto', v_role: 'Mi papel', v_where: 'Plataforma', v_tools: 'Herramientas', v_kit: 'Material de rodaje',
    v_blocked: 'Este reproductor no puede abrirse aquí.'
  },
  ca: {
    v_title: 'Motion graphics · Marta Vilaplana',
    v_h1: 'Motion graphics',
    v_intro: 'Anuncis i creativitats animades per a xarxes socials, peces informatives i resums de dades animats per a marques.',
    v_filter: 'Filtra per sector', v_all: 'Tots', v_play: 'Reprodueix', v_empty: 'Encara no hi ha projectes en aquest sector.', v_back: 'Torna a l’inici',
    v_team: 'Equip', v_edit: 'Muntatge', v_open: 'Mira-ho a YouTube',
    v_more: 'Més sobre el projecte', v_reto: 'El repte', v_role: 'El meu paper', v_where: 'Plataforma', v_tools: 'Eines', v_kit: 'Material de rodatge',
    v_blocked: 'Aquest reproductor no es pot obrir aquí.'
  }
};
Object.keys(V_T).forEach(l => Object.assign(T[l], V_T[l]));

const SECTORS = {
  redes: { es: 'Ads y redes sociales', ca: 'Ads i xarxes socials', intro: { es: 'Anuncios, sorteos, recetas y posts animados para las redes de las marcas.', ca: 'Anuncis, sortejos, receptes i posts animats per a les xarxes de les marques.' } },
  salud: { es: 'Salud', ca: 'Salut', intro: { es: 'Información clara y animada para marcas de salud e higiene.', ca: 'Informació clara i animada per a marques de salut i higiene.' } },
  corporativo: { es: 'Corporativo', ca: 'Corporatiu', intro: { es: 'Datos y campañas de concienciación para empresas.', ca: 'Dades i campanyes de conscienciació per a empreses.' } },
  propio: { es: 'Proyecto propio', ca: 'Projecte propi', intro: { es: 'Experimentación con letras y animación.', ca: 'Experimentació amb lletres i animació.' } }
};
const ORDER_V = ['redes', 'salud', 'corporativo', 'propio'];
const TEAM = {}, TEAM_CA = {};

const VPROJECTS = [
  { slug: 'nueces', sector: 'redes', client: 'Nueces de California',
    v: [{ mp4: 'nueces-heladera', w: 1, h: 1 }, { mp4: 'nueces-smeg', w: 1, h: 1 }, { mp4: 'nueces-tuppers', w: 750, h: 1334 }, { mp4: 'nueces-muffins', w: 1, h: 1 }, { yt: 'pJ3_bWNyD4Y', w: 9, h: 16 }, { yt: 'xCuuCkbZND0', w: 9, h: 16 }, { mp4: 'nueces-portada', w: 850, h: 314 }],
    es: ['Sorteos, concursos y stories', 'Creatividades animadas para las redes de Nueces de California: sorteos (heladera, tostadora Smeg, tuppers y muffins), un story de Halloween en formato «VS», el concurso solidario #MenúsconCorazón y la portada de Facebook de otoño.'],
    ca: ['Sortejos, concursos i stories', 'Creativitats animades per a les xarxes de Nous de Califòrnia: sortejos (gelera, torradora Smeg, tuppers i muffins), un story de Halloween en format «VS», el concurs solidari #MenúsconCorazón i la portada de Facebook de tardor.'] },
  { slug: 'smoking', sector: 'redes', client: 'Smoking',
    v: [{ mp4: 'smoking-ad', w: 1, h: 1 }, { mp4: 'smoking-semana', w: 1, h: 1 }, { yt: 'aR11ED8fbzI', w: 9, h: 16 }, { yt: '8Kwicvg29GU', w: 9, h: 16 }],
    es: ['Creatividades animadas para Instagram', 'Posts animados para el Instagram de Smoking: un papel para cada día de la semana, con el color de cada gama; la búsqueda de Míster Smoking, la persona que representaría a la marca; stories del confinamiento y el anuncio de la Batalla de gallos.'],
    ca: ['Creativitats animades per a Instagram', 'Posts animats per a l’Instagram de Smoking: un paper per a cada dia de la setmana, amb el color de cada gamma; la cerca de Míster Smoking, la persona que representaria la marca; stories del confinament i l’anunci de la Batalla de gallos.'] },
  { slug: 'san-saru-ads', sector: 'redes', client: 'San Saru', feat: 1,
    v: [{ mp4: 'san-saru-1', w: 9, h: 16, mute: 1 }, { mp4: 'san-saru-2', w: 9, h: 16, mute: 1 }, { mp4: 'san-saru-3', w: 9, h: 16, mute: 1 }, { mp4: 'san-saru-4', w: 9, h: 16, mute: 1 }, { mp4: 'san-saru-5', w: 9, h: 16, mute: 1 }],
    es: ['Ads para Instagram, TikTok y Pinterest', 'Anuncios verticales para las campañas de San Saru en redes: rebajas, códigos de descuento, San Valentín y Halloween.'],
    ca: ['Ads per a Instagram, TikTok i Pinterest', 'Anuncis verticals per a les campanyes de San Saru a xarxes: rebaixes, codis de descompte, Sant Valentí i Halloween.'] },
  { slug: 'inshot', sector: 'redes', client: 'InShot',
    v: [{ mp4: 'inshot', w: 9, h: 16 }],
    es: ['Vídeo para la App Store', 'Vídeo vertical para la ficha de InShot, la app de edición de vídeo, en la App Store.'],
    ca: ['Vídeo per a l’App Store', 'Vídeo vertical per a la fitxa d’InShot, l’app d’edició de vídeo, a l’App Store.'] },
  { slug: 'granini', sector: 'redes', client: 'Granini',
    v: [{ mp4: 'granini', w: 1, h: 1 }],
    es: ['Videoreceta: smoothie tropical', 'Vídeo orgánico para Instagram con la receta de un smoothie tropical.'],
    ca: ['Videorecepta: smoothie tropical', 'Vídeo orgànic per a Instagram amb la recepta d’un smoothie tropical.'] },
  { slug: 'nutira', sector: 'redes', client: 'Nutira',
    v: [{ yt: 'aORjGu9n44E' }, { yt: 'KXsTvOb6A1E' }, { yt: 'QnGbB-HTkG4' }],
    es: ['Piezas animadas para redes', 'Piezas animadas para las redes sociales de Nutira.'],
    ca: ['Peces animades per a xarxes', 'Peces animades per a les xarxes socials de Nutira.'] },
  { slug: 'vitis', sector: 'salud', client: 'Vitis',
    v: [{ mp4: 'vitis-2', w: 9, h: 16 }, { mp4: 'vitis-1', w: 9, h: 16 }],
    es: ['Stories de Vitis encías', 'Stories animados para Instagram que presentan la gama Vitis encías.'],
    ca: ['Stories de Vitis genives', 'Stories animats per a Instagram que presenten la gamma Vitis genives.'] },
  { slug: 'sanytol', sector: 'salud', client: 'Sanytol',
    v: [{ mp4: 'sanytol-2', w: 1, h: 1 }, { mp4: 'sanytol-1', w: 1, h: 1 }],
    es: ['Higiene y desinfección en casa', 'Vídeos para Instagram durante la COVID-19: qué producto usar en cada zona del hogar y las medidas de higiene básicas.'],
    ca: ['Higiene i desinfecció a casa', 'Vídeos per a Instagram durant la COVID-19: quin producte fer servir a cada zona de la llar i les mesures d’higiene bàsiques.'] },
  { slug: 'esteve', sector: 'salud', client: 'Esteve',
    v: [{ mp4: 'esteve', w: 1, h: 1 }],
    es: ['Cómo preparar el lugar de trabajo para la COVID-19', 'Pieza animada en inglés con las medidas para volver a la oficina con seguridad.'],
    ca: ['Com preparar el lloc de feina per a la COVID-19', 'Peça animada en anglès amb les mesures per tornar a l’oficina amb seguretat.'] },
  { slug: 'policlinica', sector: 'salud', client: 'Policlínica Ibiza',
    v: [{ yt: 'tf_ZXDIh9bk' }, { yt: 'YmxNP5J2Czk' }],
    es: ['Vídeos de salud para redes', 'Piezas animadas para las redes sociales de Policlínica Ibiza.'],
    ca: ['Vídeos de salut per a xarxes', 'Peces animades per a les xarxes socials de Policlínica Ibiza.'] },
  { slug: 'cie', sector: 'corporativo', client: 'CIE Automotive', feat: 1,
    v: [{ yt: 'OTHwCrLqex8' }],
    es: ['Informe anual 2019', 'La memoria anual de la empresa convertida en vídeo, con las cifras del año animadas.'],
    ca: ['Informe anual 2019', 'La memòria anual de l’empresa convertida en vídeo, amb les xifres de l’any animades.'] },
  { slug: 'suez', sector: 'corporativo', client: 'Suez',
    v: [{ yt: '2CeHBqglkic' }],
    es: ['La Bañolera', 'Campaña de concienciación para no tirar las toallitas al váter. Para ella se creó La Bañolera, una superheroína que es la papelera del baño, donde deben ir las toallitas.'],
    ca: ['La Bañolera', 'Campanya de conscienciació per no llençar les tovalloletes al vàter. Per a la campanya es va crear La Bañolera, una superheroïna que és la paperera del bany, on han d’anar les tovalloletes.'] },
  { slug: 'lettering', sector: 'propio', client: 'Marta Vilaplana',
    v: [{ yt: 'wT85fq525xs' }],
    es: ['Lettering animado', 'Proyecto personal de lettering animado.'],
    ca: ['Lettering animat', 'Projecte personal de lettering animat.'] }
];

const PR = 'Premiere Pro', AE = 'After Effects', AI = 'Illustrator', PS = 'Photoshop';
const MG = ['Diseño y animación', 'Disseny i animació'];
const T3 = [PR, AE, AI];
const RRSS = n => [`Redes sociales de ${n}`, `Xarxes socials de ${n}`];
const INFO = {
  'san-saru-ads': { role: ['Edición y animación de los anuncios', 'Edició i animació dels anuncis'], where: ['Campañas de pago en Instagram, TikTok y Pinterest', 'Campanyes de pagament a Instagram, TikTok i Pinterest'], tools: [PR, AE, AI, PS] },
  'inshot': { role: MG, where: ['App Store', 'App Store'], tools: T3 },
  'granini': { role: ['Edición y motion graphics', 'Edició i motion graphics'], where: ['Instagram de Granini', 'Instagram de Granini'], tools: T3 },
  'smoking': { role: MG, where: ['Instagram de Smoking', 'Instagram de Smoking'], tools: T3 },
  'nutira': { role: MG, where: RRSS('Nutira'), tools: T3 },
  'nueces': { role: MG, where: ['Instagram y Facebook de Nueces de California', 'Instagram i Facebook de Nous de Califòrnia'], tools: T3 },
  'sanytol': { role: ['Edición y motion graphics', 'Edició i motion graphics'], where: ['Instagram de Sanytol durante la COVID-19', 'Instagram de Sanytol durant la COVID-19'], tools: [PR, AE, AI, PS] },
  'vitis': { role: MG, where: ['Stories de Instagram de Vitis', 'Stories d’Instagram de Vitis'], tools: T3 },
  'esteve': { role: MG, where: ['Redes sociales de Esteve', 'Xarxes socials d’Esteve'], tools: T3 },
  'policlinica': { role: MG, where: RRSS('Policlínica Ibiza'), tools: T3 },
  'cie': { reto: ['Convertir un informe lleno de cifras en un vídeo claro y fácil de seguir.', 'Convertir un informe ple de xifres en un vídeo clar i fàcil de seguir.'], role: ['Edición y animación de datos', 'Edició i animació de dades'], where: ['Comunicación corporativa del informe anual', 'Comunicació corporativa de l’informe anual'], tools: T3 },
  'suez': { role: MG, where: RRSS('Suez'), tools: T3 },
  'lettering': { role: ['Lettering y animación', 'Lettering i animació'], where: ['YouTube', 'YouTube'], tools: T3 }
};

let vfilter = 'all';
// En la previsualización de Claude los reproductores externos están bloqueados: allí el play abre YouTube
const CAN_EMBED = !/claude|anthropic/.test(location.hostname);
const PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.5v13l10.5-6.5z"/></svg>';

function videoItem(p, x, i) {
  const t = T[lang];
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

// Al pulsar: se sustituye la miniatura por el reproductor
document.getElementById('projects').addEventListener('click', e => {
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
document.getElementById('page-icon').innerHTML = ICONS.puntos;
if (lang === 'en' && typeof enify === 'function') { enify(); }
document.title = T[lang].v_title;
document.querySelectorAll('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });

