'use client';

import Link from 'next/link';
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
    models: ['larp-1-coder'],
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
    models: ['larp-1'],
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
    <div className="content-sheet">
      <main className="subpage-main">
        <section className="subpage-hero">
          <span className="eyebrow">Changelog</span>
          <h1 className="subpage-title max-w-3xl text-balance">
            Progress of <em>Larp 1</em> and <em>Larp 1 Coder</em>.
          </h1>
          <p className="lede">
            Release notes for our models only — new capabilities, context windows, and availability
            in chat and API.
          </p>
          <div className="mt-6">
            <Link href={ROUTE_PATHS.models} className="text-sm text-[#96969e] hover:text-white transition-colors">
              Explore the models →
            </Link>
          </div>
        </section>

        <section className="flex flex-col gap-6 mb-10" aria-label="Model release history">
          {ENTRIES.map((entry) => (
            <article
              key={`${entry.date}-${entry.title}`}
              className="grid grid-cols-1 md:grid-cols-[170px_minmax(0,1fr)] gap-3 md:gap-8"
            >
              <div className="font-mono text-xs text-[#96969e] tabular-nums md:pt-7">
                <time dateTime={entry.date}>{entry.displayDate}</time>
              </div>

              <div className="surface-card p-7 sm:p-8">
                <div className="flex flex-wrap items-center gap-2 mb-3.5">
                  {entry.models.map((model) => (
                    <span key={model} className="mono-chip">
                      {model}
                    </span>
                  ))}
                </div>

                <h2 className="text-xl font-medium text-white tracking-tight mb-4">{entry.title}</h2>

                <ul className="space-y-2.5">
                  {entry.points.map((point) => (
                    <li key={point} className="flex items-start gap-3 text-sm leading-relaxed text-[#d4d4dc]">
                      <span className="text-white/35 select-none">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>

        <p className="text-xs text-[#5f5f67]">
          This changelog tracks model releases and capability updates only. Site, billing, and
          account changes are not listed here.
        </p>
      </main>
    </div>
  );
}
