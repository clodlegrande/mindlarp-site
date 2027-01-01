import { pageMetadata } from '@/app/siteMetadata';
import Link from 'next/link';
import { CheckCircle2, Clock3 } from 'lucide-react';

export const metadata = {
  ...pageMetadata('/payment/success', 'Payment status', 'Check your MindLarp payment status.'),
  robots: { index: false, follow: false },
};

export default function PaymentSuccessPage() {
  return (
    <div className="content-sheet">
      <main className="subpage-main flex min-h-[65vh] items-center justify-center py-16">
        <section className="surface-card mx-auto w-full max-w-xl p-8 text-center sm:p-10">
          <div className="mx-auto mb-6 flex h-13 w-13 items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-400/10 text-emerald-300">
            <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
          </div>
          <span className="eyebrow">MindLarp · Payment</span>
          <h1 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">Thank you for your payment</h1>
          <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-[#96969e]">
            You have returned from the payment provider. We are waiting for the payment confirmation from RollyPay.
            Your plan will be activated after the confirmation is received.
          </p>
          <div className="mt-6 flex items-start gap-3 rounded-lg border border-white/10 bg-white/[0.03] p-4 text-left">
            <Clock3 className="mt-0.5 h-5 w-5 shrink-0 text-[#d4d4dc]" aria-hidden="true" />
            <p className="text-xs leading-5 text-[#96969e]">
              If your plan does not update shortly, check your account in MindLarp Chat. Do not pay again immediately;
              the payment may still be processing.
            </p>
          </div>
          <Link href="https://chat.mindlarp.com" className="btn btn-solid btn-lg mt-8 inline-flex">
            Return to MindLarp Chat
          </Link>
        </section>
      </main>
    </div>
  );
}
