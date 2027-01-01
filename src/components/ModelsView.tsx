'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

type ModelKey = 'larp-1' | 'larp-1-coder';

interface ModelSpec {
  id: ModelKey;
  name: string;
  tagline: string;
  summary: string;
  context: string;
  maxOutput: string;
  ttft: string;
  throughput: string;
  pricing: string;
  highlights: string[];
  promptLabel: string;
  promptCode: string;
  outputLabel: string;
  outputCode: string;
  metrics: Array<{ label: string; value: string; pct: string }>;
}

const MODELS: Record<ModelKey, ModelSpec> = {
  'larp-1': {
    id: 'larp-1',
    name: 'Larp 1',
    tagline: 'Flagship reasoning & operational intelligence',
    summary:
      'Designed for multi-step analysis, executive synthesis, structured tool orchestration, and long-horizon knowledge work across 256K tokens.',
    context: '256,000 tokens',
    maxOutput: '32,768 tokens',
    ttft: '0.38 s',
    throughput: '142 tok/s',
    pricing: '$2.00 / 1M in · $8.00 / 1M out',
    highlights: [
      'Configurable reasoning effort (low, medium, high) for speed vs. verification',
      'Parallel structured tool calling with strict JSON schema adherence',
      'Native multimodal document, chart, and table comprehension',
      'Deterministic citation grounding across long context windows',
    ],
    promptLabel: 'request.json · POST /v1/chat/completions',
    promptCode: `{
  "model": "larp-1",
  "reasoning_effort": "high",
  "messages": [
    {
      "role": "user",
      "content": "Audit Q4 vendor renewals and flag overlapping SaaS seats."
    }
  ]
}`,
    outputLabel: 'response.json · structured synthesis',
    outputCode: `{
  "findings": 4,
  "annual_savings_usd": 48200,
  "actions": [
    { "vendor": "CloudMonitor", "status": "consolidate", "seats_unused": 34 },
    { "vendor": "DocVault", "status": "downgrade_tier", "seats_unused": 19 }
  ]
}`,
    metrics: [
      { label: 'MMLU-Pro', value: '86.4%', pct: '86.4%' },
      { label: 'GPQA Diamond', value: '74.8%', pct: '74.8%' },
      { label: 'BFCL Tool Accuracy', value: '91.2%', pct: '91.2%' },
      { label: '256K Context Recall', value: '98.7%', pct: '98.7%' },
    ],
  },
  'larp-1-coder': {
    id: 'larp-1-coder',
    name: 'Larp 1 Coder',
    tagline: 'Repository-scale software engineering',
    summary:
      'Engineered for multi-file refactoring, autonomous test repair, terminal tool loops, and clean diff synthesis across 512K codebase contexts.',
    context: '512,000 tokens',
    maxOutput: '65,536 tokens',
    ttft: '0.24 s',
    throughput: '188 tok/s',
    pricing: '$2.50 / 1M in · $10.00 / 1M out',
    highlights: [
      'Full-repository dependency awareness across TypeScript, Python, Rust, and Go',
      'Zero-hallucination unified diff output and AST-safe symbol edits',
      'Built-in sandboxed shell, git, and test-runner tool semantics',
      'Sub-250ms first-token latency for interactive IDE and CLI loops',
    ],
    promptLabel: 'request.json · POST /v1/chat/completions',
    promptCode: `{
  "model": "larp-1-coder",
  "messages": [
    {
      "role": "user",
      "content": "Migrate auth middleware to rotating Ed25519 JWT keys."
    }
  ],
  "tools": [{ "type": "function", "function": { "name": "apply_patch" } }]
}`,
    outputLabel: 'src/auth/verify.ts · unified diff',
    outputCode: `--- a/src/auth/verify.ts
+++ b/src/auth/verify.ts
@@ -14,7 +14,9 @@ export async function verifySession(token: string) {
-  return jwt.verify(token, process.env.JWT_PUBLIC_KEY);
+  const header = decodeProtectedHeader(token);
+  const key = await keyRing.resolve(header.kid);
+  return jwtVerify(token, key, { clockTolerance: 5 });
 }`,
    metrics: [
      { label: 'SWE-bench Verified', value: '72.6%', pct: '72.6%' },
      { label: 'LiveCodeBench', value: '81.4%', pct: '81.4%' },
      { label: 'Multi-File Refactor', value: '88.9%', pct: '88.9%' },
      { label: 'AST Patch Validity', value: '99.1%', pct: '99.1%' },
    ],
  },
};

