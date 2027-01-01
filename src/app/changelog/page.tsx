import { pageMetadata } from '@/app/siteMetadata';
import { ChangelogView } from '@/components/ChangelogView';

export const metadata = pageMetadata(
  '/changelog',
  'Changelog',
  'Development updates and capability milestones for Larp 1 and Larp 1 Coder — context windows, reasoning, and coding benchmarks.',
);

export default function ChangelogPage() {
  return <ChangelogView />;
}