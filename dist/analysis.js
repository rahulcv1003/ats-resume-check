// Transparent, deterministic checks. No remote service or AI model is used.
const SKILLS = [
  "SQL",
  "Python",
  "JavaScript",
  "TypeScript",
  "React",
  "Node.js",
  "Java",
  "C++",
  "AWS",
  "Azure",
  "GCP",
  "Docker",
  "Kubernetes",
  "Git",
  "REST APIs",
  "GraphQL",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "Redis",
  "Excel",
  "Power BI",
  "Tableau",
  "Looker",
  "pandas",
  "NumPy",
  "Spark",
  "ETL",
  "data analysis",
  "data analytics",
  "data engineering",
  "machine learning",
  "deep learning",
  "statistics",
  "A/B testing",
  "product management",
  "product strategy",
  "product analytics",
  "product discovery",
  "PRD",
  "user stories",
  "acceptance criteria",
  "backlog",
  "prioritisation",
  "sprint planning",
  "UAT",
  "KPIs",
  "API integrations",
  "go-to-market",
  "roadmap",
  "user research",
  "customer interviews",
  "stakeholder management",
  "cross-functional",
  "Agile",
  "Scrum",
  "Jira",
  "Figma",
  "UX",
  "UI",
  "wireframes",
  "prototyping",
  "SEO",
  "Google Analytics",
  "communication",
  "leadership",
  "budgeting",
  "sales",
  "marketing",
  "onboarding",
  "experiments",
  "success metrics",
];
const normal = (s) =>
  String(s).toLowerCase().replace(/[–—]/g, "-").replace(/\s+/g, " ");
const reEscape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export function containsTerm(text, term) {
  const aliases = {
    "Node.js": ["node.js", "nodejs", "node js"],
    "REST APIs": ["rest api", "restful", "rest apis"],
    "A/B testing": ["a/b testing", "ab testing", "a/b tests"],
    roadmap: ["roadmap", "roadmapping"],
    "cross-functional": ["cross-functional", "cross functional"],
    PRD: ["prd", "prds", "product requirements document", "product requirements documents", "product requirement document", "product requirement documents"],
    "user stories": ["user story", "user stories"],
    prioritisation: ["prioritisation", "prioritization", "prioritise", "prioritize", "prioritised", "prioritized", "prioritising", "prioritizing"],
    UAT: ["uat", "user acceptance testing"],
    KPIs: ["kpi", "kpis", "key performance indicators"],
    "API integrations": ["api integration", "api integrations"],
    "go-to-market": ["go-to-market", "go to market", "gtm"],
  };
  return (aliases[term] || [term]).some((t) =>
    new RegExp(
      "(?:^|[^a-z0-9])" + reEscape(normal(t)) + "(?:$|[^a-z0-9])",
      "i",
    ).test(normal(text)),
  );
}
const BULLET = /^[•●▪◦‣∙*\-–]\s+/;
const HEADING =
  /^(?:(?:professional |work |technical )?(?:summary|profile|experience|employment|work history|education|skills|projects|certifications?|achievements|awards|languages|interests|tools(?: and platforms)?)|[A-Z][A-Z &/]{5,40}):?$/i;
const isHeading = (line) =>
  HEADING.test(line) && (line === line.toUpperCase() || line.split(/\s+/).length <= 3);
const DATED =
  /\b(?:19|20)\d{2}\s*(?:-|–|—|to)\s*(?:(?:[A-Z][a-z]{2,8}\.?\s+)?(?:19|20)\d{2}|present|current|now)\b/i;
