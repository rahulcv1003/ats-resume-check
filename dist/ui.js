import { BRAND } from "./brand.js";

export const esc = (value) =>
  String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const paths = {
  arrow: "M5 12h14m-6-6 6 6-6 6",
  plus: "M12 5v14M5 12h14",
  chevron: "m9 5 7 7-7 7",
  check: "m5 12 4 4L19 6",
  close: "m6 6 12 12M6 18 18 6",
  upload: "M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5",
  file: "M14 3H5v18h14V8zM14 3v5h5M8 12h8m-8 4h6",
  clock: "M12 8v4l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  info: "M12 11v6m0-10v.1M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0",
  download: "M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5",
  edit: "m15 4 5 5M4 20l5-1L21 7l-5-5L4 14z",
  back: "M19 12H5m6-6-6 6 6 6",
  shield: "M12 3 4 6v6c0 5 8 9 8 9s8-4 8-9V6zM8 12l3 3 5-6",
  spark: "m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z",
  compare: "M4 4h6v16H4zM14 4h6v16h-6z",
  more: "M5 12h.1M12 12h.1M19 12h.1",
  external: "M14 3h7v7m0-7L10 14M10 3H3v18h18v-7",
};
export const icon = (name, cls = "") =>
  `<svg class="icon ${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${paths[name] || paths.file}"/></svg>`;
export const logo = () =>
  `<a class="brand" href="/" aria-label="${BRAND.name} home"><img src="/assets/mark.svg" width="34" height="34" alt=""/><span class="brand-name"><span class="brand-prefix">ATS</span><span class="brand-light">Resume Check</span></span></a>`;
export const ring = (score, size = "large") =>
  `<div class="score-ring ${size}" style="--score:${score}" aria-label="${score} out of 100"><div><strong>${score}</strong><span>out of 100</span></div></div>`;
export const pill = (text, type = "") =>
  `<span class="pill ${type}">${text}</span>`;
export const button = (
  label,
  action,
  kind = "primary",
  ico = "arrow",
  extra = "",
) =>
  `<button class="button ${kind}" data-action="${action}" ${extra}>${label}${ico ? icon(ico) : ""}</button>`;
