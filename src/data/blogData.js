import { lucknowBlogPosts } from './lucknowBlogPosts.js';
import { aiCareerBlogPosts } from './aiCareerBlogPosts.js';
import { secondaryBlogPosts } from './secondaryBlogPosts.js';
import { packageBlogPosts } from './packageBlogPosts.js';
import { masterSeoBlogPosts } from './masterSeoBlogPosts.js';
import { upLocalBlogPosts } from './upLocalBlogPosts.js';
import { upStrategyBlogPosts } from './upStrategyBlogPosts.js';
import { alsoAskedLocalDrafts } from './alsoAskedLocalDrafts.js';
import { alsoAskedBusinessDrafts } from './alsoAskedBusinessDrafts.js';
import { highPriorityBatch1 } from './highPriorityBatch1.js';
import { highPriorityBatch2 } from './highPriorityBatch2.js';
import { highPriorityBatch3 } from './highPriorityBatch3.js';
import { highPriorityBatch4 } from './highPriorityBatch4.js';
import { highPriorityBatch5 } from './highPriorityBatch5.js';
import { highPriorityBatch6 } from './highPriorityBatch6.js';
import { upFsdaPharmacyPost } from './upFsdaPharmacyPost.js';
import { mediumPriorityBatch1 } from './mediumPriorityBatch1.js';
import { mediumPriorityBatch2 } from './mediumPriorityBatch2.js';
import { mediumPriorityBatch3 } from './mediumPriorityBatch3.js';
import { mediumPriorityBatch4 } from './mediumPriorityBatch4.js';

