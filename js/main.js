// Portfolio Marta Vilaplana: idioma, menú, especialidades y carrusel de clientes.

const T = {
  es: {
    skip: 'Saltar al contenido', menu: 'Abrir el menú', lang_group: 'Idioma',
    hello: 'Hola, soy', menu_label: 'Menú',
    hero_role: 'Edición de vídeo y diseño digital',
    hero_intro: 'Creo contenido digital: vídeo, diseño, motion graphics, ads y mailing. Tengo más de 7 años de experiencia en agencias creativas y en cliente y he formado y dirigido equipos de videoproducción en Promoció Econòmica de Sabadell.',
    cta_projects: 'Ver mi trabajo', cta_contact: 'Escríbeme',
    photo_alt: 'Retrato de Marta Vilaplana',
    areas_title: 'Especialidades',
    teach_title: 'Docencia y dirección de equipos',
    teach_p1: 'He sido docente de Videoproducción y Cultura Audiovisual en Promoció Econòmica de Sabadell, donde enseñaba diseño gráfico, cámara, montaje y edición, e imagen y sonido.',
    teach_p2: 'Dirigí y supervisé a un equipo de 8 personas en encargos reales para el Ajuntament de Sabadell. Planificación, guion, grabación y edición: todo lo hacíamos nosotros.',
    teach_cta: 'Cómo trabajamos',
    teach_alt: 'El equipo durante un rodaje en un auditorio, con pértiga, gimbal y claqueta',
    testi_title: 'Lo que dicen de mí', prev_t: 'Testimonios anteriores', next_t: 'Testimonios siguientes',
    clients_title: 'He trabajado para', reel_soon: 'Showreel · Próximamente', clients_intro: 'Estas son algunas de las empresas con las que he tenido la oportunidad de colaborar.', f_home: 'Inicio', f_contact: 'Contacto', f_place: 'Barcelona, España.', f_design: 'Diseño', f_video: 'Vídeo', prev: 'Logos anteriores', next: 'Logos siguientes',
    rights: 'Todos los derechos reservados.',
    title: 'Marta Vilaplana · Edición de vídeo y diseño digital'
  },
  ca: {
    skip: 'Salta al contingut', menu: 'Obre el menú', lang_group: 'Idioma',
    hello: 'Hola, soc la', menu_label: 'Menú',
    hero_role: 'Edició de vídeo i disseny digital',
    hero_intro: 'Creo contingut digital: vídeo, disseny, motion graphics, ads i mailing. Tinc més de 7 anys d’experiència en agències creatives i en client i he format i dirigit equips de videoproducció a Promoció Econòmica de Sabadell.',
    cta_projects: 'Mira la meva feina', cta_contact: 'Escriu-me',
    photo_alt: 'Retrat de la Marta Vilaplana',
    areas_title: 'Especialitats',
    teach_title: 'Docència i direcció d’equips',
    teach_p1: 'He estat docent de Videoproducció i Cultura Audiovisual a Promoció Econòmica de Sabadell, on ensenyava disseny gràfic, càmera, muntatge i edició, i imatge i so.',
    teach_p2: 'Vaig dirigir i supervisar un equip de 8 persones en encàrrecs reals per a l’Ajuntament de Sabadell. Planificació, guió, gravació i edició: tot ho fèiem nosaltres.',
    teach_cta: 'Com treballem',
    teach_alt: 'L’equip durant un rodatge en un auditori, amb perxa, gimbal i claqueta',
    testi_title: 'El que diuen de mi', prev_t: 'Testimonis anteriors', next_t: 'Testimonis següents',
    clients_title: 'He treballat per a', reel_soon: 'Showreel · Properament', clients_intro: 'Aquestes són algunes de les empreses amb què he tingut l’oportunitat de col·laborar.', f_home: 'Inici', f_contact: 'Contacte', f_place: 'Barcelona, Espanya.', f_design: 'Disseny', f_video: 'Vídeo', prev: 'Logos anteriors', next: 'Logos següents',
    rights: 'Tots els drets reservats.',
    title: 'Marta Vilaplana · Edició de vídeo i disseny digital'
  }
};

