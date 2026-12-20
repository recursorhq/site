import { extraServicesData } from './extraServicesData.js';

const baseServicesData = [
  {
    slug: 'it-consultancy-lucknow',
    path: '/it-consultancy-lucknow',
    navLabel: 'IT Consultancy in Lucknow',
    title: 'IT Consultancy in Lucknow | Recursor Technologies',
    description:
      'Strategic IT consultancy in Lucknow helping businesses plan software architecture, modernize legacy systems, integrate AI, and scale securely.',
    primaryKeyword: 'IT consultancy in Lucknow',
    badge: 'IT Consultancy in Lucknow',
    h1: 'Strategic IT Consultancy in',
    h1Highlight: 'Lucknow.',
    heroSubtitle:
      'Recursor Technologies provides practical IT consultancy in Lucknow for startups, institutions, and growing enterprises—turning complex technology decisions into clear, maintainable software roadmaps.',
    whatIsIt:
      'IT consultancy is the practice of aligning software consulting, digital transformation services, and business software solutions with measurable business goals. Rather than selling one-size-fits-all templates, Recursor evaluates your current workflows, data systems, security posture, and team capacity to design a practical technical blueprint.',
    problemsSolved: [
      'Unclear software roadmaps, scope creep, and unpredictable vendor timelines.',
      'Disconnected spreadsheets, manual processes, and legacy systems that slow operations.',
      'Performance bottlenecks, poor Core Web Vitals, and weak technical SEO foundations.',
      'Security gaps, vendor lock-in, and lack of source code or intellectual property ownership.',
    ],
    whoBenefits: [
      'Founders and startups in Lucknow preparing to architect and launch an MVP.',
      'Educational institutions, healthcare clinics, and logistics teams modernizing operations.',
      'Established businesses seeking an objective technical audit before investing in new software.',
    ],
    howRecursorDelivers:
      'Every engagement starts with a focused discovery and architecture review. Our senior engineers map user journeys, evaluate build-vs-buy trade-offs, define API and database boundaries, and deliver a phased implementation plan with transparent milestones and 100% IP ownership.',
    techApproach: [
      { label: 'Architecture & Roadmapping', detail: 'System design, database modeling (PostgreSQL, MongoDB), and API specification before coding begins.' },
      { label: 'Build vs. Buy Evaluation', detail: 'Objective assessment of custom development versus SaaS integrations to avoid unnecessary licensing costs.' },
      { label: 'Security & Performance Audits', detail: 'HTTPS/CSP hardening, role-based access control (RBAC), and Core Web Vitals diagnostics.' },
      { label: 'Delivery Governance', detail: '1–2 week agile sprint planning, CI/CD pipelines, and direct collaboration with senior engineers.' },
    ],
    relatedProjectIds: ['smart-hospital', 'campus-quest', 'track-my-bus'],
    relatedServices: [
      { path: '/software-development', label: 'Software Development Company in Lucknow', desc: 'Move from technical blueprint to production software engineering.' },
      { path: '/ai-integration', label: 'AI Integration Services', desc: 'Embed private LLM workflows and enterprise knowledge search into your stack.' },
      { path: '/business-automation', label: 'Business Automation Services', desc: 'Eliminate repetitive manual tasks across teams and tools.' },
    ],
    relatedBlogSlugs: [
      'how-to-choose-it-consultancy-in-lucknow',
      'digital-transformation-and-business-process-optimization',
    ],
    faqs: [
      {
        question: 'What does an IT consultancy engagement with Recursor include?',
        answer: 'It includes requirements discovery, technical architecture design, stack selection, security and scalability planning, and a clear milestone roadmap—whether you build with our team or your own.',
      },
      {
        question: 'Do you work with businesses outside Lucknow as well?',
        answer: 'Yes. While we are based in Lucknow, Uttar Pradesh, we operate as a remote-first engineering consultancy serving clients across India and internationally.',
      },
      {
        question: 'Can Recursor audit an existing website or software system?',
        answer: 'Yes. We review existing codebases, hosting setups, database performance, security headers, and technical SEO to provide a prioritized remediation plan.',
      },
    ],
  },
  {
    slug: 'software-development',
    path: '/software-development',
    navLabel: 'Software Development',
    title: 'Software Development Company in Lucknow | Recursor',
    description:
      'Software development company in Lucknow building scalable SaaS, web portals, APIs, and mobile apps with full source code ownership.',
    primaryKeyword: 'Software development company in Lucknow',
    badge: 'Software Engineering',
    h1: 'Software Development Company in',
    h1Highlight: 'Lucknow.',
    heroSubtitle:
      'As a full-cycle software development company in Lucknow, Recursor builds reliable web applications, SaaS platforms, backend APIs, and cross-platform mobile software engineered for long-term maintainability.',
    whatIsIt:
      'End-to-end software development covers the complete lifecycle of enterprise software development, SaaS application development, custom ERP development, and custom software solutions. As a provider of software development services in Uttar Pradesh and beyond, we build systems that handle real operational workloads—from university assessment portals to real-time transit tracking.',
    problemsSolved: [
      'Fragile off-the-shelf tools that cannot adapt to your organization’s actual workflows.',
      'Slow, monolithic applications that fail under concurrent users or lack mobile support.',
      'Lack of automated testing, version control, and reliable cloud deployment pipelines.',
      'High ongoing licensing fees from third-party SaaS platforms.',
    ],
    whoBenefits: [
      'Organizations needing reliable multi-role portals for staff, students, or customers.',
      'Product startups building SaaS platforms with subscription, analytics, and API ecosystems.',
      'Businesses replacing manual workflows with unified web and mobile software.',
    ],
    howRecursorDelivers:
      'We work in transparent 1–2 week sprints with regular staging demos, clean modular codebases, peer reviews, and automated CI/CD. On completion, you receive full repository access and 100% intellectual property ownership.',
    techApproach: [
      { label: 'Frontend & Mobile', detail: 'React, Next.js, Tailwind CSS, React Native, and Flutter for responsive web and mobile experiences.' },
      { label: 'Backend & APIs', detail: 'Node.js, Python (FastAPI), and Go microservices with REST/GraphQL APIs and real-time WebSockets.' },
      { label: 'Databases & Caching', detail: 'PostgreSQL, MongoDB, and Redis for ACID reliability and low-latency data access.' },
      { label: 'Cloud & DevOps', detail: 'Docker, AWS, GCP, and Vercel deployments with HTTPS, monitoring, and backup hygiene.' },
    ],
    relatedProjectIds: ['campus-quest', 'track-my-bus', 'leave-management-system'],
    relatedServices: [
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Tailored internal systems, ERPs, and domain-specific applications.' },
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow', desc: 'Plan your architecture and technical roadmap before engineering begins.' },
      { path: '/web-development', label: 'Web Development Company in Lucknow', desc: 'High-speed marketing sites, portals, and e-commerce storefronts.' },
    ],
    relatedBlogSlugs: [
      'how-to-choose-it-consultancy-in-lucknow',
      'custom-software-vs-off-the-shelf-for-growing-businesses',
      'saas-application-development-guide-for-businesses',
    ],
    faqs: [
      {
        question: 'How long does it take to build a production software application?',
        answer: 'Focused web platforms typically launch in 3–6 weeks, while multi-role SaaS, healthcare, or mobile systems run 8–16 weeks across structured 2-week sprints.',
      },
      {
        question: 'Do clients receive full source code ownership?',
        answer: 'Yes. You own 100% of the source code, designs, and intellectual property from day one with zero vendor lock-in.',
      },
      {
        question: 'Can you integrate with existing ERPs, CRMs, or payment gateways?',
        answer: 'Yes. We regularly build API integrations with payment gateways, email/SMS providers, CRMs, and legacy databases.',
      },
    ],
  },
  {
    slug: 'web-development',
    path: '/web-development',
    navLabel: 'Web Development',
    title: 'Web Development Company in Lucknow | Recursor',
    description:
      'Web development company in Lucknow building fast, mobile-first websites, SaaS web apps, and SEO-ready online stores for growing teams.',
    primaryKeyword: 'Web development company in Lucknow',
    badge: 'Web Engineering & Design',
    h1: 'Web Development Company in',
    h1Highlight: 'Lucknow.',
    heroSubtitle:
      'Recursor is a web development company in Lucknow crafting high-speed corporate websites, interactive web applications, and conversion-focused e-commerce platforms built with clean code and technical SEO.',
    whatIsIt:
      'Modern web application development combines responsive UI/UX design, semantic HTML architecture, and technical SEO to deliver scalable web applications and SaaS application development platforms that load quickly on mobile networks, rank clearly in search engines, and convert visitors into inquiries.',
    problemsSolved: [
      'Slow, bloated websites that lose mobile visitors and struggle in Google search rankings.',
      'Outdated designs that fail to build trust with prospective customers and dealers.',
      'Missing technical SEO fundamentals: metadata, canonicals, schema markup, and clean URLs.',
      'Hard-to-maintain templates that break whenever new pages or features are needed.',
    ],
    whoBenefits: [
      'Local and regional businesses in Lucknow looking to generate consistent online leads.',
      'Manufacturers and B2B brands showcasing product catalogs and dealer inquiry workflows.',
      'Startups launching fast, accessible web apps and SaaS marketing sites.',
    ],
    howRecursorDelivers:
      'We design responsive layouts in Figma, engineer clean React/Next.js or full-stack web applications, configure security headers and Core Web Vitals optimizations, and validate semantic HTML, accessibility, and structured data before launch.',
    techApproach: [
      { label: 'Frontend Architecture', detail: 'React, Next.js, Tailwind CSS, and semantic HTML5 with mobile-first responsiveness.' },
      { label: 'Technical SEO Built-In', detail: 'Clean URL structures, canonical tags, Open Graph/X cards, XML sitemaps, and Schema.org JSON-LD.' },
      { label: 'Security & Speed', detail: 'Content Security Policy (CSP), HTTPS enforcement, optimized images, and minified asset bundles.' },
      { label: 'CMS & E-Commerce', detail: 'Custom admin panels, product catalogs, and headless checkout flows.' },
    ],
    relatedProjectIds: ['bharat-almirah', 'online-food-ordering-system', 'resumex'],
    relatedServices: [
      { path: '/it-solutions-small-businesses', label: 'IT Solutions for Small Businesses', desc: 'Practical websites, local SEO, and digital tools for growing teams.' },
      { path: '/software-development', label: 'Software Development Company in Lucknow', desc: 'Full-stack web portals, APIs, and cloud systems.' },
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow', desc: 'Technical audits, replatforming, and SEO architecture.' },
    ],
    relatedBlogSlugs: [
      'what-makes-a-fast-seo-ready-business-website',
      'saas-application-development-guide-for-businesses',
    ],
    faqs: [
      {
        question: 'Are your websites mobile-friendly and SEO-ready?',
        answer: 'Yes. Every website is built mobile-first with semantic headings, clean meta tags, canonical URLs, structured data, and fast loading performance.',
      },
      {
        question: 'Can you redesign and speed up an existing slow website?',
        answer: 'Yes. We audit existing sites for Core Web Vitals, accessibility, security headers, and SEO issues, then modernize or replatform them cleanly.',
      },
      {
        question: 'Do you provide ongoing website maintenance after launch?',
        answer: 'Yes. We offer optional maintenance retainers covering uptime monitoring, security updates, performance checks, and content or feature updates.',
      },
    ],
  },
  {
    slug: 'custom-software-development',
    path: '/custom-software-development',
    navLabel: 'Custom Software',
    title: 'Custom Software Development | Recursor Technologies',
    description:
      'Custom software development tailored to your workflows—enterprise portals, healthcare systems, inventory tools, and cloud backends built in Lucknow.',
    primaryKeyword: 'Custom software development',
    badge: 'Bespoke Engineering',
    h1: 'Custom Software',
    h1Highlight: 'Development.',
    heroSubtitle:
      'Recursor delivers custom software development tailored to your exact operational workflows—replacing rigid spreadsheets and fragmented tools with secure, scalable applications you own completely.',
    whatIsIt:
      'Custom software development delivers tailored custom software solutions—including CRM software development, custom ERP development, and inventory management systems—built around your organization’s rules, permissions, and business process optimization goals rather than generic SaaS constraints.',
    problemsSolved: [
      'Teams juggling multiple spreadsheets, WhatsApp threads, and disconnected tools.',
      'Per-seat SaaS licensing costs that grow disproportionately as your team expands.',
      'Specialized compliance, role-based access, or reporting needs not met by packaged software.',
      'Data silos between customer portals, operations dashboards, and accounting systems.',
    ],
    whoBenefits: [
      'Hospitals and clinics needing patient portals and resource allocation dashboards.',
      'Universities and training institutes running custom examination or attendance systems.',
      'Logistics, retail, and service companies requiring custom inventory, order, or HR tools.',
    ],
    howRecursorDelivers:
      'We shadow your current workflow to map edge cases, design an intuitive interface that reduces training time, build a modular backend with strict role-based security, and deploy with comprehensive documentation and handover.',
    techApproach: [
      { label: 'Domain-Driven Backend', detail: 'Python (FastAPI), Node.js, or Go APIs structured around your exact business rules.' },
      { label: 'Relational & Time-Series Data', detail: 'PostgreSQL and MongoDB schemas with audit trails, backups, and role-based access control.' },
      { label: 'Real-Time Operations', detail: 'WebSocket live dashboards, automated notifications, and instant reporting exports.' },
      { label: 'Zero Lock-In', detail: 'Clean Git repository, containerized Docker setup, and full documentation.' },
    ],
    relatedProjectIds: ['smart-hospital', 'leave-management-system', 'vaultcloud', 'devcart-backend'],
    relatedServices: [
      { path: '/software-development', label: 'Software Development Company in Lucknow', desc: 'Explore our broader engineering capabilities and sprint process.' },
      { path: '/business-automation', label: 'Business Automation Services', desc: 'Connect your custom software with automated operational workflows.' },
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow', desc: 'Validate system architecture and project scope before building.' },
    ],
    relatedBlogSlugs: [
      'custom-software-vs-off-the-shelf-for-growing-businesses',
      'custom-erp-and-crm-software-development-guide',
    ],
    faqs: [
      {
        question: 'When is custom software better than off-the-shelf SaaS?',
        answer: 'Custom software makes sense when generic tools require heavy manual workarounds, when per-user SaaS fees become expensive at scale, or when your workflow is a core competitive advantage.',
      },
      {
        question: 'How do you handle data security in custom systems?',
        answer: 'We implement encrypted transport (HTTPS), hashed credentials, role-based access control (RBAC), input validation, and environment-isolated secrets.',
      },
      {
        question: 'Can custom software be expanded in phases?',
        answer: 'Yes. We recommend launching a focused core release first and adding modules iteratively based on real team feedback.',
      },
    ],
  },
  {
    slug: 'ai-integration',
    path: '/ai-integration',
    navLabel: 'AI Integration',
    title: 'AI Integration Services | Recursor Technologies',
    description:
      'Production AI integration services including private RAG knowledge search, document OCR, autonomous AI agents, and LLM workflows for businesses.',
    primaryKeyword: 'AI integration services',
    badge: 'AI & Intelligent Systems',
    h1: 'AI Integration',
    h1Highlight: 'Services.',
    heroSubtitle:
      'Recursor provides production-grade AI integration services—embedding private knowledge search (RAG), document intelligence, and deterministic LLM workflows directly into your existing software and databases.',
    whatIsIt:
      'AI integration delivers AI-powered business solutions and AI-powered automation by connecting large language models, machine learning models, and vector search directly to your business applications and internal data—with strict guardrails, access controls, and predictable output schemas.',
    problemsSolved: [
      'Employees spending hours searching across scattered PDFs, SOPs, and internal documents.',
      'Manual data entry from invoices, resumes, forms, and scanned documents.',
      'Generic public AI chatbots that hallucinate or risk exposing proprietary company data.',
      'Customer support and triage bottlenecks caused by repetitive informational queries.',
    ],
    whoBenefits: [
      'Operations and HR teams processing high volumes of documents, resumes, or tickets.',
      'Enterprises needing private, permission-aware search over internal documentation.',
      'SaaS products adding intelligent assistants, classification, or predictive analytics.',
    ],
    howRecursorDelivers:
      'We design private AI pipelines where your proprietary data is never used to train public models. We combine structured prompt engineering, vector databases, deterministic tool calling, and human-in-the-loop review steps.',
    techApproach: [
      { label: 'Enterprise Knowledge (RAG)', detail: 'Private vector search (pgvector / Pinecone) grounded strictly in your verified documents.' },
      { label: 'Agentic Workflows', detail: 'Python LangGraph and tool-calling agents with schema validation and fallback guardrails.' },
      { label: 'Document Intelligence', detail: 'Automated OCR extraction, structured JSON parsing, and validation pipelines.' },
      { label: 'Privacy & Governance', detail: 'Role-based access control, audit logging, and encrypted data handling.' },
    ],
    relatedProjectIds: ['resumex', 'crop-detection', 'customer-segmentation'],
    relatedServices: [
      { path: '/business-automation', label: 'Business Automation Services', desc: 'Turn AI outputs into automated end-to-end business actions.' },
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow', desc: 'Assess AI readiness, data privacy, and ROI before implementation.' },
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Build custom interfaces and APIs around your AI workflows.' },
    ],
    relatedBlogSlugs: [
      'practical-ai-integration-and-workflow-automation-guide',
      'ai-powered-automation-for-small-businesses',
    ],
    faqs: [
      {
        question: 'Is our company data used to train public AI models?',
        answer: 'No. We architect private AI pipelines using API tiers and private vector stores that keep your business records isolated and confidential.',
      },
      {
        question: 'How do you prevent AI hallucinations in business workflows?',
        answer: 'We use Retrieval-Augmented Generation (RAG) grounded in your verified documents, strict JSON schema outputs, and human approval checkpoints for critical actions.',
      },
      {
        question: 'Can AI be integrated into our existing CRM or web portal?',
        answer: 'Yes. We expose AI capabilities through clean REST APIs or background workers that connect directly to your current software.',
      },
    ],
  },
  {
    slug: 'business-automation',
    path: '/business-automation',
    navLabel: 'Business Automation',
    title: 'Business Automation Services | Recursor Technologies',
    description:
      'Business automation services to remove manual data entry, link CRM and ERP APIs, and streamline workflows in Lucknow and globally.',
    primaryKeyword: 'Business automation services',
    badge: 'Workflow Automation',
    h1: 'Business Automation',
    h1Highlight: 'Services.',
    heroSubtitle:
      'Recursor delivers practical business automation services that connect your forms, databases, notifications, and internal tools—eliminating repetitive manual work and reducing operational errors.',
    whatIsIt:
      'Business automation combines workflow automation, AI-powered automation, and business process optimization to replace manual copy-pasting, email chasing, and repetitive spreadsheet updates across inventory management systems, CRMs, and internal portals.',
    problemsSolved: [
      'Leads, orders, or leave requests getting lost in manual email threads or spreadsheets.',
      'Staff spending hours copying data between forms, CRMs, billing tools, and dashboards.',
      'Delayed status notifications for customers, students, patients, or internal teams.',
      'Human data-entry errors in reporting, invoicing, and inventory updates.',
    ],
    whoBenefits: [
      'Growing teams looking to scale output without proportionally increasing manual admin work.',
      'Service businesses automating client onboarding, quote routing, and status alerts.',
      'Operations managers seeking real-time visibility across approvals and fulfillment.',
    ],
    howRecursorDelivers:
      'We map your highest-friction manual workflows, identify reliable API triggers and webhooks, build fault-tolerant automation pipelines with retry logic and logging, and provide clear monitoring dashboards.',
    techApproach: [
      { label: 'API Orchestration & Webhooks', detail: 'Connecting web forms, CRMs, payment gateways, and internal databases seamlessly.' },
      { label: 'Event-Driven Workers', detail: 'Python and Node.js background queues for reliable notifications, PDFs, and sync jobs.' },
      { label: 'AI-Assisted Triage', detail: 'Combining deterministic rules with LLM classification for routing inquiries and documents.' },
      { label: 'Auditability & Alerts', detail: 'Structured logs, failure retries, and admin visibility for every automated step.' },
    ],
    relatedProjectIds: ['leave-management-system', 'spendly', 'online-food-ordering-system'],
    relatedServices: [
      { path: '/ai-integration', label: 'AI Integration Services', desc: 'Add intelligent document parsing and classification to your automations.' },
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Build custom approval portals and internal operations dashboards.' },
      { path: '/it-solutions-small-businesses', label: 'IT Solutions for Small Businesses', desc: 'Streamline daily operations for lean, growing teams.' },
    ],
    relatedBlogSlugs: [
      'practical-ai-integration-and-workflow-automation-guide',
      'ai-powered-automation-for-small-businesses',
      'digital-transformation-and-business-process-optimization',
    ],
    faqs: [
      {
        question: 'Which workflows are best to automate first?',
        answer: 'High-frequency, rule-based tasks such as lead capture routing, approval workflows, invoice/report generation, and real-time status notifications deliver the fastest return.',
      },
      {
        question: 'What happens if an external API or service temporarily fails?',
        answer: 'We build idempotent job queues with automatic retries, dead-letter logging, and alert notifications so no data is silently dropped.',
      },
      {
        question: 'Can we keep human approval steps inside an automated workflow?',
        answer: 'Yes. We routinely design human-in-the-loop checkpoints for financial approvals, HR requests, and customer communications.',
      },
    ],
  },
  {
    slug: 'it-solutions-small-businesses',
    path: '/it-solutions-small-businesses',
    navLabel: 'Small Business IT',
    title: 'IT Solutions for Small Businesses | Recursor',
    description:
      'Practical IT solutions for small businesses in Lucknow and India—websites, local SEO, custom portals, workflow automation, and reliable tech support.',
    primaryKeyword: 'IT solutions for small businesses',
    badge: 'Small Business Growth',
    h1: 'IT Solutions for Small',
    h1Highlight: 'Businesses.',
    heroSubtitle:
      'Recursor provides practical, fixed-scope IT solutions for small businesses—helping local companies, clinics, retailers, and growing teams establish a credible web presence and streamline daily operations.',
    whatIsIt:
      'Small business IT solutions bundle essential business software solutions—a fast, search-optimized website, lead capture, lightweight CRM software development, workflow automation, and ongoing technical support—without enterprise complexity or bloated retainers.',
    problemsSolved: [
      'Invisible or outdated websites that fail to appear in local Lucknow and regional searches.',
      'Missed customer inquiries due to broken contact forms or unorganized follow-ups.',
      'Overpaying for complex software suites when only a few focused workflows are needed.',
      'No reliable technical partner for hosting, security updates, or quick improvements.',
    ],
    whoBenefits: [
      'Local businesses, manufacturers, clinics, and service providers in Lucknow.',
      'Founders transitioning from social-media-only selling to an owned web platform.',
      'Small teams ready to digitize bookings, orders, inventory, or staff requests.',
    ],
    howRecursorDelivers:
      'We start with a clear scope and transparent pricing, launch a fast mobile-first foundation quickly, set up local SEO and analytics tracking, and remain available for practical iterations as your business grows.',
    techApproach: [
      { label: 'Fast Web Presence', detail: 'Clean, mobile-responsive websites optimized for quick loading on mobile connections.' },
      { label: 'Local SEO & Analytics', detail: 'Schema markup, Google Tag Manager setup, and clear service pages targeting local intent.' },
      { label: 'Focused Operations Tools', detail: 'Lightweight order, booking, or leave management portals tailored to small teams.' },
      { label: 'Security & Maintenance', detail: 'SSL/HTTPS, security headers, backups, and direct engineer support.' },
    ],
    relatedProjectIds: ['bharat-almirah', 'spendly', 'leave-management-system'],
    relatedServices: [
      { path: '/web-development', label: 'Web Development Company in Lucknow', desc: 'Upgrade your corporate site, product catalog, or e-commerce storefront.' },
      { path: '/business-automation', label: 'Business Automation Services', desc: 'Automate inquiry routing, notifications, and repetitive admin tasks.' },
      { path: '/it-consultancy-lucknow', label: 'IT Consultancy in Lucknow', desc: 'Get clear, objective advice on the right tools for your budget.' },
    ],
    relatedBlogSlugs: [
      'custom-software-vs-off-the-shelf-for-growing-businesses',
      'what-makes-a-fast-seo-ready-business-website',
      'ai-powered-automation-for-small-businesses',
    ],
    faqs: [
      {
        question: 'Are your IT solutions affordable for small businesses?',
        answer: 'Yes. We scope projects around your immediate priorities with fixed, transparent deliverables so you only pay for what your business actually uses.',
      },
      {
        question: 'Can you help my business rank better in Lucknow?',
        answer: 'Yes. We implement technical SEO, local structured data, fast page speeds, and clear service pages built around how local customers search.',
      },
      {
        question: 'Do we need an internal IT team to manage what you build?',
        answer: 'No. We build intuitive admin interfaces, provide clear handover walkthroughs, and offer ongoing support packages if you want us to handle updates.',
      },
    ],
  },
];

export const servicesData = [...baseServicesData, ...extraServicesData];

export const getServiceBySlug = (slug) => servicesData.find((s) => s.slug === slug);
