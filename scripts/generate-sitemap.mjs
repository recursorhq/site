import fs from 'node:fs';
import path from 'node:path';
import { servicesData } from '../src/data/servicesData.js';
import { locationsData } from '../src/data/locationsData.js';
import { blogPosts } from '../src/data/blogData.js';
import { projectsData } from '../src/data/projects.js';

const SITE_URL = 'https://recursor.in';

function buildEntries() {
  const core = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/services', changefreq: 'weekly', priority: '0.9' },
    { path: '/project-journey', changefreq: 'monthly', priority: '0.8' },
    { path: '/our-work', changefreq: 'weekly', priority: '0.9' },
    { path: '/blog', changefreq: 'weekly', priority: '0.8' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  ];

  const services = servicesData.map((s) => ({
    path: s.path,
    changefreq: 'weekly',
    priority: '0.9',
  }));

  const locations = locationsData.map((l) => ({
    path: l.path,
    changefreq: 'monthly',
    priority: '0.8',
  }));

  const blogs = blogPosts
    .filter((b) => b.status !== 'draft')
    .map((b) => ({
      path: b.path,
      changefreq: 'monthly',
      priority: '0.8',
      lastmod: b.updatedAt || b.publishedAt || null,
    }));

  const projects = projectsData.map((p) => ({
    path: `/our-work/${p.id}`,
    changefreq: 'monthly',
    priority: '0.7',
  }));

  return [...core, ...services, ...locations, ...blogs, ...projects];
}

function renderSitemap(entries) {
  const urls = entries
    .map((entry) => {
      const lastmodTag = entry.lastmod ? `\n    <lastmod>${entry.lastmod}</lastmod>` : '';
      return `  <url>
    <loc>${SITE_URL}${entry.path}</loc>${lastmodTag}
    <changefreq>${entry.changefreq}</changefreq>
    <priority>${entry.priority}</priority>
  </url>`;
    })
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
