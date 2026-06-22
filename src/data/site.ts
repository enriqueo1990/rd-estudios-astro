/**
 * Datos del sitio: navegación, las 22 guías y la Biblioteca de estudios.
 * Fuente única para el header, la home (con filtros) y la landing del Salmo.
 */

export const SITE_NAME = 'Ricardo Daglio · Estudios Bíblicos';
export const SITE_DESC =
  'Serie de estudios del Salmo 119 — guías interactivas, preguntas de reflexión y sermones.';
export const LOCALE = 'es_AR';

// Tipografía del rediseño (chrome del sitio: header, home, landing).
export const HANKEN_HREF =
  'https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@300;400;500;600;700&display=swap';

// Tipografías del contenido editorial de las guías (.rd) — todavía en uso.
export const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lora:ital,wght@0,400;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Inter:wght@400;500;600&display=swap';

// Favicon: monograma azul pizarra sobre tinta, como SVG embebido (sin imagen externa).
const FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<rect width="64" height="64" rx="12" fill="#1A1D21"/>' +
  '<text x="32" y="45" font-family="Hanken Grotesk,system-ui,sans-serif" font-size="30" font-weight="700" fill="#5FAE63" text-anchor="middle">RD</text></svg>';
export const FAVICON = 'data:image/svg+xml,' + encodeURIComponent(FAVICON_SVG);

// Slug del estudio (para detectar "estoy dentro del estudio" en la navegación).
export const STUDY_SLUG = 'salmo-119';

export interface GuideNav {
  he: string;
  name: string;
  v: string;
  slug: string;
}

// Las 22 guías: letra hebrea · nombre · versículos · slug.
export const guidesNav: GuideNav[] = [
  { he: 'א', name: 'Alef',   v: '1–8',     slug: 'salmo-119-guia-01' },
  { he: 'ב', name: 'Bet',    v: '9–16',    slug: 'salmo-119-guia-02' },
  { he: 'ג', name: 'Guímel', v: '17–24',   slug: 'salmo-119-guia-03' },
  { he: 'ד', name: 'Dalet',  v: '25–32',   slug: 'salmo-119-guia-04' },
  { he: 'ה', name: 'He',     v: '33–40',   slug: 'salmo-119-guia-05' },
  { he: 'ו', name: 'Vav',    v: '41–48',   slug: 'salmo-119-guia-06' },
  { he: 'ז', name: 'Zayin',  v: '49–56',   slug: 'salmo-119-guia-07' },
  { he: 'ח', name: 'Jet',    v: '57–64',   slug: 'salmo-119-guia-08' },
  { he: 'ט', name: 'Tet',    v: '65–72',   slug: 'salmo-119-guia-09' },
  { he: 'י', name: 'Yod',    v: '73–80',   slug: 'salmo-119-guia-10' },
  { he: 'כ', name: 'Kaf',    v: '81–88',   slug: 'salmo-119-guia-11' },
  { he: 'ל', name: 'Lámed',  v: '89–96',   slug: 'salmo-119-guia-12' },
  { he: 'מ', name: 'Mem',    v: '97–104',  slug: 'salmo-119-guia-13' },
  { he: 'נ', name: 'Nun',    v: '105–112', slug: 'salmo-119-guia-14' },
  { he: 'ס', name: 'Sámej',  v: '113–120', slug: 'salmo-119-guia-15' },
  { he: 'ע', name: 'Ayin',   v: '121–128', slug: 'salmo-119-guia-16' },
  { he: 'פ', name: 'Pe',     v: '129–136', slug: 'salmo-119-guia-17' },
  { he: 'צ', name: 'Tsade',  v: '137–144', slug: 'salmo-119-guia-18' },
  { he: 'ק', name: 'Qof',    v: '145–152', slug: 'salmo-119-guia-19' },
  { he: 'ר', name: 'Resh',   v: '153–160', slug: 'salmo-119-guia-20' },
  { he: 'ש', name: 'Shin',   v: '161–168', slug: 'salmo-119-guia-21' },
  { he: 'ת', name: 'Tav',    v: '169–176', slug: 'salmo-119-guia-22' },
];

