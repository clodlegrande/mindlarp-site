import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PricingView } from '@/components/PricingView';

export const metadata: Metadata = {
  title: 'Pricing & Subscriptions',
  description:
    'Transparent monthly subscriptions plus pay-as-you-go API token rates for Larp 1 and Larp 1 Coder.',
};

export default function PricingPage() {
  return (
    <Suspense fallback={null}>
      <PricingView />
    </Suspense>
  );
}
