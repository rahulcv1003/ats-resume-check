# ATS Resume Check

A browser-based prototype for comparing a resume with a job description and seeing which changes carry through to the next revision. Built for Indian tech professionals reviewing their own resumes.

Compare a resume with a job description, review the keywords and basic writing checks, edit your original document, upload the revision, and see the difference. Files are read on your device. No ChatGPT sign-in, AI service, database, or API key is required.

![ATS Resume Check homepage](docs/assets/homepage.png)

## Open the hosted site

[Use ATS Resume Check](https://rahulcv1003.github.io/ats-resume-check/) · [Product strategy](https://rahulcv1003.github.io/ats-resume-check/strategy/)

GitHub Pages deploys on pushes to `main`. The hosted site works without running Node.js on your computer.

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
- Copyable suggestions with evidence, revision uploads, and comparison against the same job description.
- Up to twelve reviews stored on the current browser, with plain text exports.
- Responsive public pages, INR pricing, and a blog index with topic filtering.
- Rendered public HTML, page metadata, structured data, and optional domain-specific canonicals and sitemap.

The score is a writing aid, not an employer ATS result or a hiring prediction. It does not understand the depth of a skill, evaluate suitability, or check visual document layout. Scanned PDFs require pasted text because OCR is not included.

## Product scope

The initial audience is Indian professionals with 3–8 years in product, data, and software roles. Pricing is a working hypothesis: a free check and a proposed ₹1,499 human review. The paid service is marked coming soon; there is no checkout or payment collection. Blog cards describe upcoming topics, not completed articles.

Review content, job descriptions, and revision snapshots are stored locally. They do not sync across browsers or devices. Read the in-product privacy dialog before using shared computers.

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

GitHub Actions runs checks and publishes the site to GitHub Pages. No payments are collected. Real articles are still needed before treating the blog as an acquisition channel.


## Suggestions and revision uploads

The product provides suggestions; it never edits an uploaded PDF or Word file. Users copy examples, replace placeholders with verified details in their original document, and upload a revised resume. Each revision retains the previous resume text and the same job description for comparison, even if the earlier workspace card is later evicted. Scores use only submitted resume text. Previous in-app draft edits do not affect scores. Comparison shows keyword and section changes, numeric outcome counts, and writing flags no longer detected. Processing and storage remain local to the browser; no AI service, payment collection, or account is required.

## Try the full example

Open `http://127.0.0.1:4173/#/demo` or choose **Try the full example** on the homepage. Review the prefilled fictional resume and job, submit for suggestions, choose **Try the example revision**, then **Use the revised example resume**. Submit it and choose **Compare versions**. Original resume, revised resume, and job description are downloadable as TXT files throughout the example journey. All example metrics are fictional.

## Product strategy case study

The **Product strategy** footer link opens `/strategy/`. Version 5 (9 December 2026) presents the thesis, product screenshots, a synthetic check, sourced competitors, ₹1,499 human-review economics, market ranges, ranked risks and 12-week gates. Assumptions, measured product behaviour and public sources have A/M/S labels. A five-question interview guide replaces the fictional quotes. Cash acquisition spend, acquisition time and review-delivery time are separate; a break-even grid derives CAC from buy rate and cost per completed review. The author persona and starting scenario are explicitly illustrative. Real interviews and blind preference comparisons remain pending. Competitor access checks document where free-account sign-in is required. Currency conversion uses the displayed ₹92.61/USD rate; the workforce anchor is NASSCOM’s FY2026 forecast as reported by 5paisa. The undefined ₹499 pack has been removed from the product offer. Edit `dist/strategy-v3.js`, then run `npm run build`. Run `npm run strategy:benchmark` to reproduce the synthetic results in `docs/strategy-benchmark.json`.
