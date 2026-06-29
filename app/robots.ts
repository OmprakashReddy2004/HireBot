import { MetadataRoute } from 'next'
 
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/super-admin/', '/api/'],
    },
    sitemap: 'https://www.hirebot.ai/sitemap.xml',
  }
}
