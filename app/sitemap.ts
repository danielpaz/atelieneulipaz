import { MetadataRoute } from 'next'
import { projetos, slugDe } from '@/lib/projetos'
import { servicos } from '@/lib/servicos'
export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = 'https://neulipaz.com.br'

  const trabalhos: MetadataRoute.Sitemap = projetos.map((p) => ({
    url: `${siteUrl}/trabalhos/${slugDe(p)}`,
    changeFrequency: 'yearly',
    priority: 0.6,
    images: [`${siteUrl}${p.antes.replace('.webp', '.jpg')}`, `${siteUrl}${p.depois.replace('.webp', '.jpg')}`],
  }))

  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
    ...servicos.map((s) => ({
      url: `${siteUrl}/servicos/${s.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    ...trabalhos,
  ]
}
