import Service from '../models/Service.js';
import CaseStudy from '../models/CaseStudy.js';

const getBaseUrl = (req) => {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/$/, '');
  }
  const proto = req.headers['x-forwarded-proto'] || req.protocol || 'https';
  const host = req.get('host');
  return `${proto}://${host}`;
};

export const getSitemapXml = async (req, res, next) => {
  try {
    const baseUrl = getBaseUrl(req);
    const [services, caseStudies] = await Promise.all([
      Service.find({ isActive: true }).select('slug updatedAt'),
      CaseStudy.find({ isPublished: true }).select('slug updatedAt'),
    ]);

    const staticRoutes = [
      { path: '/', priority: '1.0', changefreq: 'weekly' },
      { path: '/about', priority: '0.8', changefreq: 'monthly' },
      { path: '/services', priority: '0.9', changefreq: 'weekly' },
      { path: '/case-studies', priority: '0.8', changefreq: 'weekly' },
      { path: '/clients', priority: '0.7', changefreq: 'monthly' },
      { path: '/contact', priority: '0.9', changefreq: 'monthly' },
    ];

    const urlEntries = [
      ...staticRoutes.map(
        (route) => `  <url>
    <loc>${baseUrl}${route.path}</loc>
    <changefreq>${route.changefreq}</changefreq>
    <priority>${route.priority}</priority>
  </url>`
      ),
      ...services.map(
        (svc) => `  <url>
    <loc>${baseUrl}/services/${svc.slug}</loc>
    <lastmod>${new Date(svc.updatedAt).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.8</priority>
  </url>`
      ),
      ...caseStudies.map(
        (cs) => `  <url>
    <loc>${baseUrl}/case-studies#${cs.slug}</loc>
    <lastmod>${new Date(cs.updatedAt).toISOString()}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.7</priority>
  </url>`
      ),
    ];

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries.join('\n')}
</urlset>`;

    res.header('Content-Type', 'application/xml');
    return res.status(200).send(xml);
  } catch (err) {
    return next(err);
  }
};

export const getRobotsTxt = (req, res) => {
  const baseUrl = getBaseUrl(req);
  const content = `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api/

Sitemap: ${baseUrl}/sitemap.xml
`;
  res.header('Content-Type', 'text/plain');
  return res.status(200).send(content);
};
