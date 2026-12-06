import type { MetadataRoute } from 'next'
import { services } from '@/lib/site-data'

const siteUrl = 'https://prestinpro.com'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl, changeFrequency: 'weekly', priority: 1 },
    ...services.map((service) => ({
      url: `${siteUrl}/services/${service.slug}`,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
    { url: `${siteUrl}/privacy-policy`, changeFrequency: 'yearly', priority: 0.3 },
  ]
}
