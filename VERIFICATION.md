# What was tested

**Automated.** `npm run check` builds the pages and tests keyword matching, bullet reading, scoring, the example comparison, page metadata, links under the GitHub Pages path, and the numbers on the strategy page.

**By hand, in Chrome (November and December 2026)**
- The full example: resume and job, suggestions, revised resume, comparison.
- Made-up PDF, Word and text resumes read into the editable preview.
- Reviews still there after a refresh.
- Home, blog and strategy pages at 390px, with no sideways scroll.

**Scores for five made-up resumes** are in `docs/strategy-benchmark.json`. Run `npm run strategy:benchmark` to repeat them.

**Not tested:** scanned PDFs, employers' own ATS software, and whether the advice helps real applicants.

**Not done yet:** user interviews, blind comparison with other tools, and signed-in checks of competitors.
