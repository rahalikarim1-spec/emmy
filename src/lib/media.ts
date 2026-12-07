import { MEDIA_BY_URL } from "@/data/media";
import type { MediaAsset } from "./types";

/** Look up provenance/crop metadata for an image URL (undefined for brand/hero assets and external URLs). */
export const getMedia = (src?: string): MediaAsset | undefined => (src ? MEDIA_BY_URL[src] : undefined);

/** True when the image is a provisional/representative scene and must carry the "Illustrative image" label. */
export const isIllustrative = (src?: string): boolean => !!getMedia(src)?.illustrative;
export { mediaUrl } from "@/data/media";