export function ModelsView({ initial }: { initial: ModelKey }) {
  const [selectedModel, setSelectedModel] = useState<ModelKey>(initial);
  const activeSpec = MODELS[selectedModel];

  return (
    <div className="content-sheet">
      <main className="subpage-main">
        <section className="subpage-hero">
          <span className="eyebrow">Model Lineup</span>
          <h1 className="subpage-title max-w-3xl text-balance">
            Two specialized models: <em>Larp 1</em> and <em>Larp 1 Coder</em>.
          </h1>
          <p className="lede">
            Choose deep analytical reasoning or high-velocity software engineering—both accessible inside MindLarp Chat and via a unified OpenAI-compatible API.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
              Start Chat
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link href={ROUTE_PATHS.docs} className="btn btn-ghost btn-lg">
              API Documentation
            </Link>
            <Link href={ROUTE_PATHS.changelog} className="text-sm text-[#96969e] hover:text-white transition-colors ml-2">
              Model changelog →
            </Link>
          </div>
        </section>

        {/* Side-by-Side Model Cards */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-14">
          {(['larp-1', 'larp-1-coder'] as ModelKey[]).map((key) => {
            const model = MODELS[key];
            const isSelected = selectedModel === key;
            return (
              <article
                key={key}
                className={`surface-card p-7 sm:p-8 flex flex-col justify-between gap-8 ${
                  isSelected ? 'surface-card-featured' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 mb-5 border-b border-white/10">
                    <div className="flex items-baseline gap-3">
                      <h2 className="text-2xl font-medium tracking-tight text-white">{model.name}</h2>
                      <span className="mono-chip">{model.id}</span>
                    </div>
                    <span className="font-mono text-xs text-[#d4d4dc] tabular-nums">{model.context}</span>
                  </div>

                  <p className="text-sm text-[#d4d4dc] leading-relaxed mb-6">{model.summary}</p>

                  <ul className="space-y-2.5 text-sm text-[#96969e]">
                    {model.highlights.map((item) => (
                      <li key={item} className="flex items-start gap-3">
                        <span className="text-white/35 select-none">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="font-mono text-xs text-[#96969e] tabular-nums">
                    TTFT {model.ttft} · {model.throughput} · {model.pricing}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedModel(key)}
                    className={isSelected ? 'btn btn-solid' : 'btn btn-ghost'}
                  >
                    {isSelected ? 'Inspecting Trace' : 'Inspect Model'}
                  </button>
                </div>
              </article>
            );
          })}
        </section>

        {/* Interactive Trace & Benchmark Bars */}
        <section className="mb-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <span className="eyebrow">Benchmarks &amp; Execution</span>
              <h2 className="text-2xl font-medium text-white tracking-tight">
                {activeSpec.name} — {activeSpec.tagline}
              </h2>
            </div>

            <div className="seg-group self-start md:self-auto" role="tablist" aria-label="Select model to inspect">
              <button
                type="button"
                role="tab"
                aria-selected={selectedModel === 'larp-1-coder'}
                onClick={() => setSelectedModel('larp-1-coder')}
                className={`seg-btn ${selectedModel === 'larp-1-coder' ? 'is-active' : ''}`}
              >
                Larp 1 Coder
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={selectedModel === 'larp-1'}
                onClick={() => setSelectedModel('larp-1')}
                className={`seg-btn ${selectedModel === 'larp-1' ? 'is-active' : ''}`}
              >
                Larp 1
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            {activeSpec.metrics.map((metric) => (
              <div key={metric.label} className="surface-card p-5 space-y-3">
                <div className="text-3xl font-medium text-white tracking-tight tabular-nums">
                  {metric.value}
                </div>
                <div className="bench-track">
                  <div className="bench-fill-primary" style={{ width: metric.pct }} />
                </div>
                <div className="font-mono text-[11px] text-[#96969e]">{metric.label}</div>
              </div>
            ))}
          </div>

          <div className="workbench-window">
            <div className="grid grid-cols-1 lg:grid-cols-2 divide-y lg:divide-y-0 lg:divide-x divide-white/10">
              <div className="bg-[#08080b]">
                <div className="workbench-bar">
                  <span className="font-mono text-xs text-[#96969e]">{activeSpec.promptLabel}</span>
                  <span className="font-mono text-[11px] text-[#5f5f67]">application/json</span>
                </div>
                <pre className="p-6 font-mono text-xs leading-6 text-[#e4e4ec] overflow-x-auto">
                  <code>{activeSpec.promptCode}</code>
                </pre>
              </div>

              <div className="bg-[#060608]">
                <div className="workbench-bar">
                  <span className="font-mono text-xs text-[#96969e]">{activeSpec.outputLabel}</span>
                  <span className="font-mono text-[11px] text-[#5f5f67]">{activeSpec.id}</span>
                </div>
                <pre className="p-6 font-mono text-xs leading-6 text-[#d4d4dc] overflow-x-auto">
                  <code>{activeSpec.outputCode}</code>
                </pre>
              </div>
            </div>
          </div>
        </section>

        {/* Specification Matrix */}
        <section className="surface-card p-7 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <span className="eyebrow">Reference</span>
              <h2 className="text-xl font-medium text-white tracking-tight">Specification Matrix</h2>
            </div>
            <Link href={ROUTE_PATHS.pricing} className="btn btn-ghost">
              View Token Pricing
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                  <th className="py-3.5 pr-4 font-normal">Capability</th>
                  <th className="py-3.5 px-4 font-normal text-white">Larp 1</th>
                  <th className="py-3.5 pl-4 font-normal text-white">Larp 1 Coder</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc] tabular-nums">
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">API Model ID</td>
                  <td className="py-4 px-4 font-mono text-xs text-white">larp-1</td>
                  <td className="py-4 pl-4 font-mono text-xs text-white">larp-1-coder</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">Context Window</td>
                  <td className="py-4 px-4">256,000 tokens</td>
                  <td className="py-4 pl-4">512,000 tokens</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">Max Output Tokens (API-only)</td>
                  <td className="py-4 px-4">32,768 tokens</td>
                  <td className="py-4 pl-4">65,536 tokens</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">Median TTFT</td>
                  <td className="py-4 px-4">0.38 s</td>
                  <td className="py-4 pl-4">0.24 s</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">Output Speed</td>
                  <td className="py-4 px-4">142 tokens/sec</td>
                  <td className="py-4 pl-4">188 tokens/sec</td>
                </tr>
                <tr>
                  <td className="py-4 pr-4 text-[#96969e]">Primary Strength</td>
                  <td className="py-4 px-4">Deep reasoning, research, operations</td>
                  <td className="py-4 pl-4">Repository edits, diffs, CLI &amp; test agents</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs text-[#5f5f67] mt-5">
            Max output values are API-only limits. MindLarp Chat caps replies at 8,192 output tokens (Free plan: 4,096).
          </p>
        </section>
      </main>
    </div>
  );
}
