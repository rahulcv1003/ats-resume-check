# ATS Resume Check

A local resume review workspace for Indian tech professionals making their next career move.

Compare a resume with a job description, review the keywords and basic writing checks, make your edits, and see the difference. Files are read on your device. No ChatGPT sign-in, AI service, database, or API key is required.

![ATS Resume Check homepage](docs/assets/homepage.png)

## Run locally

Use Node.js 24, then:

```sh
git clone https://github.com/rahulcv1003/ats-resume-check.git
cd ats-resume-check
npm ci
npm run check
npm start
```

Open **http://127.0.0.1:4173**. On Windows, you can also double-click **Start ATS Resume Check.cmd**. If your computer restricts PowerShell scripts, use `npm start`; no security setting changes are needed.

The checked-in `dist/` folder includes the site and browser file readers. Running that version only needs Node.js and `npm start`. Installing dependencies is needed for development checks, fixture generation, and reader updates.

## What works

- PDF, DOCX, and TXT reading with an editable text preview.
- Resume and job keyword comparison using transparent local rules.
- Structure, contact, experience-bullet, and writing checks.
- Editable suggestions, version comparison, and scores recalculated from revised text.
- Up to twelve reviews stored on the current browser, with plain text exports.
- Responsive public pages, INR pricing, and a blog index with topic filtering.
- Rendered public HTML, page metadata, structured data, and optional domain-specific canonicals and sitemap.

The score is a writing aid, not an employer ATS result or a hiring prediction. It does not understand the depth of a skill, evaluate suitability, or check visual document layout. Scanned PDFs require pasted text because OCR is not included.

## Product scope

The initial audience is Indian professionals with 3–8 years in product, data, and software roles. Pricing is a working hypothesis: a free check, a planned ₹499 job-search pack, and a planned ₹1,499 expert review. Paid plans are marked coming soon; there is no checkout or payment collection. Blog cards describe upcoming topics, not completed articles.

Review content, job descriptions, and edits are stored locally. They do not sync across browsers or devices. Read the in-product privacy dialog before using shared computers.

## Project guide

| Need | File or folder |
| --- | --- |
| Setup, commands, troubleshooting | [docs/SETUP.md](docs/SETUP.md) |
| Folder map, data flow, storage | [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) |
| Automated checks and browser checklist | [docs/TESTING.md](docs/TESTING.md) |
| Static hosting and SEO setup | [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) |
| Product positioning and monetization assumptions | [PRODUCT-NOTES.md](PRODUCT-NOTES.md) |
| Recorded verification | [VERIFICATION.md](VERIFICATION.md) |
| Contribution workflow | [CONTRIBUTING.md](CONTRIBUTING.md) |
| GitHub access and the original local checkout | [docs/GITHUB.md](docs/GITHUB.md) |
| Reader libraries and licenses | [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) |

Public page content lives in `dist/marketing.js`; audience, plans, and upcoming topics live in `dist/market.js`. Text checks live in `dist/analysis.js`. These are browser-native modules, so there is no frontend bundler. Run `npm run build` after changing public-page content and refresh the browser.

```sh
npm run build     # Render the public pages
npm run check     # Build, syntax checks, and behaviour tests
npm run fixtures  # Create synthetic test documents in ignored work/
npm run vendor    # Refresh pinned local browser readers and licenses
```

The GitHub workflow runs checks; it does not deploy or charge anyone. The current site runs locally. A public domain and real articles are still needed for public search indexing.
