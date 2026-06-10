import { site } from '../data/site.js';

function resolveHref(context, item) {
  if (item.type === 'home-section') {
    return context.homeSection(item.sectionId);
  }
  if (item.type === 'page') {
    return context.pageLink(item.route);
  }
  if (item.type === 'external') {
    return item.href;
  }
  return item.href;
}

function isCurrentPage(page, item) {
  return item.type === 'page' && page.key === item.key;
}

export function renderHeader(context, page) {
  const desktopLinks = site.desktopNavItems
      .map((item) => {
        const ariaCurrent = isCurrentPage(page, item) ? ' aria-current="page"' : '';
        return `<li><a href="${resolveHref(context, item)}"${ariaCurrent}>${item.label}</a></li>`;
      })
      .join('');

  const mobileLinks = site.mobileNavItems
      .map(
          (item) =>
            `<a href="${resolveHref(context, item)}">${item.label}</a>`,
      )
      .join('');

  return `
    <div
      class="mobile-menu"
      id="mobileMenu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation"
    >
      ${mobileLinks}
      <a href="${site.downloadLinks.appStore}" class="mobile-cta btn-primary">Download</a>
    </div>

    <nav
      class="nav"
      id="mainNav"
      role="navigation"
      aria-label="Main navigation"
    >
      <div class="nav-inner">
        <a href="${context.pageLink('')}" class="nav-logo">${site.brandName.slice(0, 4)}<span>${site.brandName.slice(4)}</span></a>
        <ul class="nav-links" role="list">
          ${desktopLinks}
        </ul>
        <div class="nav-cta">
          <a href="${site.downloadLinks.appStore}" class="btn-primary">Download</a>
        </div>
        <button
          class="nav-hamburger"
          id="hamburger"
          aria-label="Toggle menu"
          aria-expanded="false"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </nav>
  `;
}
