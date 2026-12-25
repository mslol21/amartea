import type { MetadataRoute } from 'next';
import { glossaryData } from './glossario/data';

const base = 'https://www.amartea.com.br';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/` },
    ...glossaryData.map(item => ({ url: `${base}/glossario/${item.id}` })),
  ];
}
