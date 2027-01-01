'use client';

import Link from 'next/link';
import { ROUTE_PATHS } from '@/types';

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
            Capability updates and engineering milestones for our models — context windows,
            reasoning depth, and evaluation results.
          </p>
          <div className="mt-6">
            <Link href={ROUTE_PATHS.models} className="text-sm text-[#96969e] hover:text-white transition-colors">
              Explore the models →
            </Link>
          </div>
        </section>

        <section className="surface-card p-8 sm:p-10 mb-10" aria-label="Model changelog">
          <div className="flex flex-wrap items-center gap-2 mb-4">
            <span className="mono-chip">In development</span>
            <span className="mono-chip">larp-1</span>
            <span className="mono-chip">larp-1-coder</span>
          </div>
          <h2 className="text-xl font-medium text-white tracking-tight mb-2.5">
            No public model updates yet
          </h2>
          <p className="text-sm leading-relaxed text-[#96969e] max-w-2xl">
            Larp 1 and Larp 1 Coder are currently in pre-launch evaluation and training. Public
            checkpoints, benchmark revisions, and API milestones will be logged here once the
            models go live.
          </p>
        </section>

        <p className="text-xs text-[#5f5f67]">
          This changelog tracks model capability updates only. Site, billing, and account changes
          are not listed here.
        </p>
      </main>
    </div>
  );
}
