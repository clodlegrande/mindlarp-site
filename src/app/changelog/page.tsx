import type { Metadata } from 'next';
import { ChangelogView } from '@/components/ChangelogView';

export const metadata: Metadata = {
  title: 'Changelog',
  description:
    'Release notes and capability updates for Larp 1 and Larp 1 Coder — new models, context windows, and API availability.',
};

export default function ChangelogPage() {
  return <ChangelogView />;
}