export const SUPPORTED_ICONS = Object.freeze([
  "instagram",
  "tiktok",
  "x",
  "youtube",
  "facebook",
  "github",
  "discord",
  "reddit",
  "linkedin",
  "telegram",
  "website",
]);

const ALLOWED_ICON_SET = new Set(SUPPORTED_ICONS);
const ALLOWED_PROTOCOLS = new Set(["http:", "https:", "mailto:"]);

/**
 * Validates and normalizes a user-provided URL.
 * Allows http:, https:, mailto:, and single-slash relative paths.
 * Rejects empty values, javascript:, data:, vbscript:, and protocol-relative URLs.
 *
 * @param {unknown} rawUrl
 * @returns {string|null}
 */
export function sanitizeUrl(rawUrl) {
  if (typeof rawUrl !== "string") {
    return null;
  }

  const trimmed = rawUrl.trim();
  if (!trimmed) {
    return null;
  }

  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }

    if (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      !parsed.hostname
    ) {
      return null;
    }

    return trimmed;
  } catch {
    return null;
  }
}

/**
 * Normalizes and filters the configured social_links setting entries.
 *
 * @param {unknown} rawLinks
 * @returns {Array<{name: string, url: string, icon: string}>}
 */
export function normalizeSocialLinks(rawLinks) {
  if (!Array.isArray(rawLinks)) {
    return [];
  }

  const normalized = [];

  for (const entry of rawLinks) {
    if (!entry || typeof entry !== "object") {
      continue;
    }

    const name = typeof entry.name === "string" ? entry.name.trim() : "";
    const url = sanitizeUrl(entry.url);

    if (!name || !url) {
      continue;
    }

    const rawIcon =
      typeof entry.icon === "string" ? entry.icon.trim().toLowerCase() : "";
    const icon = ALLOWED_ICON_SET.has(rawIcon) ? rawIcon : "website";

    normalized.push({ name, url, icon });
  }

  return normalized;
}
