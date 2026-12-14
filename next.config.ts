import type { NextConfig } from "next";
import { DEVICE_SIZE_BREAKPOINTS, IMAGE_SIZE_BREAKPOINTS } from './src/lib/imageDelivery';

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: '/home',
        destination: '/',
        permanent: true,
      },
      {
        source: '/san-pham',
        destination: '/products',
        permanent: true,
      },
      {
        source: '/san-pham/:slug*',
        destination: '/products/:slug*',
        permanent: true,
      },
      {
        source: '/tin-tuc',
        destination: '/news',
        permanent: true,
      },
      {
        source: '/tin-tuc/:slug*',
        destination: '/news/:slug*',
        permanent: true,
      },
      {
        source: '/lien-he',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/chinh-sach-bao-mat',
        destination: '/privacy-policy',
        permanent: true,
      },
      {
        source: '/chinh-sach-doi-tra',
        destination: '/return-policy',
        permanent: true,
      },
      {
        source: '/huong-dan-mua-hang',
        destination: '/contact',
        permanent: true,
      },
      {
        source: '/cach-thuc-giao-hang',
        destination: '/shipping-policy',
        permanent: true,
      },
      {
        source: '/chinh-sach-giao-hang',
        destination: '/shipping-policy',
        permanent: true,
      },
      {
        source: '/admin/san-pham',
        destination: '/admin/products',
        permanent: true,
      },
      {
        source: '/admin/danh-muc',
        destination: '/admin/categories',
        permanent: true,
      },
      {
        source: '/admin/doanh-thu',
        destination: '/admin/revenue',
        permanent: true,
      },
      {
        source: '/admin/don-hang',
        destination: '/admin/orders',
        permanent: true,
      },
      {
        source: '/admin/tin-tuc',
        destination: '/admin/news',
        permanent: true,
      },
      {
        source: '/admin/tin-tuc/tao-bai-viet',
        destination: '/admin/news/create',
        permanent: true,
      },
      {
        source: '/admin/tin-tuc/chinh-sua/:id*',
        destination: '/admin/news/edit/:id*',
        permanent: true,
      },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          {
            key: 'X-DNS-Prefetch-Control',
            value: 'on',
          },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          {
            key: 'Referrer-Policy',
            value: 'origin-when-cross-origin',
          },
        ],
      },
    ];
  },
  images: {
    loader: 'custom',
    loaderFile: './src/lib/cloudinaryLoader.ts',
    imageSizes: IMAGE_SIZE_BREAKPOINTS,
    deviceSizes: DEVICE_SIZE_BREAKPOINTS,
  },
};

export default nextConfig;
