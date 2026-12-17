// Página de Diseño digital: proyectos, filtro por tipo y galería de cada proyecto.
// Se carga después de main.js; main.js llama a renderPage() al cambiar de idioma.

const D_T = {
  es: {
    d_title: 'Diseño digital · Marta Vilaplana',
    d_h1: 'Diseño digital',
    d_intro: 'Piezas para redes sociales, ads, banners web, infografías y cartelería. Diseño para marcas y para instituciones, adaptando cada pieza al formato y al lugar donde se va a ver.',
    d_filter: 'Filtrar por tipo',
    d_all: 'Todos',
    d_open: 'Ver el proyecto',
    d_close: 'Cerrar',
    d_pieces: n => `${n} ${n === 1 ? 'pieza' : 'piezas'}`,
    d_empty: 'No hay proyectos de este tipo todavía.',
    d_back: 'Volver al inicio'
  },
  ca: {
    d_title: 'Disseny digital · Marta Vilaplana',
    d_h1: 'Disseny digital',
    d_intro: 'Peces per a xarxes socials, ads, bàners web, infografies i cartelleria. Disseny per a marques i per a institucions, adaptant cada peça al format i al lloc on es veurà.',
    d_filter: 'Filtra per tipus',
    d_all: 'Tots',
    d_open: 'Mira el projecte',
    d_close: 'Tanca',
    d_pieces: n => `${n} ${n === 1 ? 'peça' : 'peces'}`,
    d_empty: 'Encara no hi ha projectes d’aquest tipus.',
    d_back: 'Torna a l’inici'
  }
};
Object.keys(D_T).forEach(l => Object.assign(T[l], D_T[l]));

const TAGS = {
  redes: { es: 'Redes sociales', ca: 'Xarxes socials' },
  ads: { es: 'Ads', ca: 'Ads' },
  web: { es: 'Banners web', ca: 'Bàners web' },
  info: { es: 'Infografía', ca: 'Infografia' },
  print: { es: 'Impresos', ca: 'Impresos' },
  logo: { es: 'Identidad', ca: 'Identitat' }
};

