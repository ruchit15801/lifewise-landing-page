export type HeroLang = "gu" | "hi" | "en";

const STORAGE_KEY = "lifewise-hero-lang";
const GEO_CACHE_KEY = "lifewise-hero-lang-geo";
const GEO_TTL_MS = 1000 * 60 * 60 * 24; // 24h

export function isHeroLang(value: string | null | undefined): value is HeroLang {
  return value === "gu" || value === "hi" || value === "en";
}

/** Manual override from language toggle  sticky across visits. */
export function readSavedHeroLang(): HeroLang | null {
  if (typeof window === "undefined") return null;
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return isHeroLang(v) ? v : null;
  } catch {
    return null;
  }
}

export function saveHeroLang(lang: HeroLang) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, lang);
  } catch {
    // ignore
  }
}

function readCachedGeoLang(): HeroLang | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.sessionStorage.getItem(GEO_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { lang?: string; at?: number };
    if (!parsed.at || Date.now() - parsed.at > GEO_TTL_MS) return null;
    return isHeroLang(parsed.lang) ? parsed.lang : null;
  } catch {
    return null;
  }
}

function writeCachedGeoLang(lang: HeroLang) {
  try {
    window.sessionStorage.setItem(
      GEO_CACHE_KEY,
      JSON.stringify({ lang, at: Date.now() })
    );
  } catch {
    // ignore
  }
}

function fallbackFromBrowser(): HeroLang {
  const nav = (navigator.language || "").toLowerCase();
  if (nav.startsWith("gu")) return "gu";
  if (nav.startsWith("hi")) return "hi";
  return "en";
}

/**
 * Honors manual localStorage override, cached geo choice, or browser UI language
 * synchronously without triggering a third-party geo waterfall on initial LCP.
 */
export async function detectHeroLang(): Promise<HeroLang> {
  const saved = readSavedHeroLang();
  if (saved) return saved;

  const cached = readCachedGeoLang();
  if (cached) return cached;

  const fallback = fallbackFromBrowser();
  writeCachedGeoLang(fallback);
  return fallback;
}
