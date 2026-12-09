# Positioning and monetization

Working audience: professionals with 3–8 years of experience in product, data, and software roles in India. Initial city context: Bengaluru, Hyderabad, Pune, and NCR. This is a positioning hypothesis, not validated willingness to pay.

## Why this audience

India offers a relevant, familiar starting market, but national job-seeker volume is not proof of a viable paying audience. Focus on an active job switch, where a resume review has a clear occasion and a defined end. The experience and city choices are product judgments to test in interviews.

Naukri publishes current hiring reports by sector, experience, and location through [Info Edge's JobSpeak archive](https://www.infoedgeindia.com/InvestorRelations/NaukriJobSpeak). These reports describe job-posting activity, not willingness to buy resume software. The September PDF was not readable in this research session, so no growth figures from it are used.

For a commercial reference, [Jobscan's own pricing comparison](https://www.jobscan.co/blog/jobscan-vs-teal/) lists a $49.95 monthly premium plan. This supports the existence of subscription products in the category. It does not establish that Indian users will accept the proposed INR prices.

## Proposed offer

- Free: text-based resume and job comparison, structure checks, copyable suggestions, revision uploads, local storage, report exports. Currently available without a usage cap.
- ₹499 one-time job-search pack: intended bundle of ten reviews and version management. Coming soon; no checkout, entitlement system, or billing integration.
- ₹1,499 expert review: intended human review plus one follow-up. Coming soon; no reviewer is claimed to be available and no order is accepted.

Avoid charging a subscription when a successful customer stops job hunting. Test packs first. At this price, paid acquisition may be uneconomic; try focused career content and partnerships with relevant professional communities. Those channels also need validation.

Test with 10–15 active job switchers: can they understand the report, improve a real bullet, and finish another application? Then test an actual paid offer with clear fulfilment before claiming conversion or revenue. Track purchase intent separately from a completed purchase. No fake success metrics, testimonials, employers, or customer counts appear on the site.

## SEO

Home, pricing, and blog have independent routes, pre-rendered content, page-specific titles and descriptions, Open Graph metadata, and JSON-LD. This follows [Google's guidance on JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), which recommends discoverable links and explains the value of rendering content in initial HTML.

The blog has six upcoming topic cards and functioning category filters. Articles are intentionally not fabricated. There are no fake publication dates, authors, Article schemas, or dead “Read article” links. Upcoming content alone will not deliver organic traffic.

When a public domain is selected, set SITE_URL to its HTTPS origin and run npm run build. This emits canonical URLs and a sitemap. Localhost is not publicly indexable. A public launch still needs real articles, Search Console verification, indexing checks, and a separate hosting decision. Nothing was republished to ChatGPT hosting for this update.

## Product boundaries

The analyser is deterministic and local. It measures a finite keyword dictionary, selected headings and contact fields, bullet structure, a numeric-outcome pattern, and selected action verbs. It does not semantically assess experience, guarantee accurate parsing, reproduce employer ATS software, or predict interviews. Scanned PDFs need text supplied by the user; OCR is not included.

The old fixed-score reports remain untouched in their older browser-storage key and are no longer displayed in the active workspace. New reviews use a separate versioned key and contain the actual extracted text and job description. The privacy dialog explains the storage change.


## Suggestions and revision uploads

The product provides suggestions; it never edits an uploaded PDF or Word file. Users copy examples, replace placeholders with verified details in their original document, and upload a revised resume. Each revision retains the previous resume text and the same job description for comparison, even if the earlier workspace card is later evicted. Scores use only submitted resume text. Previous in-app draft edits do not affect scores. Comparison shows keyword and section changes, numeric outcome counts, and writing flags no longer detected. Processing and storage remain local to the browser; no AI service, payment collection, or account is required.


## 9 December 2026 strategy revision

Retired the undefined ₹499 pack. Current public offer: free automated review and a proposed ₹1,499 human review, still closed to bookings. Earlier pricing notes above record historical proposals.

Build observations moved out of strategy: comparison readability, stale browser assets, and the complete example journey were issues encountered in this implementation. They are not customer-demand evidence. GitHub Pages publishing works; local access needs a running server.

The synthetic audit reproduced a score drop from 44 to 30 when line breaks were removed; detected bullets and writing flags both fell to zero. Unsupported job terminology has no keyword coverage while general structure/writing components still contribute points. These are known limits of the current rules.


## Strategy v5 — 9 December 2026

Removed fictional interview quotes. The research section now contains five questions and the answers that would change the plan. Arun Rao and the opening scenario are illustrative, as requested, and labelled beside the byline and story. Neither is participant evidence.

Acquisition assumptions now split ₹600 cash from 340 minutes of effort, valued at ₹3,400. Delivery is another 202.5 minutes, valued at ₹2,025. The same ₹600/hour value applies to both; task descriptions keep the buckets distinct. These allocations are planning inputs pending time logs. The break-even grid uses buy rate against acquisition cost per completed automated review; it derives CAC so the rows express different scenarios. At fixed CAC, changing buy rate alone does not change contribution per buyer.

Real interviews, the blind benchmark and authenticated competitor scoring remain pending. No customer findings or external scores have been invented.
