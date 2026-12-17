// Página de Edición de vídeo. Se carga después de main.js; main.js llama a renderPage() al cambiar de idioma.
// Los vídeos de YouTube se cargan solo al pulsar (miniatura + play) para que la página vaya rápida.

const V_T = {
  es: {
    v_title: 'Edición de vídeo · Marta Vilaplana',
    v_h1: 'Edición de vídeo',
    v_intro: 'Vídeos para marcas e instituciones: desde piezas de pocos segundos para redes sociales hasta vídeos para conferencias y comunicación interna. Y los proyectos que dirigí con el equipo de Nova Media, planificados, escritos, grabados y editados íntegramente por nosotros.',
    v_filter: 'Filtrar por sector',
    v_all: 'Todos',
    v_play: 'Reproducir',
    v_empty: 'No hay proyectos en este sector todavía.',
    v_back: 'Volver al inicio',
    v_team: 'Equipo',
    v_edit: 'Montaje',
    v_open: 'Ver en YouTube',
    v_more: 'Saber más del proyecto', v_reto: 'El reto', v_role: 'Mi papel', v_where: 'Plataforma', v_tools: 'Herramientas', v_kit: 'Material de rodaje',
    v_blocked: 'Este reproductor no puede abrirse aquí.'
  },
  ca: {
    v_title: 'Edició de vídeo · Marta Vilaplana',
    v_h1: 'Edició de vídeo',
    v_intro: 'Vídeos per a marques i institucions: des de peces de pocs segons per a xarxes socials fins a vídeos per a conferències i comunicació interna. I els projectes que vaig dirigir amb l’equip de Nova Media, planificats, escrits, gravats i editats íntegrament per nosaltres.',
    v_filter: 'Filtra per sector',
    v_all: 'Tots',
    v_play: 'Reprodueix',
    v_empty: 'Encara no hi ha projectes en aquest sector.',
    v_back: 'Torna a l’inici',
    v_team: 'Equip',
    v_edit: 'Muntatge',
    v_open: 'Mira-ho a YouTube',
    v_more: 'Més sobre el projecte', v_reto: 'El repte', v_role: 'El meu paper', v_where: 'Plataforma', v_tools: 'Eines', v_kit: 'Material de rodatge',
    v_blocked: 'Aquest reproductor no es pot obrir aquí.'
  }
};
Object.keys(V_T).forEach(l => Object.assign(T[l], V_T[l]));

const SECTORS = {
  moda: { es: 'Moda', ca: 'Moda', intro: { es: 'Joyería: ads para redes y vídeos de marca para YouTube.', ca: 'Joieria: ads per a xarxes i vídeos de marca per a YouTube.' } },
  consumo: { es: 'Consumo', ca: 'Consum', intro: { es: 'Alimentación y mascotas: eventos, recetas y vídeos para redes.', ca: 'Alimentació i mascotes: esdeveniments, receptes i vídeos per a xarxes.' } },
  institucional: { es: 'Institucional', ca: 'Institucional', intro: { es: 'Comunicación para organismos internacionales.', ca: 'Comunicació per a organismes internacionals.' } },
  salud: { es: 'Salud', ca: 'Salut', intro: { es: 'Comunicación interna para marcas de salud.', ca: 'Comunicació interna per a marques de salut.' } },
  industrial: { es: 'Industrial', ca: 'Industrial', intro: { es: 'Comunicación interna para grandes empresas.', ca: 'Comunicació interna per a grans empreses.' } },
  nova: { es: 'Docencia y dirección de proyectos', ca: 'Docència i direcció de projectes', intro: {
    es: 'He sido docente de Videoproducció i Cultura Audiovisual en Promoció Econòmica de Sabadell, donde enseñaba diseño gráfico, cámara, montaje y edición, e imagen y sonido. Dirigí y supervisé a un equipo de 8 personas en prácticas en encargos reales para el Ajuntament de Sabadell. Planificación, guion, grabación y edición: todo lo hacíamos nosotros, sin imágenes de recurso.',
    ca: 'He estat docent de Videoproducció i Cultura Audiovisual a Promoció Econòmica de Sabadell, on ensenyava disseny gràfic, càmera, muntatge i edició, i imatge i so. Vaig dirigir i supervisar un equip de 8 persones en pràctiques en encàrrecs reals per a l’Ajuntament de Sabadell. Planificació, guió, gravació i edició: tot ho fèiem nosaltres, sense imatges de recurs.' } }
};
const ORDER_V = ['nova', 'institucional', 'moda', 'consumo', 'salud', 'industrial'];

