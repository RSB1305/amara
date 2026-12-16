import { cp, lstat, mkdir, readFile, realpath, rm, unlink, writeFile } from 'node:fs/promises';
import { extname, join, relative, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  GUEST_GUIDE_PAGES,
  GUEST_GUIDE_SEGMENTS,
  experienceAccessHref,
  experienceGuideEntryHref,
  guestGuideRootHref
} from '../guest-experience/guide-routes.mjs';

const root = await realpath(fileURLToPath(new URL('../', import.meta.url)));
const astro = join(root, 'dist');
const output = join(root, 'dist-workers');
const publicAssets = join(output, 'public');
const languages = Object.keys(GUEST_GUIDE_SEGMENTS);
const guideRoots = languages.map(guestGuideRootHref);
const accessPaths = languages.map(experienceAccessHref);
const guestFiles = new Map(
  languages.flatMap((lang) => Object.keys(GUEST_GUIDE_PAGES).map((slug) => {
    const path = experienceGuideEntryHref(slug, lang);
    return [path + '.html', path];
  }))
);
const publicGuideFiles = new Set(accessPaths.map((path) => path + '.html'));
const metaFiles = new Set(['/_headers', '/_redirects']);
const staticExtensions = new Set([
  '.avif', '.css', '.gif', '.html', '.ico', '.jpeg', '.jpg', '.js', '.mp3',
  '.mp4', '.png', '.svg', '.txt', '.webmanifest', '.webp', '.woff', '.woff2', '.xml'
]);

// Start each build with a clean upload directory, including after a local tools build.
if (resolve(root, 'dist-workers') !== output || await realpath(astro) !== astro) {
  throw new Error('Workers preparation requires a local Astro dist directory.');
}
const previousOutput = await lstat(output).catch((error) => {
  if (error.code !== 'ENOENT') throw error;
  return null;
});
if (previousOutput && (!previousOutput.isDirectory() || await realpath(output) !== output)) {
  throw new Error('The Workers output must be a local directory named dist-workers.');
}
await rm(output, { recursive: true, force: true });

if (process.env.AMARA_INCLUDE_INTERNAL_TOOLS === 'true') {
  if (process.env.CI) throw new Error('Internal tools are only allowed in local QA builds.');
  console.log('Local QA build. Skipping deployment packaging.');
  process.exit(0);
}

const guestDocuments = await Promise.all([...guestFiles].map(async ([file, path]) => {
  const source = join(astro, file.slice(1));
  if (await realpath(source) !== source) throw new Error('Unexpected Guest Guide file: ' + file);
  const html = await readFile(source, 'utf8');
  if (!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
    throw new Error('Missing Guest Guide noindex metadata: ' + path);
  }
  return [path, html];
}));

const baseHeaders = await readFile(join(astro, '_headers'), 'utf8');
const commonBlock = baseHeaders.match(/^\/\*\r?\n((?:[ \t][^\n]*\n)+)/m);
if (!commonBlock) throw new Error('Missing default header rules in Astro output.');
const responseHeaders = Object.fromEntries(commonBlock[1].trim().split(/\r?\n/).map((line) => {
  const colon = line.indexOf(':');
  return [line.slice(0, colon).trim(), line.slice(colon + 1).trim()];
}));

await mkdir(output);
await cp(astro, publicAssets, {
  recursive: true,
  filter: async (source) => {
    const path = '/' + relative(astro, source).split(sep).join('/');
    if (path === '/') return true;
    if (path === '/tools' || path === '/tools.html') {
      throw new Error('An internal tools build cannot be prepared for Workers.');
    }
    const name = path.split('/').at(-1);
    // Astro installs temporary prerender modules under a dot directory. Only files usable
    // by the browser belong in the public upload, plus Cloudflare's two control manifests.
    if (name.startsWith('.') || name === '_routes.json' || name === '_worker.js' || name.endsWith('.map')) {
      return false;
    }
    const entry = await lstat(source);
    if (entry.isSymbolicLink()) throw new Error('Unexpected symlink in Astro output: ' + path);
    if (entry.isDirectory()) return true;
    if (guestFiles.has(path)) return false;
    if (guideRoots.some((root) => path.toLowerCase().startsWith(root + '/')) && !publicGuideFiles.has(path)) {
      throw new Error('Unclassified file in the protected Guest Guide: ' + path);
    }
    if (!metaFiles.has(path) && !staticExtensions.has(extname(path))) {
      throw new Error('Unexpected file in Astro output: ' + path);
    }
    return true;
  }
});

// All public HTML and assets keep the Astro bytes. The Cloudflare-only header manifest also
// covers workers.dev aliases and the current localized guest access forms.
const accessHeaders = accessPaths.map((path) => [
  path,
  '  Cache-Control: no-store',
  '  X-Robots-Tag: noindex, nofollow, noarchive',
  '  ! Referrer-Policy',
  '  Referrer-Policy: no-referrer'
].join('\n'));
await writeFile(join(publicAssets, '_headers'), [
  baseHeaders.trimEnd(),
  'https://:worker.:account.workers.dev/*\n  X-Robots-Tag: noindex',
  ...accessHeaders,
  ''
].join('\n\n'));

await writeFile(join(output, 'guest-documents.mjs'),
  'export const guestDocuments = new Map(' + JSON.stringify(guestDocuments) + ');\n' +
  'export const responseHeaders = ' + JSON.stringify(responseHeaders) + ';\n');
// Leave no unprotected copy under the conventional static output directory.
await Promise.all([...guestFiles.keys()].map((file) => unlink(join(astro, file.slice(1)))));
console.log(`Workers assets prepared. ${guestDocuments.length} Guest Guide documents are server-only.`);
