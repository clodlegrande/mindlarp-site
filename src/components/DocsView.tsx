'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { CHAT_URL, ROUTE_PATHS } from '@/types';

type DocSection = 'quickstart' | 'models' | 'tools' | 'limits';
type CodeLang = 'curl' | 'typescript' | 'python';

const CODE_EXAMPLES: Record<CodeLang, string> = {
  curl: `curl https://api.mindlarp.com/v1/chat/completions \\
  -H "Authorization: Bearer $MINDLARP_API_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "model": "larp-1",
    "messages": [
      { "role": "system", "content": "You are a concise operational analyst." },
      { "role": "user", "content": "Summarize key risks in migrating to multi-region active-active." }
    ],
    "temperature": 0.2
  }'`,
  typescript: `import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.MINDLARP_API_KEY,
  baseURL: "https://api.mindlarp.com/v1",
});

const response = await client.chat.completions.create({
  model: "larp-1-coder",
  messages: [
    { role: "user", content: "Write a zero-allocation ring buffer in TypeScript." },
  ],
  stream: true,
});

for await (const chunk of response) {
  process.stdout.write(chunk.choices[0]?.delta?.content ?? "");
}`,
  python: `from openai import OpenAI
import os

client = OpenAI(
    api_key=os.environ["MINDLARP_API_KEY"],
    base_url="https://api.mindlarp.com/v1",
)

completion = client.chat.completions.create(
    model="larp-1",
    reasoning_effort="high",
    messages=[
        {"role": "user", "content": "Generate a weekly incident postmortem template."}
    ],
)

print(completion.choices[0].message.content)`,
};

const TOOL_EXAMPLE = `{
  "model": "larp-1-coder",
  "messages": [
    { "role": "user", "content": "Run the unit suite and patch any failing assertions." }
  ],
  "tools": [
    {
      "type": "function",
      "function": {
        "name": "run_tests",
        "description": "Execute test runner in repository root",
        "parameters": {
          "type": "object",
          "properties": {
            "pattern": { "type": "string" }
          },
          "required": ["pattern"]
        }
      }
    }
  ]
}`;

const SIDEBAR_LINKS: Array<{ id: DocSection; label: string; subtitle: string }> = [
  { id: 'quickstart', label: '01. Quickstart', subtitle: 'Auth & first API call' },
  { id: 'models', label: '02. Models & Params', subtitle: 'Larp 1 & Larp 1 Coder' },
  { id: 'tools', label: '03. Tool Execution', subtitle: 'Schemas & SSE streaming' },
  { id: 'limits', label: '04. Rate Limits & Errors', subtitle: 'Quotas & status codes' },
];

