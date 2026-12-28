export const extraServicesData = [
  {
    slug: 'crm-development',
    path: '/services/crm-development',
    navLabel: 'CRM Development',
    title: 'Custom CRM Development | Sales & Dealer Pipelines',
    description:
      'Custom CRM software development to track leads, dealer inquiries, follow-ups, and sales pipelines without per-seat SaaS bloat.',
    primaryKeyword: 'CRM software development',
    badge: 'CRM Solutions',
    h1: 'Custom CRM Software',
    h1Highlight: 'Development.',
    heroSubtitle:
      'Recursor Technologies builds custom CRM software tailored to your sales process, dealer networks, and customer follow-ups—with full code ownership and zero per-user licensing fees.',
    whatIsIt:
      'CRM software development creates a centralized system to capture leads, assign follow-ups, track deal stages, and keep customer history organized across sales and support teams.',
    problemsSolved: [
      'Customer and dealer inquiries getting lost in WhatsApp threads and disconnected spreadsheets.',
      'No visibility into which leads are pending follow-up or stuck in negotiation.',
      'Rising per-seat SaaS fees as your sales or branch team grows.',
      'Difficulty connecting web inquiry forms with billing or inventory tools.',
    ],
    whoBenefits: [
      'B2B manufacturers and distributors managing dealer networks across Uttar Pradesh.',
      'Real estate, healthcare, education, and service teams tracking high-volume inquiries.',
      'Growing SMEs needing a simple, customized pipeline without bloated enterprise menus.',
    ],
    howRecursorDelivers:
      'We map your exact inquiry-to-order lifecycle, design clean mobile-friendly pipelines, build role-based dashboards with automated reminders, and integrate your website forms and email notifications cleanly.',
    techApproach: [
      { label: 'Lead Capture & Routing', detail: 'Direct API webhooks from website forms, landing pages, and inquiry channels.' },
      { label: 'Role-Based Pipelines', detail: 'Custom sales stages, follow-up alerts, and branch-level access control (RBAC).' },
      { label: 'Reporting Dashboards', detail: 'Real-time views of conversion rates, pending tasks, and team activity.' },
      { label: 'Full Ownership', detail: 'Hosted on your cloud with clean Git code handover and zero lock-in.' },
    ],
    relatedProjectIds: ['bharat-almirah', 'leave-management-system'],
    relatedServices: [
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Tailored internal systems beyond CRM pipelines.' },
      { path: '/business-automation', label: 'Business Automation Services', desc: 'Automate follow-ups, alerts, and CRM sync jobs.' },
      { path: '/services/erp-development', label: 'ERP Development', desc: 'Unify CRM with inventory, billing, and operations.' },
    ],
    relatedBlogSlugs: ['custom-crm-development', 'erp-vs-crm'],
    faqs: [
      {
        question: 'When should a business build a custom CRM instead of buying SaaS?',
        answer: 'When generic CRMs charge too much per user, lack your dealer or approval workflows, or fail to connect cleanly with your internal software.',
      },
      {
        question: 'Can a custom CRM work on mobile phones?',
        answer: 'Yes. Every CRM we build is responsive so field sales staff can update leads and notes from mobile browsers.',
      },
      {
        question: 'Can you connect our existing website contact form to the CRM?',
        answer: 'Yes. We wire website forms directly into your CRM pipeline with instant notifications.',
      },
    ],
  },
  {
    slug: 'erp-development',
    path: '/services/erp-development',
    navLabel: 'ERP Development',
    title: 'Custom ERP Development | GST, HR & Inventory',
    description:
      'Custom ERP software development unifying finance, HR, inventory, and reporting in one secure platform built for growing businesses.',
    primaryKeyword: 'ERP software development',
    badge: 'Enterprise Systems',
    h1: 'Custom ERP Software',
    h1Highlight: 'Development.',
    heroSubtitle:
      'Replace fragmented spreadsheets and disconnected apps with custom ERP software development designed around your actual departments, approvals, and reporting needs.',
    whatIsIt:
      'Custom ERP development brings core business functions—such as inventory, procurement, staff workflows, billing summaries, and executive reporting—into one unified web platform.',
    problemsSolved: [
      'Teams maintaining duplicate data across separate inventory, HR, and billing files.',
      'Delayed management reporting because end-of-week reconciliation takes hours.',
      'Lack of audit trails and role-based approval controls across branches.',
      'Rigid packaged ERPs that require expensive customization for simple workflow changes.',
    ],
    whoBenefits: [
      'Multi-branch retailers, wholesalers, and mid-sized manufacturers.',
      'Educational institutions and healthcare groups coordinating multiple departments.',
      'Growing SMEs outgrowing spreadsheet-driven operations.',
    ],
    howRecursorDelivers:
      'We roll out custom ERP modules in safe phases—launching the highest-friction workflow first (such as inventory or approvals), validating with staff, and adding analytics and integrations iteratively.',
    techApproach: [
      { label: 'Modular Backend', detail: 'Node.js, Python (FastAPI), or Go APIs separated cleanly by business module.' },
      { label: 'ACID Relational Data', detail: 'PostgreSQL schemas with foreign-key integrity, audit logs, and automated backups.' },
      { label: 'Role-Based Access', detail: 'Granular department and branch permissions protecting sensitive records.' },
      { label: 'Cloud & Docker', detail: 'Containerized deployment with monitoring and zero vendor lock-in.' },
    ],
    relatedProjectIds: ['smart-hospital', 'leave-management-system', 'devcart-backend'],
    relatedServices: [
      { path: '/services/inventory-management-software', label: 'Inventory Management Software', desc: 'Dedicated stock, SKU, and supplier control.' },
      { path: '/services/crm-development', label: 'CRM Development', desc: 'Connect sales leads directly to ERP operations.' },
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Explore our broader custom engineering practice.' },
    ],
    relatedBlogSlugs: ['custom-erp-and-crm-software-development-guide', 'erp-vs-crm'],
    faqs: [
      {
        question: 'Can we launch custom ERP one module at a time?',
        answer: 'Yes. Phased rollouts reduce training friction and deliver value faster without disrupting daily operations.',
      },
      {
        question: 'Do we keep full ownership of the ERP database and code?',
        answer: 'Yes. You own the source code, database, and cloud infrastructure completely.',
      },
      {
        question: 'Can custom ERP integrate with existing tools?',
        answer: 'Yes. We build clean REST APIs and export tools to connect with accounting, payment, or logistics systems.',
      },
    ],
  },
  {
    slug: 'inventory-management-software',
    path: '/services/inventory-management-software',
    navLabel: 'Inventory Software',
    title: 'Inventory Management Software Development | Recursor',
    description:
      'Custom inventory management software to track SKUs, stock levels, supplier orders, and low-stock alerts accurately across branches.',
    primaryKeyword: 'Inventory management software',
    badge: 'Inventory & Stock Control',
    h1: 'Inventory Management',
    h1Highlight: 'Software.',
    heroSubtitle:
      'Stop losing sales to stockouts and manual counting errors. Recursor Technologies builds clean, fast inventory management software tailored to retail, wholesale, and manufacturing teams.',
    whatIsIt:
      'Inventory management software tracks products, SKUs, warehouses, purchase orders, stock movement logs, and low-stock alerts in real time from any browser or phone.',
    problemsSolved: [
      'Stock mismatches between physical shelves, billing books, and Excel sheets.',
      'Unexpected stockouts on fast-moving items or over-ordering slow-moving stock.',
      'Lack of batch, supplier, or multi-branch stock transfer visibility.',
      'Hours wasted on manual end-of-month stock reconciliation.',
    ],
    whoBenefits: [
      'Wholesale distributors, hardware stores, and steel/furniture manufacturers.',
      'Retailers operating both walk-in counters and online ordering.',
      'Service organizations tracking spare parts, consumables, or assets.',
    ],
    howRecursorDelivers:
      'We model your exact SKU categories, units, warehouses, and approval rules, then deliver an intuitive dashboard with fast search, stock alerts, and exportable movement reports.',
    techApproach: [
      { label: 'Real-Time Stock Ledger', detail: 'Every stock-in, sale, return, and transfer recorded in an auditable database ledger.' },
      { label: 'Alerts & Automation', detail: 'Automated low-stock alerts and reorder summaries for managers.' },
      { label: 'Multi-Branch Ready', detail: 'Branch-wise permissions and consolidated owner reporting dashboards.' },
      { label: 'API Ready', detail: 'Connects cleanly with e-commerce storefronts, billing, and ERP modules.' },
    ],
    relatedProjectIds: ['devcart-backend', 'online-food-ordering-system'],
    relatedServices: [
      { path: '/services/erp-development', label: 'ERP Development', desc: 'Expand inventory tracking into full operational ERP.' },
      { path: '/business-automation', label: 'Business Automation', desc: 'Automate supplier alerts and daily stock reports.' },
      { path: '/custom-software-development', label: 'Custom Software Development', desc: 'Tailor modules to your exact industry workflow.' },
    ],
    relatedBlogSlugs: ['custom-erp-and-crm-software-development-guide', 'business-management-software-guide'],
    faqs: [
      {
        question: 'Can inventory software track stock across multiple branches?',
        answer: 'Yes. We design multi-location stock ledgers with branch transfers and consolidated owner views.',
      },
      {
        question: 'Will staff need heavy technical training?',
        answer: 'No. We prioritize clean, simple screens so warehouse and counter staff can record entries quickly.',
      },
      {
        question: 'Can it connect with our online store?',
        answer: 'Yes. API integrations keep website stock counts synchronized with your central inventory.',
      },
    ],
  },
  {
    slug: 'web-application-development',
    path: '/services/web-application-development',
    navLabel: 'Web Applications',
    title: 'Web Application Development | SaaS & Portals',
    description:
      'Scalable web application development using React, Next.js, Node.js, and Python—secure portals, SaaS dashboards, and real-time platforms.',
    primaryKeyword: 'Web application development',
    badge: 'Full-Stack Web Apps',
    h1: 'Web Application',
    h1Highlight: 'Development.',
    heroSubtitle:
      'From SaaS dashboards and student portals to real-time operations tools, Recursor Technologies delivers fast, secure, and scalable web application development tailored to real users.',
    whatIsIt:
      'Web application development builds interactive, database-driven software that runs directly in the browser—offering login roles, live dashboards, workflows, and API integrations without desktop installs.',
    problemsSolved: [
      'Static websites that cannot handle user logins, bookings, or live status tracking.',
      'Legacy desktop tools that limit staff from working remotely on phones or laptops.',
      'Slow web apps that freeze or drop requests when traffic grows.',
      'Unsecured portals missing role permissions, HTTPS, or proper input validation.',
    ],
    whoBenefits: [
      'Startups launching SaaS products, marketplaces, or MVPs.',
      'Universities and healthcare teams running multi-role portals.',
      'Enterprises replacing manual spreadsheets with secure browser dashboards.',
    ],
    howRecursorDelivers:
      'We design responsive UI prototypes, architect clean frontend and backend APIs, implement authentication and role permissions, and deploy to fast cloud hosting with automated CI/CD.',
    techApproach: [
      { label: 'Modern Frontend', detail: 'React, Next.js, and Tailwind CSS built for fast mobile interaction.' },
      { label: 'Scalable Backend', detail: 'Node.js, Python (FastAPI), and Go APIs with Redis caching.' },
      { label: 'Database & Real-Time', detail: 'PostgreSQL, MongoDB, and WebSockets for live updates and reliability.' },
      { label: 'Security Hygiene', detail: 'HTTPS, CSP/security headers, RBAC, and isolated environment secrets.' },
    ],
    relatedProjectIds: ['campus-quest', 'track-my-bus', 'resumex'],
    relatedServices: [
      { path: '/web-development', label: 'Web Development Company in Lucknow', desc: 'Corporate sites, landing pages, and online stores.' },
      { path: '/software-development', label: 'Software Development Company in Lucknow', desc: 'Full-cycle SaaS, mobile, and backend engineering.' },
      { path: '/ai-integration', label: 'AI Integration Services', desc: 'Embed RAG search and LLM workflows into your web app.' },
    ],
    relatedBlogSlugs: ['website-vs-web-application', 'saas-application-development-guide-for-businesses'],
    faqs: [
      {
        question: 'What is the difference between a website and a web application?',
        answer: 'A website mainly presents information and captures inquiries, while a web application supports interactive logins, dashboards, workflows, and real-time data.',
      },
      {
        question: 'Do your web applications work smoothly on mobile phones?',
        answer: 'Yes. Every interface is built responsive-first so users can work easily on both phones and desktops.',
      },
      {
        question: 'Do we get full source code ownership?',
        answer: 'Yes. You retain 100% ownership of the repository, designs, and intellectual property.',
      },
    ],
  },
];
