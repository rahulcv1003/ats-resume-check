# Hosting and local access

## Public site

GitHub Pages is configured at **https://rahulcv1003.github.io/ats-resume-check/**.

The `Publish GitHub Pages` workflow checks the application, builds it for the repository subpath, uploads only `dist/`, and deploys it. A push to `main` starts a fresh deployment; it can also be run manually from GitHub Actions. The repository is public, as approved on 8 December 2026. Git history and source are therefore publicly accessible.

The deploy job uses the `github-pages` environment and the standard GitHub Pages token permissions. It does not require a personal access token or a separate hosting account.

## Local site

Run `npm start` and open http://127.0.0.1:4173/. The server must stay running. Closing it or restarting the computer stops that address. On Windows, `Start ATS Resume Check.cmd` starts the local server if necessary. The public URL works independently of this computer.

## Build paths

Local output defaults to `/`. For a project site:

```powershell
$env:BASE_PATH = '/ats-resume-check/'
$env:SITE_URL = 'https://rahulcv1003.github.io/ats-resume-check'
npm run build
```

To return to a local build:

```powershell
Remove-Item Env:BASE_PATH -ErrorAction SilentlyContinue
Remove-Item Env:SITE_URL -ErrorAction SilentlyContinue
npm run build
```

`dist/paths.js` resolves runtime navigation from the module location. The page generator prefixes assets, import maps, rendered links, canonical URLs and sitemap entries. PDF, Word and worker files resolve relative to their module. `npm run check` verifies both root and repository-path output and restores the local build.

## Pages

- Site root: overview and browser review workspace.
- `pricing/`: proposed offers; no checkout.
- `blog/`: upcoming topics.
- `strategy/`: product planning notes, marked noindex; publicly reachable.

The deployed site still processes resumes on the device. Saved reviews belong to a browser origin: localhost reviews do not automatically appear on the GitHub Pages address. Accounts and cloud synchronisation are not implemented.

## Deployment troubleshooting

Check the latest `Publish GitHub Pages` run in Actions. The build must succeed before the deploy job can publish. Repository Settings → Pages must use GitHub Actions as the source. A failed deployment leaves the last successful deployment in place. Do not commit real resumes, local credentials, or development fixtures into the site output.

The blog has upcoming topics, not published articles. Payments, credits and expert-review fulfilment remain unimplemented.
