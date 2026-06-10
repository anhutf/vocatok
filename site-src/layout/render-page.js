import { renderFooter } from '../partials/footer.js';
import { renderHeader } from '../partials/header.js';

export function renderPage(page, context) {
  const headTitle = page.title;
  const headDescription = page.description;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="description" content="${headDescription}" />
    <link rel="icon" href="${context.asset('images/icon/favicon.png')}" />
    <link rel="apple-touch-icon" href="${context.asset('images/icon/apple-touch-icon.png')}" />
    <link rel="manifest" href="${context.asset('manifest.webmanifest')}" />
    <title>${headTitle}</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link
      href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,300&family=Playfair+Display:ital,wght@0,700;1,600&display=swap"
      rel="stylesheet"
    />
    <link rel="stylesheet" href="${context.asset('css/clearwave.css')}" />
  </head>
  <body class="${page.bodyClass}">
    ${renderHeader(context, page)}
    ${page.render(context)}
    ${renderFooter(context)}
    <script src="${context.asset('css/clearwave.js')}"></script>
  </body>
</html>
`;
}