const baseBlogPosts = [
  {
    slug: 'how-to-choose-it-consultancy-in-lucknow',
    path: '/blog/how-to-choose-it-consultancy-in-lucknow',
    title: 'How to Choose an IT Consultancy in Lucknow | Recursor',
    description:
      'A practical checklist for businesses evaluating an IT consultancy in Lucknow—covering architecture, code ownership, security, and delivery process.',
    category: 'IT Strategy',
    readTime: '5 min read',
    publishedAt: '2026-12-01',
    h1: 'How to Choose an IT Consultancy in Lucknow Without Costly Rework',
    excerpt:
      'Selecting the right technology partner determines whether your software scales smoothly or becomes technical debt. Here is what to verify before signing a contract.',
    relatedServices: [
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow' },
      { path: '/software-development', label: 'Software Development Company in Lucknow' },
    ],
    relatedProjectIds: ['smart-hospital', 'campus-quest'],
    sections: [
      {
        heading: '1. Look for Architecture Before Code',
        body: 'A credible IT consultancy does not jump straight into writing code or pitching a pre-built template. Before estimating timelines, engineers should map your user roles, data flows, third-party integrations, and failure cases. Asking for a clear technical blueprint early prevents expensive mid-project rewrites.',
      },
      {
        heading: '2. Verify Source Code and IP Ownership',
        body: 'One of the most common pitfalls businesses face is vendor lock-in—discovering later that the agency owns the repository, hosting account, or proprietary framework. Ensure your agreement explicitly grants 100% source code and intellectual property ownership in your own Git repository.',
      },
      {
        heading: '3. Check Security and SEO Fundamentals',
        body: 'Modern web applications and portals must ship with HTTPS, strict HTTP security headers (such as Content Security Policy and X-Frame-Options), role-based access control, and clean semantic HTML. Treat security and technical SEO as baseline engineering requirements rather than optional add-ons.',
      },
      {
        heading: '4. Prefer Transparent Sprint Delivery',
        body: 'Long, silent development cycles hide risk. Look for a software development partner that works in 1–2 week sprints with regular staging demos so your team can validate real progress continuously.',
      },
    ],
  },
  {
    slug: 'custom-software-vs-off-the-shelf-for-growing-businesses',
    path: '/blog/custom-software-vs-off-the-shelf-for-growing-businesses',
    title: 'Custom Software vs Off-the-Shelf Tools | Recursor Blog',
    description:
      'Compare custom software development and off-the-shelf SaaS for growing businesses—when to buy, when to build, and how to avoid rising licensing costs.',
    category: 'Software Engineering',
    readTime: '6 min read',
    publishedAt: '2026-12-05',
    h1: 'Custom Software vs. Off-the-Shelf SaaS: Making the Right Call for Your Business',
    excerpt:
      'Every growing business eventually hits the build-versus-buy question. Here is a clear framework for deciding when packaged tools suffice and when custom software wins.',
    relatedServices: [
      { path: '/custom-software-development', label: 'Custom Software Development' },
      { path: '/it-solutions-small-businesses', label: 'IT Solutions for Small Businesses' },
    ],
    relatedProjectIds: ['leave-management-system', 'spendly'],
    sections: [
      {
        heading: 'When Off-the-Shelf SaaS Makes Sense',
        body: 'For standard, commodity workflows—like basic email, accounting, or simple team chat—off-the-shelf SaaS is almost always the right starting point. You get immediate availability and low upfront cost without maintaining custom code.',
      },
      {
        heading: 'Signs You Have Outgrown Generic Tools',
        body: 'Businesses typically outgrow packaged software when staff spend hours exporting CSVs between incompatible apps, when critical approval rules cannot be configured, or when per-seat subscription fees multiply as the team expands.',
      },
      {
        heading: 'How Custom Software Pays Back',
        body: 'Custom software development lets you unify exact operational workflows—such as leave approvals, dealer inquiries, or hospital resource allocation—into one clean interface with zero per-user licensing fees and full data ownership.',
      },
      {
        heading: 'Start Small with a Phased Build',
        body: 'You do not need to replace every tool overnight. Start by automating or building the single highest-friction workflow first, validate it with your team, and expand iteratively.',
      },
    ],
  },
  {
    slug: 'what-makes-a-fast-seo-ready-business-website',
    path: '/blog/what-makes-a-fast-seo-ready-business-website',
    title: 'What Makes a Fast, SEO-Ready Business Website | Recursor',
    description:
      'Learn the technical foundations of a fast, SEO-ready business website—from semantic headings and canonical URLs to mobile speed and structured data.',
    category: 'Web & SEO',
    readTime: '5 min read',
    publishedAt: '2026-12-08',
    h1: 'What Makes a Fast, SEO-Ready Business Website in 2026',
    excerpt:
      'A visually appealing website cannot generate leads if search engines cannot parse it or mobile visitors bounce. Here are the engineering essentials behind organic visibility.',
    relatedServices: [
      { path: '/web-development', label: 'Web Development Company in Lucknow' },
      { path: '/it-solutions-small-businesses', label: 'IT Solutions for Small Businesses' },
    ],
    relatedProjectIds: ['bharat-almirah', 'resumex'],
    sections: [
      {
        heading: '1. Clean Semantic HTML and Heading Hierarchy',
        body: 'Search engines and screen readers rely on a clear document outline: one descriptive H1 per page followed by sequential H2 and H3 section headings. Every important service page should also have a unique title tag, meta description, and self-referencing canonical URL.',
      },
      {
        heading: '2. Mobile-First Speed and Core Web Vitals',
        body: 'Most local and B2B visitors open websites on mobile connections. Optimizing image sizes, eliminating render-blocking scripts, and specifying explicit layout dimensions prevent sluggish loads and layout shifts.',
      },
      {
        heading: '3. Crawlability, Sitemaps, and Internal Linking',
        body: 'Every indexable page should be reachable via standard crawlable anchor links, listed in an XML sitemap, and connected contextually to related service pages and case studies.',
      },
      {
        heading: '4. Structured Data and Social Previews',
        body: 'Adding Schema.org JSON-LD (such as Organization, Service, and BreadcrumbList) alongside Open Graph and X Card tags ensures your brand displays accurately in search results and shared links.',
      },
    ],
  },
  {
    slug: 'practical-ai-integration-and-workflow-automation-guide',
    path: '/blog/practical-ai-integration-and-workflow-automation-guide',
    title: 'Practical AI Integration & Automation Guide | Recursor',
    description:
      'How businesses use private RAG knowledge search, document OCR, and API workflow automation to save hours without risking data privacy.',
    category: 'AI & Automation',
    readTime: '6 min read',
    publishedAt: '2026-12-12',
    h1: 'Practical AI Integration and Workflow Automation for Real Businesses',
    excerpt:
      'Moving beyond AI hype means connecting private knowledge search and deterministic automation directly into the tools your team already uses.',
    relatedServices: [
      { path: '/ai-integration', label: 'AI Integration Services' },
      { path: '/business-automation', label: 'Business Automation Services' },
    ],
    relatedProjectIds: ['resumex', 'crop-detection'],
    sections: [
      {
        heading: 'Start with Repetitive Bottlenecks, Not Hype',
        body: 'The highest-ROI AI and automation projects target clear operational bottlenecks: extracting data from PDFs and resumes, routing inbound customer requests, or answering employee questions from internal SOPs.',
      },
      {
        heading: 'Keep Company Data Private with RAG',
        body: 'Retrieval-Augmented Generation (RAG) indexes your verified internal documents in a private vector database. When a user asks a question, the model answers strictly from retrieved company context—never training public models on your records.',
      },
      {
        heading: 'Combine AI with Deterministic Automation',
        body: 'AI works best when paired with reliable rule-based API pipelines. Use LLMs for unstructured classification or extraction, then validate outputs against strict JSON schemas before triggering database updates or notifications.',
      },
      {
        heading: 'Design Human-in-the-Loop Guardrails',
        body: 'For financial approvals, customer-facing replies, or compliance records, keep a fast human review step in the workflow so your team retains full control and accountability.',
      },
    ],
  },
];

export const draftBlogPosts = [];

export const highPriority57Posts = [
  ...highPriorityBatch1,
  ...highPriorityBatch2,
  ...highPriorityBatch3,
  ...highPriorityBatch4,
  ...highPriorityBatch5,
  ...highPriorityBatch6,
];

export const mediumPriority38Posts = [
  ...mediumPriorityBatch1,
  ...mediumPriorityBatch2,
  ...mediumPriorityBatch3,
  ...mediumPriorityBatch4,
];

export const blogPosts = [
  upFsdaPharmacyPost,
  ...highPriority57Posts,
  ...mediumPriority38Posts,
  ...alsoAskedLocalDrafts,
  ...alsoAskedBusinessDrafts,
  ...upStrategyBlogPosts,
  ...upLocalBlogPosts,
  ...masterSeoBlogPosts,
  ...packageBlogPosts,
  ...aiCareerBlogPosts,
  ...secondaryBlogPosts,
  ...lucknowBlogPosts,
  ...baseBlogPosts,
];

export const getBlogBySlug = (slug) =>
  blogPosts.find((post) => post.slug === slug);
