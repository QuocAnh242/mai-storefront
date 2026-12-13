import Image, { type ImageProps } from 'next/image';
import { canOptimizeImage } from '@/lib/imageDelivery';

export function ManagedImage({ src, alt, unoptimized, ...props }: ImageProps) {
  return (
    <Image
      {...props}
      src={src}
      alt={alt}
      unoptimized={unoptimized || (typeof src === 'string' && !canOptimizeImage(src))}
    />
  );
}
