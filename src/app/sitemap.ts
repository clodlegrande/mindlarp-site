import type { MetadataRoute } from 'next';
import { ROUTE_PATHS } from '@/types';
import { origin } from './siteMetadata';

export default function sitemap(): MetadataRoute.Sitemap {
  const legal = ['en', 'ru'].flatMap(locale =>
    ['offer', 'privacy'].map(kind => `/legal/${locale}/${kind}`),
  );
  return [...Object.values(ROUTE_PATHS), ...legal].map(path => ({ url: origin + path }));
}
