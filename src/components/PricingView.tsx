'use client';

import Link from 'next/link';
import { ArrowUpRight, Check, CreditCard } from 'lucide-react';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

interface SubscriptionPlan {
  id: 'free' | 'pro' | 'plus' | 'studio';
  name: string;
  tagline: string;
  usdPrice: string;
  rubPrice: string;
  unit: string;
  featured?: boolean;
  ctaLabel: string;
  weeklyQuota: string;
  features: string[];
}

const PLANS: SubscriptionPlan[] = [
  {
    id: 'free',
    name: 'Free',
    tagline: 'Explore MindLarp Chat at no cost',
    usdPrice: '$0',
    rubPrice: '0 ₽',
    unit: 'forever',
    ctaLabel: 'Start Chat',
    weeklyQuota: '20 requests / week',
    features: [
      'Access to MindLarp Chat',
      'Larp 1 and Larp 1 Coder models',
      'Up to 5 Agent & Coding runs / week',
      'Up to 4,096 output tokens per reply',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'For everyday work, research & coding',
    usdPrice: '$19',
    rubPrice: '1,600 ₽',
    unit: '/ month',
    ctaLabel: 'Subscribe',
    weeklyQuota: '250 requests / week',
    features: [
      'Access to Larp 1 and Larp 1 Coder',
      'All 250/week usable in Agent & Coding',
      'Up to 8,192 output tokens & 24-step Coding',
      'Chat and API usage under one account',
    ],
  },
  {
    id: 'plus',
    name: 'Plus',
    tagline: 'Best value for builders & heavy agent workflows',
    usdPrice: '$79',
    rubPrice: '6,600 ₽',
    unit: '/ month',
    featured: true,
    ctaLabel: 'Subscribe',
    weeklyQuota: '1,000 requests / week',
    features: [
      'Access to Larp 1 and Larp 1 Coder',
      'All 1,000/week usable in Agent & Coding',
      'Up to 8,192 output tokens & 24-step Coding',
      'Chat and API usage under one account',
    ],
  },
  {
    id: 'studio',
    name: 'Studio',
    tagline: 'Maximum headroom for intensive daily work',
    usdPrice: '$120',
    rubPrice: '10,000 ₽',
    unit: '/ month',
    ctaLabel: 'Subscribe',
    weeklyQuota: '2,500 requests / week',
    features: [
      'Access to Larp 1 and Larp 1 Coder',
      'All 2,500/week usable in Agent & Coding',
      'Up to 8,192 output tokens & 24-step Coding',
      'Chat and API usage under one account',
    ],
  },
];

export function PricingView() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <div className="badge appear appear--pop" style={{ ['--d' as string]: '0.05s' }}>
          <CreditCard className="w-4 h-4 text-white" />
          <span>Pricing &amp; Subscriptions</span>
        </div>

        <h1 className="subpage-title max-w-3xl text-balance">
          Predictable plans for <em>chat</em> and <em>API</em>.
        </h1>

        <p className="lede">
          Start with the free plan and move to a higher weekly request limit when your work requires it.
          Paid plans are billed monthly.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={ROUTE_PATHS.docs} className="text-sm text-[#9a9a9a] hover:text-white transition-colors">
            Read API documentation →
          </Link>
        </div>
      </section>

      <section className="pricing-plan-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-6 items-stretch">
        {PLANS.map((plan) => (
          <div
            key={plan.id}
            className={`pricing-plan-card glass-panel glass-panel-interactive p-7 flex flex-col justify-between gap-6 ${plan.featured ? 'glass-panel-featured' : ''}`}
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <h2 className="text-lg font-medium text-white tracking-tight">{plan.name}</h2>
                {plan.featured && <span className="text-xs text-[#d8d8d8]">Most popular</span>}
              </div>
              <p className="text-xs text-[#9a9a9a] min-h-[34px] leading-relaxed">{plan.tagline}</p>

              <div className="mt-5 mb-6">
                <div className="flex items-baseline gap-1.5">
                  <span className="pricing-plan-price text-4xl font-medium text-white tracking-tight tabular-nums">{plan.usdPrice}</span>
                  <span className="text-xs text-[#9a9a9a]">{plan.unit}</span>
                </div>
                <div className="mt-1.5 text-xs text-[#9a9a9a] tabular-nums">{plan.rubPrice} {plan.unit}</div>
              </div>

              <div className="hairline-divider mb-5" />
              <p className="text-sm text-white mb-4">{plan.weeklyQuota}</p>
              <ul className="space-y-3 text-sm text-[#d8d8d8]">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                    <span className="text-[13px] leading-snug text-[#d8d8d8]">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {plan.id === 'free' ? (
              <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost hero-ghost w-full">
                <span>{plan.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            ) : (
              <a
                href={`${CHAT_URL}/billing`}
                className={plan.featured ? 'btn btn-solid w-full' : 'btn btn-ghost hero-ghost w-full'}
              >
                {plan.ctaLabel}
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}
          </div>
        ))}
      </section>

      <p className="text-xs text-[#9a9a9a] mb-12">
        Payments are processed securely by RollyPay. Weekly request quotas apply on a rolling 7-day window across MindLarp Chat and API.
      </p>

      <section className="glass-panel p-7 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-medium text-white tracking-tight">API Pay-As-You-Go Token Rates</h2>
            <p className="text-sm text-[#9a9a9a] mt-1">
              Billed per 1 million tokens. Cached input pricing is shown separately.
            </p>
          </div>
          <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Start Chat
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="pricing-table-scroll overflow-x-auto" role="region" aria-label="API token pricing" tabIndex={0}>
          <table className="pricing-table w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/12 text-[#9a9a9a] text-xs">
                <th className="py-3.5 pr-4 font-medium">Model</th>
                <th className="py-3.5 px-4 font-medium">Input / 1M</th>
                <th className="py-3.5 px-4 font-medium">Cached Input / 1M</th>
                <th className="py-3.5 px-4 font-medium">Output / 1M</th>
                <th className="py-3.5 pl-4 font-medium">Context Window</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[#d8d8d8] tabular-nums">
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4"><div className="text-white font-medium">Larp 1</div><div className="font-mono text-xs text-[#9a9a9a]">larp-1</div></td>
                <td className="py-4 px-4">$2.00</td>
                <td className="py-4 px-4">$0.50</td>
                <td className="py-4 px-4">$8.00</td>
                <td className="py-4 pl-4">256,000 tokens</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4"><div className="text-white font-medium">Larp 1 Coder</div><div className="font-mono text-xs text-[#9a9a9a]">larp-1-coder</div></td>
                <td className="py-4 px-4">$2.50</td>
                <td className="py-4 px-4">$0.62</td>
                <td className="py-4 px-4">$10.00</td>
                <td className="py-4 pl-4">512,000 tokens</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
