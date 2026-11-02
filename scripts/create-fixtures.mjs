// Synthetic development files. No personal resume is used for upload checks.
import fs from "node:fs/promises";
import JSZip from "jszip";
const out = new URL("../work/", import.meta.url);
await fs.mkdir(out, { recursive: true });
const text =
  "Aarya Sharma\nProduct Manager - Bengaluru\nEXPERIENCE\n- Led onboarding improvements for 500 users.\n- Used SQL to review customer behaviour.\nSKILLS\nSQL, product management, user research\nEDUCATION\nB.Tech 2021\naarya@example.com";
await fs.writeFile(new URL("resume-reader-test.txt", out), text);
const stream =
  "BT /F1 12 Tf 50 780 Td 16 TL " +
  text
    .split("\n")
    .map(
      (l, i) => (i ? "T* " : "") + "(" + l.replace(/[()\\]/g, "\\$&") + ") Tj",
    )
    .join("\n") +
  " ET";
const objects = [
  "<< /Type /Catalog /Pages 2 0 R >>",
  "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
  "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
  "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
  `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
];
let pdf = "%PDF-1.4\n",
  offsets = [0];
for (let i = 0; i < objects.length; i++) {
  offsets.push(Buffer.byteLength(pdf));
  pdf += `${i + 1} 0 obj\n${objects[i]}\nendobj\n`;
}
const start = Buffer.byteLength(pdf);
pdf +=
  "xref\n0 6\n0000000000 65535 f \n" +
  offsets
    .slice(1)
    .map((n) => String(n).padStart(10, "0") + " 00000 n \n")
    .join("") +
  `trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${start}\n%%EOF`;
await fs.writeFile(new URL("resume-reader-test.pdf", out), pdf);
const zip = new JSZip();
zip.file(
  "[Content_Types].xml",
  '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>',
);
zip.file(
  "_rels/.rels",
  '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/></Relationships>',
);
zip.file(
  "word/document.xml",
  '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>' +
    text
      .split("\n")
      .map((l) => "<w:p><w:r><w:t>" + l + "</w:t></w:r></w:p>")
      .join("") +
    "</w:body></w:document>",
);
await fs.writeFile(
  new URL("resume-reader-test.docx", out),
  await zip.generateAsync({ type: "nodebuffer" }),
);
console.log("Created synthetic TXT, PDF, and DOCX fixtures in work/.");
