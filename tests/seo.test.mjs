// Pruebas automáticas de elementos SEO críticos. Sin dependencias: `node --test tests/`
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = (p) => readFileSync(join(root, p), 'utf8');

test('index.html: idioma es-UY, title, description, canonical y robots', () => {
  const h = read('index.html');
  assert.match(h, /<html lang="es-UY">/);
  assert.match(h, /<title>[^<]{10,70}<\/title>/);
  assert.match(h, /<meta name="description" content="[^"]{50,320}"/);
  assert.match(h, /<link rel="canonical" href="https:\/\/web\.nrdonline\.site\/">/);
  assert.match(h, /<meta name="robots" content="index,follow/);
});

test('index.html: H1 presente en HTML estático (no solo JS)', () => {
  const h = read('index.html');
  assert.equal((h.match(/<h1[\s>]/g) || []).length, 1);
});

test('JSON-LD parsea y declara Bakery con dirección y horario', () => {
  const blocks = [...read('index.html').matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => JSON.parse(m[1]));
  const bakery = blocks.find((b) => b['@type'] === 'Bakery');
  assert.ok(bakery, 'falta Bakery');
  assert.equal(bakery.address.streetAddress, 'Dr Juan B. Morelli 3475');
  assert.ok(bakery.openingHoursSpecification?.length);
  assert.ok(blocks.find((b) => b['@type'] === 'FAQPage'), 'falta FAQPage');
});

test('sitemap.xml es XML bien formado y apunta a la home', () => {
  const s = read('sitemap.xml');
  assert.match(s, /<\?xml/);
  assert.match(s, /<loc>https:\/\/web\.nrdonline\.site\/<\/loc>/);
});

test('robots.txt permite rastreo y referencia el sitemap', () => {
  const r = read('robots.txt');
  assert.match(r, /User-agent: \*/);
  assert.match(r, /Allow: \//);
  assert.match(r, /Sitemap: https:\/\/web\.nrdonline\.site\/sitemap\.xml/);
  assert.doesNotMatch(r, /Disallow: \/$/m);
});

test('404.html existe y es noindex', () => {
  assert.ok(existsSync(join(root, '404.html')));
  assert.match(read('404.html'), /<meta name="robots" content="noindex/);
});

test('imágenes responsive: las variantes del srcset existen', () => {
  const js = read('views/home/home.js') + read('index.html');
  const files = new Set([...js.matchAll(/assets\/images\/[\w\/.-]+?-(?:480|800|1200)\.webp/g)].map((m) => m[0]));
  assert.ok(files.size > 0);
  for (const f of files) assert.ok(existsSync(join(root, f)), `falta ${f}`);
});

test('ninguna imagen <img> sin alt (vacío permitido solo decorativas)', () => {
  const h = read('index.html');
  const imgs = [...h.matchAll(/<img\b[^>]*>/g)].map((m) => m[0]);
  for (const tag of imgs) assert.match(tag, /\salt="/, `img sin alt: ${tag.slice(0, 80)}`);
});

test('WhatsApp se describe como solo mensajes en la home', () => {
  assert.match(read('views/home/home.js'), /solo mensajes/);
});