// Iconos redondeados y sencillos (viewBox 0 0 200 200). ".hole" se pinta del color de fondo de la caja.
// Formas de las especialidades, en el estilo de las del rediseño de Wix (viewBox 0 0 200 200)
const ondas = (() => { let d = ''; for (let i = 0; i <= 90; i++) { const a = i / 90 * Math.PI * 2, r = 72 + 10 * Math.cos(a * 6); d += (i ? 'L' : 'M') + (100 + r * Math.cos(a)).toFixed(1) + ',' + (100 + r * Math.sin(a)).toFixed(1); } return d + 'Z'; })();
const ICONS = {
  ondas: `<path d="${ondas}"/>`,
  play: '<circle class="onda" cx="100" cy="100" r="78"/><path class="round" d="M66,40 L66,160 L166,100 Z"/>',
  puntos: '<circle class="b b1" cx="40" cy="148" r="16" opacity=".45"/><circle class="b b2" cx="76" cy="100" r="22" opacity=".7"/><circle class="b b3" cx="138" cy="74" r="36"/>',
  sobre: '<rect x="30" y="52" width="140" height="98" rx="26"/><path class="cut" d="M50,74 L100,112 L150,74"/>',
  flecha: '<path class="round" d="M62,50 L150,92 L102,108 L88,154 Z" transform="translate(100 100) scale(.78) translate(-106 -102)"/>',
  obturador: '<g transform="translate(100 100) scale(0.4438) translate(-441.0 -299.5)"><path d="M596.44,364.12c-37.78-58.26-94.27-98.36-161.77-114.95.99-1.69,2.44-2.97,3.9-4.3l13.09-11.93c30.77-26.11,67.39-44.36,106.4-53.64C607.74,226.93,622.53,300.46,596.44,364.12Z"/><path d="M416.64,344.68c-48.02,8.11-96.64,2.43-141.38-16.29-11.62-67.45,19.47-136.07,77.84-171.95-1.72,32.56,2.28,64.78,12.01,95.63C375.89,286.09,393.16,317.04,416.64,344.68Z"/><path d="M592.07,374.07c-30.89,61.26-94.93,98.52-164.18,93.23,43.82-53.58,64.68-120.86,59.29-189.53,23.43,11.56,44.65,26.52,63.49,44.59C566.56,337.7,580.2,354.87,592.07,374.07Z"/><path d="M390.74,290.43c-7.38-13.97-12.97-27.97-17.59-42.57-9.77-31.45-13.42-64.05-10.32-97.03,60.47-31.5,135.12-23.34,187.42,21.17C483.5,189.55,427.09,231.38,390.74,290.43Z"/><path d="M417.07,466.16c-34.13-4.86-65.33-20.01-90.39-43.25-23.99-22.4-41.22-51.25-49.18-83.88,64.47,25.06,134.91,24.37,198.68-2.24C469.17,385.07,448.47,429.57,417.07,466.16Z"/></g><circle class="iris" cx="100" cy="100" r="30"/>',
  rombo: '<path class="round" d="M100,40 L160,100 L100,160 L40,100 Z"/>'
};



