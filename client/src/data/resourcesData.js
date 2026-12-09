export const INDUSTRIES_DATA = [
  { title: 'Transportation & Mobility', description: 'Digital platforms for ride booking, fleet workflows, trip operations and mobility services.', relatedPath: '/solutions/ride-hailing' },
  { title: 'Food & Restaurant', description: 'Ordering experiences and operational tools for restaurants, food businesses and delivery models.', relatedPath: '/solutions/food-ordering' },
  { title: 'Retail & E-commerce', description: 'Online stores, marketplaces, inventory workflows and connected customer experiences.', relatedPath: '/solutions/ecommerce' },
  { title: 'Logistics & Delivery', description: 'Digital workflows for order coordination, delivery operations and business visibility.', relatedPath: '/solutions/quick-commerce' },
  { title: 'Healthcare', description: 'Web and mobile solutions for healthcare operations and patient-facing digital experiences, subject to applicable requirements.', relatedPath: '/solutions/custom-software' },
  { title: 'Education', description: 'Learning platforms, education portals and digital tools for institutions and training businesses.', relatedPath: '/solutions/website-development' },
  { title: 'Real Estate', description: 'Property portals, lead management and digital customer journeys.', relatedPath: '/solutions/crm' },
  { title: 'Startups & Enterprises', description: 'MVPs, custom platforms, internal systems and technology improvements for organisations at different stages.', relatedPath: '/start-a-project' },
];

export const PORTFOLIO_CATEGORIES = ['All', 'Mobile Applications', 'Web Applications', 'E-commerce', 'Business Software', 'UI/UX Design', 'Automation'];

export const PORTFOLIO_PROJECTS = [
  {
    slug: 'mobility-platform-blueprint',
    title: 'Connected Mobility Platform Blueprint',
    category: 'Mobile Applications',
    status: 'Approved Showcase Preview',
    shortDescription: 'Reference architecture covering passenger booking journeys, driver trip workflows and dispatch oversight.',
    overview: 'A structured product design and engineering blueprint demonstrating how Codivox approaches multi-app mobility systems.',
    clientContext: 'Internal Codivox Solution Architecture (Client details published only with permission).',
    challenge: 'Unifying passenger requests, real-time driver availability and administrative oversight without fragmented tools.',
    workDelivered: 'End-to-end UX wireframes, role-based interface specifications and modular API blueprint.',
    outcome: 'Ready to be tailored to specific regional mobility operating models.',
  },
  {
    slug: 'enterprise-web-portal',
    title: 'Multi-Tenant Client & Operations Web Portal',
    category: 'Web Applications',
    status: 'Approved Showcase Preview',
    shortDescription: 'Responsive browser-based operations portal for service requests, reporting dashboards and client self-service.',
    overview: 'Built to help service organisations centralise client onboarding, request tracking and real-time operational visibility in one web workspace.',
    clientContext: 'Codivox Web Application Reference Build (Verified client details published only with permission).',
    challenge: 'Replacing fragmented email threads and spreadsheets with a structured, role-based web portal across desktop and mobile browsers.',
    workDelivered: 'Responsive React web interface, role-based access views, document status tracking and analytics reporting modules.',
    outcome: 'Provides a clean, scalable web foundation adaptable to multi-branch and client-facing workflows.',
  },
  {
    slug: 'commerce-storefront-portal',
    title: 'Omnichannel E-commerce & Store Operations',
    category: 'E-commerce',
    status: 'Approved Showcase Preview',
    shortDescription: 'Responsive storefront, catalogue management and order fulfilment dashboard built for scalable retail.',
    overview: 'Designed to streamline product discovery, checkout and back-office inventory synchronisation across devices.',
    clientContext: 'Codivox Commerce Reference Build (Verified client case studies added upon approval).',
    challenge: 'Maintaining clean mobile shopping journeys alongside structured stock and order fulfilment workflows.',
    workDelivered: 'Responsive storefront UI, admin order pipeline and shipping/payment integration readiness.',
    outcome: 'Provides a clean foundation for single-brand stores and multi-vendor marketplaces.',
  },
  {
    slug: 'custom-erp-workforce-hub',
    title: 'Role-Based HRMS & Internal Operations Suite',
    category: 'Business Software',
    status: 'Approved Showcase Preview',
    shortDescription: 'Centralised internal software covering employee records, attendance, leave approvals and operational workflows.',
    overview: 'Structured business software blueprint created for growing teams looking to unify internal people and process administration.',
    clientContext: 'Codivox Enterprise Software Architecture.',
    challenge: 'Managing multi-level approvals, department rosters and internal documentation consistently without manual follow-ups.',
    workDelivered: 'Role-specific dashboards for staff, managers and HR admins, approval workflows and audit-ready reporting views.',
    outcome: 'Reduces administrative friction and adapts cleanly to organisation-specific policies.',
  },
  {
    slug: 'modular-product-design-system',
    title: 'Modular Product UI/UX & Component System',
    category: 'UI/UX Design',
    status: 'Approved Showcase Preview',
    shortDescription: 'Consistent design tokens, user journey wireframes and reusable interface components for web and mobile apps.',
    overview: 'A cohesive UX and visual design system crafted to keep multi-platform digital products intuitive, accessible and brand-aligned.',
    clientContext: 'Codivox UI/UX Design Studio Showcase.',
    challenge: 'Eliminating visual inconsistency and slow front-end handoffs across web portals, customer apps and admin panels.',
    workDelivered: 'User flow mapping, responsive wireframes, colour and typography tokens and reusable UI component specifications.',
    outcome: 'Accelerates product design reviews and ensures smooth engineering implementation across screens.',
  },
  {
    slug: 'business-workflow-automation-suite',
    title: 'Lead Routing & Approval Automation System',
    category: 'Automation',
    status: 'Approved Showcase Preview',
    shortDescription: 'Connected CRM lead capture, internal notifications and human-reviewed summary workflows.',
    overview: 'Built to reduce manual hand-offs between web enquiries, sales pipelines and internal reporting.',
    clientContext: 'Codivox Automation Reference Implementation.',
    challenge: 'Eliminating repetitive manual data entry while keeping human oversight on critical approvals.',
    workDelivered: 'Webhook pipelines, CRM stage triggers, notification routing and audit visibility.',
    outcome: 'Faster enquiry response workflows and cleaner operational tracking.',
  },
];

