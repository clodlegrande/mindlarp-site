import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HomeInteractivePreview } from '@/components/HomeInteractivePreview';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

const BENCHMARK_BARS = [
  {
    name: 'Long-Context Recall (256K)',
    model: 'larp-1',
    score: '98.7%',
    width: '98.7%',
    baselineLabel: 'Industry frontier avg · 89.4%',
    baselineWidth: '89.4%',
  },
  {
    name: 'BFCL Parallel Tool Accuracy',
    model: 'larp-1',
    score: '91.2%',
    width: '91.2%',
    baselineLabel: 'Industry frontier avg · 83.0%',
    baselineWidth: '83%',
  },
  {
    name: 'Multi-File Refactor Pass@1',
    model: 'larp-1-coder',
    score: '88.9%',
    width: '88.9%',
    baselineLabel: 'Industry coding avg · 76.5%',
    baselineWidth: '76.5%',
  },
  {
    name: 'SWE-bench Verified',
    model: 'larp-1-coder',
    score: '72.6%',
    width: '72.6%',
    baselineLabel: 'Open coding avg · 58.2%',
    baselineWidth: '58.2%',
  },
];

export default function HomePage() {
  return (
    <div>
      {/* ================================================================
          1. Above-the-fold Hero Stage (Video wave uncovered above)
         ================================================================ */}
      <div className="home-fold">
        <main className="hero-stage" id="top">
          <div className="hero-layout appear">
            <div>
              <Link href={ROUTE_PATHS.models} className="hero-badge-link">
                <span className="hero-badge-tag">Preview</span>
                <span>Larp 1 (256K) &amp; Larp 1 Coder (512K) architecture overview</span>
                <ArrowRight className="w-3.5 h-3.5 opacity-70" />
              </Link>

              <h1 className="hero-headline">
                Frontier reasoning meets
                <br />
                <em>repository-scale</em> code.
              </h1>
            </div>

            <div className="hero-side">
              <p className="hero-lede">
                MindLarp pairs deep operational synthesis in <strong className="font-medium text-white">Larp 1</strong> with autonomous software engineering in <strong className="font-medium text-white">Larp 1 Coder</strong>—in one workspace and API.
              </p>

              <div className="hero-cta-row">
                <a
                  href={CHAT_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-solid btn-lg"
                >
                  <span>Start Chat</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link href={ROUTE_PATHS.models} className="btn btn-ghost btn-lg">
                  Explore Models
                </Link>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom Telemetry Dock */}
        <div className="telemetry-bar">
          <section className="telemetry-grid tabular-nums" aria-label="Platform telemetry">
            <div className="telemetry-item">
              <span className="telemetry-kicker">Larp 1 · Reasoning</span>
              <span className="telemetry-value">256K context · 142 tok/s</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-kicker">Larp 1 Coder · Engineering</span>
              <span className="telemetry-value">512K context · 188 tok/s</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-kicker">SWE-bench Verified</span>
              <span className="telemetry-value">72.6% pass@1 · 0.24 s TTFT</span>
            </div>
            <div className="telemetry-item">
              <span className="telemetry-kicker">Prefix Cache Savings</span>
              <span className="telemetry-value">-75% input token cost</span>
            </div>
          </section>
        </div>
      </div>

      {/* ================================================================
          2. Editorial Product Sheet
         ================================================================ */}
      <div className="content-sheet">
        {/* Interactive Product Workbench */}
        <section className="section-wrap">
          <HomeInteractivePreview />
        </section>

        {/* Two Specialized Models + Measured Benchmarks */}
        <section className="section-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 space-y-5">
              <span className="eyebrow">Model Architecture</span>
              <h2 className="display-heading">
                Two purpose-built weights.
                <br />
                <em>Zero</em> compromise.
              </h2>
              <p className="text-[15.5px] text-[#96969e] leading-relaxed">
                Generalist models force a trade-off between analytical depth and fast multi-file code generation. MindLarp separates them into dedicated weights under a single billing account.
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-4">
                <Link href={ROUTE_PATHS.models} className="btn btn-ghost">
                  Full Specification Matrix
                </Link>
                <Link href={ROUTE_PATHS.pricing} className="text-sm text-[#96969e] hover:text-white transition-colors">
                  Token pricing →
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5">
              {/* Larp 1 Card */}
              <article className="surface-card p-7 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 mb-5 border-b border-white/10">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-2xl font-medium text-white tracking-tight">Larp 1</h3>
                    <span className="mono-chip">larp-1</span>
                  </div>
                  <span className="font-mono text-xs text-[#96969e] tabular-nums">
                    $2.00 / 1M in · $8.00 / 1M out
                  </span>
                </div>

                <p className="text-sm text-[#d4d4dc] leading-relaxed mb-6">
                  Flagship reasoning model for multi-step research, executive synthesis, strict JSON extraction, and parallel tool orchestration across 256,000 tokens.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.07] tabular-nums">
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">CONTEXT</div>
                    <div className="text-sm font-medium text-white mt-0.5">256,000 tok</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">REASONING</div>
                    <div className="text-sm font-medium text-white mt-0.5">low / med / high</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">MMLU-PRO</div>
                    <div className="text-sm font-medium text-white mt-0.5">86.4%</div>
                  </div>
                </div>
              </article>

              {/* Larp 1 Coder Card */}
              <article className="surface-card surface-card-featured p-7 sm:p-8">
                <div className="flex flex-wrap items-baseline justify-between gap-3 pb-5 mb-5 border-b border-white/10">
                  <div className="flex items-baseline gap-3">
                    <h3 className="text-2xl font-medium text-white tracking-tight">Larp 1 Coder</h3>
                    <span className="mono-chip">larp-1-coder</span>
                  </div>
                  <span className="font-mono text-xs text-[#96969e] tabular-nums">
                    $2.50 / 1M in · $10.00 / 1M out
                  </span>
                </div>

                <p className="text-sm text-[#d4d4dc] leading-relaxed mb-6">
                  Trained specifically on repository-scale dependency graphs, AST-safe unified diffs, terminal tool loops, and automated test repair across 512,000 tokens.
                </p>

                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/[0.07] tabular-nums">
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">CONTEXT</div>
                    <div className="text-sm font-medium text-white mt-0.5">512,000 tok</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">MEDIAN TTFT</div>
                    <div className="text-sm font-medium text-white mt-0.5">0.24 sec</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] text-[#5f5f67]">SWE-BENCH</div>
                    <div className="text-sm font-medium text-white mt-0.5">72.6%</div>
                  </div>
                </div>
              </article>
            </div>
          </div>

          {/* Measured Evaluation Bars */}
          <div className="mt-14 pt-12 border-t border-white/[0.08]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="eyebrow">Evaluation</span>
                <h3 className="text-xl font-medium text-white tracking-tight">
                  Verified performance on production tasks
                </h3>
              </div>
              <span className="font-mono text-xs text-[#5f5f67]">
                Pass@1 · zero-shot system harness
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-7">
              {BENCHMARK_BARS.map((item) => (
                <div key={item.name} className="space-y-2.5 tabular-nums">
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <div className="flex items-center gap-2.5">
                      <span className="text-white font-medium">{item.name}</span>
                      <span className="font-mono text-[11px] text-[#96969e]">{item.model}</span>
                    </div>
                    <span className="font-mono text-sm text-white font-medium">{item.score}</span>
                  </div>
                  <div className="bench-track">
                    <div className="bench-fill-primary" style={{ width: item.width }} />
                  </div>
                  <div className="flex items-center justify-between text-[11.5px] text-[#5f5f67]">
                    <span>{item.baselineLabel}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Developer SDK Integration + Production Guarantees */}
        <section className="section-wrap">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span className="eyebrow">Developer Experience</span>
                <h2 className="display-heading">
                  Migrate in <em>two lines</em> of code.
                </h2>
                <p className="text-[15.5px] text-[#96969e] mt-4 leading-relaxed">
                  MindLarp speaks the standard OpenAI Chat Completions protocol. Keep your existing SDKs, streaming parsers, and structured schema validators intact.
                </p>
              </div>

              <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
                <div className="py-4 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-white">Automatic 75% Prefix Caching</h3>
                    <p className="text-xs text-[#96969e] mt-1 leading-relaxed">
                      System prompts and repository contexts above 2,048 tokens cache automatically across turns.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-white/60 shrink-0">$0.50 / 1M</span>
                </div>

                <div className="py-4 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-white">Zero Training on Customer Traffic</h3>
                    <p className="text-xs text-[#96969e] mt-1 leading-relaxed">
                      API requests, codebases, and chat sessions are never used to train model weights.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-white/60 shrink-0">TLS 1.3</span>
                </div>

                <div className="py-4 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="text-sm font-medium text-white">Unified Chat + API Quota</h3>
                    <p className="text-xs text-[#96969e] mt-1 leading-relaxed">
                      One subscription unlocks MindLarp Chat on the web alongside direct programmatic API keys.
                    </p>
                  </div>
                  <span className="font-mono text-xs text-white/60 shrink-0">1 Account</span>
                </div>
              </div>

              <div>
                <Link href={ROUTE_PATHS.docs} className="btn btn-ghost">
                  Read API Documentation
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="workbench-window">
                <div className="workbench-bar">
                  <div className="flex items-center gap-3">
                    <div className="window-dots" aria-hidden="true">
                      <span />
                      <span />
                      <span />
                    </div>
                    <span className="font-mono text-xs text-[#96969e]">client.ts · openai-node</span>
                  </div>
                  <span className="font-mono text-[11px] text-[#5f5f67]">api.mindlarp.com/v1</span>
                </div>

                <pre className="p-6 font-mono text-xs sm:text-[13px] leading-6 text-[#d4d4dc] overflow-x-auto bg-[#060608]">
                  <code>{`import OpenAI from "openai";

const mindlarp = new OpenAI({
  apiKey: process.env.MINDLARP_API_KEY,
  baseURL: "https://api.mindlarp.com/v1",
});

const stream = await mindlarp.chat.completions.create({
  model: "larp-1-coder",
  stream: true,
  messages: [
    {
      role: "user",
      content: "Audit src/auth for timing leaks and emit a unified diff.",
    },
  ],
});

for await (const part of stream) {
  process.stdout.write(part.choices[0]?.delta?.content ?? "");
}`}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Callout */}
        <section className="section-wrap">
          <div className="surface-card surface-card-featured p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-xl">
              <span className="eyebrow">Get Started</span>
              <h2 className="display-heading">
                Deploy <em>Larp 1</em> in your stack today.
              </h2>
              <p className="text-[15px] text-[#96969e] mt-3 leading-relaxed">
                Start free inside MindLarp Chat with a weekly usage allowance, or scale up to Studio and pay-as-you-go API throughput.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-solid btn-lg"
              >
                <span>Start Chat</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <Link href={ROUTE_PATHS.pricing} className="btn btn-ghost btn-lg">
                View Plans &amp; Pricing
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
