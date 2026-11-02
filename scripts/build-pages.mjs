import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { home, pricing, blog, PAGE_META } from "../dist/marketing.js";
import { esc } from "../dist/ui.js";
import { BRAND } from "../dist/brand.js";
const root = fileURLToPath(new URL("../dist/", import.meta.url));
const origin = process.env.SITE_URL?.replace(/\/$/, "");
if (origin && !/^https:\/\/[^/]+$/.test(origin))
  throw new Error("SITE_URL must be an HTTPS origin without a path.");
const pages = [
  ["home", "/", home],
  ["pricing", "/pricing/", pricing],
  ["blog", "/blog/", blog],
];
for (const [key, url, render] of pages) {
  const meta = PAGE_META[key],
    target = path.join(root, url, "index.html");
  await fs.mkdir(path.dirname(target), { recursive: true });
  const canonical = origin
    ? `<link rel="canonical" href="${esc(origin + url)}"><meta property="og:url" content="${esc(origin + url)}">`
    : "";
  const schema = {
    "@context": "https://schema.org",
    "@type":
      key === "home"
        ? "WebSite"
        : key === "blog"
          ? "CollectionPage"
          : "WebPage",
    name: key === "home" ? BRAND.name : meta.title,
    description: meta.description,
    inLanguage: "en-IN",
    ...(origin ? { url: origin + url } : {}),
  };
  await fs.writeFile(
    target,
    `<!doctype html><html lang="en-IN"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="theme-color" content="#f7f7f4"><title>${esc(meta.title)}</title><meta name="description" content="${esc(meta.description)}"><meta name="robots" content="index, follow"><meta property="og:type" content="website"><meta property="og:locale" content="en_IN"><meta property="og:site_name" content="ATS Resume Check"><meta property="og:title" content="${esc(meta.title)}"><meta property="og:description" content="${esc(meta.description)}"><meta name="twitter:card" content="summary"><meta name="twitter:title" content="${esc(meta.title)}"><meta name="twitter:description" content="${esc(meta.description)}">${canonical}<link rel="icon" type="image/svg+xml" href="/assets/mark.svg"><link rel="stylesheet" href="/styles.css"><link rel="stylesheet" href="/product.css"><script type="application/ld+json">${JSON.stringify(schema).replace(/</g, "\\u003c")}</script></head><body><a class="skip-link" href="#main">Skip to content</a><div id="app">${render()}</div><noscript><p class="no-js">Reading is available without JavaScript. Enable JavaScript to check a resume or filter topics.</p></noscript><div id="toast" role="status" aria-live="polite"></div><dialog id="modal" aria-labelledby="modal-title"></dialog><script type="module" src="/app.js"></script></body></html>`,
  );
}
await fs.writeFile(
  path.join(root, "robots.txt"),
  "User-agent: *\nAllow: /\n" +
    (origin ? `Sitemap: ${origin}/sitemap.xml\n` : ""),
);
if (origin)
  await fs.writeFile(
    path.join(root, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${pages.map(([, url]) => `<url><loc>${esc(origin + url)}</loc></url>`).join("")}</urlset>`,
  );
else await fs.rm(path.join(root, "sitemap.xml"), { force: true });
console.log(
  "Built home, pricing, blog, metadata, structured data, and robots.txt." +
    (origin
      ? " Canonicals and sitemap included."
      : " Set SITE_URL when a public domain is selected to include canonicals and a sitemap."),
);
