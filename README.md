# Ricardo Daglio · Estudios — sitio Astro

Sitio estático de la serie de estudios bíblicos (Salmo 119), migrado desde el
tema WordPress `rd-estudios-theme`. Sin base de datos, sin backend: HTML servido
desde CDN.

## Stack

- **Astro** (generador estático) · sin framework de UI, casi cero JS.
- Contenido de las guías en **HTML crudo** (`src/guias/*.html`), renderizado
  dentro del layout. Es el mismo HTML editorial del tema, sin pérdidas.
- Diseño: `src/styles/design-system.css` (tokens `--rd-*`) + `rd-guia.css`
  (componentes del estudio) — idénticos al tema original.
- Comportamiento: `public/rd-guia.js` (aparición de secciones + índice interno).

## Comandos

```bash
npm install        # una vez
npm run dev        # desarrollo en http://localhost:4321
npm run build      # genera dist/ (sitio estático)
npm run preview    # sirve dist/ localmente
npm run migrate    # re-importa el contenido desde el tema WordPress (ver abajo)
```

## Estructura

```
src/
  data/site.ts        Navegación de las 22 guías + Biblioteca de estudios + meta del sitio
  data/manifest.json  Mapa slug → título (generado por el script de migración)
  guias/*.html        Contenido de cada página (1 archivo = 1 slug = 1 URL)
  layouts/Base.astro  <head>, fuentes, CSS, nav y pie
  components/Nav.astro / SiteFooter.astro
  pages/index.astro   Portada (Biblioteca de estudios)
  pages/[slug].astro  Renderiza cada guía/intro/índice/acerca por slug
public/
  pdfs/*.pdf          Cuadernillos de preguntas
  rd-guia.js          Comportamiento compartido
scripts/
  migrate-content.mjs Reescribe enlaces internos/PDF/marca desde el tema WP
```

Las URLs son las mismas que en WordPress (`/salmo-119/`, `/salmo-119-guia-01/`,
`/salmo-119-introduccion/`, `/acerca/`), así no se rompe ningún enlace existente.

## Editar / agregar contenido

- **Editar una guía:** abrí `src/guias/<slug>.html` y cambiá el HTML. Es el
  formato editorial del estudio (secciones, versículos, preguntas, etc.).
- **Agregar una guía nueva a una serie:** sumá su HTML a `src/guias/`, agregá la
  entrada al `manifest` en `scripts/migrate-content.mjs` y a `guidesNav` en
  `src/data/site.ts`.
- **Agregar un estudio nuevo (otro libro):** sumá una entrada a `studies` en
  `src/data/site.ts` (cambiá `status` a `disponible` y poné su `slug` cuando esté
  listo).

> El script `npm run migrate` re-genera `src/guias/*.html` desde el tema
> WordPress original. Solo es necesario si volvés a partir del tema; para el día
> a día editás directamente los archivos de `src/guias/`.

## Deploy (Cloudflare Pages — recomendado)

1. Subí el repo a GitHub.
2. En Cloudflare Pages → *Create application* → *Connect to Git*.
3. Build command: `npm run build` · Output directory: `dist`.
4. Deploy. Cada `git push` publica automáticamente.

Alternativa equivalente: **Netlify** (mismo build command y carpeta `dist`).

Antes de publicar, ajustá `site` en `astro.config.mjs` con el dominio final
(afecta `canonical` y `og:url`).
