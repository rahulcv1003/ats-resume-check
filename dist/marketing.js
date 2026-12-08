import { localUrls } from "./paths.js";
import { logo, icon, button, pill } from "./ui.js";
import { POSTS, PLANS, AUDIENCE } from "./market.js";
import { BRAND } from "./brand.js";
export function header(active = "home") {
  return `<header class="site-header"><div class="header-inner">${logo()}<nav aria-label="Main navigation"><a href="/" ${active === "home" ? 'class="active"' : ""}>Overview</a><a href="/pricing/" ${active === "pricing" ? 'class="active"' : ""}>Pricing</a><a href="/blog/" ${active === "blog" ? 'class="active"' : ""}>Blog</a></nav><div class="header-right"><a href="/#/workspace" class="workspace-link">My workspace</a><a class="button primary nav-cta" href="/#/new">Check my resume ${icon("arrow")}</a></div></div></header>`;
}
export function footer() {
  return `<footer class="product-footer container"><div class="footer-brand">${logo()}<p>A clearer next step.<br>For the work you want to do next.</p></div><div><span>PRODUCT</span><a href="/#/new">Resume check</a><a href="/#/workspace">Your workspace</a><a href="/pricing/">Pricing</a></div><div><span>READ & LEARN</span><a href="/blog/">The career notebook</a><button data-action="method">How scoring works</button><button data-action="privacy">Privacy & storage</button></div><div class="footer-bottom"><span>© ${new Date().getFullYear()} ATS Resume Check</span><span>Made for careers in India.</span><span>English · INR ₹</span><a class="strategy-footer-link" href="/strategy/">Product strategy ↗</a></div></footer>`;
}
function articleArt(type) {
  return `<div class="article-art art-${type}" aria-hidden="true"><div class="editorial-sheet"><span class="art-kicker">THE CAREER NOTEBOOK</span>${type === "code" ? '<span class="code-glyph">{ }</span>' : type === "metrics" ? '<span class="art-value">The work.<br>The impact.</span>' : type === "timeline" ? '<div class="art-years"><span>2021</span><i></i><span>2026</span></div>' : type === "calendar" ? '<span class="calendar-label">YOUR NEXT<br><strong>MOVE.</strong></span>' : type === "data" ? '<div class="art-chart"><i></i><i></i><i></i><i></i><i></i></div>' : '<span class="art-value">Aarya<br>Sharma</span><div class="art-lines"><i></i><i></i><i></i></div>'}<span class="art-end">ATS RESUME CHECK / NOTES</span></div></div>`;
}
export function shell(content, active = "home") {
  return localUrls(`${header(active)}<main id="main" tabindex="-1">${content}</main>${footer()}`);
}
export function postCards(posts = POSTS.slice(0, 3)) {
  return posts
    .map(
      (p) =>
        `<article class="article-card" data-category="${p.category}">${articleArt(p.art)}<div class="article-body"><span class="eyebrow">${p.category}</span><h3>${p.title}</h3><p>${p.description}</p><div class="article-meta"><span>${p.time}</span><span>Coming soon</span></div></div></article>`,
    )
    .join("");
}
export function planCards() {
  return PLANS.map(
    (p, i) =>
      `<article class="plan-card ${i === 1 ? "featured" : ""}"><div class="plan-label"><h2>${p.name}</h2>${p.badge ? pill(p.badge, "neutral") : pill("Available now", "green")}</div><p class="plan-description">${p.description}</p><div class="price">${p.price}</div><p class="price-period">${p.period}</p><ul>${p.features.map((f) => `<li>${icon("check")}${f}</li>`).join("")}</ul>${p.href ? `<a class="button ${i === 1 ? "primary" : "secondary"}" href="${p.href}">${p.cta}${icon("arrow")}</a>` : button(p.cta, p.action, i === 1 ? "primary" : "secondary", "arrow")}</article>`,
  ).join("");
}
export function home() {
  return shell(
    `<section class="container home-hero"><div class="eyebrow"><span class="tiny-dot"></span>${AUDIENCE.toUpperCase()}</div><h1>Your next move.<br><span>Make it count.</span></h1><p class="hero-copy">You’ve done the work. Make it easy to see.<br>Get suggestions for the role you want. Edit your original document, then re-upload to compare.</p><div class="hero-actions"><a class="button primary" href="/#/new">Check my resume ${icon("arrow")}</a><button class="button text" data-action="example">Try the full example ${icon("arrow")}</button></div><p class="hero-footnote">Free to start. No account or card needed.</p><div class="hero-art" aria-hidden="true"><div class="art-orbit"></div><div class="paper"><div class="paper-label">PRODUCT / BENGALURU</div><div class="paper-name">Aarya Sharma</div><div class="paper-role">Product Manager · 5 years</div><div class="paper-rule"></div><div class="paper-heading">EXPERIENCE</div><div class="paper-lines"><i></i><i></i><i class="short"></i></div><div class="paper-heading">THE WORK. AND THE IMPACT.</div><div class="paper-highlight"><i></i><i></i></div><div class="paper-lines"><i></i><i class="short"></i></div><div class="paper-heading">SKILLS</div><div class="paper-lines"><i></i><i class="short"></i></div></div><div class="floating-score"><span class="check-badge">${icon("check")}</span><div><span class="mini-label">A CLEARER APPLICATION</span><strong>Your experience, in focus.</strong><span>See what to keep. Know what to change.</span></div></div><div class="floating-note">PRODUCT · DATA · SOFTWARE</div></div></section><section class="container audience-line"><span>Built for your next chapter.</span><p>For professionals with 3–8 years in Indian tech, from your first switch to your next step up.</p><span class="city-line">BENGALURU / HYDERABAD / PUNE / NCR</span></section><section class="container steps-strip" id="how-it-works"><div><span class="step-number">01</span><div><h3>Bring your resume</h3><p>Upload a file or paste your text.</p></div></div><div><span class="step-number">02</span><div><h3>Add the role</h3><p>Use the job description you’re applying to.</p></div></div><div><span class="step-number">03</span><div><h3>Review, edit, and re-upload</h3><p>Copy suggestions, edit your original document, then re-upload.</p></div></div></section><section class="container product-story"><div><span class="eyebrow">YOUR EXPERIENCE DESERVES CONTEXT</span><h2>More than a list<br>of tools and titles.</h2><p>Find the skills a role asks for. Check whether your experience makes them clear. Then give the important work the space it deserves.</p><a class="text-link" href="/#/new">Take a closer look ${icon("arrow")}</a></div><div class="story-example"><span class="mini-label">A SMALL CHANGE IN HOW YOU TELL IT</span><p class="old-line">Worked on customer onboarding.</p><div class="story-rule">${icon("arrow")}</div><p>[Describe your contribution] to onboarding, helping [verified customer outcome].</p><span class="story-caption">Example to adapt. Replace placeholders with facts you can support.</span></div></section><section class="container market-focus"><div><span class="eyebrow">ONE JOB SEARCH. DIFFERENT ROLES.</span><h2>A resume for the role.<br>Not every role.</h2></div><div><p>A product role at a growing startup asks for different evidence than a data role at a global team. Compare each job with your resume before you apply.</p><div class="role-tags"><span>Product management</span><span>Data & analytics</span><span>Software engineering</span></div></div></section><section class="container notebook-preview"><div class="section-heading"><div><span class="eyebrow">THE CAREER NOTEBOOK</span><h2>Useful reading for your next move.</h2></div><a href="/blog/" class="text-link">Visit the blog ${icon("arrow")}</a></div><div class="article-grid">${postCards()}</div></section><section class="container closing-cta"><div><span class="eyebrow">BEFORE YOU HIT APPLY</span><h2>Give your resume a second look.</h2><p>Start with one role. Make one clearer application.</p></div><a class="button primary" href="/#/new">Check my resume ${icon("arrow")}</a></section>`,
  );
}
export function pricing() {
  return shell(
    `<section class="container editorial-heading"><span class="eyebrow">PRICING</span><h1>For your job search.<br><span>Not another subscription.</span></h1><p>Start with a free resume check. Paid packs are planned for when you need a little more.</p></section><section class="container"><div class="plan-grid">${planCards()}</div><p class="pricing-note">Prices in Indian rupees. Paid services are not available for purchase yet. No payment details are collected.</p></section><section class="container pricing-faq"><div><span class="eyebrow">A FEW THINGS TO KNOW</span><h2>Simple from the start.</h2></div><div><details open><summary>What can I use for free? ${icon("plus")}</summary><p>Compare resume text with a job description, review keyword and structure checks, copy suggestions, edit your original document, upload a revision, and download your report. The current local workspace has no usage cap.</p></details><details><summary>Why a one-time pack? ${icon("plus")}</summary><p>A job search has a beginning and an end. The planned pack is designed around a set of applications, with no recurring charge.</p></details><details><summary>Does a higher score guarantee an interview? ${icon("plus")}</summary><p>No. The score summarises keyword overlap and basic writing checks. It does not reproduce an employer’s ATS, judge your suitability, or predict a hiring decision.</p></details><details><summary>Will I be charged today? ${icon("plus")}</summary><p>No. Only the free resume check is available. The paid plans describe the intended offering; checkout is not open.</p></details></div></section><section class="container closing-cta"><div><h2>Start with the role you want.</h2><p>Your first step is free.</p></div><a class="button primary" href="/#/new">Check my resume ${icon("arrow")}</a></section>`,
    "pricing",
  );
}
export function blog() {
  return shell(
    `<section class="container editorial-heading blog-heading"><span class="eyebrow">THE CAREER NOTEBOOK</span><h1>A little reading.<br><span>For your next chapter.</span></h1><p>Notes on resumes, changing jobs, and making your experience clear. Written with Indian tech careers in mind.</p></section><section class="container blog-section"><div class="blog-toolbar"><div class="filter-tabs" role="group" aria-label="Filter blog topics">${["All topics", "Resume basics", "Changing jobs", "Product careers", "Data careers", "Software careers"].map((c, i) => `<button data-action="blog-filter" data-filter="${c}" aria-pressed="${i === 0}" class="${i === 0 ? "selected" : ""}">${c}</button>`).join("")}</div><span>New articles on the way</span></div><div class="article-grid" id="blog-grid">${postCards(POSTS)}</div><div class="editorial-note">${icon("info")}<p>The notebook is taking shape. These are upcoming topics; full articles will appear here when they’re ready.</p></div></section><section class="container closing-cta"><div><h2>Put your next application first.</h2><p>Check your resume while you’re here.</p></div><a class="button primary" href="/#/new">Check my resume ${icon("arrow")}</a></section>`,
    "blog",
  );
}
export const PAGE_META = {
  strategy: { title: "Product Strategy | ATS Resume Check", description: "Working case study: the problem, target users, competitor research, SWOT, differentiation, MVP scope, pricing, and acquisition decisions behind ATS Resume Check." },
  home: {
    title: BRAND.homeTitle,
    description:
      "Check your resume against a job description. Find missing keywords, improve your experience bullets, and prepare for your next role in Indian tech.",
  },
  pricing: {
    title: "Pricing in INR — ATS Resume Check",
    description:
      "Start with a free resume check. Explore planned one-time job search packs and expert resume reviews for Indian tech professionals.",
  },
  blog: {
    title: "The Career Notebook — ATS Resume Check",
    description:
      "Upcoming guides on ATS-friendly resumes, career changes, product roles, data careers, and software jobs in India.",
  },
};
