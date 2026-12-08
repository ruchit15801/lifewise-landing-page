/**
 * Live store URLs and official listing names.
 * Keep STORE_LISTING_TITLE <= 30 chars to match Google Play and App Store limits.
 */
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.lifewise";
export const APP_STORE_URL =
  "https://apps.apple.com/us/app/lifewise-smart-life-assistant/id6803865970";
export const APP_STORE_ID = "6803865970";
/** Unified brand title shown across the website */
export const APP_STORE_NAME = "LifeWise: Your Smart Life Assistant";
/** Exact 30-char unified store listing title (Google Play & App Store max 30 chars) */
export const STORE_LISTING_TITLE = "LifeWise: Smart Life Assistant";
export const APP_STORE_SUBTITLE = "Smart Life Assistant";
export const APP_STORE_SLUG = "lifewise-smart-life-assistant";

export const PLAY_STORE_LIVE = PLAY_STORE_URL.length > 0;
export const APP_STORE_LIVE = APP_STORE_URL.length > 0;
/** At least one store is downloadable */
export const STORES_ARE_LIVE = PLAY_STORE_LIVE || APP_STORE_LIVE;
