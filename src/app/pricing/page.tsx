import { Suspense } from 'react';
import { pageMetadata } from '@/app/siteMetadata';
import { PricingView } from '@/components/PricingView';

export const metadata = pageMetadata(
  '/pricing',
  'Pricing & Subscriptions',
  'Transparent monthly subscriptions plus pay-as-you-go API token rates for Larp 1 and Larp 1 Coder.',
);

export default function PricingPage() {
  return (
    <Suspense fallback={null}>
      <PricingView />
    </Suspense>
  );
}
