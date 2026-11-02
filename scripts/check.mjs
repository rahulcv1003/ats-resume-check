import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { analyze, containsTerm, reviewAnalysis } from "../dist/analysis.js";
import { SAMPLE_RESUME, SAMPLE_JOB } from "../dist/data.js";
import { esc } from "../dist/ui.js";

assert(containsTerm("React developer using NodeJS", "Node.js"));
assert(!containsTerm("Javascript is different from Java", "C++"));
assert(!containsTerm("JavaScript developer", "Java"));
assert(!containsTerm("NoSQL database", "SQL"));
const original = analyze(SAMPLE_RESUME, SAMPLE_JOB);
assert.equal(
  original.score,
  original.parts.reduce((n, p) => n + p.value, 0),
);
assert(original.matches.some((m) => m.term === "SQL" && m.found));
assert(original.matches.some((m) => m.term === "A/B testing" && !m.found));
assert(original.suggestions.every((s) => SAMPLE_RESUME.includes(s.before)));
const unrelated = analyze(
  "Experience\nSkills\nEducation\n• Built a small dashboard.\na@example.com",
  "We need a Java developer with Kubernetes and AWS experience.",
);
assert(unrelated.score < original.score);
const sparse = analyze("hello", "looking for a kind person");
assert.equal(sparse.coverageAvailable, false);
assert.equal(sparse.parts[0].value, 0);
assert.equal(sparse.score, 0);
const report = {
  resume: SAMPLE_RESUME,
  job: SAMPLE_JOB,
  analysis: original,
  applied: ["impact"],
  edits: {},
};
assert.equal(
  reviewAnalysis(report).score,
  original.score,
  "Unfinished prompt must not receive free points",
);
report.edits.impact =
  "Led onboarding changes, reducing time to first value by 25 percent.";
assert(
  reviewAnalysis(report).score > original.score,
  "A verified numeric outcome changes text checks",
);
assert.equal(esc('<img onerror="bad">'), "&lt;img onerror=&quot;bad&quot;&gt;");
for (const route of ["", "pricing/", "blog/"]) {
  const html = await fs.readFile(
    new URL("../dist/" + route + "index.html", import.meta.url),
    "utf8",
  );
  assert(html.includes("<h1>"));
  assert(html.includes("application/ld+json"));
  assert(!/wizard.of.oz|interactive demo|sample report/i.test(html));
  assert(html.includes('name="description"'));
}
const blog = await fs.readFile(
  new URL("../dist/blog/index.html", import.meta.url),
  "utf8",
);
assert(
  !blog.includes('"@type":"Article"'),
  "Upcoming articles must not be presented as published articles",
);
console.log(
  "Passed: real input scoring, keyword boundaries, empty inputs, honest edit rescoring, HTML escaping, and rendered SEO pages.",
);