// Título temático de cada guía (para la grilla de la landing del Salmo).
export const guideTitles: string[] = [
  'La búsqueda de la verdadera felicidad',
  'Guardando la Palabra en el corazón',
  'Abre mis ojos para ver las maravillas de tu ley',
  'Abatida hasta el polvo está mi alma',
  'Enséñame, oh Jehová, el camino de tus estatutos',
  'Venga a mí tu misericordia',
  'Acuérdate de la Palabra dada a tu siervo',
  'Mi porción es Jehová',
  'Bien has hecho con tu siervo',
  'Tus manos me hicieron y me formaron',
  'Desfallece mi alma por tu salvación',
  'Para siempre, oh Jehová, permanece tu Palabra en los cielos',
  '¡Oh, cuánto amo yo tu ley!',
  'Lámpara es a mis pies tu Palabra',
  'La Palabra de Dios nos ayuda contra los impíos',
  'Características fundamentales de un siervo de Dios',
  'Batallando contra la mediocridad',
  'Teología para peregrinos',
  'Oración y Biblia: una conexión inseparable',
  'Nuestro Abogado en los cielos',
  'El tesoro más amado del mundo',
  'La oración de una oveja extraviada y rescatada',
];

export interface Study {
  id: string;
  slug: string; // '' si todavía no está disponible
  book: string;
  category: string;     // etiqueta visible
  categoryKey: string;  // clave para el filtro
  testamentKey: 'at' | 'nt';
  tag: string;          // 'AT' | 'NT'
  subtitle: string;
  meta: string;
  available: boolean;
}

// Biblioteca de estudios.
export const studies: Study[] = [
  { id: 'salmo119',   slug: 'salmo-119', book: 'Salmo 119',  category: 'Salmos',       categoryKey: 'salmos',       testamentKey: 'at', tag: 'AT', subtitle: 'El Salmo de la Palabra',     meta: '22 guías · 176 versículos', available: true },
  { id: 'josue',      slug: '',          book: 'Josué',      category: 'Históricos',   categoryKey: 'historicos',   testamentKey: 'at', tag: 'AT', subtitle: 'La conquista de la promesa', meta: '', available: false },
  { id: 'genesis',    slug: '',          book: 'Génesis',    category: 'Pentateuco',   categoryKey: 'pentateuco',   testamentKey: 'at', tag: 'AT', subtitle: 'Los orígenes de todo',       meta: '', available: false },
  { id: 'proverbios', slug: '',          book: 'Proverbios', category: 'Sapienciales', categoryKey: 'sapienciales', testamentKey: 'at', tag: 'AT', subtitle: 'El principio de la sabiduría', meta: '', available: false },
  { id: 'juan',       slug: '',          book: 'Juan',       category: 'Evangelios',   categoryKey: 'evangelios',   testamentKey: 'nt', tag: 'NT', subtitle: 'Para que creáis',            meta: '', available: false },
  { id: 'romanos',    slug: '',          book: 'Romanos',    category: 'Cartas',       categoryKey: 'cartas',       testamentKey: 'nt', tag: 'NT', subtitle: 'El evangelio de Dios',        meta: '', available: false },
];

// Opciones de filtro (la cuenta se calcula en la página sobre `studies`).
export const testamentOptions = [
  { key: 'all', label: 'Todos' },
  { key: 'at',  label: 'Antiguo Testamento' },
  { key: 'nt',  label: 'Nuevo Testamento' },
];
export const categoryOptions = [
  { key: 'all',          label: 'Todas' },
  { key: 'salmos',       label: 'Salmos' },
  { key: 'pentateuco',   label: 'Pentateuco' },
  { key: 'historicos',   label: 'Históricos' },
  { key: 'sapienciales', label: 'Sapienciales' },
  { key: 'evangelios',   label: 'Evangelios' },
  { key: 'cartas',       label: 'Cartas' },
];
