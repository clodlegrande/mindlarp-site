'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, BookOpen, Check, Copy } from 'lucide-react';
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
    <main className="subpage-main">
      <section className="subpage-hero">
        <div className="badge appear appear--pop" style={{ ['--d' as string]: '0.05s' }}>
          <BookOpen className="w-4 h-4 text-white" />
          <span>Developer Documentation</span>
        </div>

        <h1 className="subpage-title max-w-3xl text-balance">
          Build with <em>MindLarp</em> in minutes.
        </h1>

        <p className="lede">
          Drop-in OpenAI-compatible REST endpoints and SDK integration for Larp 1 and Larp 1 Coder, or start directly inside MindLarp Chat.
        </p>

        <div className="hero-actions" style={{ justifyContent: 'flex-start' }}>
          <a href={CHAT_URL} target="_blank" rel="noopener noreferrer" className="btn btn-solid">
            Start Chat
            <ArrowUpRight className="w-4 h-4" />
          </a>
          <Link href={ROUTE_PATHS.pricing} className="btn btn-ghost hero-ghost">
            View API Pricing
          </Link>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 items-start">
        <aside className="glass-panel p-4 lg:sticky lg:top-6">
          <div className="text-xs font-medium text-[#9a9a9a] px-3 pb-3">Documentation</div>
          <nav className="flex flex-col gap-1.5" aria-label="Documentation sections">
            {SIDEBAR_LINKS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-lg border transition-all cursor-pointer ${
                    isActive
                      ? 'border-white/40 bg-white/10 text-white'
                      : 'border-transparent text-[#9a9a9a] hover:text-white hover:bg-white/5'
                  }`}
                >
                  <div className="text-sm font-medium">{item.label}</div>
                  <div className="text-xs text-[#9a9a9a] mt-0.5">{item.subtitle}</div>
                </button>
              );
            })}
          </nav>

          <div className="hairline-divider my-4" />

          <div className="px-3 py-1 text-xs text-[#9a9a9a] space-y-1.5">
            <div>Base URL</div>
            <div className="font-mono text-white/90 break-all">https://api.mindlarp.com/v1</div>
          </div>
        </aside>

        <div className="space-y-6">
          {activeSection === 'quickstart' && (
            <section className="glass-panel p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">01. Quickstart</h2>
                <p className="text-sm text-[#9a9a9a] mt-2 leading-relaxed">
                  MindLarp exposes an OpenAI-compatible HTTP interface. Point your existing OpenAI SDK or HTTP client to{' '}
                  <code className="text-white/90">https://api.mindlarp.com/v1</code> and authenticate with your bearer token.
                </p>
              </div>

              <div className="glass-well p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="text-xs text-[#9a9a9a]">Environment Variable</div>
                  <code className="text-sm text-white font-mono">export MINDLARP_API_KEY="ml_live_..."</code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy('env', 'export MINDLARP_API_KEY="ml_live_..."')}
                  className="btn btn-ghost"
                  style={{ height: '34px', padding: '0 12px', fontSize: '12.5px' }}
                >
                  {copiedId === 'env' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'env' ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="metal-tab-group" role="tablist" aria-label="Code language">
                    {(['typescript', 'python', 'curl'] as CodeLang[]).map((lang) => (
                      <button
                        key={lang}
                        type="button"
                        role="tab"
                        aria-selected={codeLang === lang}
                        onClick={() => setCodeLang(lang)}
                        className={`metal-tab ${codeLang === lang ? 'is-active' : ''}`}
                      >
                        {lang === 'typescript' ? 'TypeScript' : lang === 'python' ? 'Python' : 'cURL'}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleCopy('quickstart-code', CODE_EXAMPLES[codeLang])}
                    className="btn btn-ghost"
                    style={{ height: '34px', padding: '0 12px', fontSize: '12.5px' }}
                  >
                    {copiedId === 'quickstart-code' ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedId === 'quickstart-code' ? 'Copied' : 'Copy snippet'}</span>
                  </button>
                </div>

                <div className="glass-well overflow-hidden">
                  <pre className="p-5 text-xs sm:text-[13px] leading-relaxed text-[#e5e5e5] overflow-x-auto">
                    <code>{CODE_EXAMPLES[codeLang]}</code>
                  </pre>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'models' && (
            <section className="glass-panel p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">02. Models &amp; Parameters</h2>
                <p className="text-sm text-[#9a9a9a] mt-2 leading-relaxed">
                  Select <code className="text-white/90">larp-1</code> for reasoning, planning, and structured analysis, or{' '}
                  <code className="text-white/90">larp-1-coder</code> for software engineering, terminal workflows, and repository diffs.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/12 text-[#9a9a9a] text-xs">
                      <th className="py-3 pr-4 font-medium">Model ID</th>
                      <th className="py-3 px-4 font-medium">Context Window</th>
                      <th className="py-3 px-4 font-medium">Max Output</th>
                      <th className="py-3 pl-4 font-medium">Recommended Use</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-[#d8d8d8] tabular-nums">
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 font-mono text-xs text-white">larp-1</td>
                      <td className="py-3.5 px-4">256,000</td>
                      <td className="py-3.5 px-4">32,768</td>
                      <td className="py-3.5 pl-4 text-[#9a9a9a]">General reasoning, research, tool orchestration</td>
                    </tr>
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 font-mono text-xs text-white">larp-1-coder</td>
                      <td className="py-3.5 px-4">512,000</td>
                      <td className="py-3.5 px-4">65,536</td>
                      <td className="py-3.5 pl-4 text-[#9a9a9a]">Code generation, multi-file diffs, CI/CLI agents</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-base font-medium text-white mb-3">Request Parameters</h3>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm border-collapse">
                    <thead>
                      <tr className="border-b border-white/12 text-[#9a9a9a] text-xs">
                        <th className="py-2.5 pr-4 font-medium">Parameter</th>
                        <th className="py-2.5 px-4 font-medium">Type</th>
                        <th className="py-2.5 pl-4 font-medium">Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/10 text-[#d8d8d8]">
                      <tr className="hover:bg-white/[0.025] transition-colors">
                        <td className="py-3 pr-4 font-mono text-xs text-white">reasoning_effort</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#9a9a9a]">&quot;low&quot; | &quot;medium&quot; | &quot;high&quot;</td>
                        <td className="py-3 pl-4 text-[#9a9a9a]">Controls thinking token budget prior to final response.</td>
                      </tr>
                      <tr className="hover:bg-white/[0.025] transition-colors">
                        <td className="py-3 pr-4 font-mono text-xs text-white">temperature</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#9a9a9a]">number (0.0 – 1.5)</td>
                        <td className="py-3 pl-4 text-[#9a9a9a]">Defaults to 0.2 for Larp 1 Coder and 0.6 for Larp 1.</td>
                      </tr>
                      <tr className="hover:bg-white/[0.025] transition-colors">
                        <td className="py-3 pr-4 font-mono text-xs text-white">stream</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#9a9a9a]">boolean</td>
                        <td className="py-3 pl-4 text-[#9a9a9a]">Enables Server-Sent Events (SSE) token streaming.</td>
                      </tr>
                      <tr className="hover:bg-white/[0.025] transition-colors">
                        <td className="py-3 pr-4 font-mono text-xs text-white">response_format</td>
                        <td className="py-3 px-4 font-mono text-xs text-[#9a9a9a]">json_schema</td>
                        <td className="py-3 pl-4 text-[#9a9a9a]">Enforces strict JSON Schema output validation.</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </section>
          )}

          {activeSection === 'tools' && (
            <section className="glass-panel p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">03. Tool Execution &amp; Streaming</h2>
                <p className="text-sm text-[#9a9a9a] mt-2 leading-relaxed">
                  Both <code className="text-white/90">larp-1</code> and <code className="text-white/90">larp-1-coder</code> support parallel function calling and deterministic SSE deltas for real-time agent loops.
                </p>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-xs text-[#9a9a9a]">Parallel Function Schema</span>
                <button
                  type="button"
                  onClick={() => handleCopy('tool-code', TOOL_EXAMPLE)}
                  className="btn btn-ghost"
                  style={{ height: '34px', padding: '0 12px', fontSize: '12.5px' }}
                >
                  {copiedId === 'tool-code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedId === 'tool-code' ? 'Copied' : 'Copy JSON'}</span>
                </button>
              </div>

              <div className="glass-well overflow-hidden">
                <pre className="p-5 text-xs sm:text-[13px] leading-relaxed text-[#e5e5e5] overflow-x-auto">
                  <code>{TOOL_EXAMPLE}</code>
                </pre>
              </div>

              <div className="glass-well p-5 space-y-2">
                <div className="text-sm font-medium text-white">Prompt Caching</div>
                <p className="text-sm text-[#9a9a9a] leading-relaxed">
                  System instructions and repository prefixes longer than 2,048 tokens are automatically cached across consecutive turns, reducing input token costs by 75% and cutting TTFT latency.
                </p>
              </div>
            </section>
          )}

          {activeSection === 'limits' && (
            <section className="glass-panel p-7 sm:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-medium text-white tracking-tight">04. Rate Limits &amp; Error Codes</h2>
                <p className="text-sm text-[#9a9a9a] mt-2 leading-relaxed">
                  Quotas scale automatically with your MindLarp subscription or organization spend tier.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-white/12 text-[#9a9a9a] text-xs">
                      <th className="py-3 pr-4 font-medium">Plan</th>
                      <th className="py-3 px-4 font-medium">Requests / min</th>
                      <th className="py-3 px-4 font-medium">Tokens / min</th>
                      <th className="py-3 pl-4 font-medium">Concurrent Streams</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/10 text-[#d8d8d8] tabular-nums">
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 text-white">Free</td>
                      <td className="py-3.5 px-4">20 RPM</td>
                      <td className="py-3.5 px-4">100,000 TPM</td>
                      <td className="py-3.5 pl-4">2</td>
                    </tr>
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 text-white">Pro</td>
                      <td className="py-3.5 px-4">250 RPM</td>
                      <td className="py-3.5 px-4">1,500,000 TPM</td>
                      <td className="py-3.5 pl-4">25</td>
                    </tr>
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 text-white">Plus</td>
                      <td className="py-3.5 px-4">500 RPM</td>
                      <td className="py-3.5 px-4">3,000,000 TPM</td>
                      <td className="py-3.5 pl-4">50</td>
                    </tr>
                    <tr className="hover:bg-white/[0.025] transition-colors">
                      <td className="py-3.5 pr-4 text-white">Studio</td>
                      <td className="py-3.5 px-4">1,000 RPM</td>
                      <td className="py-3.5 px-4">6,000,000 TPM</td>
                      <td className="py-3.5 pl-4">100</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div className="glass-well p-4 sm:p-5">
                  <div className="font-mono text-white text-xs mb-1">401 Unauthorized</div>
                  <p className="text-xs text-[#9a9a9a] leading-relaxed">
                    Invalid or revoked API key in the Authorization header.
                  </p>
                </div>
                <div className="glass-well p-4 sm:p-5">
                  <div className="font-mono text-white text-xs mb-1">429 Rate Limited</div>
                  <p className="text-xs text-[#9a9a9a] leading-relaxed">
                    Quota exceeded. Respect the <code className="text-white/80">Retry-After</code> header.
                  </p>
                </div>
                <div className="glass-well p-4 sm:p-5">
                  <div className="font-mono text-white text-xs mb-1">503 Overloaded</div>
                  <p className="text-xs text-[#9a9a9a] leading-relaxed">
                    Transient upstream pressure; retry with exponential backoff.
                  </p>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>
    </main>
  );
}
