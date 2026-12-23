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

export const VISIBILITY_OPTIONS = Object.freeze(["all", "desktop", "mobile"]);

const ALLOWED_ICON_SET = new Set(SUPPORTED_ICONS);
const ALLOWED_VISIBILITY_SET = new Set(VISIBILITY_OPTIONS);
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
 * @returns {Array<{
 *   name: string,
 *   url: string,
 *   icon: string,
 *   customIconUrl: string|null,
 *   openInNewTab: boolean,
 *   showOn: string
 * }>}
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

    if (entry.enabled === false) {
      continue;
    }

    const name = typeof entry.name === "string" ? entry.name.trim() : "";
    const url = sanitizeUrl(entry.url);

    if (!name || !url) {
      continue;
    }

    const customIconUrl = sanitizeUrl(entry.custom_icon);
    const rawIcon =
      typeof entry.icon === "string" ? entry.icon.trim().toLowerCase() : "";
    const icon = ALLOWED_ICON_SET.has(rawIcon) ? rawIcon : "website";

    const openInNewTab = entry.open_in_new_tab !== false;

    const rawShowOn =
      typeof entry.show_on === "string"
        ? entry.show_on.trim().toLowerCase()
        : "";
    const showOn = ALLOWED_VISIBILITY_SET.has(rawShowOn) ? rawShowOn : "all";

    normalized.push({
      name,
      url,
      icon,
      customIconUrl,
      openInNewTab,
      showOn,
    });
  }

  return normalized;
}