// Equipos de Nova Media para los créditos
const TEAM = {
  '2425': 'Paula, Noa, Yolkin, Roger, Caitlyn, Gabriela, Tania y Raúl',
  '2526': 'Betsy, Xavi, Alondra, Erick, Christian, Júlia, Raúl y Oskar'
};
const TEAM_CA = {
  '2425': 'Paula, Noa, Yolkin, Roger, Caitlyn, Gabriela, Tania i Raúl',
  '2526': 'Betsy, Xavi, Alondra, Erick, Christian, Júlia, Raúl i Oskar'
};

// v: vídeos. yt: id de YouTube (16:9). mp4: archivo propio con su póster y proporción. safe:false = sin miniatura de YouTube (aparecen menores)
const VPROJECTS = [
  { slug: 'san-saru-youtube', sector: 'moda', client: 'San Saru', feat: 1,
    v: [{ yt: 'xmf4sZU2Kpg', label: 'Creació d’una joia · San Saru' }, { yt: 'HQJ3s0i0ohE', label: 'Quars rosa · San Saru' }],
    es: ['Vídeos de marca para YouTube', 'El proceso de creación de una joya en el taller de San Saru, de principio a fin, y las propiedades del cuarzo rosa en sus joyas.'],
    ca: ['Vídeos de marca per a YouTube', 'El procés de creació d’una joia al taller de San Saru, de principi a fi, i les propietats del quars rosa a les seves joies.'] },
  { slug: 'affinity-compludog', sector: 'consumo', client: 'Affinity × Universidad Complutense',
    v: [{ yt: 'E49ETOJL-rU' }],
    es: ['Compludog: perros contra el estrés', 'Affinity y la Universidad Complutense de Madrid estudiaron los beneficios de los perros en épocas de estrés como los exámenes.'],
    ca: ['Compludog: gossos contra l’estrès', 'Affinity i la Universitat Complutense de Madrid van estudiar els beneficis dels gossos en èpoques d’estrès com els exàmens.'] },
  { slug: 'affinity-cinesa', sector: 'consumo', client: 'Affinity × Cinesa',
    v: [{ yt: 'wA8JW3Whliw' }],
    es: ['Pet Friendly: cine con tu perro', 'Una sesión de cine en la que los perros entraban en la sala con sus familias, y entrevistas al público para contar cómo lo habían vivido.'],
    ca: ['Pet Friendly: cinema amb el teu gos', 'Una sessió de cinema en què els gossos entraven a la sala amb les seves famílies, i entrevistes al públic per explicar com ho havien viscut.'] },
  { slug: 'nueces-poder-3', sector: 'consumo', client: 'Nueces de California',
    v: [{ yt: 'bpO7rjFRBLM' }],
    es: ['El poder del 3', 'Resumen de una jornada con cocineros que preparan recetas saludables con nueces, para las redes sociales de la marca.'],
    ca: ['El poder del 3', 'Resum d’una jornada amb cuiners que preparen receptes saludables amb nous, per a les xarxes socials de la marca.'] },
  { slug: 'dogfy', sector: 'consumo', client: 'Dogfy Diet',
    v: [{ mp4: 'dogfy', w: 16, h: 9 }],
    es: ['Por qué Dogfy Diet', 'Anuncio para redes que explica por qué la comida natural de Dogfy Diet es beneficiosa para los perros.'],
    ca: ['Per què Dogfy Diet', 'Anunci per a xarxes que explica per què el menjar natural de Dogfy Diet és beneficiós per als gossos.'] },
  { slug: 'ufm', sector: 'institucional', client: 'Unión por el Mediterráneo', feat: 1,
    v: [{ yt: '_UzmgiDJM-E' }],
    es: ['Climate Change', 'Vídeo de concienciación sobre el calentamiento global en el Mediterráneo, proyectado en una conferencia europea contra el cambio climático.'],
    ca: ['Climate Change', 'Vídeo de conscienciació sobre l’escalfament global a la Mediterrània, projectat en una conferència europea contra el canvi climàtic.'] },
  { slug: 'aquilea', sector: 'salud', client: 'Aquilea',
    v: [{ yt: 'BaCaDGtmaB0' }],
    es: ['Team building «Fuerza Natura»', 'Resumen del evento gastronómico de team building de la marca, para comunicación interna.'],
    ca: ['Team building «Fuerza Natura»', 'Resum de l’esdeveniment gastronòmic de team building de la marca, per a comunicació interna.'] },
  { slug: 'celsa', sector: 'industrial', client: 'Celsa',
    v: [{ yt: 'rJBV7WVwoiw' }],
    es: ['Desarrollo sostenible', 'Vídeo de comunicación interna sobre el reciclaje y la sostenibilidad en los países donde opera el grupo.'],
    ca: ['Desenvolupament sostenible', 'Vídeo de comunicació interna sobre el reciclatge i la sostenibilitat als països on opera el grup.'] },

  { slug: 'nm-voluntariat', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425', '2526'], feat: 1,
    v: [{ yt: 'p8CppBc6amk', label: 'Voluntariat Sènior' }, { yt: 'IBImcFvbH_E', label: 'Sense límits' }],
    es: ['Voluntariat: Sènior y Sense límits', '«Voluntariat Sènior» muestra a personas jubiladas que hacen voluntariado en diferentes entidades. «Sense límits» cuenta historias reales de voluntarios con discapacidad en distintas entidades.'],
    ca: ['Voluntariat: Sènior i Sense límits', '«Voluntariat Sènior» mostra persones jubilades que fan voluntariat en diferents entitats. «Sense límits» explica històries reals de voluntaris amb discapacitat en diferents entitats.'] },
  { slug: 'nm-sensellarisme', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425'],
    v: [{ yt: 'eYBerK4PZh0', label: 'El dret a no ser' }],
    es: ['El dret a no ser', 'Proyecto con personas sin hogar que preparaban una obra de teatro para dar a conocer su historia. El vídeo recoge los ensayos y sus declaraciones. Se proyectó para dar paso a la obra el día del estreno.'],
    ca: ['El dret a no ser', 'Projecte amb persones sense llar que preparaven una obra de teatre per donar a conèixer la seva història. El vídeo recull els assajos i les seves declaracions. Es va projectar per donar pas a l’obra el dia de l’estrena.'] },
  { slug: 'nm-horts', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425'],
    v: [{ yt: '-Tar7yuSaWY', label: 'Rodal d’horts urbans' }],
    es: ['Rodal d’horts urbans', 'La red de huertos urbanos de Sabadell, presentada en una conferencia sobre los huertos de la ciudad.'],
    ca: ['Rodal d’horts urbans', 'La xarxa d’horts urbans de Sabadell, presentada en una conferència sobre els horts de la ciutat.'] },
  { slug: 'nm-illa', sector: 'nova', client: 'Escola municipal d’art Illa', team: ['2526'],
    v: [{ mp4: 'escola-illa', w: 9, h: 16 }],
    es: ['Talleres de arte Illa Oberta', 'Colaboración con la escuela municipal de arte Escola Illa: un vídeo promocional de sus talleres de arte.'],
    ca: ['Tallers d’art Illa Oberta', 'Col·laboració amb l’escola municipal d’art Escola Illa: un vídeo promocional dels seus tallers d’art.'] },
  { slug: 'nm-barris', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425'],
    v: [{ yt: '17gjN1WdFw0', label: 'Som Barri Torre-romeu' }, { yt: 'WliPmATfyYE', label: 'Som Barri Can Puiggener' }],
    es: ['Som Barri', 'El barrio y sus entidades, grabado durante la jornada de actividades en la plaza de Torre-romeu y de Can Puiggener. Se publicó en redes y sirve para dar a conocer las siguientes ediciones.'],
    ca: ['Som Barri', 'El barri i les seves entitats, gravat durant la jornada d’activitats a la plaça de Torre-romeu i de Can Puiggener. Es va publicar a les xarxes i serveix per donar a conèixer les edicions següents.'] },
  { slug: 'nm-cloendes', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425', '2526'],
    v: [{ yt: 'cRkIfynro_w', label: 'Cloenda Treball als Barris 2024/25' }, { yt: '6aLhxZfCgKI', label: 'Cloenda Treball als Barris 2025/26' }, { yt: 'qjy6EUtkWWQ', label: 'Cloenda TiF 2024/25' }, { yt: '-nzV2Pcb-ck', label: 'Cloenda TiF 2025/26' }],
    es: ['Vídeos de cierre de los programas de empleo', 'Vídeos resumen de Treball als Barris y de Treball i Formació, con entrevistas al alumnado, al profesorado y a los coordinadores y recursos de los talleres. Se proyectan en el acto de cierre de cada programa.'],
    ca: ['Cloendes dels programes d’ocupació', 'Vídeos resum de Treball als Barris i de Treball i Formació, amb entrevistes a l’alumnat, al professorat i als coordinadors i recursos dels tallers. Es projecten a l’acte de cloenda de cada programa.'] },
  { slug: 'nm-escoles', sector: 'nova', client: 'Ajuntament de Sabadell', team: ['2425', '2526'],
    v: [{ yt: 'vVG_rt3dejk', label: 'Coneixement d’Oficis 2024/25' }, { yt: 'URJLpk-qaGo', label: 'Coneixement d’Oficis 2025/26' }, { yt: 'KiZ5pyjpwP8', label: 'CUEME 2024/25' }, { yt: '12Az3lzJwvQ', label: 'CUEME 2025/26' }],
    es: ['Programas educativos', 'Vídeo resumen de cada edición de Coneixement d’Oficis y de Cultura Emprenedora a l’Escola (CUEME), en los que el alumnado de primaria y secundaria descubre oficios y crea su propio proyecto emprendedor. En el CUEME, además, grabamos el acto de cierre en el que se proyecta el vídeo y lo añadimos al resumen.'],
    ca: ['Programes educatius', 'Vídeo resum de cada edició de Coneixement d’Oficis i de Cultura Emprenedora a l’Escola (CUEME), en què l’alumnat de primària i secundària descobreix oficis i crea el seu propi projecte emprenedor. Al CUEME, a més, gravem l’acte de cloenda en què es projecta el vídeo i l’afegim al resum.'] },
  { slug: 'nm-queda', sector: 'nova', client: 'Consell d’Infants de Sabadell', team: ['2526'], edit: 'David Losada',
    v: [{ yt: 'o1NwQf1fyes', label: 'Queda’t un moment' }],
    es: ['Queda’t un moment', 'Cortometraje del Consell d’Infants de Sabadell para concienciar sobre el abuso sexual infantil, pensado para difundirse en institutos y escuelas. Se estrenó el 21 de noviembre en el Cine Imperial de Sabadell, coincidiendo con la semana del Día Universal de los Derechos de la Infancia. Lideré el proyecto; el montaje es de David Losada.'],
    ca: ['Queda’t un moment', 'Curtmetratge del Consell d’Infants de Sabadell per conscienciar sobre l’abús sexual infantil, pensat per difondre’s en instituts i escoles. Es va estrenar el 21 de novembre al Cinema Imperial de Sabadell, coincidint amb la setmana del Dia Universal dels Drets dels Infants. Vaig liderar el projecte; el muntatge és d’en David Losada.'] },
  { slug: 'nm-cloenda-casa', sector: 'nova', client: 'Casa d’oficis de Videoproducció', team: ['2425', '2526'],
    v: [{ yt: 'Vzrmb-JwC-g', label: 'Memeproducció' }, { yt: 'zVkvcb6n3Hs', label: 'Els caçaprogrames' }],
    es: ['Memeproducció y Els caçaprogrames', 'Los vídeos de cierre de la propia Casa d’oficis: un proyecto libre en el que el equipo elige el tema y demuestra todo lo que ha aprendido durante el año, poniéndolo en práctica.'],
    ca: ['Memeproducció i Els caçaprogrames', 'Els vídeos de cloenda de la mateixa Casa d’oficis: un projecte lliure en què l’equip tria el tema i demostra tot el que ha après durant l’any, posant-ho en pràctica.'] }
];