// PDF text arrives one visual line at a time. Put a wrapped bullet back together,
// and stop early when unsure: a short bullet is better than one that swallows a job title.
export function readBullets(lines) {
  const widest = Math.max(0, ...lines.map((x) => x.length));
  const bullets = [];
  let open = false,
    last = "";
  for (const raw of lines) {
    const line = raw.replace(/\s+/g, " ").trim();
    if (BULLET.test(line)) {
      bullets.push(line);
      open = true;
    } else if (open) {
      const finished = /[.!?]$/.test(last) && !/^[a-z]/.test(line);
      const wrapped =
        /^[a-z0-9(₹$€£%&]/.test(line) ||
        /(?:[,;:&/(–-]|\b(?:and|or|of|for|with|to|the|a|an|in|on|by|from|using|via|across))$/i.test(last) ||
        last.length >= widest * 0.8;
      if (finished || isHeading(line) || DATED.test(line) || !wrapped) open = false;
      else bullets[bullets.length - 1] += " " + line;
    }
    last = line;
  }
  return bullets;
}
// A number that shows scale or a result. Years, dates and versions do not count.
const NUMBER = "\\d[\\d,]*(?:\\.\\d+)?";
const UNITS =
  "users|customers|clients|employees|people|members|managers|engineers|teams|functions|projects|products|features|cases|applications|transactions|orders|leads|tickets|requests|policies|stores|cities|countries|seconds|minutes|mins|hours|hrs|days|weeks|months|revenue|sales|downloads|installs|sessions";
const MEASURED = new RegExp(
  "(?:₹|\\brs\\.?|\\binr|\\$|€|£)\\s?\\d" +
    "|(?<![\\w.])" + NUMBER + "\\s*(?:%|percent\\b|percentage points?\\b|x\\b|k\\b|lakhs?\\b|crores?\\b|cr\\b|million\\b|billion\\b|mn\\b|bn\\b)" +
    "|(?<![\\w.])" + NUMBER + "\\+" +
    "|(?<![\\w.])" + NUMBER + "(?:\\s*(?:-|–|to)\\s*" + NUMBER + ")?\\s+(?:(?!(?:for|with|to|in|using|by|from|on|at)\\b)[\\w&-]+\\s+){0,4}?(?:" + UNITS + ")\\b",
  "i",
);
export function hasMeasure(text) {
  // Remove years first so "2024 projects" and "Aug 2025 customers" cannot count.
  return MEASURED.test(text.replace(/\b(?:19|20)\d{2}\b(?!\s*(?:\+|%))/g, "year"));
}
export function analyze(resume, job) {
  const lines = resume
      .split(/\r?\n/)
      .map((x) => x.trim())
      .filter(Boolean),
    words = resume.trim().split(/\s+/).length;
  const terms = SKILLS.filter((t) => containsTerm(job, t));
  const matches = terms.map((term) => ({
    term,
    found: containsTerm(resume, term),
    evidence: lines.find((line) => containsTerm(line, term)) || "",
  }));
  const checks = [
    {
      title: "Experience section",
      ok: /\b(experience|employment|work history)\b/i.test(resume),
      detail: "A clear heading helps readers find your work history.",
    },
    {
      title: "Skills section",
      ok: /\b(skills|technologies|technical expertise)\b/i.test(resume),
      detail: "Keep relevant tools and skills together under a clear heading.",
    },
    {
      title: "Education section",
      ok: /\b(education|qualification|b\.?tech|bachelor|master|degree)\b/i.test(
        resume,
      ),
      detail: "Include your qualifications in a clearly labelled section.",
    },
    {
      title: "Email address",
      ok: /[\w.+-]+@[\w.-]+\.[a-z]{2,}/i.test(resume),
      detail: "Use a working email address that a recruiter can contact.",
    },
    {
      title: "Professional profile",
      ok: /(linkedin\.com|github\.com|portfolio|https?:\/\/)/i.test(resume),
      detail: "Include a relevant LinkedIn, GitHub, or portfolio link.",
    },
    {
      title: "Readable length",
      ok: words >= 150 && words <= 1000,
      detail: `${words} words extracted. This check uses a 150–1,000 word range; it does not measure page layout.`,
    },
  ];
  const bullets = readBullets(lines);
  const quantified = bullets.filter(hasMeasure);
  const vague = bullets.filter((x) =>
    /^(?:[•●▪◦‣∙*\-–]\s*)?(worked on|worked with|helped|responsible for|involved in|assisted)/i.test(
      x,
    ),
  );
  const action = bullets.filter((x) =>
    /^(?:[•●▪◦‣∙*\-–]\s*)?(led|built|owned|launched|developed|designed|improved|reduced|increased|managed|delivered|created|implemented|automated|analysed|analyzed|coordinated|used)/i.test(
      x,
    ),
  );
  const parts = [
    {
      label: "Job keywords",
      value: terms.length
        ? Math.round(
            (40 * matches.filter((x) => x.found).length) / terms.length,
          )
        : 0,
      max: 40,
    },
    {
      label: "Experience evidence",
      value: bullets.length
        ? Math.min(
            30,
            10 + Math.round((20 * quantified.length) / bullets.length),
          )
        : 0,
      max: 30,
    },
    {
      label: "Structure & contact",
      value: Math.round(
        (20 * checks.filter((x) => x.ok).length) / checks.length,
      ),
      max: 20,
    },
    {
      label: "Clear writing",
      value: bullets.length
        ? Math.round((10 * action.length) / bullets.length)
        : 0,
      max: 10,
    },
  ];
  const suggestions = [];
  if (vague[0]) {
    const before = vague[0].replace(BULLET, "");
    suggestions.push({
      id: "ownership",
      category: "Clarity",
      title: "Make your contribution specific.",
      detail:
        "This line describes involvement. Explain the part you personally owned.",
      before,
      after: "[Describe your own action] on [project or service] using [relevant tools], resulting in [verified outcome].",
      why: "A specific responsibility is easier to assess than a broad description of involvement.",
      note: "Edit the wording to describe your own responsibility. Do not add work you did not do.",
    });
  }
  const unmeasured =
    bullets.find((x) => !quantified.includes(x) && !vague.includes(x)) ||
    null;
  if (unmeasured) {
    const before = unmeasured.replace(BULLET, "");
    suggestions.push({
      id: "impact",
      category: "Experience",
      title: "Explain what changed.",
      detail:
        "This bullet has no measured scale or result. A verified result or a concrete customer outcome can add useful detail.",
      before,
      after: before + " Result: [add a verified outcome].",
      why: "The outcome gives the reader evidence of your contribution. Metrics are useful only when you can support them.",
      note: "Replace the bracketed text with a real result in your original document. Leave the original wording if you cannot support an outcome.",
    });
  }
  return {
    score: parts.reduce((n, p) => n + p.value, 0),
    parts,
    matches,
    checks,
    suggestions,
    words,
    bulletCount: bullets.length,
    quantified: quantified.length,
    coverageAvailable: terms.length > 0,
  };
}
export function reviewAnalysis(r) {
  return analyze(r.resume, r.job);
}

export function compareReviews(previous, revised) {
  const before = analyze(previous.resume, previous.job), after = analyze(revised.resume, previous.job);
  const added = [], lost = [], writing = [];
  for (const check of after.checks) {
    const old = before.checks.find(c => c.title === check.title);
    if (old.ok !== check.ok) (check.ok ? added : lost).push(check.title);
  }
  for (const match of after.matches) {
    const old = before.matches.find(m => m.term === match.term);
    if (old.found !== match.found) (match.found ? added : lost).push(match.term);
  }
  const resumeSignals = after.checks.slice(0, 3).filter(c => c.ok).length;
  const reviewUpload = resumeSignals < 2 && before.checks.slice(0, 3).filter(c => c.ok).length >= 2;
  if (!reviewUpload && after.bulletCount >= before.bulletCount) {
    for (const suggestion of before.suggestions) if (!after.suggestions.some(s => s.id === suggestion.id)) writing.push(suggestion.title);
  }
  const changes = [...added.map(x => "Now detected: " + x), ...lost.map(x => "No longer detected: " + x)];
  if (before.quantified !== after.quantified) changes.push("Bullets with numeric outcomes: " + before.quantified + " → " + after.quantified);
  changes.push(...writing.map(x => "No longer flagged: " + x));
  return { before: before.score, after: after.score, added, lost, writing, reviewUpload, beforeAnalysis: before, afterAnalysis: after, changes };
}