export function DocsView() {
  const [activeSection, setActiveSection] = useState<DocSection>('quickstart');
  const [codeLang, setCodeLang] = useState<CodeLang>('typescript');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).catch(() => {});
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 1800);
  };

  return (
    <div className="content-sheet">
      <main className="subpage-main">
        <section className="subpage-hero">
          <span className="eyebrow">Developer Documentation</span>
          <h1 className="subpage-title max-w-3xl text-balance">
            Build with <em>MindLarp</em> in minutes.
          </h1>
          <p className="lede">
            Drop-in OpenAI-compatible REST endpoints and SDK integration for Larp 1 and Larp 1 Coder, or start directly inside MindLarp Chat.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid btn-lg">
              Start Chat
              <ArrowUpRight className="w-4 h-4" />
            </a>
            <Link href={ROUTE_PATHS.pricing} className="btn btn-ghost btn-lg">
              View API Pricing
            </Link>
          </div>
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-8 items-start">
          <aside className="surface-card p-4 lg:sticky lg:top-24">
            <div className="font-mono text-[11px] uppercase tracking-wider text-[#5f5f67] px-3 pb-3">
              Documentation
            </div>
            <nav className="flex flex-col gap-1" aria-label="Documentation sections">
              {SIDEBAR_LINKS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full text-left px-3 py-2.5 rounded-lg border transition-colors cursor-pointer ${
                      isActive
                        ? 'border-white/20 bg-white/[0.07] text-white'
                        : 'border-transparent text-[#96969e] hover:text-white hover:bg-white/[0.03]'
                    }`}
                  >
                    <div className="text-sm font-medium">{item.label}</div>
                    <div className="text-xs text-[#5f5f67] mt-0.5">{item.subtitle}</div>
                  </button>
                );
              })}
            </nav>

            <div className="hairline-divider my-4" />

            <div className="px-3 py-1 text-xs text-[#96969e] space-y-1">
              <div className="font-mono text-[10px] uppercase tracking-wider text-[#5f5f67]">Base URL</div>
              <div className="font-mono text-white/90 break-all">https://api.mindlarp.com/v1</div>
            </div>
          </aside>

          <div className="min-w-0">
            {activeSection === 'quickstart' && (
              <section className="surface-card p-7 sm:p-9 space-y-7">
                <div>
                  <span className="eyebrow">01 / Quickstart</span>
                  <h2 className="text-2xl font-medium text-white tracking-tight">Authentication &amp; First Call</h2>
                  <p className="text-sm text-[#96969e] mt-2 leading-relaxed">
                    MindLarp exposes an OpenAI-compatible HTTP interface. Point your existing OpenAI SDK or HTTP client to{' '}
                    <code className="text-white/90">https://api.mindlarp.com/v1</code> and authenticate with your bearer token.
                  </p>
                </div>

                <div className="workbench-window p-4 sm:px-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <div className="font-mono text-[10.5px] uppercase tracking-wider text-[#5f5f67] mb-1">Environment Variable</div>
                    <code className="text-sm text-white font-mono">export MINDLARP_API_KEY=&quot;ml_live_...&quot;</code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy('env', 'export MINDLARP_API_KEY="ml_live_..."')}
                    className="btn btn-ghost"
                  >
                    {copiedId === 'env' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedId === 'env' ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="workbench-window">
                  <div className="workbench-bar">
                    <div className="seg-group" role="tablist" aria-label="Code language">
                      {(['typescript', 'python', 'curl'] as CodeLang[]).map((lang) => (
                        <button
                          key={lang}
                          type="button"
                          role="tab"
                          aria-selected={codeLang === lang}
                          onClick={() => setCodeLang(lang)}
                          className={`seg-btn ${codeLang === lang ? 'is-active' : ''}`}
                        >
                          {lang === 'typescript' ? 'TypeScript' : lang === 'python' ? 'Python' : 'cURL'}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy('quickstart-code', CODE_EXAMPLES[codeLang])}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] font-mono text-[11px] text-[#f5f5f3] cursor-pointer transition-colors"
                    >
                      {copiedId === 'quickstart-code' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === 'quickstart-code' ? 'Copied' : 'Copy snippet'}</span>
                    </button>
                  </div>

                  <pre className="p-6 font-mono text-xs sm:text-[13px] leading-6 text-[#e4e4ec] overflow-x-auto bg-[#060608]">
                    <code>{CODE_EXAMPLES[codeLang]}</code>
                  </pre>
                </div>
              </section>
            )}

            {activeSection === 'models' && (
              <section className="surface-card p-7 sm:p-9 space-y-7">
                <div>
                  <span className="eyebrow">02 / Models &amp; Parameters</span>
                  <h2 className="text-2xl font-medium text-white tracking-tight">Models &amp; Request Fields</h2>
                  <p className="text-sm text-[#96969e] mt-2 leading-relaxed">
                    Select <code className="text-white/90">larp-1</code> for reasoning, planning, and structured analysis, or{' '}
                    <code className="text-white/90">larp-1-coder</code> for software engineering, terminal workflows, and repository diffs.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                        <th className="py-3 pr-4 font-normal">Model ID</th>
                        <th className="py-3 px-4 font-normal">Context Window</th>
                        <th className="py-3 px-4 font-normal">Max Output</th>
                        <th className="py-3 pl-4 font-normal">Recommended Use</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc] tabular-nums">
                      <tr>
                        <td className="py-3.5 pr-4 font-mono text-xs text-white">larp-1</td>
                        <td className="py-3.5 px-4">256,000</td>
                        <td className="py-3.5 px-4">32,768</td>
                        <td className="py-3.5 pl-4 text-[#96969e]">General reasoning, research, tool orchestration</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 font-mono text-xs text-white">larp-1-coder</td>
                        <td className="py-3.5 px-4">512,000</td>
                        <td className="py-3.5 px-4">65,536</td>
                        <td className="py-3.5 pl-4 text-[#96969e]">Code generation, multi-file diffs, CI/CLI agents</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div>
                  <h3 className="text-base font-medium text-white mb-3">Request Parameters</h3>
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                          <th className="py-2.5 pr-4 font-normal">Parameter</th>
                          <th className="py-2.5 px-4 font-normal">Type</th>
                          <th className="py-2.5 pl-4 font-normal">Description</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc]">
                        <tr>
                          <td className="py-3 pr-4 font-mono text-xs text-white">reasoning_effort</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#96969e]">&quot;low&quot; | &quot;medium&quot; | &quot;high&quot;</td>
                          <td className="py-3 pl-4 text-[#96969e]">Controls thinking token budget prior to final response.</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-mono text-xs text-white">temperature</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#96969e]">number (0.0 – 1.5)</td>
                          <td className="py-3 pl-4 text-[#96969e]">Defaults to 0.2 for Larp 1 Coder and 0.6 for Larp 1.</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-mono text-xs text-white">stream</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#96969e]">boolean</td>
                          <td className="py-3 pl-4 text-[#96969e]">Enables Server-Sent Events (SSE) token streaming.</td>
                        </tr>
                        <tr>
                          <td className="py-3 pr-4 font-mono text-xs text-white">response_format</td>
                          <td className="py-3 px-4 font-mono text-xs text-[#96969e]">json_schema</td>
                          <td className="py-3 pl-4 text-[#96969e]">Enforces strict JSON Schema output validation.</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </section>
            )}

            {activeSection === 'tools' && (
              <section className="surface-card p-7 sm:p-9 space-y-7">
                <div>
                  <span className="eyebrow">03 / Tool Execution</span>
                  <h2 className="text-2xl font-medium text-white tracking-tight">Parallel Tools &amp; Streaming</h2>
                  <p className="text-sm text-[#96969e] mt-2 leading-relaxed">
                    Both <code className="text-white/90">larp-1</code> and <code className="text-white/90">larp-1-coder</code> support parallel function calling and deterministic SSE deltas for real-time agent loops.
                  </p>
                </div>

                <div className="workbench-window">
                  <div className="workbench-bar">
                    <span className="font-mono text-xs text-[#96969e]">Parallel Function Schema</span>
                    <button
                      type="button"
                      onClick={() => handleCopy('tool-code', TOOL_EXAMPLE)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded border border-white/12 bg-white/[0.04] hover:bg-white/[0.08] font-mono text-[11px] text-[#f5f5f3] cursor-pointer transition-colors"
                    >
                      {copiedId === 'tool-code' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedId === 'tool-code' ? 'Copied' : 'Copy JSON'}</span>
                    </button>
                  </div>
                  <pre className="p-6 font-mono text-xs sm:text-[13px] leading-6 text-[#e4e4ec] overflow-x-auto bg-[#060608]">
                    <code>{TOOL_EXAMPLE}</code>
                  </pre>
                </div>

                <div className="border-t border-white/10 pt-5 space-y-1.5">
                  <div className="text-sm font-medium text-white">Automatic Prompt Caching</div>
                  <p className="text-sm text-[#96969e] leading-relaxed">
                    System instructions and repository prefixes longer than 2,048 tokens are automatically cached across consecutive turns, reducing input token costs by 75% and cutting TTFT latency.
                  </p>
                </div>
              </section>
            )}

            {activeSection === 'limits' && (
              <section className="surface-card p-7 sm:p-9 space-y-7">
                <div>
                  <span className="eyebrow">04 / Rate Limits</span>
                  <h2 className="text-2xl font-medium text-white tracking-tight">Rate Limits &amp; Error Codes</h2>
                  <p className="text-sm text-[#96969e] mt-2 leading-relaxed">
                    Quotas scale automatically with your MindLarp subscription or organization spend tier.
                  </p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                        <th className="py-3 pr-4 font-normal">Plan</th>
                        <th className="py-3 px-4 font-normal">Requests / min</th>
                        <th className="py-3 px-4 font-normal">Tokens / min</th>
                        <th className="py-3 pl-4 font-normal">Concurrent Streams</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc] tabular-nums">
                      <tr>
                        <td className="py-3.5 pr-4 text-white">Free</td>
                        <td className="py-3.5 px-4">20 RPM</td>
                        <td className="py-3.5 px-4">100,000 TPM</td>
                        <td className="py-3.5 pl-4">2</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-white">Pro</td>
                        <td className="py-3.5 px-4">250 RPM</td>
                        <td className="py-3.5 px-4">1,500,000 TPM</td>
                        <td className="py-3.5 pl-4">25</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-white">Plus</td>
                        <td className="py-3.5 px-4">500 RPM</td>
                        <td className="py-3.5 px-4">3,000,000 TPM</td>
                        <td className="py-3.5 pl-4">50</td>
                      </tr>
                      <tr>
                        <td className="py-3.5 pr-4 text-white">Studio</td>
                        <td className="py-3.5 px-4">1,000 RPM</td>
                        <td className="py-3.5 px-4">6,000,000 TPM</td>
                        <td className="py-3.5 pl-4">100</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                  <div className="p-4 rounded-lg border border-white/10 bg-[#070709]">
                    <div className="font-mono text-white text-xs mb-1">401 Unauthorized</div>
                    <p className="text-xs text-[#96969e] leading-relaxed">
                      Invalid or revoked API key in the Authorization header.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-white/10 bg-[#070709]">
                    <div className="font-mono text-white text-xs mb-1">429 Rate Limited</div>
                    <p className="text-xs text-[#96969e] leading-relaxed">
                      Quota exceeded. Respect the <code className="text-white/80">Retry-After</code> header.
                    </p>
                  </div>
                  <div className="p-4 rounded-lg border border-white/10 bg-[#070709]">
                    <div className="font-mono text-white text-xs mb-1">503 Overloaded</div>
                    <p className="text-xs text-[#96969e] leading-relaxed">
                      Transient upstream pressure; retry with exponential backoff.
                    </p>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
