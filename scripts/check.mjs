#!/usr/bin/env node
/**
 * Quality gate for the Craftline Studio site (zero dependencies).
 * Enforces the "(checked)" rules in specs/001-agency-website/contracts/ui-components.md.
 * Usage: node scripts/check.mjs   → exits with code 0 only when every page passes.
 */
import { access, readdir, readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../site/', import.meta.url));

// Primary navigation, in order, and the link each page must mark with aria-current="page".
const NAV = ['services.html', 'work.html', 'about.html', 'pricing.html', 'contact.html'];
const CURRENT = {
  'index.html': null,
  'services.html': 'services.html',
  'work.html': 'work.html',
  'case-study.html': 'work.html',
  'about.html': 'about.html',
  'pricing.html': 'pricing.html',
  'contact.html': 'contact.html',
  'privacy.html': null,
  '404.html': null,
};

const exists = (path) => access(path).then(() => true, () => false);
const idsOf = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);

const pages = (await readdir(root)).filter((file) => file.endsWith('.html')).sort();
const docs = new Map();
for (const page of pages) docs.set(page, await readFile(join(root, page), 'utf8'));
const idSets = new Map([...docs].map(([page, html]) => [page, new Set(idsOf(html))]));

const titles = new Map();
let referenceNav = null;
let failedPages = 0;

for (const [page, html] of docs) {
  const problems = [];
  const fail = (message) => problems.push(message);

  // Document basics
  if (!/<html lang="en"/.test(html)) fail('missing <html lang="en">');
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1].trim();
  if (!title) fail('missing <title>');
  else if (titles.has(title)) fail(`title "${title}" duplicates ${titles.get(title)}`);
  else titles.set(title, page);
  const description = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (description.length < 50) fail('meta description missing or shorter than 50 characters');

  // Landmarks and headings
  const h1Count = (html.match(/<h1[\s>]/g) || []).length;
  if (h1Count !== 1) fail(`expected exactly one <h1>, found ${h1Count}`);
  if (!/<main id="main"/.test(html)) fail('missing <main id="main">');
  const firstElement = html.match(/<body[^>]*>\s*<([a-z]+)([^>]*)>/);
  if (!firstElement || firstElement[1] !== 'a' || !/class="skip-link"/.test(firstElement[2]) || !/href="#main"/.test(firstElement[2])) {
    fail('the skip link must be the first element inside <body>');
  }
  const footer = html.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? '';
  if (!/fictional/i.test(footer)) fail('footer must disclose that the content is fictional (FR-032)');

  // Ids and ARIA references
  const ids = idsOf(html);
  const duplicates = [...new Set(ids.filter((id, index) => ids.indexOf(id) !== index))];
  if (duplicates.length) fail(`duplicate id(s): ${duplicates.join(', ')}`);
  for (const match of html.matchAll(/\saria-(?:controls|describedby|labelledby)="([^"]+)"/g)) {
    for (const id of match[1].split(/\s+/)) {
      if (!idSets.get(page).has(id)) fail(`ARIA reference to missing id "${id}"`);
    }
  }

  // Images and new-window links
  for (const match of html.matchAll(/<img\b(?![^>]*\balt=)[^>]*>/g)) fail(`<img> without alt: ${match[0].slice(0, 80)}`);
  for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) {
    if (!/rel="[^"]*noopener/.test(match[0])) fail(`target="_blank" without rel="noopener": ${match[0].slice(0, 80)}`);
  }

  // Internal links and anchors
  for (const match of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const url = match[1];
    if (url === '' || url === '#') {
      fail(`placeholder link: href="${url}"`);
      continue;
    }
    if (/^(?:https?:|mailto:|tel:|data:)/.test(url)) continue;
    const [pathPart, hash] = url.split('#');
    const target = pathPart.split('?')[0] || page;
    if (pathPart && !(await exists(join(root, target)))) {
      fail(`broken link: ${url}`);
      continue;
    }
    if (hash && hash !== 'top' && extname(target) === '.html' && !idSets.get(target)?.has(hash)) {
      fail(`missing anchor: ${url}`);
    }
  }

  // Shared primary navigation
  const nav = html.match(/<nav class="primary-nav"[\s\S]*?<\/nav>/)?.[0];
  if (!nav) {
    fail('missing primary navigation');
  } else {
    const links = [...nav.matchAll(/<a class="nav-link" href="([^"]+)"/g)].map((m) => m[1]);
    if (links.join() !== NAV.join()) fail(`primary navigation links differ: ${links.join(', ')}`);
    const normalised = nav.replace(/ aria-current="page"/g, '');
    if (referenceNav === null) referenceNav = normalised;
    else if (normalised !== referenceNav) fail('primary navigation markup differs from the other pages');
    const current = [...nav.matchAll(/<a class="nav-link" href="([^"]+)" aria-current="page"/g)].map((m) => m[1]);
    const expected = page in CURRENT ? CURRENT[page] : null;
    if (expected === null ? current.length !== 0 : current.join() !== expected) {
      fail(`aria-current should mark ${expected ?? 'no link'}, found ${current.join(', ') || 'none'}`);
    }
  }

  if (problems.length) {
    failedPages += 1;
    console.log(`✗ ${page}`);
    for (const problem of problems) console.log(`    - ${problem}`);
  } else {
    console.log(`✓ ${page}`);
  }
}

if (failedPages) {
  console.log(`\n${failedPages} of ${pages.length} page(s) failed.`);
  process.exit(1);
}
console.log(`\nAll checks passed (${pages.length} pages).`);
