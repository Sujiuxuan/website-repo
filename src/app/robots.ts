import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/_next/', '/content/', '/node_modules/', '/.git/'],
    },
    sitemap: 'https://xunmeng.dev/sitemap.xml',
    host: 'https://xunmeng.dev',
  };
}