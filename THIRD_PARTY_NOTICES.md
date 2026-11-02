# Third-party libraries

The browser readers are bundled locally so a visitor's document does not need to be uploaded to a remote parsing service.

| Package | Use | License |
| --- | --- | --- |
| [PDF.js / pdfjs-dist](https://github.com/mozilla/pdf.js) | PDF text extraction | Apache-2.0; see `dist/vendor/PDFJS-LICENSE` |
| [Mammoth](https://github.com/mwilliamson/mammoth.js) | DOCX text extraction | BSD-2-Clause; see `dist/vendor/MAMMOTH-LICENSE` and notices in the browser bundle |
| [JSZip](https://github.com/Stuk/jszip) | Development-only synthetic DOCX fixtures | MIT; installed license under `node_modules/jszip/LICENSE.markdown` |

Exact installed versions are recorded in `package-lock.json`. Run `npm ci` to reproduce them, then `npm run vendor` when intentionally refreshing the bundled browser readers. Preserve upstream notices.

No open-source license has been selected for the original project code. Do not infer one from the licenses of third-party components.
