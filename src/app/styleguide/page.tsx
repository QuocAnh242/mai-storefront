import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { StyleguideView } from '@/features/styleguide/StyleguideView';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Design System Styleguide (Dev)',
  robots: { index: false, follow: false },
};

export default function StyleguidePage() {
  if (process.env.NODE_ENV === 'production') {
    notFound();
  }

  return <StyleguideView />;
}
