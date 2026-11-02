# Making changes

Start with [local setup](docs/SETUP.md) and [architecture](docs/ARCHITECTURE.md). Keep changes small enough to review and test.

1. Create a branch from `main`, for example `feature/pricing-copy`.
2. Change the source module that owns the behaviour or content. Do not edit generated public HTML by hand.
3. Run `npm run check`. For a UI change, follow the relevant [browser checks](docs/TESTING.md).
4. Run `git diff --check` and review the staged files before committing. Do not include credentials, real resumes, `node_modules`, or generated testing files.
5. Push the branch and open a pull request explaining the user-visible change and how it was checked.

Pricing and blog content are in `dist/market.js`; public page layouts are in `dist/marketing.js`; scoring is in `dist/analysis.js`. The GitHub check workflow builds the public pages and runs automated checks; it does not deploy the website.

Preserve the distinction between text-based guidance and an employer's hiring decision. Do not add invented testimonials, interview guarantees, fake published articles, or checkout flows that collect payment before fulfilment exists.
