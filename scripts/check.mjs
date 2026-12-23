import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { analyze, containsTerm, reviewAnalysis, compareReviews, readBullets, hasMeasure } from "../dist/analysis.js";
import { SAMPLE_RESUME, SAMPLE_JOB, SAMPLE_REVISED } from "../dist/data.js";
import { esc } from "../dist/ui.js";
import { BRAND } from "../dist/brand.js";
import { readReports, clearReports } from "../dist/store.js";
import { LEGACY_REVIEW_KEY, RETIRED_KEY } from "../dist/storage-migrations.js";

assert(containsTerm("React developer using NodeJS", "Node.js"));
assert(!containsTerm("Javascript is different from Java", "C++"));
assert(!containsTerm("JavaScript developer", "Java"));
assert(!containsTerm("NoSQL database", "SQL"));
assert(containsTerm("Wrote product requirements documents", "PRD"));
assert(containsTerm("Owned backlog prioritization", "prioritisation"));
assert(containsTerm("Ran user acceptance testing", "UAT"));
// Wrapped PDF bullets are joined; job lines, headings and dates are not swallowed.
assert.deepEqual(
  readBullets([
    "• Automated target setting for approximately 700 Sales and Marketing employees and 30 managers by integrating data,",
    "eliminating 4–5 hours of manual work per",
    "cycle.",
    "Example Services Pvt. Ltd. Hyderabad, India",
    "Product Analyst Aug 2025 – Jun 2026",
    "- Built a dashboard",
    "SKILLS",
    "SQL, Figma",
  ]),
  [
    "• Automated target setting for approximately 700 Sales and Marketing employees and 30 managers by integrating data, eliminating 4–5 hours of manual work per cycle.",
    "- Built a dashboard",
  ],
);
for (const yes of ["cut turnaround to 3–4 minutes", "for 400+ loan applications per month", "saved ₹2 lakh", "grew 2.5x", "for 300 projects per month", "approximately 2,000 cases", "by 25 percent"]) assert(hasMeasure(yes), yes);
for (const no of ["Launched in 2024 for customers", "Aug 2025 – Jun 2026", "Migrated to v1.0.81", "used Python 3 and SQL", "a four-member team", "two-week sprints", "ISO 27001 audit", "used Python 3 and SQL for customers"]) assert(!hasMeasure(no), no);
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
  reviewAnalysis(report).score === original.score,
  "Draft wording must not change the uploaded resume score",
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
  assert(html.includes(`content="${BRAND.name}"`));
  const schema = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  if (route === "") assert.equal(schema.name, BRAND.name);
  assert(!/resume\s*studio/i.test(html));
}
const blog = await fs.readFile(
  new URL("../dist/blog/index.html", import.meta.url),
  "utf8",
);
assert(
  !blog.includes('"@type":"Article"'),
  "Upcoming articles must not be presented as published articles",
);
const oldStorage = globalThis.localStorage;
const saved = JSON.stringify([
  { ...report, id: "existing-review", title: "Existing review" },
]);
const values = new Map([
  [LEGACY_REVIEW_KEY, saved],
  [RETIRED_KEY, "[]"],
]);
globalThis.localStorage = {
  getItem: (key) => (values.has(key) ? values.get(key) : null),
  setItem: (key, value) => values.set(key, String(value)),
  removeItem: (key) => values.delete(key),
};
try {
  assert.equal(readReports()[0].id, "existing-review");
  assert.equal(values.get("ats-resume-check-reviews-v2"), saved);
  assert.equal(
    values.get(LEGACY_REVIEW_KEY),
    saved,
    "Migration must preserve the source records",
  );
  values.set("ats-resume-check-reviews-v2", "[]");
  assert.equal(
    readReports().length,
    0,
    "A current empty workspace must not resurrect old reviews",
  );
  assert(clearReports());
  assert.equal(values.size, 0);
} finally {
  if (oldStorage === undefined) delete globalThis.localStorage;
  else globalThis.localStorage = oldStorage;
}
console.log(
  "Passed: input scoring, keyword boundaries, edit rescoring, HTML escaping, branded SEO pages, and workspace migration.",
);

const revised = { ...report, resume: SAMPLE_RESUME.replace(original.suggestions.find(s => s.id === "impact").before, report.edits.impact) };
const delta = compareReviews(report, revised);
assert(delta.after > delta.before, "An uploaded revision with numeric evidence changes measured checks");
assert(delta.changes.some(x => x.includes("numeric outcomes")));
assert.equal(compareReviews(report, report).changes.length, 0);

