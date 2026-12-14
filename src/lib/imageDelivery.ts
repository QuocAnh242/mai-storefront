const CLOUDINARY_HOST = 'res.cloudinary.com';
const CLOUDINARY_UPLOAD_PATH = '/dsbkss6bo/image/upload/';

export const IMAGE_SIZE_BREAKPOINTS = [128, 256, 384];
export const DEVICE_SIZE_BREAKPOINTS = [640, 960, 1200];

function parseAbsoluteUrl(src: string): URL | null {
  try {
    return new URL(src);
  } catch {
    return null;
  }
}

/**
 * Returns true when `src` is a versioned upload on the store's Cloudinary account
 * with no pre-existing delivery transformation segment.
 */
export function isTransformableCloudinaryUrl(src: string): boolean {
  const url = parseAbsoluteUrl(src);
  if (
    !url ||
    url.origin !== `https://${CLOUDINARY_HOST}` ||
    url.search ||
    !url.pathname.startsWith(CLOUDINARY_UPLOAD_PATH)
  ) {
    return false;
  }

  const asset = url.pathname.slice(CLOUDINARY_UPLOAD_PATH.length);
  return /^v\d+\/.+\.(avif|jpe?g|png|webp)$/i.test(asset);
}

/**
 * Builds a single-step Cloudinary delivery URL (`f_auto,q_auto,c_limit,w_<width>`)
 * for store uploads. All other URLs (already transformed, local `/...`, or external hosts)
 * are returned unchanged so images never break and never route through Vercel `/_next/image`.
 */
export function buildCloudinaryDeliveryUrl(
  src: string,
  width: number,
  quality?: number,
): string {
  if (!isTransformableCloudinaryUrl(src)) return src;

  const url = parseAbsoluteUrl(src);
  if (!url) return src;

  const asset = url.pathname.slice(CLOUDINARY_UPLOAD_PATH.length);
  const q = quality ? `q_${quality}` : 'q_auto';
  const safeWidth = Math.max(1, Math.round(width));

  return `${url.origin}${CLOUDINARY_UPLOAD_PATH}f_auto,${q},c_limit,w_${safeWidth}/${asset}`;
}
