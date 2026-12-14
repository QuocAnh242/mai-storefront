import { describe, expect, it } from 'vitest';
import cloudinaryLoader from '@/lib/cloudinaryLoader';
import {
  buildCloudinaryDeliveryUrl,
  DEVICE_SIZE_BREAKPOINTS,
  IMAGE_SIZE_BREAKPOINTS,
  isTransformableCloudinaryUrl,
} from '@/lib/imageDelivery';

const productImage =
  'https://res.cloudinary.com/dsbkss6bo/image/upload/v123/mai-kim-tuyen/products/example.jpg';
const blogImage =
  'https://res.cloudinary.com/dsbkss6bo/image/upload/v456/mai-kim-tuyen/blogs/cover.webp';

describe('custom Cloudinary image delivery', () => {
  it('transforms versioned store uploads in a single step with c_limit, f_auto and normal q_auto', () => {
    expect(isTransformableCloudinaryUrl(productImage)).toBe(true);
    expect(isTransformableCloudinaryUrl(blogImage)).toBe(true);

    expect(cloudinaryLoader({ src: productImage, width: 384 })).toBe(
      productImage.replace('/upload/', '/upload/f_auto,q_auto,c_limit,w_384/'),
    );
    expect(cloudinaryLoader({ src: blogImage, width: 640, quality: 85 })).toBe(
      blogImage.replace('/upload/', '/upload/f_auto,q_85,c_limit,w_640/'),
    );
  });

  it('returns non-transformable, already-transformed, local, and external URLs unchanged', () => {
    const alreadyResized = productImage.replace('/upload/', '/upload/w_400/');
    const otherAccount = productImage.replace('dsbkss6bo', 'another-account');
    const unsplash = 'https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600';

    for (const src of [alreadyResized, otherAccount, unsplash, '/hero.jpg', '/logo2.jpeg', 'https://example.com/blog.jpg']) {
      expect(isTransformableCloudinaryUrl(src)).toBe(false);
      expect(buildCloudinaryDeliveryUrl(src, 640)).toBe(src);
      expect(cloudinaryLoader({ src, width: 640 })).toBe(src);
    }
  });

  it('keeps a compact set of breakpoints to minimize Cloudinary transformation variants', () => {
    expect(IMAGE_SIZE_BREAKPOINTS).toEqual([128, 256, 384]);
    expect(DEVICE_SIZE_BREAKPOINTS).toEqual([640, 960, 1200]);
  });
});
