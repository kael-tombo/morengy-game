import type { MediaAsset } from "@/types";

/**
 * Published media. Empty on purpose: no trailer, footage or approved image
 * exists. Add an entry only when `src` is a real file under /public.
 */
export const media: MediaAsset[] = [];
