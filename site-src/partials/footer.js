import { site } from "../data/site.js";

const socialIcons = {
  x: `
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>`,
  youtube: `
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
    </svg>`,
  tiktok: `
    <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>`,
};

function resolveHref(context, item) {
  if (item.type === "home-section") {
    return context.homeSection(item.sectionId);
  }
  if (item.type === "page") {
    return context.pageLink(item.route);
  }
  return item.href;
}

export function renderFooter(context) {
  const footerGroups = site.footerGroups
    .map(
      (group) => `
          <div>
            <div class="footer-col-label">${group.label}</div>
            <div class="footer-links">
              ${group.items
                .map(
                  (item) =>
                    `<a href="${resolveHref(context, item)}">${item.label}</a>`,
                )
                .join("")}
            </div>
          </div>`,
    )
    .join("");

  const socialLinks = site.socialLinks
    .map(
      (link) =>
        `<a href="${link.href}" class="social-btn" aria-label="${link.label}">${socialIcons[link.key] ?? ""}</a>`,
    )
    .join("");

  return `
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="${context.pageLink("")}" class="nav-logo">${site.brandName.slice(0, 4)}<span>${site.brandName.slice(4)}</span> - Learn English</a>
            <p class="footer-brand-desc">
              Swipe your way to better vocabulary.
            </p>
            <div class="footer-socials">
              ${socialLinks}
            </div>
          </div>
          ${footerGroups}
        </div>
        <div class="footer-bottom">
          <div class="footer-copy">© 2026 ${site.brandName}</div>
        </div>
      </div>
    </footer>
  `;
}