export const CASE_STUDIES_LIST = [
  {
    slug: 'connected-food-ordering-workflow',
    title: 'Structuring Connected Food Ordering & Kitchen Workflows',
    industry: 'Food & Restaurant',
    solutionCategory: 'Food Ordering',
    status: 'Template / Preparing Client Approvals',
    summary: 'How structured menu management, kitchen order screens and delivery status updates reduce operational friction.',
    overview: 'An architectural case study outlining how customer ordering, restaurant preparation and delivery coordination work together.',
    challenge: 'Disconnected phone orders and manual dispatch updates frequently cause delays and order mismatches.',
    objectives: ['Provide a clear digital menu and ordering journey for customers', 'Give kitchen teams real-time incoming order visibility', 'Organise delivery status updates and admin reporting'],
    approach: 'Mapped each user role separately—Customer, Restaurant Staff, Delivery Partner and Admin—before designing unified APIs.',
    solutionDelivered: 'Modular ordering storefront, restaurant order management console and centralised admin dashboard.',
    keyFeatures: ['Menu & variant availability controls', 'Order status progression workflow', 'Admin oversight & promotional settings'],
    technologyUsed: 'Published only where client approval permits.',
    results: 'Verified metrics are published only after live client sign-off.',
    relatedServices: ['Mobile App Development', 'Web Development', 'UI/UX Design'],
    clientQuote: null,
  },
];

export const BLOG_CATEGORIES = ['All', 'Software Development', 'Mobile Apps', 'E-commerce', 'Business Automation', 'Digital Marketing', 'Product & Startup Insights'];

