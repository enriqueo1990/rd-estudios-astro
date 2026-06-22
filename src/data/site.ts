/**
 * Datos del sitio portados del tema WordPress (functions.php · inc/studies.php).
 * Fuente única para la navegación y la Biblioteca de estudios.
 */

export const SITE_NAME = 'Ricardo Daglio · Estudios Bíblicos';
export const SITE_DESC =
  'Serie de estudios del Salmo 119 — guías interactivas, preguntas de reflexión y sermones.';
export const LOCALE = 'es_AR';

// Tipografías (idénticas al tema).
export const FONTS_HREF =
  'https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Lora:ital,wght@0,400;1,400&family=Cormorant+Garamond:ital,wght@0,300;0,400;1,400&family=Inter:wght@400;500;600&display=swap';

// Favicon: monograma dorado sobre tinta, como SVG embebido (sin imagen externa).
const FAVICON_SVG =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">' +
  '<rect width="64" height="64" rx="12" fill="#1c1810"/>' +
  '<text x="32" y="45" font-family="Georgia,serif" font-size="32" font-weight="700" fill="#d4aa5a" text-anchor="middle">RD</text></svg>';
export const FAVICON = 'data:image/svg+xml,' + encodeURIComponent(FAVICON_SVG);

// Slug del estudio (para detectar "estoy dentro del estudio" en la navegación).
export const STUDY_SLUG = 'salmo-119';

export interface GuideNav {
  he: string;
  name: string;
  v: string;
  slug: string;
}

// Las 22 guías: letra hebrea · nombre · versículos · slug (de rd_guides_nav()).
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

export const testaments: Record<string, string> = {
  at: 'Antiguo Testamento',
  nt: 'Nuevo Testamento',
};

export interface Study {
  slug: string;
  book: string;
  tag: string;
  testament: 'at' | 'nt';
  title: string;
  meta: string;
  cover: string; // color de respaldo cuando no hay imagen
  status: 'disponible' | 'proximamente';
  coverImg?: string; // ruta opcional en /public para portada con imagen
}

// Biblioteca de estudios (de rd_studies()).
export const studies: Study[] = [
  {
    slug: 'salmo-119',
    book: 'Salmo 119',
    tag: 'Salmos',
    testament: 'at',
    title: 'El Salmo de la Palabra',
    meta: '22 guías · 176 versículos',
    cover: '#1f4f49',
    status: 'disponible',
  },
  {
    slug: '',
    book: 'Josué',
    tag: 'Históricos',
    testament: 'at',
    title: 'La conquista de la promesa',
    meta: 'Próximamente',
    cover: '#a8593b',
    status: 'proximamente',
  },
];
