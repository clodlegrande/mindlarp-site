import { pageMetadata } from '@/app/siteMetadata';
import { ModelsView } from '@/components/ModelsView';

export const metadata = pageMetadata(
  '/models',
  'Models — Larp 1 & Larp 1 Coder',
  'Explore Larp 1 for multi-step reasoning and Larp 1 Coder for repository-scale software engineering.',
);

export default async function ModelsPage({ searchParams }: { searchParams: Promise<{ model?: string }> }) {
  const initial = (await searchParams).model === 'larp-1' ? 'larp-1' : 'larp-1-coder';
  return <ModelsView key={initial} initial={initial} />;
}
