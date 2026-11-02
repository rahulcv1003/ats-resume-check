import { reviewAnalysis } from "./analysis.js";
import { migrateReviews, clearLegacyReviews } from "./storage-migrations.js";
const KEY = "ats-resume-check-reviews-v2";
export function readReports() {
  try {
    const rows = JSON.parse(migrateReviews(localStorage, KEY));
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
    clearLegacyReviews(localStorage);
    return true;
  } catch {
    return false;
  }
}
export const scoreOf = (r) => reviewAnalysis(r).score;