// Especialidades en el orden de las carpetas. bg: fondo; fg0: forma; fg1: forma al pasar el ratón.
const CATS = [
  { slug: 'diseno-digital', icon: 'ondas', anim: 'gira', bg: 't-naranja', fg0: 't-naranja-i', fg1: 't-naranja-i',
    es: ['Diseño', 'Diseño digital', 'Posts, stories, ads, banners y cartelería'],
    ca: ['Disseny', 'Disseny digital', 'Posts, stories, ads, bàners i cartelleria'] },
  { slug: 'edicion-video', icon: 'play', anim: 'clic', bg: 't-azul', fg0: 't-azul-i', fg1: 't-azul-i',
    es: ['Vídeo', 'Edición de vídeo', 'Vídeos para redes, marcas y eventos'],
    ca: ['Vídeo', 'Edició de vídeo', 'Vídeos per a xarxes, marques i esdeveniments'] },
  { slug: 'motion-graphics', icon: 'puntos', anim: 'bota', bg: 't-lila', fg0: 't-lila-i', fg1: 't-lila-i',
    es: ['Motion graphics', 'Motion graphics', 'Animación para redes y publicidad'],
    ca: ['Motion graphics', 'Motion graphics', 'Animació per a xarxes i publicitat'] },
  { slug: 'mailing', icon: 'sobre', anim: 'envia', bg: 't-amarillo', fg0: 't-amarillo-i', fg1: 't-amarillo-i',
    es: ['Mailing', 'Mailing', 'Newsletters y campañas de email'],
    ca: ['Mailing', 'Mailing', 'Newsletters i campanyes d’email'] },
  { slug: 'ux-ui', icon: 'flecha', anim: 'raton', bg: 's-granate', fg0: 'i-vino', fg1: 'i-vino',
    es: ['UX/UI', 'Web y UX/UI', 'Diseño de interfaces y prototipos'],
    ca: ['UX/UI', 'Web i UX/UI', 'Disseny d’interfícies i prototips'] },
  { slug: 'fotografia', icon: 'obturador', anim: 'obturador', bg: 't-verde', fg0: 't-verde-i', fg1: 't-verde-i',
    es: ['Fotografía', 'Fotografía', 'Proyectos fotográficos'],
    ca: ['Fotografia', 'Fotografia', 'Projectes fotogràfics'] },
  { slug: 'docencia', href: 'html/edicion-video.html#nova-media', icon: 'rombo', anim: 'gira', bg: 't-marron', fg0: 't-marron-i', fg1: 't-marron-i',
    es: ['Docencia', 'Docencia', 'Formación audiovisual, diseño y dirección de equipos y proyectos'],
    ca: ['Docència', 'Docència', 'Formació audiovisual, disseny i direcció d’equips i projectes'] }
];

// Logos de clientes: archivos en img/clientes/ con estos nombres
const CLIENTS = [
  // Orden: lo más conocido primero. El tercer valor amplía un logo que se ve pequeño.
  ['ajuntament-sabadell', 'Ajuntament de Sabadell', 1.45], ['san-saru', 'San Saru'], ['eae', 'EAE Business School'], ['ufm', 'Unión por el Mediterráneo'],
  ['affinity', 'Affinity'], ['sanytol', 'Sanytol'], ['suez', 'Suez'], ['esteve', 'Esteve'], ['cinesa', 'Cinesa'],
  ['granini', 'Granini'], ['vitis', 'Vitis'], ['nueces-de-california', 'Nueces de California'], ['celsa', 'Celsa'],
  ['cie', 'CIE Automotive'], ['smoking', 'Smoking'], ['aquilea', 'Aquilea'], ['nutira', 'Nutira'],
  ['dogfy', 'Dogfy'], ['agbar', 'Agbar'], ['policlinica-ibiza', 'Policlínica Ibiza'], ['inshot', 'InShot']
];
const EXT = ['svg', 'webp', 'png', 'jpg'];

let lang = 'es';
// Páginas interiores: <body data-base="../" data-page="diseno-digital">
const BASE = document.body.dataset.base || '';
const PAGE = document.body.dataset.page || 'inicio';


