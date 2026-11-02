// Historical identifiers are retained only to preserve existing browser workspaces.
export const LEGACY_REVIEW_KEY = "resume-studio-reviews-v2";
export const RETIRED_KEY = "resume-studio-v1";

export function migrateReviews(storage, targetKey) {
  const current = storage.getItem(targetKey);
  if (current !== null) return current;
  const previous = storage.getItem(LEGACY_REVIEW_KEY);
  if (previous === null) return "[]";
  try {
    const rows = JSON.parse(previous);
    if (!Array.isArray(rows)) return "[]";
    storage.setItem(targetKey, previous);
  } catch {
    // Storage may be full. Keep legacy reviews readable without deleting them.
  }
  return previous;
}

export function clearLegacyReviews(storage) {
  storage.removeItem(LEGACY_REVIEW_KEY);
  storage.removeItem(RETIRED_KEY);
}
