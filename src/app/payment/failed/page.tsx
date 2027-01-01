import { pageMetadata } from '@/app/siteMetadata';
import Link from 'next/link';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export const metadata = {
  ...pageMetadata('/payment/failed', 'Payment not completed', 'Your MindLarp payment was not completed.'),
  robots: { index: false, follow: false },
};

export default function PaymentFailedPage() {
  return (
    <div className="content-sheet">
      <main className="subpage-main flex min-h-[65vh] items-center justify-center py-16">
        <section className="surface-card mx-auto w-full max-w-xl p-8 text-center sm:p-10">
          <div className="mx-auto mb-6 flex h-13 w-13 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 text-amber-300">
            <AlertCircle className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="eyebrow">MindLarp · Payment</span>
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">Payment was not completed</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#96969e]">
            The payment provider returned you to MindLarp without a completed payment.
            No subscription is activated from this page.
          </p>
          <p className="mt-4 text-xs leading-5 text-[#5f5f67]">
            If money was charged, please check your payment status with the provider before trying again.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link href="https://chat.mindlarp.com/billing" className="btn btn-solid btn-lg">
              Try again
            </Link>
            <Link href="/pricing" className="btn btn-ghost btn-lg">
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              View plans
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