// img: tamaños en IMGS. cover: índice de la portada; fit: 'contain' (pieza entera) o 'top' (recorte por arriba)
const PROJECTS = [
  { slug: 'vitis', client: 'Vitis', year: '2024', tags: ['ads', 'redes'], cover: 0, fit: 'contain',
    es: ['Vitis encías y anticaries', 'Post y pieza vertical para la gama anticaries y la de encías de Vitis.'],
    ca: ['Vitis genives i anticàries', 'Post i peça vertical per a la gamma anticàries i la de genives de Vitis.'] },
  { slug: 'san-saru-ads', client: 'San Saru', year: '2021–2022', tags: ['ads'], cover: 0, fit: 'top',
    es: ['Ads «Joyas con alma» y «Joyas eternas»', 'Anuncios para Pinterest de dos campañas de San Saru, la de primavera y la de febrero, con un 10 % de descuento.'],
    ca: ['Ads «Joies amb ànima» i «Joies eternes»', 'Anuncis per a Pinterest de dues campanyes de San Saru, la de primavera i la de febrer, amb un 10 % de descompte.'] },
  { slug: 'ufm', client: 'Unión por el Mediterráneo', year: '2019', tags: ['web'], cover: 0, fit: 'contain',
    es: ['Infográficos sobre el cambio climático', 'Propuesta de banners infográficos en inglés sobre el calentamiento del Mediterráneo.'],
    ca: ['Infogràfics sobre el canvi climàtic', 'Proposta de bàners infogràfics en anglès sobre l’escalfament del Mediterrani.'] },
  { slug: 'agbar', client: 'Agbar', year: '2019', tags: ['web'], cover: 0, fit: 'contain',
    es: ['Océanos sin plástico', 'Banners web con datos sobre los residuos plásticos en los océanos.'],
    ca: ['Oceans sense plàstic', 'Bàners web amb dades sobre els residus plàstics als oceans.'] },
  { slug: 'suez', client: 'Suez', year: '2019', tags: ['web', 'redes'], cover: 1, fit: 'contain',
    es: ['Suez: talento y #movethedate', 'Banners web y posts para Twitter: la entrevista a Dulcinea Meijide sobre diversidad y talento, y la campaña #movethedate sobre la reducción de emisiones.'],
    ca: ['Suez: talent i #movethedate', 'Bàners web i posts per a Twitter: l’entrevista a Dulcinea Meijide sobre diversitat i talent, i la campanya #movethedate sobre la reducció d’emissions.'] },
  { slug: 'smoking-sostenibilidad', client: 'Smoking', year: '2020', tags: ['web'], cover: 0, fit: 'contain',
    es: ['El lado más sostenible de Smoking', 'Banners web sobre los compromisos de sostenibilidad de la marca y su colaboración con Trees for the Future.'],
    ca: ['La cara més sostenible de Smoking', 'Bàners web sobre els compromisos de sostenibilitat de la marca i la seva col·laboració amb Trees for the Future.'] },
  { slug: 'vapor-dipticos', client: 'Ajuntament de Sabadell', year: '2025–2026', tags: ['print'], cover: 0, fit: 'mock',
    es: ['Dípticos Casa d’Oficis y Tallers d’Ocupació', 'Dos dípticos de captación que se difundieron juntos para los programas de empleo del Vapor Llonch: especialidades, requisitos de acceso y cómo inscribirse.'],
    ca: ['Díptics Casa d’Oficis i Tallers d’Ocupació', 'Dos díptics de captació que es van difondre junts per als programes d’ocupació del Vapor Llonch: especialitats, requisits d’accés i com inscriure-s’hi.'] },
  { slug: 'mostra-entitats', client: 'Ajuntament de Sabadell', year: '2025', tags: ['print'], cover: 0, fit: 'mock',
    es: ['Pasaporte de la Mostra d’entitats', 'Pasaporte de actividades para la 3.ª Mostra d’entitats: el recorrido por los espacios y el programa del día.'],
    ca: ['Passaport de la Mostra d’entitats', 'Passaport d’activitats per a la 3a Mostra d’entitats: el recorregut pels espais i el programa del dia.'] },
  { slug: 'acreditaciones', client: 'Nova Media', year: '2026', tags: ['print'], cover: 0, fit: 'top',
    es: ['Acreditaciones de Nova Media', 'Acreditaciones para todo el equipo de Nova Media, el estudio audiovisual de la Casa d’oficis de Videoproducció i Cultura Audiovisual.'],
    ca: ['Acreditacions de Nova Media', 'Acreditacions per a tot l’equip de Nova Media, l’estudi audiovisual de la Casa d’oficis de Videoproducció i Cultura Audiovisual.'] },
  { slug: 'fem-salut', client: 'Ajuntament de Sabadell', year: '2025', tags: ['print'], cover: 0, fit: 'mock',
    es: ['Folletos Fem Salut', 'Dos folletos de hábitos saludables para concienciar sobre la importancia de llevar una vida sana, repartidos en los CAP y en institutos y escuelas: un tríptico ilustrado en A4 para público infantil y, para público adulto, una hoja A3 que se pliega en seis cuerpos. Proyecto liderado por mí con el equipo de Nova Media; diseño de Tania Rus y Yolkin Coimbra.'],
    ca: ['Fullets Fem Salut', 'Dos fullets d’hàbits saludables per conscienciar sobre la importància de portar una vida sana, repartits als CAP i a instituts i escoles: un tríptic il·lustrat en A4 per a públic infantil i, per a públic adult, un full A3 que es plega en sis cossos. Projecte liderat per mi amb l’equip de Nova Media; disseny de la Tania Rus i en Yolkin Coimbra.'] },
  { slug: 'san-saru-infografia', client: 'San Saru', year: '2020', tags: ['info'], cover: 0, fit: 'top',
    es: ['Infografías de piedras y símbolos', 'Serie de tres infografías verticales para el blog y las redes de San Saru, con un mismo sistema visual: el cuarzo rosa, el ónix y el árbol de la vida, y las joyas que los llevan.'],
    ca: ['Infografies de pedres i símbols', 'Sèrie de tres infografies verticals per al blog i les xarxes de San Saru, amb un mateix sistema visual: el quars rosa, l’ònix i l’arbre de la vida, i les joies que els porten.'] },
  { slug: 'infografias-salud', client: 'Policlínica', year: '2019–2020', tags: ['info', 'redes'], cover: 0, fit: 'contain',
    es: ['Infografías de salud', 'Infografías para Facebook y Twitter sobre la salud prostática y sobre cómo manejar el estrés y la ansiedad.'],
    ca: ['Infografies de salut', 'Infografies per a Facebook i Twitter sobre la salut prostàtica i sobre com gestionar l’estrès i l’ansietat.'] },
  { slug: 'san-saru-redes', client: 'San Saru', year: '2021', tags: ['redes'], cover: 0, fit: 'contain',
    es: ['Juegos y comunidad en Instagram', 'Posts orgánicos para Instagram: un juego del horóscopo para empezar 2021 y la serie «Soy la gente», pensada para que la comunidad se sienta identificada y comente.'],
    ca: ['Jocs i comunitat a Instagram', 'Posts orgànics per a Instagram: un joc de l’horòscop per començar el 2021 i la sèrie «Soc la gent», pensada perquè la comunitat s’hi senti identificada i comenti.'] },
  { slug: 'smoking', client: 'Smoking', year: '2020', tags: ['redes'], cover: 0, fit: 'contain',
    es: ['Batalla de gallos y Orgullo 2020', 'Posts para Instagram: el cartel de la Batalla de gallos en directo por IG Live y la pieza del Orgullo 2020.'],
    ca: ['Batalla de galls i Orgull 2020', 'Posts per a Instagram: el cartell de la Batalla de galls en directe per IG Live i la peça de l’Orgull 2020.'] },
  { slug: 'nueces-de-california', client: 'Nueces de California', year: '2019', tags: ['redes'], cover: 0, fit: 'contain',
    es: ['Nueces de California en redes', 'Posts e stories para Instagram: el Día mundial del vegetariano, un reto matemático con nueces y el concurso «Busca la nuez».'],
    ca: ['Nous de Califòrnia a les xarxes', 'Posts i stories per a Instagram: el Dia mundial del vegetarià, un repte matemàtic amb nous i el concurs «Busca la nou».'] },
  { slug: 'san-saru-wallpapers', client: 'San Saru', year: '2021', tags: ['redes'], cover: 0, fit: 'top',
    es: ['Wallpapers para móvil', 'Colecciones de fondos de pantalla descargables que San Saru regalaba a su comunidad en primavera y en Navidad.'],
    ca: ['Wallpapers per al mòbil', 'Col·leccions de fons de pantalla descarregables que San Saru regalava a la seva comunitat per la primavera i per Nadal.'] },
  { slug: 'nova-media', client: 'Nova Media', year: '2025', tags: ['logo'], cover: 0, fit: 'contain',
    es: ['Logotipo Nova Media', 'Identidad de Nova Media, el estudio audiovisual de la Casa d’oficis: la O se convierte en una onda de sonido. Versión completa con el descriptor «Estudi Audiovisual», versión en negativo y monograma NM para avatares y marcas de agua. Proyecto liderado por mí; diseño de Xavi Guillén y Christian Navarro.'],
    ca: ['Logotip Nova Media', 'Identitat de Nova Media, l’estudi audiovisual de la Casa d’oficis: la O es converteix en una ona de so. Versió completa amb el descriptor «Estudi Audiovisual», versió en negatiu i monograma NM per a avatars i marques d’aigua. Projecte liderat per mi; disseny d’en Xavi Guillén i en Christian Navarro.'] },
  { slug: 'free-frame', client: 'Free Frame', year: '2025', tags: ['logo'], cover: 0, fit: 'contain',
    es: ['Logotipo Free Frame', 'Identidad de marca de Free Frame, la productora del alumnado de la Casa d’oficis de Videoproducció. Diseño de Yolkin Coimbra y Tania Porcel; yo lideré y acompañé todo el proceso de creación de la identidad.'],
    ca: ['Logotip Free Frame', 'Identitat de marca de Free Frame, la productora de l’alumnat de la Casa d’oficis de Videoproducció. Disseny d’en Yolkin Coimbra i la Tania Porcel; jo vaig liderar i acompanyar tot el procés de creació de la identitat.'] },
  { slug: 'treball-als-barris', client: 'Ajuntament de Sabadell', year: '2025', tags: ['logo'], cover: 0, fit: 'contain',
    es: ['Logotipo Treball als Barris', 'Identidad del programa Treball als Barris de Sabadell. El símbolo es el mapa de las zonas de la ciudad donde se trabajan los servicios sociales: cada zona lleva su color y un icono típico del barrio.'],
    ca: ['Logotip Treball als Barris', 'Identitat del programa Treball als Barris de Sabadell. El símbol és el mapa de les zones de la ciutat on es treballen els serveis socials: cada zona porta el seu color i una icona típica del barri.'] },
];
const IMGS = {
  'free-frame': [[900, 900], [900, 900]],
  'nova-media': [[900, 900], [900, 900], [900, 900], [900, 900]],
  'casa-oficis': [[1100, 843], [641, 910], [641, 910]],
  'acreditaciones': [[1100, 825], [778, 1100]],
  'san-saru-ads': [[619, 1100], [619, 1100], [619, 1100], [619, 1100]],
  'vapor-dipticos': [[1100, 843], [1100, 843], [641, 910], [641, 910], [641, 910], [641, 910]],
  'san-saru-eternas': [[619, 1100], [619, 1100]],
  'san-saru-redes': [[1081, 1080], [1081, 1080], [1081, 1080], [1100, 1100], [1100, 1100], [1100, 1100]],
  'san-saru-wallpapers': [[619, 1100], [618, 1100], [619, 1100], [619, 1100], [619, 1100], [619, 1100], [619, 1100]],
  'san-saru-infografia': [[700, 1954], [700, 2152], [700, 1954]],
  'smoking': [[1080, 1080], [1080, 1080]],
  'smoking-sostenibilidad': [[1100, 499], [1100, 499]],
  'vitis': [[1080, 1080], [551, 1100]],
  'suez': [[1100, 550], [1100, 550]],
  'agbar': [[1100, 540], [1100, 540]],
  'ufm': [[1100, 550]],
  'nueces-de-california': [[1080, 1080], [1080, 1080], [618, 1100]],
  'infografias-salud': [[1024, 512], [1100, 778]],
  'fem-salut': [[1100, 791], [1100, 843], [1100, 778], [1100, 778], [778, 1100], [778, 1100]],
  'tallers-ocupacio': [[1100, 843], [641, 910], [641, 910]],
  'mostra-entitats': [[1100, 843], [641, 910], [641, 910]],
  'treball-als-barris': [[1100, 778]]
};
const src = (slug, i) => `${BASE}img/diseno/${slug}-${i + 1}.webp`;