// «Saber más del proyecto»: papel, dónde se vio, herramientas y, en los destacados, el reto. [es, ca]
const PR = 'Premiere Pro', AE = 'After Effects', AI = 'Illustrator', PS = 'Photoshop';
const KIT_EXT = ['Canon EOS R7 y dos Canon EOS 80D · micrófonos lavalier y grabadora', 'Canon EOS R7 i dues Canon EOS 80D · micròfons lavalier i gravadora'];
const KIT = ['Canon EOS R7 y dos Canon EOS 80D · micrófono de cañón con pértiga, micrófonos lavalier y grabadora · focos LED y difusores', 'Canon EOS R7 i dues Canon EOS 80D · micròfon de canó amb perxa, micròfons lavalier i gravadora · focus LED i difusors'];
const DOC_ROLE = ['Dirección del proyecto: planificación, supervisión de los rodajes y de la edición con el equipo', 'Direcció del projecte: planificació, supervisió dels rodatges i de l’edició amb l’equip'];
const INFO = {
  'san-saru-youtube': { reto: ['Mostrar la artesanía que hay detrás de cada joya y darle valor a la marca.', 'Mostrar l’artesania que hi ha darrere de cada joia i donar valor a la marca.'], role: ['Edición, color y motion graphics', 'Edició, color i motion graphics'], where: ['Canal de YouTube y web de San Saru', 'Canal de YouTube i web de San Saru'], tools: [PR, AE, AI] },
  'affinity-compludog': { role: ['Edición, color, motion graphics y sonido', 'Edició, color, motion graphics i so'], where: ['Redes sociales de Affinity', 'Xarxes socials d’Affinity'], tools: [PR, AE, AI] },
  'affinity-cinesa': { role: ['Edición, color, motion graphics y sonido', 'Edició, color, motion graphics i so'], where: ['Redes sociales de Affinity y Cinesa', 'Xarxes socials d’Affinity i Cinesa'], tools: [PR, AE, AI] },
  'nueces-poder-3': { role: ['Edición, color, motion graphics y sonido', 'Edició, color, motion graphics i so'], where: ['Redes sociales de Nueces de California', 'Xarxes socials de Nous de Califòrnia'], tools: [PR, AE, AI] },
  'dogfy': { role: ['Edición', 'Edició'], where: ['Anuncios en redes de Dogfy Diet', 'Anuncis a xarxes de Dogfy Diet'], tools: [PR, AE, AI] },
  'ufm': { reto: ['Explicar datos científicos complejos de forma clara para un público internacional.', 'Explicar dades científiques complexes de manera clara per a un públic internacional.'], role: ['Edición, motion graphics y animación de datos', 'Edició, motion graphics i animació de dades'], where: ['Conferencia europea sobre el cambio climático', 'Conferència europea sobre el canvi climàtic'], tools: [PR, AE] },
  'aquilea': { role: ['Edición, color, motion graphics y sonido', 'Edició, color, motion graphics i so'], where: ['Comunicación interna', 'Comunicació interna'], tools: [PR, AE, AI] },
  'celsa': { role: ['Edición y motion graphics', 'Edició i motion graphics'], where: ['Comunicación interna del grupo', 'Comunicació interna del grup'], tools: [PR, AE, AI] },
  'nm-voluntariat': { reto: ['Dar protagonismo a las personas voluntarias y a sus historias reales.', 'Donar protagonisme a les persones voluntàries i a les seves històries reals.'], role: ['Dirección del proyecto, supervisión de los rodajes y edición junto al equipo', 'Direcció del projecte, supervisió dels rodatges i edició amb l’equip'], where: ['Redes del voluntariado del Ajuntament de Sabadell, para el Día del Voluntariado', 'Xarxes del voluntariat de l’Ajuntament de Sabadell, per al Dia del Voluntariat'], tools: [PR, AE, AI, PS], kit: KIT },
  'nm-sensellarisme': { role: DOC_ROLE, where: ['Proyección en el estreno de la obra de teatro', 'Projecció a l’estrena de l’obra de teatre'], tools: [PR, AE, AI, PS], kit: KIT },
  'nm-horts': { role: DOC_ROLE, where: ['Presentación en una conferencia sobre la red de huertos urbanos', 'Presentació en una conferència sobre la xarxa d’horts urbans'], tools: [PR, AE, AI, PS], kit: KIT_EXT },
  'nm-illa': { role: DOC_ROLE, where: ['Reel para el Instagram de la Escola Illa', 'Reel per a l’Instagram de l’Escola Illa'], tools: [PR, AE, AI, PS], kit: KIT_EXT },
  'nm-barris': { role: DOC_ROLE, where: ['Redes sociales y promoción de las siguientes ediciones', 'Xarxes socials i promoció de les edicions següents'], tools: [PR, AE, AI, PS], kit: KIT_EXT },
  'nm-cloendes': { role: DOC_ROLE, where: ['Acto de cierre de cada programa: proyección y redes sociales', 'Acte de cloenda de cada programa: projecció i xarxes socials'], tools: [PR, AE, AI, PS], kit: KIT_EXT },
  'nm-escoles': { role: DOC_ROLE, where: ['Acto de cierre de cada programa: proyección y redes sociales', 'Acte de cloenda de cada programa: projecció i xarxes socials'], tools: [PR, AE, AI, PS], kit: KIT_EXT },
  'nm-queda': { role: ['Dirección del proyecto y supervisión de los rodajes', 'Direcció del projecte i supervisió dels rodatges'], where: ['Proyección en el Cine Imperial de Sabadell y difusión en institutos y escuelas', 'Projecció al Cinema Imperial de Sabadell i difusió en instituts i escoles'], tools: [PR, AE, AI, PS], kit: KIT },
  'nm-cloenda-casa': { role: DOC_ROLE, where: ['Proyección el último día del programa y redes sociales', 'Projecció l’últim dia del programa i xarxes socials'], tools: [PR, AE, AI, PS], kit: KIT }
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
  if (!CAN_EMBED) return `<li><a class="vid vid--yt" style="--ar:16/9" href="https://www.youtube.com/watch?v=${x.yt}" target="_blank" rel="noopener" aria-label="${t.v_play}: ${name}">${thumb}<span class="vid__play">${PLAY}</span></a></li>`;
  return `<li><button type="button" class="vid vid--yt" style="--ar:16/9" data-yt="${x.yt}" aria-label="${t.v_play}: ${name}">${thumb}<span class="vid__play">${PLAY}</span></button></li>`;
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
document.getElementById('page-icon').innerHTML = ICONS.play;
if (lang === 'en' && typeof enify === 'function') { enify(); }
document.title = T[lang].v_title;
document.querySelectorAll('[data-i18n]').forEach(el => { const v = T[lang][el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
if (location.hash === '#nova-media') { vfilter = 'all'; requestAnimationFrame(() => document.getElementById('nova-media')?.scrollIntoView()); }
