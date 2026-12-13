import { describe, expect, it } from 'vitest';
import { canOptimizeImage, getCloudinaryCardSources } from '@/lib/imageDelivery';

const productImage = 'https://res.cloudinary.com/dsbkss6bo/image/upload/v123/mai-kim-tuyen/products/example.jpg';

describe('storefront image delivery', () => {
  it('serves versioned product uploads directly from Cloudinary at the card widths', () => {
    const sources = getCloudinaryCardSources(productImage);
    expect(sources?.src).toBe(productImage.replace('/upload/', '/upload/c_scale,w_384/f_auto/q_auto/'));
    const variants = sources?.srcSet.split(', ') ?? [];
    expect(variants).toHaveLength(6);
    expect(variants.every((variant) => variant.startsWith('https://res.cloudinary.com/'))).toBe(true);
    expect(variants.at(-1)).toMatch(/\/c_scale,w_768\/.* 768w$/);
  });

  it('preserves existing transformed images and assets from other providers', () => {
    const alreadyResized = productImage.replace('/upload/', '/upload/w_400/');
    expect(getCloudinaryCardSources(alreadyResized)).toBeNull();
    expect(getCloudinaryCardSources('/hero.jpg')).toBeNull();
    expect(canOptimizeImage(alreadyResized)).toBe(true);
    expect(canOptimizeImage('/hero.jpg')).toBe(true);
    expect(canOptimizeImage('https://encrypted-tbn0.gstatic.com/images?q=example')).toBe(true);
    expect(canOptimizeImage('https://example.com/blog.jpg')).toBe(false);
    expect(canOptimizeImage(productImage.replace('dsbkss6bo', 'another-account'))).toBe(false);
  });
});