let filter = 'all';

const ORDER = ['ads', 'print', 'logo', 'web', 'redes', 'info'];
const CAT_INTRO = {
  redes: { es: 'Contenido orgánico para Instagram, Facebook y Twitter: posts, stories y piezas para la comunidad de cada marca.', ca: 'Contingut orgànic per a Instagram, Facebook i Twitter: posts, stories i peces per a la comunitat de cada marca.' },
  ads: { es: 'Anuncios pensados para convertir en Pinterest, Google y redes.', ca: 'Anuncis pensats per convertir a Pinterest, Google i xarxes.' },
  web: { es: 'Banners para webs y redes corporativas, con mensajes de sostenibilidad y marca.', ca: 'Bàners per a webs i xarxes corporatives, amb missatges de sostenibilitat i marca.' },
  print: { es: 'Dípticos, trípticos y acreditaciones para programas municipales, listos para imprenta.', ca: 'Díptics, tríptics i acreditacions per a programes municipals, a punt per a impremta.' },
  info: { es: 'Información compleja convertida en piezas claras y fáciles de compartir.', ca: 'Informació complexa convertida en peces clares i fàcils de compartir.' },
  logo: { es: 'Logotipos e identidades para proyectos y programas.', ca: 'Logotips i identitats per a projectes i programes.' }
};

