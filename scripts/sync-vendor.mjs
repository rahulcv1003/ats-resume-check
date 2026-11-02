import fs from "node:fs/promises";

const destination = new URL("../dist/vendor/", import.meta.url);
await fs.mkdir(destination, { recursive: true });
const files = [
  ["pdfjs-dist/build/pdf.mjs", "pdf.mjs"],
  ["pdfjs-dist/build/pdf.worker.mjs", "pdf.worker.mjs"],
  ["pdfjs-dist/LICENSE", "PDFJS-LICENSE"],
  ["mammoth/mammoth.browser.min.js", "mammoth.browser.min.js"],
  ["mammoth/LICENSE", "MAMMOTH-LICENSE"],
];
for (const [source, target] of files) {
  await fs.copyFile(new URL("../node_modules/" + source, import.meta.url), new URL(target, destination));
}
console.log("Copied the pinned browser readers and their licenses to dist/vendor/.");
