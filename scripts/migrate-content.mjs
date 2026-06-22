/**
 * Migración de contenido WordPress → Astro.
 * Replica las transformaciones que hacía inc/import.php sobre los HTML crudos:
 *   1) enlaces internos "<orig>.html" → "/<slug>/"
 *   2) "#PDF-URL-AQUI" → "/pdfs/<pdf>"
 *   3) <span class="brand">Ricardo Daglio</span> → <a> a la portada del estudio
 * Copia además los PDFs, el CSS y el JS, y emite src/data/manifest.json.
 */
import { readFileSync, writeFileSync, copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const THEME = '/Users/ibg/Local Sites/salmo119/app/public/wp-content/themes/rd-estudios-theme';
const DEST  = '/Users/ibg/Documents/proyectos/rd-estudios-astro';
const GUIAS = join(THEME, 'assets/guias');

// Manifest portado de inc/manifest.php (type, order, file, orig, slug, title, pdf).
const manifest = [
  { type:'guia', order:1,  file:'guia-01.html', orig:'guia1-salmo119-FINAL.html',  slug:'salmo-119-guia-01', title:'Guía 1 · Alef — Salmo 119:1-8 · La búsqueda de la verdadera felicidad', pdf:'preguntas-salmo119-guia01.pdf' },
  { type:'guia', order:2,  file:'guia-02.html', orig:'guia2-salmo119-FINAL.html',  slug:'salmo-119-guia-02', title:'Guía 2 · Bet — Salmo 119:9-16 · Guardando la Palabra en el corazón', pdf:'preguntas-salmo119-guia02.pdf' },
  { type:'guia', order:3,  file:'guia-03.html', orig:'guia3-salmo119-FINAL.html',  slug:'salmo-119-guia-03', title:'Guía 3 · Guímel — Salmo 119:17-24 · Abre mis ojos para ver las maravillas de tu ley', pdf:'preguntas-salmo119-guia03.pdf' },
  { type:'guia', order:4,  file:'guia-04.html', orig:'guia4-salmo119-FINAL.html',  slug:'salmo-119-guia-04', title:'Guía 4 · Dálet — Salmo 119:25-32 · Abatida hasta el polvo está mi alma', pdf:'preguntas-salmo119-guia04.pdf' },
  { type:'guia', order:5,  file:'guia-05.html', orig:'guia5-salmo119-FINAL.html',  slug:'salmo-119-guia-05', title:'Guía 5 · He — Salmo 119:33-40 · Enséñame, oh Jehová, el camino de tus estatutos', pdf:'preguntas-salmo119-guia05.pdf' },
  { type:'guia', order:6,  file:'guia-06.html', orig:'guia6-salmo119-FINAL.html',  slug:'salmo-119-guia-06', title:'Guía 6 · Vav — Salmo 119:41-48 · Venga a mí tu misericordia', pdf:'preguntas-salmo119-guia06.pdf' },
  { type:'guia', order:7,  file:'guia-07.html', orig:'guia7-salmo119-FINAL.html',  slug:'salmo-119-guia-07', title:'Guía 7 · Zayin — Salmo 119:49-56 · Acuérdate de la Palabra dada a tu siervo', pdf:'preguntas-salmo119-guia07.pdf' },
  { type:'guia', order:8,  file:'guia-08.html', orig:'guia8-salmo119-FINAL.html',  slug:'salmo-119-guia-08', title:'Guía 8 · Jet — Salmo 119:57-64 · Mi porción es Jehová', pdf:'preguntas-salmo119-guia08.pdf' },
  { type:'guia', order:9,  file:'guia-09.html', orig:'guia9-salmo119-FINAL.html',  slug:'salmo-119-guia-09', title:'Guía 9 · Tet — Salmo 119:65-72 · Bien has hecho con tu siervo', pdf:'preguntas-salmo119-guia09.pdf' },
  { type:'guia', order:10, file:'guia-10.html', orig:'guia10-salmo119-FINAL.html', slug:'salmo-119-guia-10', title:'Guía 10 · Yod — Salmo 119:73-80 · Tus manos me hicieron y me formaron', pdf:'preguntas-salmo119-guia10.pdf' },
  { type:'guia', order:11, file:'guia-11.html', orig:'guia11-salmo119-FINAL.html', slug:'salmo-119-guia-11', title:'Guía 11 · Caf — Salmo 119:81-88 · Desfallece mi alma por tu salvación', pdf:'preguntas-salmo119-guia11.pdf' },
  { type:'guia', order:12, file:'guia-12.html', orig:'guia12-salmo119-FINAL.html', slug:'salmo-119-guia-12', title:'Guía 12 · Lámed — Salmo 119:89-96 · Para siempre, oh Jehová, permanece tu Palabra en los cielos', pdf:'preguntas-salmo119-guia12.pdf' },
  { type:'guia', order:13, file:'guia-13.html', orig:'guia13-salmo119-FINAL.html', slug:'salmo-119-guia-13', title:'Guía 13 · Mem — Salmo 119:97-104 · ¡Oh, cuánto amo yo tu ley!', pdf:'preguntas-salmo119-guia13.pdf' },
  { type:'guia', order:14, file:'guia-14.html', orig:'Guia14_Nun_Salmo119_105-112.html',    slug:'salmo-119-guia-14', title:'Guía 14 · Nun — Salmo 119:105-112 · Lámpara es a mis pies tu Palabra', pdf:'preguntas-salmo119-guia14.pdf' },
  { type:'guia', order:15, file:'guia-15.html', orig:'Guia15_Samej_Salmo119_113-120.html',  slug:'salmo-119-guia-15', title:'Guía 15 · Sámej — Salmo 119:113-120 · La Palabra de Dios nos ayuda contra los impíos', pdf:'preguntas-salmo119-guia15.pdf' },
  { type:'guia', order:16, file:'guia-16.html', orig:'Guia16_Ayin_Salmo119_121-128.html',   slug:'salmo-119-guia-16', title:'Guía 16 · Ayin — Salmo 119:121-128 · Características fundamentales de un siervo de Dios', pdf:'preguntas-salmo119-guia16.pdf' },
  { type:'guia', order:17, file:'guia-17.html', orig:'Guia17_Pe_Salmo119_129-136.html',     slug:'salmo-119-guia-17', title:'Guía 17 · Pe — Salmo 119:129-136 · Batallando contra la mediocridad', pdf:'preguntas-salmo119-guia17.pdf' },
  { type:'guia', order:18, file:'guia-18.html', orig:'Guia18_Tsade_Salmo119_137-144.html',  slug:'salmo-119-guia-18', title:'Guía 18 · Tsade — Salmo 119:137-144 · Teología para peregrinos', pdf:'preguntas-salmo119-guia18.pdf' },
  { type:'guia', order:19, file:'guia-19.html', orig:'Guia19_Qof_Salmo119_145-152.html',    slug:'salmo-119-guia-19', title:'Guía 19 · Qof — Salmo 119:145-152 · Oración y Biblia: una conexión inseparable', pdf:'preguntas-salmo119-guia19.pdf' },
  { type:'guia', order:20, file:'guia-20.html', orig:'Guia20_Resh_Salmo119_153-160.html',   slug:'salmo-119-guia-20', title:'Guía 20 · Resh — Salmo 119:153-160 · Nuestro Abogado en los cielos', pdf:'preguntas-salmo119-guia20.pdf' },
  { type:'guia', order:21, file:'guia-21.html', orig:'Guia21_Shin_Salmo119_161-168.html',   slug:'salmo-119-guia-21', title:'Guía 21 · Shin — Salmo 119:161-168 · El tesoro más amado del mundo', pdf:'preguntas-salmo119-guia21.pdf' },
  { type:'guia', order:22, file:'guia-22.html', orig:'Guia22_Tav_Salmo119_169-176.html',    slug:'salmo-119-guia-22', title:'Guía 22 · Tav — Salmo 119:169-176 · La oración de una oveja extraviada y rescatada', pdf:'preguntas-salmo119-guia22.pdf' },
  { type:'intro',  order:0,   file:'introduccion.html', orig:'Introduccion_Salmo119.html', slug:'salmo-119-introduccion', title:'Introducción · El Salmo 119: Un Viaje de Toda la Vida con la Palabra de Dios', pdf:'' },
  { type:'index',  order:-1,  file:'indice.html',       orig:'Indice_Salmo119.html',       slug:'salmo-119', title:'Salmo 119', pdf:'' },
  { type:'acerca', order:100, file:'acerca.html',       orig:'acerca.html',                slug:'acerca', title:'Acerca de Ricardo Daglio', pdf:'' },
];

// Mapa orig → URL limpia (para reescribir enlaces internos).
const linkMap = {};
for (const it of manifest) linkMap[it.orig] = `/${it.slug}/`;
const indexUrl = `/salmo-119/`; // portada del estudio (marca del header)

mkdirSync(join(DEST, 'src/data'), { recursive: true });

for (const it of manifest) {
  let html = readFileSync(join(GUIAS, it.file), 'utf8');

  // 1) Enlaces internos: "orig" → "/slug/" (como hacía import.php, con comillas).
  for (const [orig, url] of Object.entries(linkMap)) {
    html = html.split(`"${orig}"`).join(`"${url}"`);
  }

  // 2) PDF de preguntas.
  if (it.pdf) {
    html = html.split('#PDF-URL-AQUI').join(`/pdfs/${it.pdf}`);
  }

  // 3) Marca "Ricardo Daglio" del header → enlace a la portada del estudio.
  html = html.split('<span class="brand">Ricardo Daglio</span>').join(
    `<a class="brand" href="${indexUrl}" style="color:inherit;text-decoration:none">Ricardo Daglio</a>`
  );

  writeFileSync(join(DEST, 'src/guias', `${it.slug}.html`), html);
}

// Datos para las páginas Astro (sin el HTML; sólo metadatos de cada página).
writeFileSync(
  join(DEST, 'src/data/manifest.json'),
  JSON.stringify(manifest.map(({ orig, file, ...rest }) => rest), null, 2)
);

// PDFs → public/pdfs/
const pdfs = readdirSync(join(THEME, 'assets/pdfs')).filter(f => f.endsWith('.pdf'));
for (const f of pdfs) copyFileSync(join(THEME, 'assets/pdfs', f), join(DEST, 'public/pdfs', f));

// CSS y JS → src/styles y public.
copyFileSync(join(THEME, 'design-system.css'),    join(DEST, 'src/styles/design-system.css'));
copyFileSync(join(THEME, 'assets/rd-guia.css'),   join(DEST, 'src/styles/rd-guia.css'));
copyFileSync(join(THEME, 'assets/rd-guia.js'),    join(DEST, 'public/rd-guia.js'));

console.log(`OK · ${manifest.length} páginas, ${pdfs.length} PDFs, CSS+JS copiados.`);
