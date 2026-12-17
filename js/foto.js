// Página de Fotografía: un proyecto destacado (flamenco), galería con visor.

const F_T = {
  es: {
    f_title: 'Proyectos fotográficos · Marta Vilaplana',
    f_h1: 'Proyectos fotográficos',
    f_intro: 'Fotografía de estudio: retrato y movimiento con luz dura sobre fondo negro.',
    f_back: 'Volver al inicio',
    f_proj: 'Flamenco',
    f_desc: 'Sesión de fotografía con una bailaora de flamenco. Trabajé con focos, gelatinas de colores y difusores sobre fondo negro, y con velocidades lentas para dejar que el vuelo del vestido dibujara el movimiento.',
    f_role: 'Mi papel', f_role_v: 'Dirección, iluminación, fotografía y retoque',
    f_tools: 'Herramientas', f_tools_v: 'Nikon D5100 · Photoshop',
    f_kit: 'Iluminación', f_kit_v: 'Focos, gelatinas de colores y difusores',
    f_open: 'Ampliar foto', f_close: 'Cerrar', f_prev: 'Anterior', f_next: 'Siguiente'
  },
  ca: {
    f_title: 'Projectes fotogràfics · Marta Vilaplana',
    f_h1: 'Projectes fotogràfics',
    f_intro: 'Fotografia d’estudi: retrat i moviment amb llum dura sobre fons negre.',
    f_back: 'Torna a l’inici',
    f_proj: 'Flamenc',
    f_desc: 'Sessió de fotografia amb una ballarina de flamenc. Vaig treballar amb focus, gelatines de colors i difusors sobre fons negre, i amb velocitats lentes perquè el vol del vestit dibuixés el moviment.',
    f_role: 'El meu paper', f_role_v: 'Direcció, il·luminació, fotografia i retoc',
    f_tools: 'Eines', f_tools_v: 'Nikon D5100 · Photoshop',
    f_kit: 'Il·luminació', f_kit_v: 'Focus, gelatines de colors i difusors',
    f_open: 'Amplia la foto', f_close: 'Tanca', f_prev: 'Anterior', f_next: 'Següent'
  }
};
Object.keys(F_T).forEach(l => Object.assign(T[l], F_T[l]));

const FOTOS = [[1600, 1295], [1600, 1205], [1600, 1060], [1600, 1060], [1600, 1060], [1600, 1060], [1600, 1060], [1600, 1060], [1600, 1266], [1600, 1060], [1600, 1170], [1600, 1060], [1600, 1162], [1600, 1432], [1600, 1060], [1600, 1060], [1060, 1600], [1600, 1060], [1600, 1060]].map(([w, h], i) => ({ src: `${BASE}img/foto/flamenco-${String(i + 1).padStart(2, '0')}.webp`, w, h }));
let fi = 0;

function renderPage() {
  if (lang === 'en' && typeof enify === 'function') enify();
  const t = T[lang];
  document.title = t.f_title;
  document.querySelectorAll('[data-i18n]').forEach(el => { const v = t[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  document.getElementById('gallery').innerHTML = FOTOS.map((f, i) =>
    `<li><button type="button" data-i="${i}" aria-label="${t.f_open} ${i + 1}/${FOTOS.length}"><img src="${f.src}" alt="" width="${f.w}" height="${f.h}" loading="${i < 4 ? 'eager' : 'lazy'}" decoding="async"></button></li>`).join('');
  const d = document.getElementById('visor');
  d.querySelector('.visor__close').setAttribute('aria-label', t.f_close);
  d.querySelector('[data-dir="-1"]').setAttribute('aria-label', t.f_prev);
  d.querySelector('[data-dir="1"]').setAttribute('aria-label', t.f_next);
}

const visor = document.getElementById('visor');
const show = i => { fi = (i + FOTOS.length) % FOTOS.length; visor.querySelector('img').src = FOTOS[fi].src; };
document.getElementById('gallery').addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  show(+b.dataset.i); visor.showModal();
});
visor.addEventListener('click', e => {
  const b = e.target.closest('[data-dir]');
  if (b) return show(fi + +b.dataset.dir);
  if (e.target.closest('.visor__close') || e.target === visor) visor.close();
});
visor.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(fi + 1); if (e.key === 'ArrowLeft') show(fi - 1); });

if (lang === 'en' && typeof enify === 'function') { enify(); }
renderPage();
document.getElementById('page-icon').innerHTML = ICONS.obturador;
