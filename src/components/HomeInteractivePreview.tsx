'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

type PreviewKey = 'larp-1-coder' | 'larp-1';

export function HomeInteractivePreview() {
  const [active, setActive] = useState<PreviewKey>('larp-1-coder');
  const [copied, setCopied] = useState(false);

  const curlSnippet =
    active === 'larp-1-coder'
      ? `curl https://api.mindlarp.com/v1/chat/completions \\
  -H "Authorization: Bearer $MINDLARP_API_KEY" \\
  -d '{"model":"larp-1-coder","messages":[{"role":"user","content":"Add sliding-window rate limiting to /api/v1/completions."}]}'`
      : `curl https://api.mindlarp.com/v1/chat/completions \\
  -H "Authorization: Bearer $MINDLARP_API_KEY" \\
  -d '{"model":"larp-1","reasoning_effort":"high","messages":[{"role":"user","content":"Analyze Q4 cloud spend spikes across 14 services."}]}'`;

  const handleCopy = () => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(curlSnippet).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div>
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <span className="eyebrow">Live Execution Trace</span>
          <h2 className="display-heading">
            Inspect real output from <em>both weights</em>.
          </h2>
        </div>

        <div className="seg-group self-start md:self-auto" role="tablist" aria-label="Select model trace">
          <button
            type="button"
            role="tab"
            aria-selected={active === 'larp-1-coder'}
            onClick={() => setActive('larp-1-coder')}
            className={`seg-btn ${active === 'larp-1-coder' ? 'is-active' : ''}`}
          >
            Larp 1 Coder
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={active === 'larp-1'}
            onClick={() => setActive('larp-1')}
            className={`seg-btn ${active === 'larp-1' ? 'is-active' : ''}`}
          >
            Larp 1
          </button>
        </div>
      </div>

      <div className="workbench-window">
        {/* Top Window Chrome */}
        <div className="workbench-bar">
          <div className="flex items-center gap-4 min-w-0">
            <div className="window-dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="font-mono text-xs text-[#96969e] truncate">
              {active === 'larp-1-coder'
                ? 'mindlarp-agent · repo: api-gateway (418,200 tokens cached)'
                : 'mindlarp-chat · session: q4-infra-audit (reasoning: high)'}
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="hidden sm:inline-flex font-mono text-[11px] text-[#96969e] tabular-nums">
              {active === 'larp-1-coder' ? '0.24 s TTFT · 188 tok/s' : '0.38 s TTFT · 142 tok/s'}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] font-mono text-[11px] text-[#f5f5f3] cursor-pointer transition-colors"
            >
              {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
              <span>{copied ? 'Copied cURL' : 'Copy cURL'}</span>
            </button>
          </div>
        </div>

        {/* Split Workbench Body */}
        <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] divide-y lg:divide-y-0 lg:divide-x divide-white/10">
          {/* Left Column: Task / Reasoning Trace */}
          <div className="p-6 flex flex-col justify-between gap-6 bg-[#0a0a0d]">
            <div className="space-y-5">
              <div>
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#5f5f67] mb-2">
                  User Prompt
                </div>
                <p className="text-sm text-[#f5f5f3] leading-relaxed">
                  {active === 'larp-1-coder'
                    ? 'Add sliding-window rate limiting middleware to /api/v1/completions and verify existing auth tests still pass.'
                    : 'Analyze Q4 cloud spend spikes across 14 microservices and return an executive rightsizing plan in strict JSON.'}
                </p>
              </div>

              <div className="border-t border-white/[0.07] pt-4">
                <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#5f5f67] mb-2.5">
                  {active === 'larp-1-coder' ? 'Agent Tool Loop' : 'Reasoning Steps'}
                </div>

                {active === 'larp-1-coder' ? (
                  <ul className="space-y-2 font-mono text-xs text-[#96969e]">
                    <li className="flex items-center justify-between">
                      <span>1. read_tree (142 files)</span>
                      <span className="text-white/45">48 ms</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>2. apply_patch (rateLimit.ts)</span>
                      <span className="text-emerald-400/90">+8 -1</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>3. run_tests (vitest)</span>
                      <span className="text-emerald-400/90">38/38 pass</span>
                    </li>
                  </ul>
                ) : (
                  <ul className="space-y-2 font-mono text-xs text-[#96969e]">
                    <li className="flex items-center justify-between">
                      <span>1. ingest billing CSVs</span>
                      <span className="text-white/45">194K tok</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>2. isolate p99 GPU idle</span>
                      <span className="text-white/45">3 clusters</span>
                    </li>
                    <li className="flex items-center justify-between">
                      <span>3. validate json_schema</span>
                      <span className="text-emerald-400/90">strict ok</span>
                    </li>
                  </ul>
                )}
              </div>
            </div>

            <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between text-xs">
              <Link href={ROUTE_PATHS.models} className="text-[#96969e] hover:text-white transition-colors">
                Model specs →
              </Link>
              <a
                href={CHAT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#f5f5f3] font-medium hover:opacity-80 transition-opacity"
              >
                Run in Chat
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Code / Artifact Output */}
          <div className="p-6 bg-[#060608] overflow-x-auto">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-white/[0.07] font-mono text-xs text-[#96969e]">
              <span>
                {active === 'larp-1-coder'
                  ? 'src/middleware/rateLimit.ts · unified diff'
                  : 'response.output · application/json'}
              </span>
              <span className="text-white/40">{active}</span>
            </div>

            {active === 'larp-1-coder' ? (
              <pre className="font-mono text-xs sm:text-[12.5px] leading-6 text-[#d4d4dc]">
                <code>
                  <span className="diff-line-meta">@@ -8,7 +8,14 @@ export async function checkQuota(keyId: string) &#123;</span>
                  {'\n'}
                  <span>   const tier = await resolveWorkspaceTier(keyId);</span>
                  {'\n'}
                  <span className="diff-line-del">-  return &#123; allowed: true, limit: tier.rpm &#125;;</span>
                  <span className="diff-line-add">+  const windowStart = Math.floor(Date.now() / 60_000) * 60_000;</span>
                  <span className="diff-line-add">+  const count = await redis.hincrby(`rl:$&#123;keyId&#125;`, String(windowStart), 1);</span>
                  <span className="diff-line-add">+  if (count === 1) await redis.pexpire(`rl:$&#123;keyId&#125;`, 120_000);</span>
                  <span className="diff-line-add">+</span>
                  <span className="diff-line-add">+  if (count &gt; tier.rpm) &#123;</span>
                  <span className="diff-line-add">+    return &#123; allowed: false, limit: tier.rpm, retryAfterSec: 12 &#125;;</span>
                  <span className="diff-line-add">+  &#125;</span>
                  <span className="diff-line-add">+  return &#123; allowed: true, limit: tier.rpm, remaining: tier.rpm - count &#125;;</span>
                  <span> &#125;</span>
                </code>
              </pre>
            ) : (
              <pre className="font-mono text-xs sm:text-[12.5px] leading-6 text-[#d4d4dc]">
                <code>{`{
  "anomalies_detected": 3,
  "projected_monthly_savings_usd": 18450,
  "confidence": 0.97,
  "actions": [
    {
      "service": "inference-worker-pool",
      "change": "Migrate off-peak replicas to spot capacity",
      "monthly_delta_usd": -9800
    },
    {
      "service": "retrieval-gateway",
      "change": "Enable 2048-token system prefix caching",
      "monthly_delta_usd": -5250
    },
    {
      "service": "staging-postgres-ro",
      "change": "Suspend read-replicas outside 08:00-20:00 UTC",
      "monthly_delta_usd": -3400
    }
  ]
}`}</code>
              </pre>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
