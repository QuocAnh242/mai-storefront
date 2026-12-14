import Image, { type ImageProps } from 'next/image';
import { isTransformableCloudinaryUrl } from '@/lib/imageDelivery';

export function ManagedImage({ src, alt, unoptimized, ...props }: ImageProps) {
  const shouldBypassLoader =
    unoptimized || (typeof src === 'string' && !isTransformableCloudinaryUrl(src));

  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={shouldBypassLoader}
    />
  );
}
