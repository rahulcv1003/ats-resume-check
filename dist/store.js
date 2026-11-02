import { reviewAnalysis } from "./analysis.js";
const KEY = "resume-studio-reviews-v2";
export function readReports() {
  try {
    const rows = JSON.parse(localStorage.getItem(KEY) || "[]");
    return Array.isArray(rows)
      ? rows.filter(
          (r) =>
            r.id &&
            r.title &&
            r.resume &&
            r.job &&
            r.analysis &&
            Array.isArray(r.applied),
        )
      : [];
  } catch {
    return [];
  }
}
export function saveReport(report) {
  const rows = readReports().filter((r) => r.id !== report.id);
  rows.unshift(report);
  try {
    localStorage.setItem(KEY, JSON.stringify(rows.slice(0, 12)));
    return true;
  } catch {
    return false;
  }
}
export function clearReports() {
  try {
    localStorage.removeItem(KEY);
    localStorage.removeItem("resume-studio-v1");
    return true;
  } catch {
    return false;
  }
}
export const scoreOf = (r) => reviewAnalysis(r).score;
