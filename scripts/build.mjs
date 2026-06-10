import { mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import homePage from '../site-src/pages/home.js';
import aboutPage from '../site-src/pages/about.js';
import privacyPage from '../site-src/pages/privacy-policy.js';
import termsPage from '../site-src/pages/terms-of-use.js';
import { renderPage } from '../site-src/layout/render-page.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

const pages = [homePage, aboutPage, privacyPage, termsPage];

function routeSegments(route) {
  return route.split('/').filter(Boolean);
}

function outputHtmlPath(route) {
  return route === ''
      ? path.join(rootDir, 'index.html')
      : path.join(rootDir, route, 'index.html');
}

function relativeFromRoute(route, targetPath) {
  const fromFile = route === '' ? 'index.html' : `${route}/index.html`;
  const fromDir = path.posix.dirname(fromFile);
  return path.posix.relative(fromDir, targetPath) || '';
}

function normalizeIndexHref(href) {
  if (href === 'index.html') {
    return './';
  }
  if (href.endsWith('/index.html')) {
    return href.slice(0, -'index.html'.length);
  }
  if (href === '../index.html') {
    return '../';
  }
  return href;
}

function createContext(page) {
  return {
    route: page.route,
    asset(relativeAssetPath) {
      const href = relativeFromRoute(
        page.route,
        relativeAssetPath.replaceAll('\\', '/'),
      );
      return href || relativeAssetPath;
    },
    pageLink(targetRoute, hash = '') {
      if (targetRoute === page.route) {
        return hash ? `#${hash}` : './';
      }
      const targetHtml = targetRoute === ''
          ? 'index.html'
          : `${targetRoute}/index.html`;
      const href = normalizeIndexHref(
        relativeFromRoute(page.route, targetHtml),
      );
      if (!hash) {
        return href;
      }
      if (targetRoute === page.route) {
        return `#${hash}`;
      }
      return `${href}#${hash}`;
    },
    homeSection(sectionId) {
      return page.route === '' ? `#${sectionId}` : `../#${sectionId}`;
    },
  };
}

await Promise.all(
  pages
      .filter((page) => page.route !== '')
      .map((page) => rm(path.join(rootDir, page.route), {
        force: true,
        recursive: true,
      })),
);

for (const page of pages) {
  const outputPath = outputHtmlPath(page.route);
  await mkdir(path.dirname(outputPath), { recursive: true });
  const context = createContext(page);
  const html = renderPage(page, context);
  await writeFile(outputPath, html);
}

console.log(
  `Built ${pages.length} pages: ${pages.map((page) => page.route || '/').join(', ')}`,
);
