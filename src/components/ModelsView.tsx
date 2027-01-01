'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, Code2, Cpu, Terminal } from 'lucide-react';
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
  highlights: string[];
  promptLabel: string;
  promptCode: string;
  outputLabel: string;
  outputCode: string;
  metrics: Array<{ label: string; value: string }>;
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
    highlights: [
      'Configurable reasoning effort for speed vs. deep verification',
      'Parallel structured tool calling with strict JSON schema adherence',
      'Native multimodal document, chart, and table comprehension',
      'Deterministic citation grounding across long context windows',
    ],
    promptLabel: 'Workflow Orchestration Request',
    promptCode: `POST https://api.mindlarp.com/v1/chat/completions
{
  "model": "larp-1",
  "reasoning_effort": "high",
  "messages": [
    { "role": "user", "content": "Audit Q4 vendor renewals and flag overlapping SaaS seats." }
  ]
}`,
    outputLabel: 'Structured Plan',
    outputCode: `{
  "findings": 4,
  "annual_savings_usd": 48200,
  "actions": [
    { "vendor": "CloudMonitor", "status": "consolidate", "seats_unused": 34 },
    { "vendor": "DocVault", "status": "downgrade_tier", "seats_unused": 19 }
  ]
}`,
    metrics: [
      { label: 'MMLU-Pro', value: '86.4%' },
      { label: 'GPQA Diamond', value: '74.8%' },
      { label: 'BFCL Tool Accuracy', value: '91.2%' },
      { label: 'Long-Context Recall (256K)', value: '98.7%' },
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
    highlights: [
      'Full-repository dependency awareness across TypeScript, Python, Rust, and Go',
      'Zero-hallucination unified diff output and AST-safe symbol edits',
      'Built-in sandboxed shell, git, and test-runner tool semantics',
      'Sub-250ms first-token latency for interactive IDE and CLI loops',
    ],
    promptLabel: 'Agentic Patch Request',
    promptCode: `POST https://api.mindlarp.com/v1/chat/completions
{
  "model": "larp-1-coder",
  "messages": [
    { "role": "user", "content": "Migrate auth middleware to rotating Ed25519 JWT keys without breaking active sessions." }
  ],
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "apply_patch",
        "description": "Apply a unified diff to the repository",
        "parameters": {
          "type": "object",
          "properties": {
            "patch": { "type": "string" }
          },
          "required": ["patch"]
        }
      }
    }
  ]
}`,
    outputLabel: 'Verified Unified Diff',
    outputCode: `--- a/src/auth/verify.ts
+++ b/src/auth/verify.ts
@@ -14,7 +14,9 @@ export async function verifySession(token: string) {
-  return jwt.verify(token, process.env.JWT_PUBLIC_KEY);
+  const header = decodeProtectedHeader(token);
+  const key = await keyRing.resolve(header.kid);
+  return jwtVerify(token, key, { clockTolerance: 5 });
 }`,
    metrics: [
      { label: 'SWE-bench Verified', value: '72.6%' },
      { label: 'LiveCodeBench', value: '81.4%' },
      { label: 'Multi-File Refactor Pass@1', value: '88.9%' },
      { label: 'Codebase Context', value: '512K' },
    ],
  },
};

