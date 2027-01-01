import { pageMetadata } from '@/app/siteMetadata';
import { DocsView } from '@/components/DocsView';

export const metadata = pageMetadata(
  '/docs',
  'Documentation — API & SDKs',
  'Quickstart, model parameters, tool execution, and rate limits for Larp 1 and Larp 1 Coder.',
);

export default function DocsPage() {
  return <DocsView />;
}
