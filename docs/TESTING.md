# Testing

## Automated checks

```sh
npm ci
npm run check
git diff --check
```

The check command renders the public pages, verifies application syntax, and runs `scripts/check.mjs`. It covers keyword boundaries, input-dependent scores, missing keywords, unsupported job descriptions, empty inputs, revision rescoring, escaping, and public HTML metadata.

Brand checks cover public-page identity and old-name removal. Storage checks verify that an existing workspace survives the name change, that current empty storage does not resurrect historical reviews, and that clearing the workspace removes all relevant keys.

These are focused behaviour checks, not a complete browser automation suite. The GitHub workflow runs the same checks on Node.js 24 using the official [checkout](https://github.com/actions/checkout) and [setup-node](https://github.com/actions/setup-node) actions, pinned to verified v6 commit IDs.

## Synthetic file fixtures

```sh
npm run fixtures
```

This creates `work/resume-reader-test.txt`, `.pdf`, and `.docx` inside this repository. All contain fictional content and are ignored by Git. Use them instead of committing a real person's resume.

## Browser checklist

- Home, Pricing, and Blog open through their navigation links and directly by URL.
- Blog category filters show the expected cards and selected state.
- Paid-plan details explain availability and do not collect a card or place an order.
- Empty resume or role input gives an understandable error.
- TXT, PDF, and DOCX fixtures produce an editable text preview.
- Unsupported extensions, files larger than 10 MB, unreadable files, and PDFs over 20 pages show useful errors.
- A scanned PDF prompts the visitor to paste text rather than producing an unrelated report.
- Different resume and job inputs change keyword matches and checks.
- Copying, skipping, and restoring suggestions work without altering the uploaded resume or score.
- Upload a revised document; comparison shows both submitted versions and measured changes against the same job description.
- Text exports download, and saved reviews survive a refresh in the same browser.
- No mobile horizontal overflow; forms, tabs, and dialogs remain usable with the keyboard.
- Reduced-motion preference removes nonessential motion.

See [VERIFICATION.md](../VERIFICATION.md) for the recorded checks. Browser checks are not claimed as part of the automated CI job.


## Suggestions and revision uploads

The product provides suggestions; it never edits an uploaded PDF or Word file. Users copy examples, replace placeholders with verified details in their original document, and upload a revised resume. Each revision retains the previous resume text and the same job description for comparison, even if the earlier workspace card is later evicted. Scores use only submitted resume text. Previous in-app draft edits do not affect scores. Comparison shows keyword and section changes, numeric outcome counts, and writing flags no longer detected. Processing and storage remain local to the browser; no AI service, payment collection, or account is required.
