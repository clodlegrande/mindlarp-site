import type { Metadata } from 'next';
import { ChangelogView } from '@/components/ChangelogView';

export const metadata: Metadata = {
  title: 'Changelog',
  description:
    'Development updates and capability milestones for Larp 1 and Larp 1 Coder — context windows, reasoning, and coding benchmarks.',
};

export default function ChangelogPage() {
  return <ChangelogView />;
}