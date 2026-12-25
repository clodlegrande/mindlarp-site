import Link from 'next/link';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export const metadata = {
  title: 'Payment not completed',
  robots: { index: false, follow: false },
};

export default function PaymentFailedPage() {
  return (
    <main className="subpage-main flex min-h-[65vh] items-center justify-center py-16">
      <section className="glass-panel mx-auto w-full max-w-xl p-8 text-center sm:p-10">
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-amber-400/30 bg-amber-400/10 text-amber-300">
          <AlertCircle className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mb-3 text-xs uppercase tracking-[0.2em] text-[#9a9a9a]">MindLarp · Payment</p>
        <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">Payment was not completed</h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#b5b5b5]">
          The payment provider returned you to MindLarp without a completed payment.
          No subscription is activated from this page.
        </p>
        <p className="mt-4 text-xs leading-5 text-[#9a9a9a]">
          If money was charged, please check your payment status with the provider before trying again.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="https://chat.mindlarp.com/billing" className="btn btn-solid">
            Try again
          </Link>
          <Link href="/pricing" className="btn btn-ghost">
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            View plans
          </Link>
        </div>
      </section>
    </main>
  );
}