const demoComparison = compareReviews({resume:SAMPLE_RESUME,job:SAMPLE_JOB},{resume:SAMPLE_REVISED});
assert(demoComparison.after > demoComparison.before);
assert.equal(demoComparison.reviewUpload, false);
assert.equal(demoComparison.lost.length, 0);
assert(demoComparison.writing.length > 0);
const wrongDocument = compareReviews({resume:SAMPLE_RESUME,job:SAMPLE_JOB},{resume:"Field mapping reference. Excel payload fields and notes. branchCode, status, customerCode."});
assert.equal(wrongDocument.reviewUpload, true);
assert.equal(wrongDocument.writing.length, 0, "An unrelated upload must not be called better writing");
assert(wrongDocument.lost.includes("Experience section"));

const versionedHome = await fs.readFile(new URL("../dist/index.html", import.meta.url), "utf8");
assert.match(versionedHome, /src="\/app\.js\?v=[a-f0-9]{12}"/);
assert.match(versionedHome, /href="\/product\.css\?v=[a-f0-9]{12}"/);
const moduleMap = JSON.parse(versionedHome.match(/<script type="importmap">([\s\S]*?)<\/script>/)[1]);
assert.match(moduleMap.imports["/analysis.js"], /^\/analysis\.js\?v=[a-f0-9]{12}$/);

const strategyHtml = await fs.readFile(new URL("../dist/strategy/index.html", import.meta.url), "utf8");
assert.equal((strategyHtml.match(/class="strategy-section"/g) || []).length, 9);
assert(strategyHtml.includes('name="robots" content="noindex, follow"'));
for (const id of ["problem","users","product","research","competitors","economics","risks","plan","appendix"]) {
  assert(strategyHtml.includes('id="'+id+'"'));
  assert(strategyHtml.includes('href="#'+id+'"'));
}
for (const route of ["", "pricing/", "blog/", "strategy/"]) {
  const html = await fs.readFile(new URL("../dist/"+route+"index.html", import.meta.url), "utf8");
  assert(html.includes('class="strategy-footer-link" href="/strategy/"'));
}

const pitchModule = await import("../dist/strategy.js");
const pitchHtml = pitchModule.strategy();
const notes = pitchHtml.match(/<div class="strategy-page[\s\S]*?<\/main>/)[0];
assert(notes.includes('Arun Rao · illustrative persona · Product strategy v5'));
assert(!notes.includes('Supporting notes / assumptions'));
assert(!notes.includes('Top ↑'));
assert(notes.includes('₹1,499'));
assert(notes.includes('44 → 97'));

for (const image of ["preview.jpg", "suggestion.jpg", "comparison.jpg"]) {
  const stat=await fs.stat(new URL("../dist/assets/strategy/"+image, import.meta.url));
  assert(stat.size>1000, "Strategy screenshot must exist: "+image);
}
const pricingHtml=await fs.readFile(new URL("../dist/pricing/index.html",import.meta.url),"utf8");
assert(!pricingHtml.includes("₹499"));
assert(pricingHtml.includes("₹1,499"));

const {STRATEGY_MODEL: model, revenue: strategyRevenue, unitContribution, CHANNEL_BUDGETS} = await import('../dist/strategy-v3.js');
assert.equal(strategyRevenue(),4047.3);
assert.equal(unitContribution(0.05,40),-51);
assert.equal(Math.round(unitContribution(0.075,40)),216);
assert.equal(CHANNEL_BUDGETS.reduce((sum,c)=>sum+c.cash,0),600);
assert.equal(CHANNEL_BUDGETS.reduce((sum,c)=>sum+c.acquisitionMinutes,0),340);
assert.equal(Math.round(1500/1.8-(model.price-model.minutes/60*model.hourlyTimeValue)),84);
assert(notes.includes('Interview guide'));
assert(!notes.includes('Invented quote'));
assert(!notes.includes('fictional-research'));
assert(!notes.includes('v3-range'));
for (const phrase of ['in this session','in the project record','for Rahul to approve','broken rendering']) assert(!notes.includes(phrase));

for(const name of ['preview','suggestion','comparison']) {
 const bytes=await fs.readFile(new URL('../dist/assets/strategy/'+name+'.jpg',import.meta.url));
 let width=0;
 for(let i=2;i<bytes.length-9;i++) if(bytes[i]===255&&[192,193,194].includes(bytes[i+1])) {width=bytes.readUInt16BE(i+7);break;}
 assert(width>=1200, 'High-resolution screenshot required: '+name);
}
assert(notes.includes('5.95m'));

assert(notes.includes('weeks 5–6'));
