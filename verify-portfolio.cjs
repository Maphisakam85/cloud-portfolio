const fs = require('node:fs');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const ids = new Set([...html.matchAll(/id="([^"]+)"/g)].map(match => match[1]));
for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
  if (url.startsWith('#')) assert(ids.has(url.slice(1)), `Missing anchor: ${url}`);
  else if (!/^(https?:|mailto:|tel:)/.test(url)) assert(fs.existsSync(url), `Missing asset: ${url}`);
}
for (const [, filename] of html.matchAll(/data-image="([^"]+)"/g)) assert(fs.existsSync(`assets/${filename}`));
assert.equal((html.match(/data-image=/g) || []).length, 3);
assert.equal((html.match(/class="card-link"(?![^>]*aria-label)/g) || []).length, 0);
console.log('PASS: local assets, CV, anchor destinations, all three screenshots, and icon link labels.');