export function ModelsView() {
  const [selectedModel, setSelectedModel] = useState<ModelKey>('larp-1');
  const activeSpec = MODELS[selectedModel];

  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <div className="badge appear appear--pop" style={{ ['--d' as string]: '0.05s' }}>
          <svg className="badge-star" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
          </svg>
          <span>Model Architecture</span>
        </div>

        <h1 className="subpage-title max-w-3xl text-balance">
          Two purpose-built models: <em>Larp 1</em> and <em>Larp 1 Coder</em>.
        </h1>

        <p className="lede">
          Choose deep analytical reasoning or high-velocity software engineering—both accessible inside MindLarp Chat and via a unified OpenAI-compatible API.
        </p>

        <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
          <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Start Chat
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link href={ROUTE_PATHS.docs} className="btn btn-ghost hero-ghost">
            API Documentation
          </Link>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={ROUTE_PATHS.changelog} className="text-sm text-[#9a9a9a] hover:text-white transition-colors">
            Model changelog →
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
        {(['larp-1', 'larp-1-coder'] as ModelKey[]).map((key) => {
          const model = MODELS[key];
          const isSelected = selectedModel === key;
          return (
            <div
              key={key}
              className={`glass-panel glass-panel-interactive p-7 sm:p-8 flex flex-col justify-between gap-7 ${
                isSelected ? 'glass-panel-featured' : ''
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-9 h-9 rounded-lg border border-white/15 bg-white/5 flex items-center justify-center text-white">
                      {key === 'larp-1' ? <Cpu className="w-4 h-4" /> : <Code2 className="w-4 h-4" />}
                    </span>
                    <div>
                      <h2 className="text-xl font-medium tracking-tight text-white">{model.name}</h2>
                      <p className="text-xs text-[#9a9a9a] font-mono">{model.id}</p>
                    </div>
                  </div>
                  <span className="text-xs text-[#d8d8d8] tabular-nums">{model.context}</span>
                </div>

                <p className="text-sm text-[#d8d8d8] leading-relaxed mb-5">{model.summary}</p>

                <ul className="space-y-2.5 text-sm text-[#9a9a9a]">
                  {model.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <div className="hairline-divider mb-5" />
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs text-[#9a9a9a] tabular-nums">
                    <span>TTFT {model.ttft}</span>
                    <span aria-hidden="true">·</span>
                    <span>{model.throughput}</span>
                    <span aria-hidden="true">·</span>
                    <span>Max {model.maxOutput}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedModel(key)}
                    className={isSelected ? 'btn btn-solid' : 'btn btn-ghost'}
                    style={{ height: '36px', padding: '0 14px', fontSize: '13px' }}
                  >
                    {isSelected ? 'Inspecting Trace' : 'Inspect Model'}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      <section className="glass-panel p-7 sm:p-8 mb-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-medium text-white tracking-tight">
              {activeSpec.name} — Execution &amp; Benchmarks
            </h2>
            <p className="text-sm text-[#9a9a9a] mt-1">{activeSpec.tagline}</p>
          </div>

          <div className="metal-tab-group" role="tablist" aria-label="Select model to inspect">
            <button
              type="button"
              role="tab"
              aria-selected={selectedModel === 'larp-1'}
              onClick={() => setSelectedModel('larp-1')}
              className={`metal-tab ${selectedModel === 'larp-1' ? 'is-active' : ''}`}
            >
              Larp 1
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedModel === 'larp-1-coder'}
              onClick={() => setSelectedModel('larp-1-coder')}
              className={`metal-tab ${selectedModel === 'larp-1-coder' ? 'is-active' : ''}`}
            >
              Larp 1 Coder
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          {activeSpec.metrics.map((metric) => (
            <div key={metric.label} className="glass-well p-4 sm:p-5">
              <div className="text-2xl font-medium text-white tracking-tight tabular-nums">
                {metric.value}
              </div>
              <div className="text-xs text-[#9a9a9a] mt-1.5">{metric.label}</div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="glass-well overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-xs text-[#9a9a9a]">
              <span className="flex items-center gap-2">
                <Terminal className="w-3.5 h-3.5 text-white/70" />
                {activeSpec.promptLabel}
              </span>
              <span className="font-mono text-white/60">JSON</span>
            </div>
            <pre className="p-5 text-xs leading-relaxed text-[#e5e5e5] overflow-x-auto">
              <code>{activeSpec.promptCode}</code>
            </pre>
          </div>

          <div className="glass-well overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 text-xs text-[#9a9a9a]">
              <span>{activeSpec.outputLabel}</span>
              <span className="font-mono text-white/60">{activeSpec.id}</span>
            </div>
            <pre className="p-5 text-xs leading-relaxed text-[#d8d8d8] overflow-x-auto">
              <code>{activeSpec.outputCode}</code>
            </pre>
          </div>
        </div>
      </section>

      <section className="glass-panel p-7 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-lg font-medium text-white tracking-tight">Specification Matrix</h2>
            <p className="text-sm text-[#9a9a9a] mt-1">
              Side-by-side limits and capabilities for production deployments.
            </p>
          </div>
          <Link
            href={ROUTE_PATHS.pricing}
            className="btn btn-ghost"
            style={{ height: '36px', padding: '0 14px', fontSize: '13px' }}
          >
            View Token Pricing
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b border-white/12 text-[#9a9a9a] text-xs">
                <th className="py-3.5 pr-4 font-medium">Capability</th>
                <th className="py-3.5 px-4 font-medium text-white">Larp 1</th>
                <th className="py-3.5 pl-4 font-medium text-white">Larp 1 Coder</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10 text-[#d8d8d8] tabular-nums">
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">API Model ID</td>
                <td className="py-4 px-4 font-mono text-xs">larp-1</td>
                <td className="py-4 pl-4 font-mono text-xs">larp-1-coder</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">Context Window</td>
                <td className="py-4 px-4">256,000 tokens</td>
                <td className="py-4 pl-4">512,000 tokens</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">Max Output Tokens (API-only)</td>
                <td className="py-4 px-4">32,768 tokens</td>
                <td className="py-4 pl-4">65,536 tokens</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">Median TTFT</td>
                <td className="py-4 px-4">0.38 s</td>
                <td className="py-4 pl-4">0.24 s</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">Output Speed</td>
                <td className="py-4 px-4">142 tokens/sec</td>
                <td className="py-4 pl-4">188 tokens/sec</td>
              </tr>
              <tr className="hover:bg-white/[0.025] transition-colors">
                <td className="py-4 pr-4 text-[#9a9a9a]">Primary Strength</td>
                <td className="py-4 px-4">Deep reasoning, research, operations</td>
                <td className="py-4 pl-4">Repository edits, diffs, CLI &amp; test agents</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#9a9a9a] mt-4">
          Max output values are API-only limits. MindLarp Chat caps replies at 8,192 output
          tokens (Free plan: 4,096); the full ceiling applies to direct API usage.
        </p>
      </section>
    </main>
  );
}
