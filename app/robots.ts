import type { MetadataRoute } from 'next';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [
        '/ucebnice/*/ucitel/',
        '/ucebnice/*/temata/*/ucitel.html',
        '/int-lab/ucebnice/*/ucitel/',
        '/int-lab/ucebnice/*/temata/*/ucitel.html',
      ],
    },
    sitemap: 'https://mloud.github.io/int-lab/sitemap.xml',
  };
}
