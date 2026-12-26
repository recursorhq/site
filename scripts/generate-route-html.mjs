import fs from 'node:fs';
import path from 'node:path';
import { servicesData } from '../src/data/servicesData.js';
import { locationsData } from '../src/data/locationsData.js';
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

function renderLinkList(links = []) {
  if (!links.length) return '';
  const items = links
    .map((l) => `        <li><a href="${escapeHtml(l.path)}">${escapeHtml(l.label)}</a></li>`)
    .join('\n');
  return `      <ul>\n${items}\n      </ul>`;
}

function renderMainHtml({ h1, intro = [], sections = [], links = [] }) {
  const introHtml = intro.map((p) => `      <p>${escapeHtml(p)}</p>`).join('\n');
  const sectionsHtml = sections
    .map((sec) => {
      const ps = (sec.paragraphs || []).map((p) => `      <p>${escapeHtml(p)}</p>`).join('\n');
      const lis = (sec.bullets || []).length
        ? `      <ul>\n${sec.bullets.map((b) => `        <li>${escapeHtml(b)}</li>`).join('\n')}\n      </ul>`
        : '';
      const tbl = sec.table && sec.table.headers && sec.table.rows
        ? `      <table>\n        <thead><tr>${sec.table.headers.map((h) => `<th>${escapeHtml(h)}</th>`).join('')}</tr></thead>\n        <tbody>\n${sec.table.rows.map((r) => `          <tr>${r.map((c) => `<td>${escapeHtml(c)}</td>`).join('')}</tr>`).join('\n')}\n        </tbody>\n      </table>`
        : '';
      const subs = (sec.subsections || [])
        .map((sub) => {
          const sp = (sub.paragraphs || []).map((p) => `      <p>${escapeHtml(p)}</p>`).join('\n');
          const sl = (sub.bullets || []).length
            ? `      <ul>\n${sub.bullets.map((b) => `        <li>${escapeHtml(b)}</li>`).join('\n')}\n      </ul>`
            : '';
          return `      <h3>${escapeHtml(sub.heading)}</h3>\n${sp}${sl ? `\n${sl}` : ''}`;
        })
        .join('\n');
      return `      <h2>${escapeHtml(sec.heading)}</h2>\n${ps}${lis ? `\n${lis}` : ''}${tbl ? `\n${tbl}` : ''}${subs ? `\n${subs}` : ''}`;
    })
    .join('\n');
  const linksHtml = renderLinkList(links);

  return `<main>
      <h1>${escapeHtml(h1)}</h1>
${introHtml}
${sectionsHtml}
${linksHtml}
    </main>`;
}

const commonLinks = [
  { path: '/', label: 'Home' },
  { path: '/services', label: 'All Services' },
  { path: '/our-work', label: 'Our Work' },
  { path: '/blog', label: 'Blog' },
  { path: '/about', label: 'About Recursor' },
  { path: '/contact', label: 'Contact Us' },
];