// Testimonios (mensajes recogidos con el formulario; todos con permiso para publicar nombre y cargo)
const R = (es, ca, en) => ({ es, ca, en });
const ALUM = R('Alumno / Auxiliar audiovisual · Promoció Econòmica de Sabadell', 'Alumne / Auxiliar audiovisual · Promoció Econòmica de Sabadell', 'Student / Audiovisual assistant · Promoció Econòmica de Sabadell');
const ALUMA = R('Alumna / Auxiliar audiovisual · Promoció Econòmica de Sabadell', 'Alumna / Auxiliar audiovisual · Promoció Econòmica de Sabadell', 'Student / Audiovisual assistant · Promoció Econòmica de Sabadell');
const TESTI = [
  { n: 'Lara Sastre', r: R('Digital designer · San Saru', 'Digital designer · San Saru', 'Digital designer · San Saru'), c: 'naranja',
    q: 'Marta es de esas personas con las que da gusto trabajar: es resolutiva, se implica en el proyecto y siempre comparte su conocimiento con sus compañeras. Una diseñadora multidisciplinar que cualquier equipo desearía tener.' },
  { n: 'David Losada', r: R('Técnico audiovisual · Promoció Econòmica de Sabadell', 'Tècnic audiovisual · Promoció Econòmica de Sabadell', 'Audiovisual technician · Promoció Econòmica de Sabadell'), c: 'azul',
    q: 'Trabajar con Marta me permitió aprender mucho de ella, e hicimos un muy buen tándem. Destacaría su creatividad, su soltura con el diseño y la edición de vídeo, y cómo gestiona equipos y proyectos para que todo llegue a tiempo.' },
  { n: 'Sonia Lozano', r: R('Docente de Formación Transversal · Promoció Econòmica de Sabadell', 'Docent de Formació Transversal · Promoció Econòmica de Sabadell', 'Cross-curricular skills teacher · Promoció Econòmica de Sabadell'), c: 'verde',
    q: 'Trabajar mano a mano con ella fue un auténtico lujo. Es una compañera estupenda, siempre dispuesta a colaborar, aportar ideas y tomar la iniciativa. Destacaría su creatividad, su implicación y, sobre todo, lo fácil y enriquecedor que resulta trabajar en equipo con ella.' },
  { n: 'Anna Sabata', r: R('Técnica de seguimiento · Casa d’Oficis de Videoproducció', 'Tècnica de seguiment · Casa d’Oficis de Videoproducció', 'Follow-up officer · Casa d’Oficis de Videoproducció'), c: 'amarillo',
    q: 'Marta es una profesional resolutiva, fiable y con capacidad de adaptarse a cualquier circunstancia. Durante el tiempo que hemos compartido ha destacado su implicación con el proyecto y, sobre todo, su dedicación al alumnado de la Casa d’Oficis de Videoproducció, atendiendo sus necesidades y trabajando coordinadamente con el resto del equipo. Trabajar con ella es muy fácil y es un gran aporte tenerla en el equipo.' },
  { n: 'Valeria González', r: R('Consultora de comunicación interna · Atrevia', 'Consultora de comunicació interna · Atrevia', 'Internal communications consultant · Atrevia'), c: 'lila',
    q: 'Organizada, profesional y, sobre todo, con muy buen criterio a la hora de tomar decisiones. ¡Estáis en buenas manos!' },
  { n: 'Christian Navarro', r: ALUM, c: 'amarillo',
    q: 'Como profesora me hizo crecer: aprendí cosas nuevas y mejoré las que ya sabía hacer. Y trabajando con ella como responsable del equipo, igual de bien. No se puede pedir más.' },
  { n: 'Carlota Gibert', r: R('Social Media Specialist · Atrevia', 'Social Media Specialist · Atrevia', 'Social Media Specialist · Atrevia'), c: 'naranja',
    q: 'Fue maravilloso trabajar con Marta. Es una excelente editora de vídeo y de motion graphics.' },
  { n: 'Tania Rus', r: ALUMA, c: 'lila',
    q: 'Me encanta su forma de enseñar: hace las clases amenas, es muy cercana y tiene mucha paciencia. Y transmite su pasión por el oficio.' },
  { n: 'Oskar Zavala', r: ALUM, c: 'azul',
    q: 'Una experiencia muy completa y enriquecedora. Con Marta adquirí habilidades y conocimientos que me acompañarán en mi carrera.' },
  { n: 'Yolkin Coimbra', r: ALUM, c: 'verde',
    q: 'Sus clases son dinámicas y fáciles de seguir, y se nota la pasión que pone en todo lo que hace.' }
];
function renderTesti() {
  const ul = document.getElementById('testi-list'); if (!ul) return;
  if (!ul.dataset.ready) {
    ul.dataset.ready = '1';
    const step = d => ul.scrollBy({ left: d * (ul.querySelector('li')?.offsetWidth + 14 || 300), behavior: 'smooth' });
    document.querySelector('.testi__prev')?.addEventListener('click', () => step(-1));
    document.querySelector('.testi__next')?.addEventListener('click', () => step(1));
  }
  ul.innerHTML = TESTI.map(t => `<li class="testi__item">
      <blockquote class="testi__quote">“${t.q}”</blockquote>
      <div class="testi__who"><span class="testi__av" style="background: var(--t-${t.c})" aria-hidden="true">${t.n[0]}</span>
        <span><strong>${t.n}</strong><br><span class="testi__role">${t.r[lang] || t.r.es}</span></span></div>
    </li>`).join('');
}