export const BLOG_POSTS = [
  {
    slug: 'planning-custom-software-around-workflows',
    category: 'Software Development',
    title: 'How to Plan Custom Software Around Your Real Business Workflows',
    excerpt: 'Why starting with process mapping, user roles and clear scope prevents expensive rework during software development.',
    publishDate: 'December 2026',
    author: 'Codivox Engineering Team',
    content: [
      'Many businesses begin software projects by listing features before mapping how their teams actually work day to day. Taking time in the discovery phase to document bottlenecks, hand-offs and user roles creates a much stronger foundation.',
      'At Codivox, we break every project into clear stages: Discover, Plan, Design, Develop, Test & Launch, and Support & Improve. This keeps priorities transparent and ensures each release delivers practical value.',
      'Before writing production code, aligning on core workflows, integrations and realistic milestones helps startups and established organisations launch with confidence.',
    ],
  },
  {
    slug: 'designing-scalable-mobile-apps-for-business',
    category: 'Mobile Apps',
    title: 'Building Reliable Mobile Apps Around Real User Journeys',
    excerpt: 'Key UX and engineering decisions for iOS and Android apps that stay fast, intuitive and easy to maintain.',
    publishDate: 'December 2026',
    author: 'Codivox Mobile Engineering Team',
    content: [
      'Successful mobile applications focus on the moments where users rely on speed and clarity—whether booking a service, checking an order status or approving an internal request on the move.',
      'Before choosing native or cross-platform frameworks, defining offline behaviour, push notifications, role-based access and clean API contracts ensures the app remains responsive as user traffic grows.',
      'At Codivox, we pair mobile UI/UX prototyping with structured backend integration so customer, partner and driver apps work together smoothly.',
    ],
  },
  {
    slug: 'scaling-omnichannel-ecommerce-operations',
    category: 'E-commerce',
    title: 'Connecting Storefronts, Inventory and Fulfilment in E-commerce',
    excerpt: 'How structured product catalogues, checkout reliability and real-time stock visibility help online retail scale cleanly.',
    publishDate: 'December 2026',
    author: 'Codivox Commerce Team',
    content: [
      'An effective online store is more than an attractive product gallery. Smooth cart checkout, accurate inventory sync and clear post-order updates are what keep customers coming back.',
      'Whether launching a direct-to-consumer storefront, quick commerce operation or multi-vendor marketplace, aligning catalogue structure with warehouse or store fulfilment workflows prevents overselling and dispatch delays.',
      'Connecting payment gateways, shipping partners and operational dashboards gives retail teams a unified view of orders from click to delivery.',
    ],
  },
  {
    slug: 'custom-solution-vs-ready-made-software',
    category: 'Product & Startup Insights',
    title: 'Custom Technology vs. Ready-Made Software: Choosing the Right Fit',
    excerpt: 'A practical framework to decide when an off-the-shelf product gets you moving faster and when custom engineering is worth it.',
    publishDate: 'December 2026',
    author: 'Codivox Product Team',
    content: [
      'Speed to market and unique operational advantage often pull in opposite directions. Ready-made software platforms are ideal when your workflows match standard industry patterns and you want to launch quickly.',
      'Custom software becomes the better investment when your competitive advantage relies on specialised workflows, unique customer journeys or tight integrations across existing internal systems.',
      'Whichever path you choose, clarity on long-term maintenance, ownership and scalability should guide your decision from day one.',
    ],
  },
  {
    slug: 'practical-business-automation-with-human-oversight',
    category: 'Business Automation',
    title: 'Practical Business Automation: Connecting Systems With Human Oversight',
    excerpt: 'Where automation and AI-assisted classification save hours each week—and where human review remains essential.',
    publishDate: 'December 2026',
    author: 'Codivox Automation Team',
    content: [
      'Effective automation rarely means replacing human judgement across an entire organisation. The highest-impact workflows eliminate repetitive hand-offs—like routing enquiries, syncing CRM updates and triggering approval alerts.',
      'When introducing AI-assisted steps such as summarisation or ticket classification, building explicit review and approval checkpoints keeps accuracy and accountability intact.',
    ],
  },
  {
    slug: 'aligning-seo-and-digital-marketing-with-product-growth',
    category: 'Digital Marketing',
    title: 'Aligning Technical SEO and Digital Campaigns With Product Growth',
    excerpt: 'Why fast websites, clear service messaging and structured analytics turn search and campaign traffic into qualified enquiries.',
    publishDate: 'December 2026',
    author: 'Codivox Growth Team',
    content: [
      'Digital marketing delivers stronger returns when campaigns point to fast, well-structured pages that clearly explain how your product or service solves a real business problem.',
      'Combining technical SEO fundamentals—clean page structure, mobile responsiveness and search-ready metadata—with targeted landing pages helps businesses build steady organic visibility alongside paid outreach.',
      'Tracking enquiry conversion quality rather than raw clicks alone enables teams to refine messaging and focus budget on the channels that drive real conversations.',
    ],
  },
];

export const FAQ_CATEGORIES = [
  {
    category: 'General Questions',
    items: [
      { q: 'What does Codivox do?', a: 'Codivox provides custom digital solutions, software products and technology services.' },
      { q: 'Does Codivox work with startups and enterprises?', a: 'Yes, we welcome enquiries from businesses of different sizes.' },
      { q: 'Do you work internationally?', a: 'Yes, we accept enquiries from India and international markets.' },
    ],
  },
  {
    category: 'Project Questions',
    items: [
      { q: 'How do I start a project?', a: 'Submit the Start a Project form with your requirements.' },
      { q: 'Can you work with an existing application?', a: 'Share the current system details and our team can review the requirement.' },
      { q: 'How is project pricing decided?', a: 'Pricing depends on scope, features, integrations, timeline and support requirements.' },
    ],
  },
  {
    category: 'Product Questions',
    items: [
      { q: 'Are all solutions available as ready-made products?', a: 'No. Product availability is shown on the relevant product page; some solutions may be offered as custom development.' },
      { q: 'Can I request a demo?', a: 'Yes, use the Request a Demo page for available products.' },
    ],
  },
  {
    category: 'Support Questions',
    items: [
      { q: 'Do you provide maintenance?', a: 'Maintenance and support can be discussed as part of the project or a separate agreement.' },
      { q: 'How do I contact support?', a: 'Use the Product Support page or the official support contact.' },
    ],
  },
];