function renderPage() {
  if (lang === 'en' && typeof enify === 'function') enify();
  const t = T[lang];
  const bar = document.getElementById('filters');
  const used = ORDER.filter(k => PROJECTS.some(p => p.tags[0] === k));
  bar.innerHTML = ['all', ...used].map(k =>
    `<button type="button" data-filter="${k}" aria-pressed="${k === filter}">${k === 'all' ? t.d_all : TAGS[k][lang]}</button>`).join('');
  let n = 0;
  document.getElementById('projects').innerHTML = used.filter(k => filter === 'all' || filter === k).map(k => {
    const list = PROJECTS.filter(p => p.tags[0] === k);
    return `<li class="group">
      <div class="group__head">
        <h2 class="group__title">${TAGS[k][lang]}</h2>
        <p class="group__intro">${CAT_INTRO[k][lang]}</p>
      </div>
      <ul class="group__list">${list.map(p => {
        return `<li class="case-row">
          <div class="case-row__head">
            <p class="case-row__client">${typeof clEN === 'function' ? clEN(p.client) : p.client} · ${p.tags.map(x => TAGS[x][lang]).join(' · ')}</p>
            <h3 class="case-row__title">${p[lang][0]}</h3>
          </div>
          <div class="reel-strip">
            <button type="button" class="reel-strip__arrow" data-dir="-1" aria-label="${t.prev || '←'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
            <ul class="reel-strip__track">${IMGS[p.slug].map(([w, h], i) => `
              <li><button type="button" class="reel-strip__item" data-slug="${p.slug}" aria-haspopup="dialog" aria-label="${p[lang][0]}, ${i + 1}/${IMGS[p.slug].length}">
                <img src="${src(p.slug, i)}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async"></button></li>`).join('')}
            </ul>
            <button type="button" class="reel-strip__arrow" data-dir="1" aria-label="${t.next || '→'}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
          </div>
          <p class="case-row__desc">${p[lang][1]}</p>
          ${dMore(p.slug)}
        </li>`;
      }).join('')}</ul>
    </li>`;
  }).join('') || `<li class="proj__empty">${t.d_empty}</li>`;
  document.querySelectorAll('.reel-strip').forEach(initStrip);
  const open = document.getElementById('case');
  if (open.open) fillCase(open.dataset.slug);
}


