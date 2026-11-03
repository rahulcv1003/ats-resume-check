# Architecture

ATS Resume Check is a static browser application with small ES modules. Node.js is used for local serving, rendering public HTML, and development checks. There is no application backend.

## Project layout

```text
ats-resume-check/
├── .github/workflows/check.yml   # Checks on push and pull request
├── docs/                        # Setup, architecture, testing, deployment
│   └── assets/                  # Product screenshot
├── dist/                        # Runnable and deployable site
│   ├── assets/mark.svg          # Original logo and favicon
│   ├── vendor/                  # Browser readers and upstream licenses
│   ├── index.html              # Generated home page
│   ├── pricing/index.html      # Generated pricing page
│   ├── blog/index.html         # Generated blog index
│   ├── app.js                  # Routes, forms, reports, dialogs, exports
│   ├── analysis.js             # Deterministic text checks
│   ├── files.js                # PDF, DOCX, and TXT extraction
│   ├── store.js                # Browser persistence
│   ├── brand.js                # Product identity and homepage title
│   ├── storage-migrations.js   # Preserve older browser workspaces
│   ├── ui.js                   # Shared UI helpers and escaping
│   ├── marketing.js            # Public layouts and page metadata
│   ├── market.js               # Audience, pricing, upcoming topics
│   ├── data.js                 # Example inputs, used only on request
│   ├── styles.css              # Shared/application styling
│   └── product.css             # Public-page styling
├── scripts/                    # Server, rendering, checks, vendor sync, fixtures
├── package.json
└── Start ATS Resume Check.cmd
```

Application modules live in `dist/` deliberately: the browser executes them directly, without a bundler. Public HTML files are generated from `marketing.js`; do not edit those HTML files as source.

## Review flow

1. The visitor selects a local file or pastes resume text.
2. `files.js` extracts text locally using PDF.js or Mammoth; TXT uses the browser's file API.
3. The visitor can correct the extracted text before submitting.
4. `analysis.js` checks the resume against the supplied role and returns a score breakdown, detected keywords, basic checks, and wording suggestions.
5. `store.js` keeps the review on this browser. The most recent twelve reviews are retained.
6. Copy suggestions, edit the original document, and upload a revision. Compare measured checks using the same job description.
7. Exports are plain text downloads. They do not preserve the original PDF or Word layout.

The keyword dictionary is finite. Matching is based on terms and selected variants, not semantic understanding. The checker does not assess suitability or predict hiring decisions. The score formula is documented in the product's “How scoring works” dialog and implemented in one module.

## Storage

The active key is `ats-resume-check-reviews-v2`. Each record contains an ID, title, selected filename, timestamp, extracted resume text, role text, analysis, skipped suggestions, legacy edit fields, and an optional previous-resume snapshot. Changing ports, browser profiles, or hostnames changes the workspace origin.

Existing reviews are copied from the earlier storage key on first use of the new name. The original records remain intact. Historical identifiers appear only in `storage-migrations.js` for backward compatibility. The clear-workspace action removes the active and historical keys after its confirmation dialog. Clearing storage does not remove downloaded exports or the original uploaded file.

## Public pages and SEO

`build-pages.mjs` imports the shared public layouts and writes HTML with unique titles, descriptions, social metadata, and appropriate structured data. `SITE_URL`, when supplied, adds canonicals and a sitemap. Upcoming blog cards do not receive Article schema or fabricated publication details.

Public pages have ordinary links at `/`, `/pricing/`, and `/blog/`. The local workspace uses fragment routes. Public hosting must serve `dist/` at the domain root because application assets use absolute paths.


## Suggestions and revision uploads

The product provides suggestions; it never edits an uploaded PDF or Word file. Users copy examples, replace placeholders with verified details in their original document, and upload a revised resume. Each revision retains the previous resume text and the same job description for comparison, even if the earlier workspace card is later evicted. Scores use only submitted resume text. Previous in-app draft edits do not affect scores. Comparison shows keyword and section changes, numeric outcome counts, and writing flags no longer detected. Processing and storage remain local to the browser; no AI service, payment collection, or account is required.