function render() {
  // Menú: Inicio + especialidades, con el logo en el centro (en pantallas grandes)
  const cur = slug => slug === PAGE ? ' aria-current="page"' : '';
  const item = c => `<li><a href="${BASE}${c.href || `html/${c.slug}.html`}"${cur(c.slug)}>${c[lang][0]}</a></li>`;
  document.getElementById('nav-list').innerHTML =
    `<li><a href="${BASE}index.html"${cur('inicio')}>${T[lang].f_home}</a></li>` +
    CATS.slice(0, 3).map(item).join('') +
    `<li class="nav-logo"><a href="${BASE}index.html" aria-label="Marta Vilaplana, inicio"><img src="${BASE}img/logo/MV_logo_negativo.svg" alt="" width="58" height="39"></a></li>` +
    CATS.slice(3).filter(c => !c.href).map(item).join('');
  document.getElementById('footer-cats').innerHTML = CATS.filter(c => !c.href).map(c =>
    `<li><a href="${BASE}${c.href || `html/${c.slug}.html`}">${c[lang][0]}</a></li>`).join('');
  initBlob();
  const cats = document.getElementById('cats');
  if (!cats) return;
  cats.innerHTML = CATS.map(c => `
    <li class="cat${c.dark ? ' cat--dark' : ''}">
      <a href="${c.href || `html/${c.slug}.html`}" data-anim="${c.anim}" style="--bg0: var(--${c.bg}); --fg0: var(--${c.fg0}); --fg1: var(--${c.fg1});">
        <svg viewBox="0 0 200 200" aria-hidden="true"><g class="icon">${ICONS[c.icon]}</g></svg>
        <span class="cat__title">${c[lang][1]}</span>
        <span class="cat__desc">${c[lang][2]}</span>
      </a>
    </li>`).join('');
}

function buildClients() {
  const track = document.getElementById('clients');
  const section = track.closest('section');
  let pending = CLIENTS.length, shown = 0;
  const done = ok => { if (ok) shown++; if (--pending === 0) { if (shown === 0) section.hidden = true; updateArrows(); } };
  CLIENTS.forEach(([file, name, scale = 1]) => {
    const li = document.createElement('li');
    const img = document.createElement('img');
    let i = 0;
    img.alt = name; img.decoding = 'async';
    // Igualar el peso visual: los logos anchos más bajos, los compactos más altos
    img.onload = () => {
      const ratio = img.naturalWidth / img.naturalHeight || 1;
      img.style.setProperty('--h', (scale * Math.max(34, Math.min(76, 58 / Math.sqrt(ratio)))).toFixed(0) + 'px');
      done(true);
    };
    img.onerror = () => { if (++i < EXT.length) img.src = `img/clientes/${file}.${EXT[i]}`; else { li.remove(); done(false); } };
    img.src = `img/clientes/${file}.${EXT[0]}`;
    li.appendChild(img); track.appendChild(li);
  });

  const btns = section.querySelectorAll('.carousel__btn');
  const step = dir => track.scrollBy({ left: dir * track.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  btns.forEach(b => b.addEventListener('click', () => step(Number(b.dataset.dir))));
  track.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1); }
  });
  function updateArrows() {
    const max = track.scrollWidth - track.clientWidth - 2;
    btns[0].disabled = track.scrollLeft <= 2;
    btns[1].disabled = track.scrollLeft >= max;
    const hide = max <= 0;
    btns.forEach(b => { b.hidden = hide; });
  }
  track.addEventListener('scroll', updateArrows, { passive: true });
  addEventListener('resize', updateArrows);
}

