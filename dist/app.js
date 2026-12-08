import { basePath } from "./paths.js";
import { SAMPLE_RESUME, SAMPLE_JOB, SAMPLE_REVISED } from "./data.js";
import { esc, icon, ring, pill, button } from "./ui.js";
import {
  home,
  pricing,
  blog,
  shell,
  postCards,
  PAGE_META,
} from "./marketing.js";
import { strategy } from "./strategy.js";
import { POSTS } from "./market.js";
import { readReports, saveReport, clearReports, scoreOf } from "./store.js";
import { analyze, reviewAnalysis, compareReviews } from "./analysis.js";
import { extractText } from "./files.js";

const app = document.querySelector("#app"),
  modal = document.querySelector("#modal");
let current = null,
  activeTab = "overview",
  inputMode = "upload",
  file = null,
  fileError = "",
  reading = false,
  busy = false,
  draft = { title: "", resume: "", job: "" },
  revisionSource = null,
  toastTimer;
const dateLabel = (d) =>
  new Intl.DateTimeFormat("en-IN", { month: "short", day: "numeric" }).format(
    new Date(d),
  );
function toast(text) {
  const el = document.querySelector("#toast");
  el.textContent = text;
  el.classList.add("visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("visible"), 3200);
}
function go(path) {
  if (location.pathname !== basePath) location.href = basePath + path;
  else if (location.hash === path) render();
  else location.hash = path;
}
function workspace() {
  const reports = readReports();
  return shell(
    `<section class="container workspace-page"><div class="section-heading"><div><span class="eyebrow">YOUR WORKSPACE</span><h1>Your next move starts here.</h1><p>One role at a time. One clearer application.</p></div>${button("New review", "new", "primary", "plus")}</div>${reports.length ? `<div class="review-grid">${reports.map((r) => `<a class="review-card" href="/#/review/${esc(r.id)}"><div class="card-top"><span class="file-tile">${icon("file")}</span>${pill(r.example ? "Example review" : "Resume review", "neutral")}</div><h3>${esc(r.title)}</h3><p>${esc(r.filename)}</p><div class="review-card-bottom"><span>${dateLabel(r.created)} · ${r.previous ? "Revised resume" : "Original resume"}</span><strong>${scoreOf(r)}<span>/100</span>${icon("arrow")}</strong></div></a>`).join("")}<button class="new-card" data-action="new">${icon("plus")} Start another review</button></div>` : `<div class="empty-workspace"><div class="empty-illustration">${icon("file")}</div><div><h3>Your reviews will live here.</h3><p>Add your resume and the role you want to apply for.</p></div>${button("Review my resume", "new", "secondary", "arrow")}</div>`}<p class="workspace-note">Saved on this browser. Your resume is never sent to a server.</p></section>`,
    "workspace",
  );
}
function newReview() {
  return shell(
    `<div class="container narrow-flow"><a class="back-link" href="/#/workspace">${icon("back")} Workspace</a><div class="flow-heading"><span class="eyebrow">NEW REVIEW</span><h1>Let’s look at your next role.</h1><p>${revisionSource ? "Upload your revised resume. The job description is kept for comparison." : "Upload your resume and add the role. Review suggestions, edit your original document, then re-upload."}</p></div>${draft.resume === SAMPLE_RESUME || revisionSource?.example ? demoBanner(revisionSource ? 3 : 1) : ""}<div class="input-layout"><form id="review-form" class="input-card" novalidate><div class="input-section"><div class="numbered-heading"><span>1</span><div><h2>Your resume</h2><p>Upload a file or paste the text you want to review.</p></div></div><div class="segmented" role="tablist" aria-label="Resume input"><button type="button" role="tab" aria-selected="${inputMode === "upload"}" data-action="input-upload" class="${inputMode === "upload" ? "selected" : ""}">${icon("upload")} Upload file</button><button type="button" role="tab" aria-selected="${inputMode === "paste"}" data-action="input-paste" class="${inputMode === "paste" ? "selected" : ""}">${icon("edit")} Paste text</button></div>${inputMode === "upload" ? `<label class="dropzone ${file ? "has-file" : ""}" id="dropzone"><input id="resume-file" type="file" accept=".pdf,.docx,.txt" aria-label="Choose your resume" ${reading ? "disabled" : ""}/><span class="upload-symbol">${icon(file ? "file" : "upload")}</span><strong>${reading ? "Reading your resume…" : file ? esc(file.name) : "Drop your resume here"}</strong><span>${file ? "Click to choose another file" : "or click to choose a file"}</span><small>PDF, DOCX, or TXT · Up to 10 MB</small></label><p class="form-error" role="alert">${esc(fileError)}</p>` : ""}${inputMode === "paste" || draft.resume ? `<label class="field-label" for="resume-text">${inputMode === "upload" ? "Check the extracted text" : "Resume text"}</label><textarea id="resume-text" name="resume" rows="10" maxlength="60000" placeholder="Paste your resume here…">${esc(draft.resume)}</textarea>${inputMode === "upload" ? '<p class="input-hint">Check the reading order and make any corrections before continuing.</p>' : ""}` : ""}<div class="sample-inline"><span>${revisionSource?.example ? "Continue the example" : "Need an example?"}</span><button type="button" class="text-link" data-action="${revisionSource?.example ? "fill-revised-example" : "fill-example"}">${revisionSource?.example ? "Use the revised example resume" : "Use an example resume and role"} ${icon("arrow")}</button></div></div><div class="input-section"><div class="numbered-heading"><span>2</span><div><h2>The role you have in mind</h2><p>Use the full responsibilities and requirements.</p></div></div><label class="field-label" for="review-title">Role or company <span>Optional</span></label><input id="review-title" name="title" type="text" maxlength="100" placeholder="e.g. Product Manager · Bengaluru" value="${esc(draft.title)}"/><label class="field-label" for="job-text">Job description</label><textarea id="job-text" name="job" ${revisionSource ? "readonly" : ""} rows="8" maxlength="40000" placeholder="Paste the job description…">${esc(draft.job)}</textarea></div><div class="form-bottom"><p id="form-error" class="form-error" role="alert"></p>${button("Review my resume", "submit", "primary", "arrow", `type="submit" ${reading ? "disabled" : ""}`)}<p class="input-hint">Your file is read on your device. You make changes in your original document.</p></div></form><aside class="flow-aside"><div class="aside-icon">${icon("file")}</div><h3>Your experience.<br>The role’s requirements.</h3><p>See which keywords are mentioned, check the basics, and choose the edits that make your work clearer.</p><hr/><div class="aside-row">${icon("shield")}<div><strong>Only on your device</strong><p>Your resume and job description stay in this browser.</p></div></div><div class="aside-row">${icon("info")}<div><strong>A clear starting point</strong><p>The score uses text-based checks. It does not predict an interview or reproduce an employer’s ATS.</p></div></div></aside></div></div>`,
    "workspace",
  );
}
function report() {
  if (!current) return notFound();
  const a = reviewAnalysis(current),
    remaining = current.analysis.suggestions.filter(s => !current.dismissed.includes(s.id)).length;
  return shell(
    `<div class="container report-page"><div class="report-top"><a class="back-link" href="/#/workspace">${icon("back")} Workspace</a><div>${button("Export report", "export", "secondary", "download")}${button("New review", "new", "text", "plus")}</div></div><div class="report-heading"><div><div class="eyebrow">RESUME REVIEW / ${dateLabel(current.created).toUpperCase()}</div><h1>${esc(current.title)}</h1><p>${esc(current.filename)}</p></div>${pill(current.example ? "Example review" : "Text review", "neutral")}</div>${current.example ? demoBanner(current.previous ? 3 : 2) : ""}<div class="report-notice">${icon("info")}<span>Based on extracted text and a keyword dictionary. A guide for your next edit, not a prediction of an employer’s decision.</span><button class="text-link" data-action="method">How scoring works</button></div><div class="report-layout"><aside class="score-panel"><span class="eyebrow">RESUME REVIEW SCORE</span>${ring(a.score)}<h2>${a.score >= 75 ? "A strong foundation." : a.score >= 50 ? "A useful starting point." : "Room to make it clearer."}</h2><p>${a.coverageAvailable ? "Check the evidence, then decide which details to strengthen." : "No supported job keywords were detected. Keyword alignment is unavailable and contributes zero points."}</p><div class="score-breakdown">${a.parts.map((p) => `<div><span>${p.label}</span><strong>${p.value}<small>/${p.max}</small></strong><div class="mini-bar"><i style="width:${(p.value / p.max) * 100}%"></i></div></div>`).join("")}</div><button class="text-link" data-action="method">Understand your score ${icon("arrow")}</button><div class="score-footnote">Text checks · No hiring prediction</div></aside><div class="report-content"><div class="report-tabs" role="tablist" aria-label="Report sections">${[
      ["overview", "Your next edits"],
      ["match", "Job match"],
      ["format", "Resume check"],
    ]
      .map(
        ([id, label]) =>
          `<button role="tab" aria-selected="${activeTab === id}" class="${activeTab === id ? "selected" : ""}" data-action="tab-${id}">${label}${id === "overview" ? `<span>${remaining}</span>` : ""}</button>`,
      )
      .join(
        "",
      )}</div>${activeTab === "overview" ? overview() : activeTab === "match" ? match(a) : format(a)}<section class="next-step-card"><div class="next-step-icon">${icon("compare")}</div><div><h3>Ready to check your changes?</h3><p>Edit your original document, then upload a revision against the same role.</p></div>${button(current.example && !current.previous ? "Try the example revision" : "Upload revised resume", "revise", "secondary", "upload")}${current.previous ? button("Compare versions", "compare", "text", "arrow") : ""}</section></div></div></div>`,
    "workspace",
  );
}
function overview() {
  const suggestions = current.analysis.suggestions;
  return `<div class="tab-intro"><span class="eyebrow">PRIORITY SUGGESTIONS</span><h2>Start with these changes.</h2><p>Edit your original document yourself. Adapt examples using facts you can support. Your uploaded file is never changed.</p></div><div class="suggestions">${suggestions.map((s,i) => `<article class="suggestion-card"><div class="suggestion-head"><span class="suggestion-index">${i+1}</span><span class="category">${esc(s.category)}</span></div><h3>${esc(s.title)}</h3><p>${esc(s.detail)}</p>${current.dismissed.includes(s.id) ? `<button class="text-link" data-action="restore-${s.id}">Show suggestion</button>` : `<div class="before-after"><div><span class="mini-label">RESUME EVIDENCE</span><p>${esc(s.before)}</p></div><div><span class="mini-label">EXAMPLE TO ADAPT</span><p>${esc(s.after)}</p></div></div><p>${esc(s.why)}</p><p class="suggestion-note">${esc(s.note)}</p><div class="suggestion-actions">${button("Copy example", "copy-"+s.id, "secondary", "file")}<button class="skip-button" data-action="dismiss-${s.id}">Skip</button></div>`}</article>`).join("")}</div><div class="soft-note"><p>Review missing keywords under Job match and section checks under Resume check. Add skills only if true. Copying suggestions does not change your score. Upload your revised document to check changes.</p></div>`;
}
function match(a) {
  return `<div class="tab-intro"><span class="eyebrow">THE ROLE, SIDE BY SIDE</span><h2>Make the connection clear.</h2><p>Matching terms is a starting point. It does not assess depth, experience level, or suitability.</p></div><div class="match-summary"><strong>${a.matches.filter((m) => m.found).length}<span>of ${a.matches.length} supported job keywords mentioned</span></strong><p>${a.coverageAvailable ? "Exact terms and a small set of spelling variants are checked." : "No supported keywords found in this job description. Other requirements may still be important."}</p></div><div class="check-list">${a.matches.map((m) => `<article><span class="status-symbol ${m.found ? "found" : "gap"}">${icon(m.found ? "check" : "info")}</span><div><h3>${esc(m.term)}</h3><p>${m.found ? esc(m.evidence) : "Not found in the resume text. Add relevant evidence only if accurate."}</p></div>${pill(m.found ? "Mentioned" : "Not shown", m.found ? "green" : "neutral")}</article>`).join("")}</div><details class="job-details"><summary>Read the job description ${icon("chevron")}</summary><pre>${esc(current.job)}</pre></details>`;
}
function format(a) {
  return `<div class="tab-intro"><span class="eyebrow">THE BASICS, COVERED</span><h2>Easy to read. Easy to follow.</h2><p>${a.words} words · ${a.bulletCount} bullet points detected · ${a.quantified} with a recognised numeric outcome.</p></div><div class="check-list">${a.checks.map((c) => `<article><span class="status-symbol ${c.ok ? "found" : "partial"}">${icon(c.ok ? "check" : "info")}</span><div><h3>${c.title}</h3><p>${esc(c.detail)}</p></div>${pill(c.ok ? "Found" : "Review", c.ok ? "green" : "neutral")}</article>`).join("")}</div><div class="soft-note">${icon("info")}<p>These checks use the extracted text. They do not inspect visual layout, font size, tables, or an employer’s ATS parser.</p></div>${button("Read extracted resume", "view-resume", "secondary", "file")}`;
}
function comparison() {
  if (!current) return notFound();
  if (!current.previous) return shell(`<section class="container narrow-flow"><h1>Upload a revision to compare.</h1>${button("Upload revised resume", "revise", "primary", "upload")}</section>`, "workspace");
  const previous = current.previous, d = compareReviews(previous, current), gain = d.after-d.before;
  const group = (title, items, tone, empty) => `<article class="change-card ${tone}"><div class="change-card-heading"><h3>${title}</h3><span>${items.length}</span></div>${items.length ? '<ul>'+items.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul>' : '<p>'+empty+'</p>'}</article>`;
  return shell(`<div class="container compare-page"><div class="comparison-top"><a class="back-link" href="/#/review/${esc(current.id)}">${icon("back")} Back to review</a>${button("Upload another revision", "revise", "secondary", "upload")}</div><div class="comparison-heading"><div><span class="eyebrow">VERSION COMPARISON</span><h1>Your changes, side by side.</h1><p>See what improved, what is missing, and where to look next.</p></div>${pill(current.example ? "Fictional example" : "Same role · Same checks", "neutral")}</div>${current.example ? demoBanner(4) : ""}${d.reviewUpload ? '<section class="upload-warning"><h2>Check the revised file</h2><p>Several resume sections are missing. This may be a different document or an extraction problem. Upload the intended resume before interpreting these results. Missing writing flags do not mean the writing improved.</p></section>' : ""}<section class="revision-summary" aria-label="Review score comparison"><div><span class="mini-label">PREVIOUS</span><strong>${d.before}<small>/100</small></strong><span>${esc(previous.filename)}</span></div><span class="revision-arrow" aria-hidden="true">${icon("arrow")}</span><div><span class="mini-label">REVISED</span><strong>${d.after}<small>/100</small></strong><span>${esc(current.filename)}</span></div><div class="revision-delta ${gain < 0 ? "negative" : ""}"><strong>${gain > 0 ? "+" : ""}${gain}</strong><span>review score points</span><p>Text checks only. No hiring prediction.</p></div></section><section class="comparison-changes"><div class="comparison-section-heading"><div><span class="eyebrow">WHAT CHANGED</span><h2>A clearer picture of your revision.</h2></div><p>Numeric outcomes: ${d.beforeAnalysis.quantified} → ${d.afterAnalysis.quantified} bullets</p></div><div class="change-grid">${group("Newly detected",d.added,"positive","No new keywords or sections detected.")}${group("Missing in revision",d.lost,"caution","Previously detected keywords and sections are retained.")}${group("Writing flags cleared",d.writing,"neutral",d.reviewUpload ? "Not assessed until you check the uploaded file." : "No writing flags cleared by these checks.")}</div></section><section class="comparison-documents"><div class="comparison-section-heading"><div><span class="eyebrow">READ BOTH VERSIONS</span><h2>The wording behind the numbers.</h2></div><p><span class="legend-swatch"></span> Changed lines are highlighted</p></div><div class="compare-columns">${[[previous,current,false],[current,previous,true]].map(([r,other,revised])=>`<article class="document-view"><div class="document-toolbar"><div><span class="mini-label">${revised ? "REVISED RESUME" : "PREVIOUS RESUME"}</span><strong>${esc(r.filename)}</strong></div>${pill(revised ? "After" : "Before","neutral")}</div><div class="comparison-resume">${resumePreview(r.resume,other.resume,revised)}</div></article>`).join("")}</div></section><div class="comparison-bottom"><p>Keep only accurate details. Review the final layout in your original document.</p>${button("Back to suggestions", "back-review", "secondary", "arrow")}</div></div>`, "workspace");
}
function notFound() {
  return shell(
    `<div class="container missing"><h1>This review isn’t here.</h1><p>Reviews are saved in the browser where they were created.</p><a class="button primary" href="/#/workspace">Back to workspace ${icon("arrow")}</a></div>`,
  );
}
function render() {
  if (busy) return;
  if (location.hash === "#/demo") { example(); return; }
  const hash = location.hash,
    path = "/" + location.pathname.slice(basePath.length);
  if (hash.startsWith("#/review/") || hash.startsWith("#/compare/"))
    current = readReports().find((r) => r.id === hash.split("/")[2]) || null;
  const page = path.startsWith("/strategy")
    ? "strategy"
    : path.startsWith("/pricing")
    ? "pricing"
    : path.startsWith("/blog")
      ? "blog"
      : "home";
  app.innerHTML =
    hash === "#/new"
      ? newReview()
      : hash === "#/workspace"
        ? workspace()
        : hash.startsWith("#/review/")
          ? report()
          : hash.startsWith("#/compare/")
            ? comparison()
            : page === "strategy"
              ? strategy()
              : page === "pricing"
              ? pricing()
              : page === "blog"
                ? blog()
                : home();
  document.title =
    hash === "#/new"
      ? "New resume review — ATS Resume Check"
      : hash === "#/workspace"
        ? "Your workspace — ATS Resume Check"
        : current && hash.startsWith("#/review/")
          ? current.title + " — ATS Resume Check"
          : hash.startsWith("#/compare/")
            ? "Compare versions — ATS Resume Check"
            : PAGE_META[page].title;
  const robots = document.querySelector('meta[name="robots"]');
  if (robots)
    robots.content = hash.startsWith("#/")
      ? "noindex, nofollow"
      : page === "strategy" ? "noindex, follow"
      : "index, follow";
  wireDrop();
}
function rememberDraft() {
  const t = document.querySelector("#review-title"),
    j = document.querySelector("#job-text"),
    r = document.querySelector("#resume-text");
  if (t) draft.title = t.value;
  if (j) draft.job = j.value;
  if (r) draft.resume = r.value;
}
function persist() {
  if (!saveReport(current))
    toast(
      "Browser storage is full or unavailable. Export a copy before leaving.",
    );
}
function createReview(example = false) {
  const resume = draft.resume.trim(),
    job = revisionSource ? revisionSource.job : draft.job.trim();
  current = {
    id: crypto.randomUUID(),
    title: draft.title.trim() || "Resume review",
    filename: file?.name || "Pasted resume",
    created: Date.now(),
    resume,
    job,
    analysis: analyze(resume, job),
    applied: [],
    edits: {},
    dismissed: [],
    example: example || Boolean(revisionSource?.example),
    previous: revisionSource ? { resume: revisionSource.resume, job: revisionSource.job, filename: revisionSource.filename } : null,
  };
  revisionSource = null;
  persist();
  activeTab = "overview";
  go("#/review/" + current.id);
}
function demoBanner(stage) {
  return `<section class="demo-banner" aria-label="Example journey"><div><span class="eyebrow">GUIDED EXAMPLE · FICTIONAL DATA</span><h2>Try the whole journey.</h2><p>Follow Aarya’s application to Meridian. All names and results are made up.</p></div><ol class="journey-steps">${["Resume & role", "Suggestions", "Revised resume", "Comparison"].map((label,i)=>`<li class="${stage===i+1 ? "active" : ""}" ${stage===i+1 ? 'aria-current="step"' : ""}><span>${i+1}</span>${label}</li>`).join("")}</ol><div class="demo-downloads"><span>Example files</span><button data-action="download-demo-original">Original resume ↓</button><button data-action="download-demo-job">Job description ↓</button><button data-action="download-demo-revised">Revised resume ↓</button></div></section>`;
}
function example() {
  readSequence++; reading = false; revisionSource = null;
  draft = { title: "Product Manager · Meridian", resume: SAMPLE_RESUME, job: SAMPLE_JOB };
  file = { name: "Aarya-Sharma-original.txt" }; fileError = ""; inputMode = "paste";
  go("#/new");
}
function resumePreview(text, other, revised) {
  const otherLines = new Set(other.split(/\r?\n/).map(x => x.trim()));
  return text.split(/\r?\n/).map((line,i) => {
    if (!line.trim()) return "";
    const changed = !otherLines.has(line.trim());
    const cls = changed ? (revised ? "line-added" : "line-previous") : "";
    if (i === 0) return `<h3>${esc(line)}</h3>`;
    if (/^(summary|experience|skills|education|projects|certifications)$/i.test(line.trim())) return `<h4>${esc(line)}</h4>`;
    return `<p class="${cls}">${changed ? '<span class="line-marker">'+(revised ? "Revised" : "Previous")+'</span>' : ""}${esc(line)}</p>`;
  }).join("");
}
function openModal(title, body, extra = "") {
  modal.innerHTML = `<div class="modal-heading"><h2 id="modal-title">${title}</h2><button class="icon-button" data-action="close-modal" aria-label="Close dialog">${icon("close")}</button></div><div class="modal-body">${body}</div>${extra}`;
  modal.showModal();
}
function download(name, text) {
  const url = URL.createObjectURL(
      new Blob([text], { type: "text/plain;charset=utf-8" }),
    ),
    a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Your download is ready.");
}
function reportText() {
 return "RESUME REVIEW SCORE: " + scoreOf(current) + "/100\nText checks, not a hiring prediction. Edit your original document, then upload a revision.\n\n" + current.analysis.suggestions.map(s => s.title + "\nEvidence: " + s.before + "\nExample to adapt: " + s.after + "\nWhy: " + s.why + "\n" + s.note).join("\n\n");
}
document.addEventListener("click", (e) => {
  const target = e.target.closest("[data-action]");
  if (!target) return;
  const action = target.dataset.action;
  if (action === "new") {
    readSequence++;
    revisionSource = null;
    draft = { title: "", resume: "", job: "" };
    file = null;
    fileError = "";
    reading = false;
    inputMode = "upload";
    go("#/new");
  } else if (action === "revise") {
    revisionSource = current;
    readSequence++;
    reading = false;
    draft = { title: current.title, resume: "", job: current.job };
    file = null; fileError = ""; inputMode = "upload";
    go("#/new");
  } else if (action === "example") { revisionSource = null; example(); }
  else if (action === "close-modal") modal.close();
  else if (action === "method")
    openModal(
      "A score you can understand.",
      `<p>ATS Resume Check compares the text in your resume with the job description using a fixed dictionary of technical and professional terms.</p><h3>Job keywords · 40 points</h3><p>The share of supported job keywords also mentioned in your resume. This checks terms and spelling variants, not how deeply you know a skill. If no supported terms are found, this part is unavailable and contributes zero points.</p><h3>Experience evidence · 30 points</h3><p>Ten points for having bullet points, plus up to twenty for the share with a recognised numeric outcome.</p><h3>Structure and contact · 20 points</h3><p>Six checks: experience, skills, education, email, professional link, and a 150–1,000 word range.</p><h3>Clear writing · 10 points</h3><p>The share of bullets beginning with a recognised action verb. Only submitted resume text is scored. Upload your revised document to run the checks again.</p><p>This is writing guidance. It does not reproduce an employer’s ATS, judge your qualifications, or predict an interview.</p>`,
    );
  else if (action === "privacy")
    openModal(
      "Your resume stays with you.",
      `<p>PDF, Word, and text files are read locally. Your extracted resume, job description, and review suggestions are saved in this browser when you create a review. They are not sent to a server.</p><p>Only the most recent twelve reviews are kept. Anyone using this browser profile may be able to view them. Export what you need and clear the workspace when you’re done.</p><p>No AI, analytics, payment service, or account sign-in is connected.</p>`,
      `<div class="modal-actions">${button("Clear saved reviews", "clear-confirm", "danger", "")}${button("Done", "close-modal", "secondary", "")}</div>`,
    );
  else if (action === "clear-confirm")
    openModal(
      "Clear saved reviews?",
      `<p>This removes the resumes, job descriptions, and review suggestions saved by ATS Resume Check in this browser. Export anything you want to keep first.</p>`,
      `<div class="modal-actions">${button("Cancel", "close-modal", "secondary", "")}${button("Clear reviews", "clear", "danger", "")}</div>`,
    );
  else if (action === "clear") {
    if (clearReports()) {
      modal.close();
      current = null;
      go("#/workspace");
      toast("Workspace cleared.");
    } else toast("Could not access browser storage.");
  } else if (action === "plan-pack" || action === "plan-expert")
    openModal(
      action === "plan-pack"
        ? "A pack for your next move."
        : "A second pair of eyes.",
      `<p>${action === "plan-pack" ? "The ₹499 pack is planned for ten role-specific reviews." : "The ₹1,499 expert review is planned as a written review by a human, with one follow-up."}</p><p>This service is not open for purchase yet. No payment details are collected. You can use the free resume check now.</p>`,
      `<div class="modal-actions">${button("Continue with free check", "plan-free", "primary", "arrow")}</div>`,
    );
  else if (action === "plan-free") {
    modal.close();
    go("#/new");
  } else if (action === "blog-filter") {
    const category = target.dataset.filter;
    document.querySelectorAll('[data-action="blog-filter"]').forEach((b) => {
      b.classList.toggle("selected", b === target);
      b.setAttribute("aria-pressed", String(b === target));
    });
    document.querySelector("#blog-grid").innerHTML = postCards(
      category === "All topics"
        ? POSTS
        : POSTS.filter((p) => p.category === category),
    );
  } else if (action.startsWith("input-")) {
    rememberDraft();
    inputMode = action === "input-paste" ? "paste" : "upload";
    render();
  } else if (action.startsWith("download-demo-")) {
    const kind = action.slice(14);
    download(kind === "job" ? "Meridian-job-description.txt" : "Aarya-Sharma-"+kind+".txt", kind === "job" ? SAMPLE_JOB : kind === "revised" ? SAMPLE_REVISED : SAMPLE_RESUME);
  } else if (action === "fill-revised-example" && revisionSource?.example) {
    readSequence++; reading = false;
    draft.resume = SAMPLE_REVISED;
    file = { name: "Aarya-Sharma-revised.txt" }; fileError = ""; inputMode = "paste";
    render(); toast("Revised example loaded. Review it, then submit to compare.");
  } else if (action === "fill-example") {
    readSequence++;
    reading = false;
    draft = {
      title: "Product Manager · Bengaluru",
      resume: SAMPLE_RESUME.replaceAll(
        "Alex Morgan",
        "Aarya Sharma",
      ).replaceAll("alex.morgan", "aarya.sharma"),
      job: SAMPLE_JOB,
    };
    file = null;
    fileError = "";
    inputMode = "paste";
    render();
    toast("Example resume and role added.");
  } else if (action.startsWith("tab-")) {
    activeTab = action.slice(4);
    render();
    document.querySelector(`[data-action="${action}"]`)?.focus();
  } else if (action === "compare") go("#/compare/" + current.id);
  else if (action === "export")
    download("ats-resume-check-report.txt", reportText());
  else if (action === "view-resume")
    openModal(
      "Extracted resume text",
      `<pre class="sample-pre">${esc(current.resume)}</pre>`,
    );
  else if (/^(copy|dismiss|restore)-/.test(action)) {
    const verb = action.split("-")[0], id = action.slice(verb.length+1);
    const suggestion = current?.analysis.suggestions.find(s => s.id === id);
    if (!suggestion) return;
    if (verb === "copy") {
      navigator.clipboard.writeText(suggestion.after).then(() => toast("Copied. Adapt this in your original document."), () => openModal("Copy this example", `<textarea readonly rows="5">${esc(suggestion.after)}</textarea>`));
      return;
    }
    current.dismissed = verb === "dismiss" ? [...new Set([...current.dismissed,id])] : current.dismissed.filter(x=>x!==id);
    persist(); render();
  }
});
document.addEventListener("input", (e) => {
  if (e.target.closest("#review-form")) rememberDraft();
});
document.addEventListener("submit", async (e) => {
  if (e.target.id !== "review-form") return;
  e.preventDefault();
  if (reading || busy) return;
  rememberDraft();
  const err = document.querySelector("#form-error");
  if (draft.resume.trim().length < 40) {
    err.textContent = "Add at least a few lines of your resume.";
    document.querySelector("#resume-text")?.focus();
    return;
  }
  if (draft.job.trim().length < 40) {
    err.textContent = "Add at least a few lines from the job description.";
    document.querySelector("#job-text").focus();
    return;
  }
  busy = true;
  app.innerHTML = shell(
    `<div class="loading-screen"><img src="/assets/mark.svg" width="48" height="48" alt=""/><h1>Finding your next edit.</h1><p role="status">Comparing the resume text and job description…</p><div class="loading-track"><i></i></div></div>`,
  );
  try {
    await new Promise((r) => setTimeout(r, 350));
    createReview(draft.resume === SAMPLE_RESUME && draft.job === SAMPLE_JOB);
  } finally {
    busy = false;
    render();
    window.scrollTo(0, 0);
  }
});
let readSequence = 0;
async function selectFile(f) {
  if (!f) return;
  if (!/\.(pdf|docx|txt)$/i.test(f.name)) {
    toast("Choose a PDF, DOCX, or TXT file.");
    return;
  }
  if (f.size > 10 * 1024 * 1024) {
    toast("Choose a file smaller than 10 MB.");
    return;
  }
  rememberDraft();
  const sequence = ++readSequence;
  file = f;
  draft.resume = "";
  fileError = "";
  reading = true;
  render();
  try {
    const text = (await extractText(f)).trim();
    if (sequence !== readSequence) return;
    if (text.length < 40)
      throw new Error(
        "Not enough text could be read. For scanned PDFs, paste the resume text instead.",
      );
    if (text.length > 60000)
      throw new Error(
        "This file has too much text. Please use a shorter resume.",
      );
    draft.resume = text;
  } catch (error) {
    if (sequence === readSequence)
      fileError =
        error.message ||
        "We could not read this file. Please paste the text instead.";
  } finally {
    if (sequence === readSequence) {
      reading = false;
      render();
    }
  }
}
function wireDrop() {
  const zone = document.querySelector("#dropzone");
  if (!zone) return;
  document
    .querySelector("#resume-file")
    .addEventListener("change", (e) => selectFile(e.target.files[0]));
  zone.addEventListener("dragover", (e) => {
    e.preventDefault();
    zone.classList.add("dragging");
  });
  zone.addEventListener("dragleave", () => zone.classList.remove("dragging"));
  zone.addEventListener("drop", (e) => {
    e.preventDefault();
    selectFile(e.dataTransfer.files[0]);
  });
}
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    const r = modal.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      modal.close();
  }
});
window.addEventListener("hashchange", () => {
  if (location.pathname.slice(basePath.length).startsWith("strategy") && !location.hash.startsWith("#/")) return;
  render();
  window.scrollTo(0, 0);
  document.querySelector("#main")?.focus({ preventScroll: true });
});
document.querySelector(".skip-link").addEventListener("click", (e) => {
  e.preventDefault();
  document.querySelector("#main")?.focus();
});
document.addEventListener("keydown", (e) => {
  const target = e.target.closest('[role="tab"]');
  if (!target || !["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key))
    return;
  e.preventDefault();
  const tabs = [...target.parentElement.querySelectorAll('[role="tab"]')],
    n = tabs.indexOf(target),
    i =
      e.key === "Home"
        ? 0
        : e.key === "End"
          ? tabs.length - 1
          : (n + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length,
    action = tabs[i].dataset.action;
  tabs[i].click();
  document.querySelector(`[data-action="${action}"]`)?.focus();
});
render();
