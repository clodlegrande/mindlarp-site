'use client';

import Link from 'next/link';
import { Check, History } from 'lucide-react';
import { ROUTE_PATHS } from '@/types';

interface ChangelogEntry {
  date: string;
  displayDate: string;
  models: string[];
  title: string;
  points: string[];
}

const ENTRIES: ChangelogEntry[] = [
  {
    date: '2026-12-03',
    displayDate: 'Dec 3, 2026',
    models: ['Larp 1 Coder'],
    title: 'Larp 1 Coder joins the lineup',
    points: [
      'Repository-scale software engineering: multi-file refactoring, autonomous test repair, and clean diff synthesis.',
      '512,000-token codebase context with full-repository dependency awareness across TypeScript, Python, Rust, and Go.',
      'Available in MindLarp Chat and through the OpenAI-compatible API as larp-1-coder.',
    ],
  },
  {
    date: '2026-11-20',
    displayDate: 'Nov 20, 2026',
    models: ['Larp 1'],
    title: 'Larp 1 debuts on MindLarp',
    points: [
      'Flagship reasoning model for multi-step analysis, executive synthesis, and structured tool orchestration.',
      'Configurable reasoning effort and parallel structured tool calling with strict JSON schema adherence.',
      'Available in MindLarp Chat and through the OpenAI-compatible API as larp-1.',
    ],
  },
];

export function ChangelogView() {
  return (
    <main className="subpage-main">
      <section className="subpage-hero">
        <div className="badge appear appear--pop" style={{ ['--d' as string]: '0.05s' }}>
          <History className="w-4 h-4 text-white" />
          <span>Changelog</span>
        </div>

        <h1 className="subpage-title max-w-3xl text-balance">
          Progress of <em>Larp 1</em> and <em>Larp 1 Coder</em>.
        </h1>

        <p className="lede">
          Release notes for our models only — new capabilities, context windows, and availability
          in chat and API.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-4">
          <Link href={ROUTE_PATHS.models} className="text-sm text-[#9a9a9a] hover:text-white transition-colors">
            Explore the models →
          </Link>
        </div>
      </section>

      <section className="flex flex-col gap-6 mb-10" aria-label="Model release history">
        {ENTRIES.map((entry) => (
          <article
            key={`${entry.date}-${entry.title}`}
            className="grid grid-cols-1 md:grid-cols-[150px_minmax(0,1fr)] gap-3 md:gap-6"
          >
            <div className="font-mono text-xs text-[#9a9a9a] tabular-nums md:pt-7">
              <time dateTime={entry.date}>{entry.displayDate}</time>
            </div>

            <div className="glass-panel p-6 sm:p-7">
              <div className="flex flex-wrap items-center gap-2 mb-3">
                {entry.models.map((model) => (
                  <span
                    key={model}
                    className="font-mono text-xs text-[#d8d8d8] border border-white/15 rounded px-2 py-1"
                  >
                    {model}
                  </span>
                ))}
              </div>

              <h2 className="text-lg font-medium text-white tracking-tight mb-3">{entry.title}</h2>

              <ul className="space-y-2.5">
                {entry.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-white/80 shrink-0 mt-0.5" />
                    <span className="text-[13px] leading-snug text-[#d8d8d8]">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>

      <p className="text-xs text-[#9a9a9a] mb-12">
        This changelog tracks model releases and capability updates only. Site, billing, and
        account changes are not listed here.
      </p>
    </main>
  );
}