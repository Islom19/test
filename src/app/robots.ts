import { baseSiteUrl } from '@/services/api'
import { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: '/private/',
    },
    sitemap: `${baseSiteUrl}/sitemap.xml`,
  }
}