// Ajoute l'empreinte de css/site.css dans les liens des pages (site.css?v=xxxx),
// pour que le navigateur puisse garder la feuille en cache longtemps sans risque.
import { readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';

const hash = createHash('sha256').update(readFileSync('css/site.css')).digest('hex').slice(0, 10);
const pages = ['index.html', ...readdirSync('footer').filter(f => f.endsWith('.html')).map(f => 'footer/' + f)];
for (const page of pages) {
  const html = readFileSync(page, 'utf8');
  const next = html.replace(/site\.css(\?v=[0-9a-f]*)?"/g, `site.css?v=${hash}"`);
  if (next !== html) writeFileSync(page, next);
}
console.log('css/site.css', hash);
