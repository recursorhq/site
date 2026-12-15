import fs from 'node:fs';
import path from 'node:path';
import { servicesData } from '../src/data/servicesData.js';
import { blogPosts } from '../src/data/blogData.js';
import { projectsData } from '../src/data/projects.js';

const SITE_URL = 'https://recursor.in';
const DIST_DIR = path.resolve(process.cwd(), 'dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function buildRouteMeta() {
  const staticPages = [
    {
      path: '/services',
      title: 'Services | Web, Software & IT Consultancy Lucknow',
      description:
        'Custom software development, web development, mobile apps, AI workflows, and IT solutions in Lucknow, India by Recursor Technologies.',
      h1: 'Software Solutions & Intelligent Systems. Built for Scale.',
      type: 'website',
    },
    {
      path: '/project-journey',
      title: 'Project Journey | How Recursor Builds Software',
      description:
        'Discover Recursor Technologies 5-stage software engineering lifecycle from discovery and UI/UX prototyping to CI/CD deployment and SLA governance.',
      h1: 'How Recursor Builds, Tests & Deploys Your Software.',
      type: 'website',
    },
    {
      path: '/our-work',
      title: 'Our Work | Software & Web Case Studies | Recursor',
      description:
        'Explore Recursor Technologies portfolio of custom software development, web platforms, healthcare apps, and AI systems built in Lucknow, India.',
      h1: 'Software Solutions & Digital Products. Shipped with Impact.',
      type: 'website',
    },
    {
      path: '/about',
      title: 'About Recursor | IT & Software Company in Lucknow',
      description:
        'Learn about Recursor Technologies, a software development company and IT consultancy in Lucknow, India building scalable web, mobile, and AI systems.',
      h1: 'Engineering the Future of Software. Built for Impact.',
      type: 'website',
    },
    {
      path: '/contact',
      title: 'Contact Recursor | Software & IT Consultancy Lucknow',
      description:
        'Contact Recursor Technologies in Lucknow, India for custom software development, web development, mobile apps, and AI consultancy. Get a response within 2 hours.',
      h1: "Let's Build Something Exceptional Together.",
      type: 'website',
    },
    {
      path: '/blog',
      title: 'Engineering & IT Blog | Recursor Technologies Lucknow',
      description:
        'Practical guides on IT consultancy, custom software development, SEO-ready web engineering, and AI automation from Recursor Technologies.',
      h1: 'Practical Guides on Software, Web & AI Engineering.',
      type: 'website',
    },
  ];

  const servicePages = servicesData.map((svc) => ({
    path: svc.path,
    title: svc.title,
    description: svc.description,
    h1: `${svc.h1} ${svc.h1Highlight}`,
    type: 'website',
  }));

  const blogPages = blogPosts.map((post) => ({
    path: post.path,
    title: post.title,
    description: post.description,
    h1: post.h1,
    type: 'article',
  }));

  const projectPages = projectsData.map((project) => {
    const rawTitle = `${project.name} | Case Study | Recursor`;
    const title = rawTitle.length > 60 ? `${project.name} | Recursor` : rawTitle;
    return {
      path: `/our-work/${project.id}`,
      title,
      description: project.shortDescription,
      h1: project.name,
      type: 'website',
    };
  });

  return [...staticPages, ...servicePages, ...blogPages, ...projectPages];
}

function applyRouteMetadata(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(canonicalUrl);
  const safeH1 = escapeHtml(route.h1);

  let html = baseHtml;

  // Replace <title>
  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);

  // Replace meta description
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );

  // Replace canonical URL
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );

  // Replace Open Graph tags
  html = html.replace(
    /<meta property="og:type" content="[^"]*"\s*\/?>/,
    `<meta property="og:type" content="${route.type}" />`
  );
  html = html.replace(
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${safeCanonical}" />`
  );
  html = html.replace(
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${safeDesc}" />`
  );

  // Replace X (Twitter) Card tags
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  // Update fallback H1 in .sr-only block so non-JS crawlers see the page's real H1
  html = html.replace(/<h1>[\s\S]*?<\/h1>/, `<h1>${safeH1}</h1>`);

  return html;
}

function main() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    console.error(`Base build HTML not found at ${BASE_HTML_PATH}`);
    process.exit(1);
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
  const routes = buildRouteMeta();

  for (const route of routes) {
    const cleanRel = route.path.replace(/^\/+/, '');
    const targetDir = path.join(DIST_DIR, cleanRel);
    const targetFile = path.join(targetDir, 'index.html');
    fs.mkdirSync(targetDir, { recursive: true });
    fs.writeFileSync(targetFile, applyRouteMetadata(baseHtml, route), 'utf8');
  }

  console.log(`Generated route-specific HTML & canonical tags for ${routes.length} routes.`);
}

main();
