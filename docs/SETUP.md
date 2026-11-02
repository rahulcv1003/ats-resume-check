# Local setup

## Requirements

- Node.js 24 is the development version specified in `.nvmrc`. The PDF dependency requires Node.js 22.13 or newer for development tooling.
- A current Chrome, Edge, Firefox, or Safari browser.
- Git, if you want to clone or contribute.

## Start from GitHub

```sh
git clone https://github.com/rahulcv1003/ats-resume-check.git
cd ats-resume-check
npm ci
npm run check
npm start
```

Open http://127.0.0.1:4173. No API keys, database, account, payment gateway, or ChatGPT sign-in is required.

The checked-in `dist/` folder includes the application and file readers. If you only want to run the checked-in version, Node.js and `npm start` are sufficient; installing dependencies is needed for development checks and fixture generation.

## Windows launcher

Double-click `Start ATS Resume Check.cmd`. It starts the local server in the background if necessary and opens the browser. If your PowerShell policy blocks local scripts, use `npm start` in a terminal instead. Do not change security settings to run the launcher.

When started with `npm start`, press Ctrl+C in that terminal to stop. Closing the browser does not stop a background server started by the launcher.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm start` | Serve `dist/` on 127.0.0.1:4173 |
| `npm run build` | Render home, pricing, and blog HTML, metadata, and robots file |
| `npm run check` | Build pages, check JavaScript syntax, and run behaviour checks |
| `npm run vendor` | Copy the pinned PDF and DOCX browser libraries with their licenses |
| `npm run fixtures` | Generate synthetic TXT, PDF, and DOCX files under ignored `work/` |

Use `npm ci` after dependency changes. Do not copy `node_modules` into Git.

## Settings

The app reads `PORT` for local serving and `SITE_URL` when building public pages. `.env.example` documents them; environment files are not loaded automatically.

PowerShell:

```powershell
$env:PORT = '4174'
npm start
```

macOS/Linux:

```sh
PORT=4174 npm start
```

The Windows launcher always uses port 4173. Use `npm start` for a custom port.

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| Port 4173 is busy | A previous server may still be running. Open the local URL or use another `PORT`. |
| Changes to public copy do not show | Run `npm run build` and refresh the browser. There is no live reload. |
| Opening `index.html` directly fails | Use `npm start`; browser modules need HTTP. |
| A PDF returns little or no text | Scanned documents need pasted text; OCR is not included. |
| A Word/PDF reader fails after a dependency update | Run `npm run vendor` and retry with a synthetic fixture. |
| Saved reviews are missing | Reviews belong to one browser profile and origin. Another port is a different origin. |

The development server binds only to the local computer. It is not a production server.