function buildRouteMeta() {
  const staticPages = [
    {
      path: '/services',
      title: 'Services | Web, Software & IT Consultancy Lucknow',
      description:
        'Custom software development, web development, mobile apps, AI workflows, and IT solutions in Lucknow, India by Recursor Technologies.',
      type: 'website',
      main: {
        h1: 'Software Solutions & Intelligent Systems. Built for Scale.',
        intro: [
          'Recursor Technologies helps businesses plan, design, build, and run modern software. We serve startups, small teams, and large firms in Lucknow and across the globe.',
          'Every project starts with a clear plan. You get clean code, simple tools, and full ownership of your work from the first day.',
        ],
        sections: [
          {
            heading: 'Web Apps, Mobile Apps, and Custom Business Tools',
            paragraphs: [
              'We build fast business websites, online stores, and web portals that work well on every screen size. Our team also builds mobile apps and internal tools that replace messy spreadsheets.',
              'Each tool is tested carefully so your staff and customers enjoy a smooth, safe experience every day.',
            ],
            bullets: [
              'Web design and full-stack web apps built for speed and search clarity.',
              'Custom CRM, order tracking, booking, and staff portal tools.',
              'Cross-platform mobile apps for Android and iOS users.',
            ],
          },
          {
            heading: 'AI Workflows and Smart Daily Automation',
            paragraphs: [
              'Teams lose hours each week on manual data entry and repeat replies. We connect your forms, sheets, and apps so routine tasks run by themselves.',
              'We also add private AI search and document reading tools that keep your company data safe inside your own system.',
            ],
          },
        ],
        links: [
          ...servicesData.map((s) => ({ path: s.path, label: s.navLabel })),
          { path: '/our-work', label: 'View Our Work' },
          { path: '/contact', label: 'Request a Project Quote' },
        ],
      },
    },
    {
      path: '/project-journey',
      title: 'Project Journey | How Recursor Builds Software',
      description:
        'Discover Recursor Technologies 5-stage software engineering lifecycle from discovery and UI/UX prototyping to CI/CD deployment and SLA governance.',
      type: 'website',
      main: {
        h1: 'How Recursor Builds, Tests & Deploys Your Software.',
        intro: [
          'A good product comes from a clear process. At Recursor Technologies, every software project moves through five simple steps so you always know what comes next.',
          'You speak directly with our engineers, see weekly demos, and approve each phase before we move on.',
        ],
        sections: [
          {
            heading: 'Discovery, Scope, and UI Prototype First',
            paragraphs: [
              'First we talk through your goals, users, and daily tasks. We write down a clear plan and budget so there are no surprises later.',
              'Next we design clean screens and clickable layouts. You test the flow early and give feedback before full coding starts.',
            ],
          },
          {
            heading: 'Weekly Builds, Quality Checks, and Safe Launch',
            paragraphs: [
              'Our engineers build in short cycles and share a live test link every week. We run checks for speed, mobile layout, and basic safety rules.',
              'After launch we monitor uptime, keep your app updated, and help you add new features as your business grows.',
            ],
          },
          {
            heading: 'Full Code Handover and Long-Term Support',
            paragraphs: [
              'When your build goes live, we hand over full access to your code, cloud accounts, and clear setup notes. If you want ongoing help with updates or new tools, our team stays ready to support you.',
            ],
          },
        ],
        links: commonLinks,
      },
    },
    {
      path: '/our-work',
      title: 'Our Work | Software & Web Case Studies | Recursor',
      description:
        'Explore Recursor Technologies portfolio of custom software development, web platforms, healthcare apps, and AI systems built in Lucknow, India.',
      type: 'website',
      main: {
        h1: 'Software Solutions & Digital Products. Shipped with Impact.',
        intro: [
          'See how Recursor Technologies helps teams turn real ideas into working websites, portals, and smart apps. Every project here solves a clear business need.',
          'Browse our work across education, health care, travel, online stores, finance, and smart data tools.',
        ],
        sections: [
          {
            heading: 'Web Platforms and Brand Sites We Built',
            paragraphs: [
              'We built fast, easy-to-use sites and portals for schools, brands, and local firms. Each build focuses on clear menus, quick load times, and simple admin tools.',
              'Many of these tools help staff track users, orders, and requests without extra phone calls or paper files. Each launch is checked on both phone and desktop screens.',
            ],
          },
          {
            heading: 'Real-Time Apps and Smart Data Projects',
            paragraphs: [
              'Our team also ships live tracking tools, resume helpers, and cloud storage apps. We pick tools that stay fast, easy to host, and simple to grow.',
              'Open any case study below to see the goal, features, tech stack, and real impact of each build. You can also ask us to plan a similar tool for your team.',
            ],
          },
          {
            heading: 'How We Measure Real Project Quality',
            paragraphs: [
              'Before we hand over any project, we check page speed, mobile fit, safe data handling, and clean code structure. That way your team gets a tool that stays easy to run long after launch day.',
            ],
          },
        ],
        links: [
          ...projectsData.map((p) => ({ path: `/our-work/${p.id}`, label: p.name })),
          { path: '/services', label: 'Explore Services' },
          { path: '/contact', label: 'Start a Project' },
        ],
      },
    },
    {
      path: '/about',
      title: 'About Recursor | IT & Software Company in Lucknow',
      description:
        'Learn about Recursor Technologies, a software development company and IT consultancy in Lucknow, India building scalable web, mobile, and AI systems.',
      type: 'website',
      main: {
        h1: 'Engineering the Future of Software. Built for Impact.',
        intro: [
          'Recursor Technologies is a software team and IT consultancy based in Lucknow, India. We work with startups, small firms, and large teams across India and abroad.',
          'Our goal is simple: build clean, fast, useful software that helps your business work better and reach more customers.',
        ],
        sections: [
          {
            heading: 'Our Mission and Core Values',
            paragraphs: [
              'Many good firms get held back by slow websites and messy manual tools. We fix that with honest advice, clear plans, and reliable code.',
              'We believe in plain talk, fair pricing, on-time updates, and giving every client full ownership of their code.',
            ],
          },
          {
            heading: 'The Tools and Tech Stack We Use',
            paragraphs: [
              'We do not force one tool on every job. We pick the stack that fits your goals, budget, and future plans best.',
              'Our team works with React, Next.js, Node.js, Python, PostgreSQL, MongoDB, mobile apps, and modern cloud hosting.',
            ],
          },
          {
            heading: 'Why Teams Choose Our Lucknow Studio',
            paragraphs: [
              'You work directly with senior builders who care about clean work and clear deadlines. We ship in small weekly steps so you always see real progress and keep full control over your product.',
            ],
          },
        ],
        links: commonLinks,
      },
    },
    {
      path: '/contact',
      title: 'Contact Recursor | Software & IT Consultancy Lucknow',
      description:
        'Contact Recursor Technologies in Lucknow for custom software, web development, and AI consulting. Request a project quote today.',
      type: 'website',
      main: {
        h1: "Let's Build Something Exceptional Together.",
        intro: [
          'Have a new app idea, need a faster website, or want to automate daily work? Reach out to Recursor Technologies in Lucknow, India.',
          'Share a short note about your goals and timeline. Our team reads every message and replies quickly with clear next steps.',
        ],
        sections: [
          {
            heading: 'Direct Email, Phone, and Video Calls',
            paragraphs: [
              'You can write to us at recursorhq@gmail.com for project quotes, audits, or tech advice. You can also call us during work hours, Monday to Saturday.',
              'We work remote-first from Lucknow and gladly meet over Google Meet or Zoom at a time that fits your schedule.',
            ],
          },
          {
            heading: 'What to Include in Your Project Inquiry',
            paragraphs: [
              'Tell us what problem you want to solve, who will use the tool, and when you hope to launch. A few short lines are enough to start.',
              'We can then set up a short call, review your needs, and send a clear fixed-scope plan.',
            ],
          },
          {
            heading: 'Simple First Steps With Our Team',
            paragraphs: [
              'After you send a note, our engineers review it and suggest clear next steps. You get straight answers on cost, timeline, and the best way to build your tool with zero pressure.',
            ],
          },
        ],
        links: [
          { path: '/services', label: 'Explore Services' },
          { path: '/our-work', label: 'View Case Studies' },
          { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow' },
          { path: '/about', label: 'About Us' },
        ],
      },
    },
    {
      path: '/blog',
      title: 'Engineering & IT Blog | Recursor Technologies Lucknow',
      description:
        'Practical guides on IT consultancy, custom software development, SEO-ready web engineering, and AI automation from Recursor Technologies.',
      type: 'website',
      main: {
        h1: 'Practical Guides on Software, Web & AI Engineering.',
        intro: [
          'Read clear, useful guides written for founders, small business owners, students, and tech leaders. No fluff—just plain advice you can act on.',
          'Topics cover web cost guides, custom software planning, AI tools, workflow automation, and the growing IT market in Lucknow and India.',
        ],
        sections: [
          {
            heading: 'Software, Web, and Automation Playbooks',
            paragraphs: [
              'Learn how to plan a website budget, pick a software team, compare custom tools with ready-made apps, and set up safe daily automation.',
              'Every guide helps you ask smart questions and avoid costly mistakes before you build.',
            ],
          },
          {
            heading: 'Lucknow IT Ecosystem and AI Career Guides',
            paragraphs: [
              'Explore local guides on IT firms, Gomti Nagar tech hubs, fresher jobs, and internships in Lucknow. We also share honest AI career and salary guides for India.',
            ],
          },
        ],
        links: [
          ...blogPosts.filter((b) => b.status !== 'draft').map((b) => ({ path: b.path, label: b.h1 })),
          { path: '/services', label: 'Explore Services' },
          { path: '/contact', label: 'Contact Us' },
        ],
      },
    },
  ];

  const servicePages = servicesData.map((svc) => ({
    path: svc.path,
    title: svc.title,
    description: svc.description,
    type: 'website',
    main: {
      h1: `${svc.h1} ${svc.h1Highlight}`,
      intro: [svc.heroSubtitle, svc.whatIsIt],
      sections: [
        {
          heading: `Problems ${svc.navLabel} Solves`,
          paragraphs: [
            `Here are common challenges our ${svc.navLabel.toLowerCase()} work helps teams fix right away.`,
          ],
          bullets: svc.problemsSolved,
        },
        {
          heading: `How Recursor Delivers ${svc.navLabel}`,
          paragraphs: [svc.howRecursorDelivers],
          bullets: svc.techApproach.map((t) => `${t.label}: ${t.detail}`),
        },
      ],
      links: [
        ...svc.relatedServices.map((r) => ({ path: r.path, label: r.label })),
        { path: '/services', label: 'All Services' },
        { path: '/contact', label: 'Request a Consultation' },
      ],
    },
  }));

  const blogPages = blogPosts.map((post) => {
    const rawSections = post.richSections || post.sections || [];
    const sections = rawSections.map((s) => ({
      heading: s.heading,
      paragraphs: s.paragraphs ? s.paragraphs : s.body ? [s.body] : [],
      bullets: s.bullets ? s.bullets : [],
      table: s.table || null,
      subsections: s.subsections || [],
    }));
    if (post.faqs && post.faqs.length) {
      sections.push({
        heading: 'Frequently Asked Questions',
        subsections: post.faqs.map((f) => ({ heading: f.question, paragraphs: [f.answer] })),
      });
    }
    return {
      path: post.path,
      title: post.title,
      description: post.description,
      type: 'article',
      main: {
        h1: post.h1,
        intro: post.introParagraphs?.length ? post.introParagraphs : [post.excerpt],
        sections,
        links: [
          ...(post.relatedServices || []).map((s) => ({ path: s.path, label: s.label })),
          { path: '/blog', label: 'All Blog Articles' },
          { path: '/contact', label: 'Contact Us' },
        ],
      },
    };
  });

  const projectPages = projectsData.map((project) => {
    const rawTitle = `${project.name} | Case Study | Recursor`;
    const title =
      rawTitle.length <= 60
        ? rawTitle
        : `${project.name} | Recursor`.length <= 60
          ? `${project.name} | Recursor`
          : `${project.name.slice(0, 44).trim()} | Recursor`;
    const shortHeadingName = project.name.length > 35 ? 'Project' : project.name;
    const allFeatures = project.features ? Object.values(project.features).flat() : [];
    const extraBullets = [...(project.realTime || []), ...(project.security || [])].slice(0, 6);
    return {
      path: `/our-work/${project.id}`,
      title,
      description: project.shortDescription,
      type: 'website',
      main: {
        h1: project.name,
        intro: [project.shortDescription, project.introduction].filter(Boolean),
        sections: [
          {
            heading: `${shortHeadingName} Overview & Impact`,
            paragraphs: [
              project.conclusion ||
                `Built by Recursor Technologies under our ${project.category} practice for reliable day-to-day use.`,
            ],
            bullets: project.impact ? project.impact.slice(0, 6) : [],
          },
          {
            heading: `Key Features Built for ${shortHeadingName}`,
            paragraphs: ['Core features planned, built, and tested for real users.'],
            bullets: [...allFeatures.slice(0, 8), ...extraBullets],
          },
        ],
        links: [
          { path: '/our-work', label: 'Back to Our Work' },
          { path: '/services', label: 'Explore Services' },
          { path: '/contact', label: 'Build Something Similar' },
        ],
      },
    };
  });

  const locationPages = locationsData.map((loc) => ({
    path: loc.path,
    title: loc.title,
    description: loc.description,
    type: 'website',
    main: {
      h1: `${loc.h1} ${loc.h1Highlight}`,
      intro: [loc.heroSubtitle, loc.overview],
      sections: [
        {
          heading: `How We Work With ${loc.navLabel} Businesses`,
          paragraphs: [loc.badge],
          bullets: loc.useCases,
        },
        {
          heading: `Services Available for ${loc.navLabel}`,
          paragraphs: [
            `Explore software engineering, web development, and AI integration services available for organizations in ${loc.navLabel}, Uttar Pradesh.`,
          ],
          bullets: loc.services.map((s) => `${s.label}: ${s.desc}`),
        },
      ],
      links: [
        ...loc.services.map((s) => ({ path: s.path, label: s.label })),
        ...(loc.relatedBlogPaths || []).map((b) => ({ path: b.path, label: b.label })),
        { path: '/contact', label: 'Contact Recursor Technologies' },
      ],
    },
  }));

  return [...staticPages, ...servicePages, ...locationPages, ...blogPages, ...projectPages];
}

function applyRouteMetadata(baseHtml, route) {
  const canonicalUrl = `${SITE_URL}${route.path}`;
  const safeTitle = escapeHtml(route.title);
  const safeDesc = escapeHtml(route.description);
  const safeCanonical = escapeHtml(canonicalUrl);

  let html = baseHtml;

  html = html.replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`);
  html = html.replace(
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${safeDesc}" />`
  );
  html = html.replace(
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${safeCanonical}" />`
  );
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
  html = html.replace(
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${safeTitle}" />`
  );
  html = html.replace(
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${safeDesc}" />`
  );

  // Replace entire <main>...</main> inside .sr-only fallback with unique per-route content
  if (route.main) {
    html = html.replace(/<main>[\s\S]*?<\/main>/, renderMainHtml(route.main));
  }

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

  console.log(`Generated unique route-specific HTML & canonical tags for ${routes.length} routes.`);
}

main();