// «Saber más del proyecto» en Diseño: papel, plataforma y herramientas
const D_LBL = { es: ['Saber más del proyecto', 'Mi papel', 'Plataforma', 'Herramientas'], ca: ['Més sobre el projecte', 'El meu paper', 'Plataforma', 'Eines'], en: ['More about the project', 'My role', 'Platform', 'Tools'] };
const dAI = 'Illustrator', dPS = 'Photoshop', dID = 'InDesign';
const D_DIS = ['Diseño de las piezas', 'Disseny de les peces'];
const D_LEAD = ['Dirección del proyecto y acompañamiento del equipo de diseño', 'Direcció del projecte i acompanyament de l’equip de disseny'];
const DINFO = {
  'vitis': { role: D_DIS, where: ['Google Ads e Instagram', 'Google Ads i Instagram'], tools: [dAI, dPS] },
  'san-saru-ads': { role: D_DIS, where: ['Anuncios de Pinterest', 'Anuncis de Pinterest'], tools: [dPS, dAI] },
  'ufm': { role: D_DIS, where: ['Web de la Unión por el Mediterráneo', 'Web de la Unió per la Mediterrània'], tools: [dPS] },
  'agbar': { role: D_DIS, where: ['Web de Agbar', 'Web d’Agbar'], tools: [dPS] },
  'suez': { role: D_DIS, where: ['Web y Twitter de Suez', 'Web i Twitter de Suez'], tools: [dPS] },
  'smoking-sostenibilidad': { role: D_DIS, where: ['Web de Smoking', 'Web de Smoking'], tools: [dPS] },
  'vapor-dipticos': { role: ['Diseño y maquetación', 'Disseny i maquetació'], where: ['Impreso y difusión digital del Ajuntament de Sabadell', 'Imprès i difusió digital de l’Ajuntament de Sabadell'], tools: [dAI, dID, dPS] },
  'mostra-entitats': { role: ['Diseño y maquetación', 'Disseny i maquetació'], where: ['Impreso, repartido durante la Mostra d’entitats', 'Imprès, repartit durant la Mostra d’entitats'], tools: [dAI, dID] },
  'acreditaciones': { role: D_DIS, where: ['Impreso, para los rodajes y actos', 'Imprès, per als rodatges i actes'], tools: [dAI] },
  'fem-salut': { role: D_LEAD, where: ['CAP, institutos y escuelas de Sabadell', 'CAP, instituts i escoles de Sabadell'], tools: [dAI, dID] },
  'san-saru-infografia': { role: D_DIS, where: ['Blog y redes sociales de San Saru', 'Blog i xarxes socials de San Saru'], tools: [dAI] },
  'infografias-salud': { role: D_DIS, where: ['Facebook y Twitter de Policlínica', 'Facebook i Twitter de Policlínica'], tools: [dAI] },
  'san-saru-redes': { role: D_DIS, where: ['Instagram de San Saru', 'Instagram de San Saru'], tools: [dAI] },
  'smoking': { role: D_DIS, where: ['Instagram de Smoking', 'Instagram de Smoking'], tools: [dPS, dAI] },
  'nueces-de-california': { role: D_DIS, where: ['Instagram de Nueces de California', 'Instagram de Nous de Califòrnia'], tools: [dAI] },
  'san-saru-wallpapers': { role: D_DIS, where: ['Descarga para la comunidad de San Saru', 'Descàrrega per a la comunitat de San Saru'], tools: [dAI] },
  'nova-media': { role: D_LEAD, where: ['Identidad del estudio Nova Media', 'Identitat de l’estudi Nova Media'], tools: [dAI] },
  'free-frame': { role: D_LEAD, where: ['Identidad de la productora Free Frame', 'Identitat de la productora Free Frame'], tools: [dAI] },
  'treball-als-barris': { role: D_DIS, where: ['Programa Treball als Barris del Ajuntament de Sabadell', 'Programa Treball als Barris de l’Ajuntament de Sabadell'], tools: [dAI] }
};
const dMore = slug => {
  const I = DINFO[slug]; if (!I) return '';
  const L = ({ es: 0, ca: 1, en: 2 })[lang], lb = D_LBL[lang === 'ca' ? 'ca' : 'es'];
  return `<details class="more"><summary>${lb[0]}</summary><dl class="facts">
    <div><dt>${lb[1]}</dt><dd>${I.role[L]}</dd></div><div><dt>${lb[2]}</dt><dd>${I.where[L]}</dd></div><div><dt>${lb[3]}</dt><dd>${I.tools.join(' · ')}</dd></div></dl></details>`;
};