// Banda diagonal: servicios separados por puntos de colores
const BAND = {
  es: ['Edición de vídeo', 'Diseño digital', 'Motion graphics', 'Ads', 'Mailing', 'Dirección de arte', 'Grabación', 'UX/UI', 'Fotografía', 'Docencia'],
  ca: ['Edició de vídeo', 'Disseny digital', 'Motion graphics', 'Ads', 'Mailing', 'Direcció d’art', 'Gravació', 'UX/UI', 'Fotografia', 'Docència']
};
const STAR_COLORS = ['melocoton', 'lavanda', 'pistacho', 'mantequilla', 'cielo', 'rosa'];
const star = c => `<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6" fill="var(--${c})"/></svg>`;
function renderBand() {
  if (!document.getElementById('band')) return;
  const items = BAND[lang].map((t, i) => `<span class="band__item">${t}${star(STAR_COLORS[i % STAR_COLORS.length])}</span>`).join('');
  document.getElementById('band').innerHTML = items + items;
}

function getLang() {
  try { const s = localStorage.getItem('lang'); if (s && (T[s] || s === 'en')) return s; } catch (e) {}
  return (navigator.language || 'es').toLowerCase().startsWith('ca') ? 'ca' : 'es';
}

function setLang(l) {
  if (l === 'en' && typeof enify === 'function') enify();
  lang = T[l] ? l : 'es';
  const t = T[lang];
  document.documentElement.lang = l;
  document.title = t[document.body.dataset.title || 'title'] || t.title;
  render();
  renderBand();
  renderTesti();
  if (typeof renderPage === 'function') renderPage();
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (v) el.textContent = v; });
  document.querySelectorAll('[data-i18n-alt]').forEach(el => { const v = t[el.dataset.i18nAlt]; if (v) el.alt = v; });
  document.querySelectorAll('[data-i18n-label]').forEach(el => { const v = t[el.dataset.i18nLabel]; if (v) el.setAttribute('aria-label', v); });
  document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
  try { localStorage.setItem('lang', l); } catch (e) {}
}

// Cajita del menú (escritorio): se escurre hasta la opción bajo el ratón y vuelve a la página actual
function initBlob() {
  const list = document.getElementById('nav-list');
  let blob = list.querySelector('.pill__blob');
  if (!blob) { blob = document.createElement('span'); blob.className = 'pill__blob'; blob.setAttribute('aria-hidden', 'true'); list.prepend(blob); }
  let lastLeft = null, lastRight = null, timer = 0;
  const setPos = (l, r, instant) => {
    if (instant) blob.style.transition = 'none';
    blob.style.left = l + 'px'; blob.style.right = r + 'px';
    if (instant) { blob.offsetWidth; blob.style.transition = ''; }
  };
  const moveTo = a => {
    clearTimeout(timer);
    list.querySelectorAll('a.is-hot').forEach(x => x.classList.remove('is-hot'));
    if (!a || !matchMedia('(min-width: 1100px)').matches) { blob.classList.remove('is-on'); lastLeft = null; return; }
    const lr = list.getBoundingClientRect(), r = a.getBoundingClientRect();
    const left = r.left - lr.left, right = lr.right - r.right;
    const go = () => {
      blob.classList.toggle('to-right', lastLeft !== null && left > lastLeft);
      blob.classList.toggle('to-left', lastLeft !== null && left < lastLeft);
      setPos(left, right, lastLeft === null);
      blob.classList.add('is-on'); a.classList.add('is-hot'); lastLeft = left; lastRight = right;
    };
    go();
  };
  const current = () => list.querySelector('a[aria-current="page"]');
  list.onmouseover = e => { const a = e.target.closest('li:not(.nav-logo) > a'); if (a) moveTo(a); };
  list.onmouseleave = () => moveTo(current());
  list.onfocusin = e => { const a = e.target.closest('li:not(.nav-logo) > a'); if (a) moveTo(a); };
  list.onfocusout = () => moveTo(current());
  window.onresize = () => { lastLeft = null; moveTo(current()); };
  if (document.fonts) document.fonts.ready.then(() => { lastLeft = null; moveTo(current()); });
  moveTo(current());
}

function initMenu() {
  const btn = document.querySelector('.menu-btn');
  const list = document.getElementById('nav-list');
  btn.addEventListener('click', () => {
    const open = list.classList.toggle('is-open');
    btn.setAttribute('aria-expanded', String(open));
  });
  list.addEventListener('click', e => {
    if (e.target.closest('a')) { list.classList.remove('is-open'); btn.setAttribute('aria-expanded', 'false'); }
  });
}

initMenu();
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
setLang(getLang());
if (document.getElementById('clients')) buildClients();
