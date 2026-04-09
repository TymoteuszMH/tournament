import * as functions from 'firebase-functions';
import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  admin.initializeApp();
}

const DOMAIN = 'https://turniej.web.app';

export const sitemap = functions.https.onRequest(async (req, res) => {
  try {
    const urls: string[] = [];

    const staticPages = [
      { path: '/', priority: '1.0' },
      { path: '/zapisy', priority: '0.9' },
      { path: '/pytania', priority: '0.7' },
      { path: '/regulamin', priority: '0.7' },
      { path: '/galeria', priority: '0.6' },
      { path: '/kontakt', priority: '0.4' }
    ];

    const today = new Date().toISOString().split('T')[0];

    staticPages.forEach(page => {
      urls.push(`
        <url>
          <loc>${DOMAIN}${page.path}</loc>
          <lastmod>${today}</lastmod>
          <changefreq>yearly</changefreq>
          <priority>${page.priority}</priority>
        </url>
      `);
    });

    const postsSnapshot = await admin
      .firestore()
      .collection('posts')
      .get()
      .catch(() => null);

    if (postsSnapshot) {
      postsSnapshot.forEach(doc => {
        const data = doc.data();
        const lastmod = data.createdAt?.toDate
          ? data.createdAt.toDate().toISOString().split('T')[0]
          : today; // fallback, jeśli coś pójdzie nie tak

        urls.push(`
          <url>
            <loc>${DOMAIN}/post/${doc.id}</loc>
            <lastmod>${lastmod}</lastmod>
            <changefreq>yearly</changefreq>
            <priority>0.7</priority>
          </url>
        `);
      });
    }

    let sitemapXml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="https://www.sitemaps.org/schemas/sitemap/0.9">';
    urls.forEach(url => {
      sitemapXml += url;
    });
    sitemapXml += '</urlset>';

    res.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
    res.header('Content-Type', 'text/xml');
    res.status(200).send(sitemapXml);
  } catch (error) {
    console.error(error);
    res.status(500).send('Error generating sitemap');
  }
});
