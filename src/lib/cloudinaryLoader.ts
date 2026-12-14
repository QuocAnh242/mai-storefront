'use client';

import type { ImageLoaderProps } from 'next/image';
import { buildCloudinaryDeliveryUrl } from './imageDelivery';

export default function cloudinaryLoader({ src, width, quality }: ImageLoaderProps): string {
  return buildCloudinaryDeliveryUrl(src, width, quality);
}
