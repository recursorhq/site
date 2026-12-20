import fs from 'node:fs';
import path from 'node:path';
import { servicesData } from '../src/data/servicesData.js';
import { locationsData } from '../src/data/locationsData.js';
import { blogPosts } from '../src/data/blogData.js';
import { projectsData } from '../src/data/projects.js';

const SITE_URL = 'https://recursor.in';
const TODAY = new Date().toISOString().slice(0, 10);

function buildEntries() {
  const core = [
    { path: '/', changefreq: 'weekly', priority: '1.0', lastmod: TODAY },
    { path: '/services', changefreq: 'weekly', priority: '0.9', lastmod: TODAY },
    { path: '/project-journey', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { path: '/our-work', changefreq: 'weekly', priority: '0.9', lastmod: TODAY },
    { path: '/blog', changefreq: 'weekly', priority: '0.8', lastmod: TODAY },
    { path: '/about', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
    { path: '/contact', changefreq: 'monthly', priority: '0.8', lastmod: TODAY },
  ];

  const services = servicesData.map((s) => ({
    path: s.path,
    changefreq: 'weekly',
    priority: '0.9',
    lastmod: TODAY,
  }));

  const locations = locationsData.map((l) => ({
    path: l.path,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: TODAY,
  }));

  const blogs = blogPosts.map((b) => ({
    path: b.path,
    changefreq: 'monthly',
    priority: '0.8',
    lastmod: b.publishedAt || TODAY,
  }));

  const projects = projectsData.map((p) => ({
    path: `/our-work/${p.id}`,
    changefreq: 'monthly',
    priority: '0.7',
    lastmod: TODAY,
  }));

  return [...core, ...services, ...locations, ...blogs, ...projects];
}

function renderSitemap(entries) {
  const urls = entries
    .map(
      (entry) => `  <url>
    <loc>${SITE_URL}${entry.path}</loc>
    <lastmod>${entry.lastmod}</lastmod>
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
}

function main() {
  const entries = buildEntries();
  const xml = renderSitemap(entries);

  const publicPath = path.resolve(process.cwd(), 'public', 'sitemap.xml');
  fs.writeFileSync(publicPath, xml, 'utf8');

  const distDir = path.resolve(process.cwd(), 'dist');
  if (fs.existsSync(distDir)) {
    fs.writeFileSync(path.join(distDir, 'sitemap.xml'), xml, 'utf8');
  }

  console.log(`Generated sitemap.xml with ${entries.length} URLs.`);
}

main();
