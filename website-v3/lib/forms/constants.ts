/** Shared with the browser, so it must not import the validator. */
export const PRIVACY_VERSION = "2026-12-draft-2";
export const topics = ["support", "press", "rights", "correction", "data"] as const;
/** Broad on purpose: a village or neighbourhood could point to a private person. */
export const regions = [
  "unknown", "diana", "sava", "sofia", "boeny", "analanjirofo", "alaotra", "atsinanana", "menabe",
  "highlands", "southeast", "southwest", "south", "abroad",
] as const;
