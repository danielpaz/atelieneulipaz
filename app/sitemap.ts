import { MetadataRoute } from 'next'
import { projetos, slugDe } from '@/lib/projetos'
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://neulipaz.com.br'

  const trabalhos: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: `${siteUrl}/trabalhos/${slugDe(p)}`,
    changeFrequency: 'yearly',
    priority: 0.6,
    images: [`${siteUrl}${p.antes}`, `${siteUrl}${p.depois}`],
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...trabalhos,
  ]
}