function initStrip(strip) {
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

function fillCase(slug) {
  const p = PROJECTS.find(x => x.slug === slug);
  const t = T[lang];
  const dlg = document.getElementById('case');
  dlg.dataset.slug = slug;
  dlg.querySelector('.case__meta').textContent = `${typeof clEN === 'function' ? clEN(p.client) : p.client} · ${t.d_pieces(IMGS[slug].length)}`;
  dlg.querySelector('.case__title').textContent = p[lang][0];
  dlg.querySelector('.case__text').textContent = p[lang][1];
  dlg.querySelector('.case__close').setAttribute('aria-label', t.d_close);
  dlg.querySelector('.case__gallery').innerHTML = IMGS[slug].map(([w, h], i) =>
    `<li><img src="${src(slug, i)}" alt="${p[lang][0]}, ${i + 1}/${IMGS[slug].length}" width="${w}" height="${h}" loading="lazy" decoding="async"></li>`).join('');
}

function initDiseno() {
  document.getElementById('filters').addEventListener('click', e => {
    const b = e.target.closest('[data-filter]');
    if (!b) return;
    filter = b.dataset.filter;
    renderPage();
  });
  const dlg = document.getElementById('case');
  let opener = null;
  document.getElementById('projects').addEventListener('click', e => {
    const b = e.target.closest('.proj__btn, .reel-strip__item');
    if (!b) return;
    opener = b;
    fillCase(b.dataset.slug);
    dlg.showModal();
    dlg.querySelector('.case__body').scrollTop = 0;
  });
  dlg.querySelector('.case__close').addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => { if (opener) opener.focus(); });
  // Flor de la cabecera, la misma de la tarjeta de inicio
  document.getElementById('page-icon').innerHTML = ICONS.ondas;
}
initDiseno();
renderPage();
if (lang === 'en' && typeof enify === 'function') { enify(); }
document.title = T[lang].d_title;
document.querySelectorAll('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
