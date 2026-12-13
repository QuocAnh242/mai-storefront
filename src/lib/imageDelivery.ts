const CLOUDINARY_HOST = 'res.cloudinary.com';
const CLOUDINARY_UPLOAD_PATH = '/dsbkss6bo/image/upload/';
const PRODUCT_CARD_WIDTHS = [192, 256, 384, 512, 640, 768];

const remoteSources = [
  { hostname: CLOUDINARY_HOST, pathPrefix: CLOUDINARY_UPLOAD_PATH },
  { hostname: 'images.unsplash.com', pathPrefix: '/' },
  { hostname: 'cdn-media.sforum.vn', pathPrefix: '/' },
  { hostname: 'encrypted-tbn0.gstatic.com', pathPrefix: '/' },
];

export const imageRemotePatterns = remoteSources.map(({ hostname, pathPrefix }) => ({
  protocol: 'https' as const,
  hostname,
  port: '',
  pathname: `${pathPrefix}**`,
}));

function parseAbsoluteUrl(src: string): URL | null {
  try {
    return new URL(src);
  } catch {
    return null;
  }
}

export function canOptimizeImage(src: string): boolean {
  if (src.startsWith('/') && !src.startsWith('//')) return true;

  const url = parseAbsoluteUrl(src);
  return Boolean(url && url.protocol === 'https:' && !url.port && remoteSources.some(
    ({ hostname, pathPrefix }) => url.hostname === hostname && url.pathname.startsWith(pathPrefix),
  ));
}

export function getCloudinaryCardSources(src: string) {
  const url = parseAbsoluteUrl(src);
  if (!url || url.origin !== `https://${CLOUDINARY_HOST}` || url.search ||
      !url.pathname.startsWith(CLOUDINARY_UPLOAD_PATH)) return null;

  const asset = url.pathname.slice(CLOUDINARY_UPLOAD_PATH.length);
  if (!/^v\d+\/mai-kim-tuyen\/products\/.+\.(avif|jpe?g|png|webp)$/i.test(asset)) return null;

  const atWidth = (width: number) =>
    `${url.origin}${CLOUDINARY_UPLOAD_PATH}c_scale,w_${width}/f_auto/q_auto/${asset}`;

  return {
    src: atWidth(384),
    srcSet: PRODUCT_CARD_WIDTHS.map((width) => `${atWidth(width)} ${width}w`).join(', '),
  };
}
