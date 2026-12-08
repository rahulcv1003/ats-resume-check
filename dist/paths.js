// Resolve assets and navigation at localhost root or a GitHub Pages project path.
export const basePath = typeof window !== 'undefined'
  ? new URL('.', import.meta.url).pathname
  : (process.env.BASE_PATH || '/');
export function localUrls(html) {
  return html.replace(/\b(href|src|action)="\/(?!\/)/g, (_, attribute) => `${attribute}="${basePath}`);
}
