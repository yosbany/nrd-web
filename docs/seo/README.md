# SEO — Nueva Río D’or (web)

Auditoría y cambios técnicos de la web institucional `web.nrdonline.site`.
Rama de trabajo: `seo/auditoria-2026-12`. Pruebas: `node --test tests/seo.test.mjs`.

## 1. Auditoría inicial (2026-12-09)

| Elemento | Estado antes | Observación |
|---|---|---|
| Arquitectura | HTML + JS (ES modules) sin framework, despliegue GitHub Pages desde `main` | Contenido principal renderizado en cliente |
| H1 en HTML inicial | Ausente (se generaba con JS) | Corregido: H1 estático en `index.html` |
| robots.txt | OK (`Allow: /`, referencia al sitemap) | Sin cambios |
| sitemap.xml | Válido, 1 URL, `lastmod` 2026-02-15 | `lastmod` actualizado |
| canonical / robots meta | OK | Sin cambios |
| Idioma | `es` | Cambiado a `es-UY` |
| HTTPS | **No forzado** (`http://` respondía 200) | HTTPS forzado vía API de Pages |
| 404 | Respuesta por defecto de GitHub | Añadido `404.html` con `noindex` |
| Imágenes | Sin `srcset`, `width`/`height` en algunas | Variantes 480/800/1200 WebP y dimensiones |
| Alt | Algunos vacíos en imágenes de contenido | Alt descriptivo en fachada, vitrina, categorías |
| Estrellas de reseñas | `aria-label` en `div` genérico (prohibido) | `role="img"` |
| Contraste pie | Gris `neutral-400` sobre fondo oscuro, falla | `neutral-300` |
| Fuente Montserrat | Bloqueaba el render | Carga no bloqueante (`media="print"` + onload) |
| Datos estructurados | Bakery + FAQ | Añadido `logo`; ver §4 |
| Analítica | **Ninguna** | Pendiente (ver §6) |

## 2. Lighthouse (mobile, headless)

| Categoría | Antes | Después (copia local) | Objetivo |
|---|---|---|---|
| Rendimiento | 0.91 | 0.95 | ≥ 0.90 ✅ |
| Accesibilidad | 0.93 | 1.00 | ≥ 0.95 ✅ |
| Mejores prácticas | 0.96 | 0.96 | ≥ 0.95 ✅ |
| SEO | 1.00 | 1.00 | 1.00 ✅ |
| LCP | 2.9 s (en producción 2.7–2.9 s) | 2.9 s | ≤ 2.5 s ❌ |
| CLS | 0 | 0.037 | ≤ 0.1 ✅ |

**LCP pendiente.** El elemento LCP es la imagen de fachada, renderizada por JavaScript tras el arranque. Para bajarlo a ≤2.5 s hay que cambiar la carga del hero (imagen en HTML estático, no en JS). Es un cambio de estructura que no se hizo para no romper la vista; queda como siguiente paso.

Resultados de Lighthouse se midieron con Chrome local, no con datos reales de campo (CrUX). Core Web Vitals reales requieren tráfico suficiente en Search Console.

## 3. Palabras clave

No se pudo validar volumen de búsqueda desde este entorno (sin acceso a herramientas de keywords ni búsqueda web). Las consultas de la tarea quedan como **hipótesis sin validar**:

- Panadería en Montevideo / La Unión / cerca de mí
- Confitería, rotisería, bizcochos, sándwiches de miga, bocaditos para fiestas, lunch para cumpleaños/eventos, tortas de cumpleaños
- Pedidos de panadería online
- Marca: "Panadería Nueva Río D’or", "Panadería Nueva Rio Dor"

Acción: validar con Google Search Console (consultas reales) tras verificar la propiedad, y ajustar títulos/descripciones con esos datos. No se añadieron páginas nuevas por keywords sin evidencia, para no crear contenido artificial o duplicado.

## 4. Datos estructurados

- `Bakery` (`index.html`): nombre, dirección, teléfonos, horario, redes (`sameAs`), catálogo, `logo`, `image`.
- `FAQPage`: 6 preguntas.
- Pendientes: `WebSite`, `BreadcrumbList` (no aplican a una sola URL), `Product`/`Offer` (requieren precios verificados, no se inventaron), y coordenadas `geo` (no están en el repo; agregarlas con valores reales).
- Validación: parseo JSON y pruebas automáticas. **No se ejecutó el validador de Google Rich Results** (requiere acceso web).

## 5. Catálogo y duplicación

`catalogo.nrdonline.site` es la tienda de pedidos (título y description propios, canonical a sí misma). La web institucional enlaza al catálogo y no reproduce sus productos, así que no hay contenido duplicado entre ambos. No se modificó el catálogo, que está en otro repositorio.

## 6. Medición (pendiente)

No hay analítica instalada. Se recomienda, con el menor número de servicios:
- Google Search Console (consultas, impresiones, CTR, posición): gratuito, requiere verificación DNS.
- Eventos de clic (WhatsApp, catálogo, PedidosYa, teléfono): decidir si se instala un servicio de analítica con consentimiento. No se incorporó nada en esta iteración.

## 7. Acciones pendientes del propietario

1. **Search Console:** verificar `web.nrdonline.site` (o el dominio raíz por DNS), enviar `sitemap.xml`, pedir indexación de la home.
2. **Bing Webmaster Tools:** importar desde Search Console; enviar sitemap.
3. **Google Business Profile:** revisar categorías (Panadería), horario, fotos, enlace a la web y al catálogo, descripción con "Sabor que nos une". Las reseñas se piden a clientes reales, nunca se generan.
4. **Coordenadas (`geo`)** del local para el JSON-LD: confirmar con el perfil de Google.
5. **DNS:** si se usa dominio raíz, confirmar que apunte a GitHub Pages y que el CNAME sea correcto.

## 8. Plan de seguimiento

- **30 días:** revisar cobertura e impresiones en Search Console; corregir errores de rastreo; verificar que la home aparezca para "Panadería Nueva Río D’or".
- **60 días:** medir consultas reales y ajustar títulos/descripciones; decidir si conviene una página por rubro según demanda real (no antes).
- **90 días:** revisar CTR y clics a WhatsApp/catálogo/PedidosYa; cerrar el LCP (imagen de hero en HTML); re-medir Lighthouse y CWV de campo.

## 9. Cambios realizados (rama `seo/auditoria-2026-12`)

- `index.html`: `lang="es-UY"`, H1 estático, fuente no bloqueante, contraste del pie, `logo` en JSON-LD, aclaración WhatsApp.
- `views/home/home.js`: `srcsetFor()` (variantes responsive), `width`/`height`, alt descriptivos, `role="img"` en reseñas.
- `404.html`: nueva, `noindex`.
- `assets/images/**-{480,800,1200}.webp`: variantes generadas con `cwebp -q 80`. Originales sin tocar.
- `assets/styles/tailwind.generated.css`: recompilado.
- `sitemap.xml`: `lastmod` actualizado.
- `tests/seo.test.mjs`: 9 pruebas.
- HTTPS forzado en GitHub Pages (configuración del repositorio, no de código).

## 10. Límites

- Sin acceso a Search Console, Google Business Profile, Bing ni herramientas de keywords: no se verificó indexación real.
- Lighthouse es local; el LCP de producción depende de la red del visitante.
- Las pruebas validan la estructura del HTML y los datos, no el ranking.
