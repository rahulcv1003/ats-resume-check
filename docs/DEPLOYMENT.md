# Static hosting and SEO

The site currently runs locally. Pushing source to GitHub does not publish it, change repository visibility, or enable paid services. No deployment workflow is configured.

## Prepare a public build

Choose a domain you control, then build with its HTTPS origin. The examples below use a documentation-only domain; replace it with your actual origin.

PowerShell:

```powershell
$env:SITE_URL = 'https://your-domain.example'
npm run build
```

macOS/Linux:

```sh
SITE_URL=https://your-domain.example npm run build
```

Publish the **contents of `dist/`** to a static host at that origin's root. Serve `.js` and `.mjs` as JavaScript, SVG as `image/svg+xml`, and HTML as UTF-8. Preserve `vendor/`, `assets/`, and nested page directories.

Do not publish `node_modules`, `.git`, local environment files, or development fixtures. The included Node.js server is for local development, not production hosting.

## Routes

- `/`: product overview
- `/pricing/`: INR plans and availability
- `/blog/`: upcoming career topics
- `/#/workspace`, `/#/new`, `/#/review/<id>`, `/#/compare/<id>`: local browser workspace

The app uses root-relative asset paths. A repository-subpath deployment such as `/ats-resume-check/` needs asset and route changes; it is not supported by the current output without those changes. A custom domain/root deployment does not have that issue.

## Before indexing

Confirm the public origin, canonical URLs, generated sitemap, robots file, social metadata, and rendered HTML. Add the domain to the search engine's site-verification service and check representative URLs. Localhost cannot be publicly indexed.

The blog currently has upcoming-topic cards, not articles. Publish useful original articles before expecting organic traffic. Add article routes, author information, publication dates, and Article schema only when those articles exist.

## Regenerating for local use

Unset `SITE_URL` and run `npm run build` to return to a build without domain-specific canonicals. The build removes an obsolete generated sitemap when no public origin is supplied.

## Paid services

Checkout, payment processing, review credits, reviewer fulfilment, account access, and cross-device persistence are not implemented. Enabling purchases needs that work and a tested fulfilment flow; editing pricing copy alone does not enable a paid service.
