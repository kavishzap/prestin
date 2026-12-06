import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/terms',
    },
    sitemap: 'https://prestinpro.com/sitemap.xml',
    host: 'https://prestinpro.com',
  }
}
