import type { Metadata } from 'next';

export const origin = 'https://mindlarp.com';

export function pageMetadata(
  path: string,
  title: string,
  description: string,
  languages?: Record<string, string>,
): Metadata {
  return {
    title: path === '/' ? { absolute: title } : title,
    description,
    alternates: { canonical: path, languages },
    openGraph: {
      title: title.includes('MindLarp') ? title : title + ' | MindLarp',
      description,
      type: 'website',
      siteName: 'MindLarp',
      url: path,
      locale: path.startsWith('/legal/ru/') ? 'ru_RU' : 'en_US',
    },
  };
}
