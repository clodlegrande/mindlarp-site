'use client';

import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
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
    weeklyQuota: '200K tokens / week',
    features: [
      '20K tokens per rolling 5 hours',
      'Access to MindLarp Chat',
      'Larp 1 and Larp 1 Coder models',
      '30% weekly sub-cap on Agent & Coding',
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
    weeklyQuota: '3M tokens / week',
    features: [
      '300K tokens per rolling 5 hours',
      'Access to Larp 1 and Larp 1 Coder',
      'Full weekly limit usable in Agent & Coding',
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
    weeklyQuota: '12M tokens / week',
    features: [
      '1.2M tokens per rolling 5 hours',
      'Access to Larp 1 and Larp 1 Coder',
      'Full weekly limit usable in Agent & Coding',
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
    weeklyQuota: '25M tokens / week',
    features: [
      '2.5M tokens per rolling 5 hours',
      'Access to Larp 1 and Larp 1 Coder',
      'Highest weekly capacity for Agent, Coding & API',
      'Up to 8,192 output tokens & 24-step Coding',
      'Chat and API usage under one account',
    ],
  },
];

export function PricingView() {
  return (
    <div className="content-sheet">
      <main className="subpage-main">
        <section className="subpage-hero">
          <span className="eyebrow">Pricing &amp; Subscriptions</span>
          <h1 className="subpage-title max-w-3xl text-balance">
            Predictable plans for <em>chat</em> and <em>API</em>.
          </h1>
          <p className="lede">
            Use up to 10% of your weekly tokens in any rolling 5 hours. Your weekly budget resets every Monday at 00:00 UTC.
            Paid plans are billed monthly.
          </p>
          <div className="mt-6">
            <Link href={ROUTE_PATHS.docs} className="text-sm text-[#96969e] hover:text-white transition-colors">
              Read API documentation →
            </Link>
          </div>
        </section>

        <section className="pricing-plan-grid grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 mb-5 items-stretch">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`pricing-plan-card surface-card p-7 flex flex-col justify-between gap-7 ${
                plan.featured ? 'surface-card-featured' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h2 className="text-lg font-medium text-white tracking-tight">{plan.name}</h2>
                  {plan.featured && <span className="mono-chip">Most popular</span>}
                </div>
                <p className="text-xs text-[#96969e] min-h-[34px] leading-relaxed">{plan.tagline}</p>

                <div className="mt-5 pb-5 border-b border-white/10">
                  <div className="flex items-baseline gap-1.5">
                    <span className="pricing-plan-price font-medium text-white tracking-tight tabular-nums">
                      {plan.usdPrice}
                    </span>
                    <span className="text-xs text-[#96969e]">{plan.unit}</span>
                  </div>
                  <div className="mt-1.5 font-mono text-xs text-[#5f5f67] tabular-nums">
                    {plan.rubPrice} {plan.unit}
                  </div>
                </div>

                <p className="font-mono text-xs text-white mt-5 mb-4">{plan.weeklyQuota}</p>
                <ul className="space-y-3 text-sm text-[#d4d4dc]">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-white/75 shrink-0 mt-0.5" />
                      <span className="text-[13px] leading-snug text-[#d4d4dc]">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {plan.id === 'free' ? (
                <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full">
                  <span>{plan.ctaLabel}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              ) : (
                <a
                  href={`${CHAT_URL}/billing`}
                  className={plan.featured ? 'btn btn-solid w-full' : 'btn btn-ghost w-full'}
                >
                  {plan.ctaLabel}
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          ))}
        </section>

        <p className="text-xs text-[#5f5f67] mb-14">
          Payments are processed securely by RollyPay. Input and output tokens count equally. Each request leaves the 5-hour window exactly 5 hours later, even across the weekly reset. See both percentages in Chat under Usage.
        </p>

        <section className="surface-card p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="eyebrow">Metered API</span>
              <h2 className="text-xl font-medium text-white tracking-tight">API Pay-As-You-Go Token Rates</h2>
              <p className="text-sm text-[#96969e] mt-1">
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
                <tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                  <th className="py-3.5 pr-4 font-normal">Model</th>
                  <th className="py-3.5 px-4 font-normal">Input / 1M</th>
                  <th className="py-3.5 px-4 font-normal">Cached Input / 1M</th>
                  <th className="py-3.5 px-4 font-normal">Output / 1M</th>
                  <th className="py-3.5 pl-4 font-normal">Context Window</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc] tabular-nums">
                <tr>
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">Larp 1</div>
                    <div className="font-mono text-xs text-[#96969e]">larp-1</div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs">$2.00</td>
                  <td className="py-4 px-4 font-mono text-xs">$0.50</td>
                  <td className="py-4 px-4 font-mono text-xs">$8.00</td>
                  <td className="py-4 pl-4">1,000,000 tokens</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4">
                    <div className="text-white font-medium">Larp 1 Coder</div>
                    <div className="font-mono text-xs text-[#96969e]">larp-1-coder</div>
                  </td>
                  <td className="py-4 px-4 font-mono text-xs">$2.50</td>
                  <td className="py-4 px-4 font-mono text-xs">$0.62</td>
                  <td className="py-4 px-4 font-mono text-xs">$10.00</td>
                  <td className="py-4 pl-4">1,000,000 tokens</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
