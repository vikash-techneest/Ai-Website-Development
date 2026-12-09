export const PRODUCT_CATEGORIES = [
  'All',
  'Mobility',
  'Food & Delivery',
  'Commerce',
  'Workforce Management',
  'Customer Management',
];

export const PRODUCTS_LIST = [
  {
    slug: 'codivox-mobility-suite',
    name: 'Codivox RideFlow',
    category: 'Mobility',
    availability: 'Pilot / Coming Soon',
    tagline: 'Connected passenger, driver and dispatch operations in one software suite.',
    shortDescription:
      'Ready-made mobility platform designed for ride booking, driver workflows and fleet administration.',
    description:
      'Designed for mobility operators seeking a structured platform covering passenger bookings, driver trip workflows and centralised dispatch administration.',
    keyFeatures: [
      'Passenger & Driver app modules',
      'Trip workflow & status management',
      'Admin operations dashboard',
    ],
    overview:
      'Codivox RideFlow is currently in Pilot / Coming Soon stage. Final features, supported platforms and integrations are confirmed during product demo and onboarding.',
    detailedFeatures: [
      { title: 'Passenger Booking Flow', description: 'Structured ride booking, fare preview and live trip status updates.' },
      { title: 'Driver Operations', description: 'Driver availability toggle, trip request handling and trip summary views.' },
      { title: 'Central Admin Panel', description: 'Manage service areas, users, drivers, bookings and operational settings.' },
    ],
    modules: [
      { role: 'Passenger App', capabilities: 'Account onboarding, ride request, trip details and notifications.' },
      { role: 'Driver App', capabilities: 'Availability management, ride acceptance, navigation handoff and earnings view.' },
      { role: 'Admin Dashboard', capabilities: 'User & driver oversight, fare configuration and operational reports.' },
    ],
    deployment:
      'Hosting, deployment architecture, licence model, customisation scope and third-party map/payment gateway requirements are confirmed in the product agreement.',
    pricing: 'CONTACT US FOR PRICING — Subscription, licence or custom deployment options are shared after demo review.',
    faqs: [
      { q: 'Is Codivox RideFlow currently available for deployment?', a: 'Codivox RideFlow is marked Pilot / Coming Soon. Request a demo to check current release availability.' },
      { q: 'Can the platform be customised for our operating region?', a: 'Yes, regional rules, payment providers and branding customisations can be scoped during onboarding.' },
    ],
  },
  {
    slug: 'codivox-food-delivery-hub',
    name: 'Codivox BiteHub',
    category: 'Food & Delivery',
    availability: 'Pilot / Coming Soon',
    tagline: 'Unified digital ordering for restaurants, menus and delivery teams.',
    shortDescription:
      'Purpose-built ordering and restaurant management platform with customer, kitchen and admin views.',
    description:
      'Helps food businesses and multi-restaurant networks organise digital menus, incoming orders and delivery coordination without building from scratch.',
    keyFeatures: [
      'Customer menu & checkout flow',
      'Restaurant order acceptance',
      'Delivery status coordination',
    ],
    overview:
      'Codivox BiteHub connects customer ordering, restaurant preparation and delivery tracking in one workflow. Currently in Pilot / Coming Soon stage.',
    detailedFeatures: [
      { title: 'Digital Menu Catalogue', description: 'Organise items, variants, categories and real-time item availability.' },
      { title: 'Order Lifecycle Tracking', description: 'Clear status progression from order placement to preparation and delivery.' },
      { title: 'Admin Controls', description: 'Manage partner outlets, categories, promotions and platform configuration.' },
    ],
    modules: [
      { role: 'Customer Storefront / App', capabilities: 'Browse menus, customise items, place orders and track updates.' },
      { role: 'Restaurant Portal', capabilities: 'Accept orders, update preparation status and manage menu availability.' },
      { role: 'Admin Dashboard', capabilities: 'Oversee outlets, orders, settlements and platform settings.' },
    ],
    deployment:
      'Cloud hosting, custom domain setup, payment gateway approval and notification integrations are confirmed prior to launch.',
    pricing: 'CONTACT US FOR PRICING — Contact our team for pilot access and licencing details.',
    faqs: [
      { q: 'Can we integrate our preferred payment gateway?', a: 'Supported payment gateways can be integrated subject to provider approval and regional availability.' },
      { q: 'Does it support single and multi-restaurant models?', a: 'Configuration options can be reviewed during a personalised product walkthrough.' },
    ],
  },
  {
    slug: 'codivox-commerce-suite',
    name: 'Codivox CartFlow',
    category: 'Commerce',
    availability: 'Pilot / Coming Soon',
    tagline: 'Unified digital storefront, inventory and order fulfilment for modern retail and quick commerce.',
    shortDescription:
      'Ready-made commerce platform for online stores, multi-vendor catalogues, cart checkout and fast local delivery.',
    description:
      'Designed for retail brands, local stores and marketplace operators seeking an organised platform covering product catalogues, customer checkout, inventory tracking and fulfilment coordination.',
    keyFeatures: [
      'Storefront & product catalogue builder',
      'Real-time inventory & order workflows',
      'Checkout, payments & fulfilment sync',
    ],
    overview:
      'Codivox CartFlow brings online shopping, store inventory management and order dispatch together in one cohesive platform. Currently in Pilot / Coming Soon stage.',
    detailedFeatures: [
      { title: 'Storefront & Catalogue', description: 'Organise categories, product variants, pricing rules and responsive shopping journeys across devices.' },
      { title: 'Inventory & Fulfilment', description: 'Track stock availability across locations, manage picking and packing, and update order status.' },
      { title: 'Admin & Vendor Controls', description: 'Manage stores, vendors, promotions, tax configurations and commercial reports from one dashboard.' },
    ],
    modules: [
      { role: 'Customer Storefront / App', capabilities: 'Browse catalogues, filter products, apply offers, check out and track order delivery.' },
      { role: 'Store / Vendor Portal', capabilities: 'Manage product listings, stock levels, incoming orders and dispatch readiness.' },
      { role: 'Admin Dashboard', capabilities: 'Oversee stores, vendors, categories, payment gateways and platform analytics.' },
    ],
    deployment:
      'Cloud hosting, custom domain setup, payment gateway approvals and shipping or local delivery integrations are confirmed during onboarding.',
    pricing: 'CONTACT US FOR PRICING — Subscription, multi-vendor licence or custom deployment options are shared after demo review.',
    faqs: [
      { q: 'Does Codivox CartFlow support both single stores and multi-vendor marketplaces?', a: 'Yes, single-brand storefronts and multi-vendor models can be configured based on your business requirements.' },
      { q: 'Can we connect our preferred payment and shipping partners?', a: 'Supported payment gateways and logistics APIs can be integrated subject to provider approval and regional availability.' },
    ],
  },
  {
    slug: 'codivox-workforce-hrms',
    name: 'Codivox TeamPulse',
    category: 'Workforce Management',
    availability: 'Pilot / Coming Soon',
    tagline: 'Organise employee records, attendance and leave workflows in one place.',
    shortDescription:
      'Structured HR operations platform for employee profiles, shift tracking and leave approvals.',
    description:
      'Built for growing organisations looking to replace scattered spreadsheets with a clear, role-based human resource management workspace.',
    keyFeatures: [
      'Employee directory & profiles',
      'Attendance & shift workflows',
      'Leave request & approval system',
    ],
    overview:
      'Codivox TeamPulse centralises core HR records and everyday team requests. Payroll compliance and tax rules are scoped separately where required.',
    detailedFeatures: [
      { title: 'Employee Records', description: 'Maintain structured profiles, roles, departments and document references.' },
      { title: 'Leave & Attendance', description: 'Streamline daily check-ins, shift rosters and manager leave approvals.' },
      { title: 'Role-Based Access', description: 'Separate views for employees, managers and HR administrators.' },
    ],
    modules: [
      { role: 'Employee Self-Service', capabilities: 'View profile, mark attendance and submit leave requests.' },
      { role: 'Manager View', capabilities: 'Review team attendance and approve or decline leave requests.' },
      { role: 'HR Admin Panel', capabilities: 'Configure policies, roles, shifts and generate operational HR reports.' },
    ],
    deployment:
      'Available for cloud deployment with organisation-specific policy configuration and custom role permissions.',
    pricing: 'CONTACT US FOR PRICING — Per-user subscription or enterprise licence options available upon enquiry.',
    faqs: [
      { q: 'Does it handle regional payroll compliance automatically?', a: 'Payroll compliance and calculations must be scoped and validated separately based on your jurisdiction.' },
      { q: 'Can approval hierarchies be customised?', a: 'Yes, approval workflows can be configured around your company structure.' },
    ],
  },
  {
    slug: 'codivox-customer-crm',
    name: 'Codivox ClientSync',
    category: 'Customer Management',
    availability: 'Pilot / Coming Soon',
    tagline: 'Centralised lead capture, sales pipelines and customer relationship tracking in one workspace.',
    shortDescription:
      'Structured CRM platform for managing enquiries, deal stages, follow-ups and customer interaction history.',
    description:
      'Built for growing sales and service teams looking to replace scattered spreadsheets and missed follow-ups with a clear, collaborative customer management workspace.',
    keyFeatures: [
      'Lead capture & pipeline stages',
      'Follow-up tasks & activity timeline',
      'Customer records & team reporting',
    ],
    overview:
      'Codivox ClientSync keeps incoming leads, deal progress, customer conversations and follow-up reminders organised in one place. Currently in Pilot / Coming Soon stage.',
    detailedFeatures: [
      { title: 'Lead & Pipeline Tracking', description: 'Capture enquiries from web forms and campaigns, then move deals across configurable pipeline stages.' },
      { title: 'Unified Customer Records', description: 'Keep contact details, notes, documents and interaction history accessible to authorised team members.' },
      { title: 'Tasks, Reminders & Insights', description: 'Schedule calls and follow-ups while monitoring pipeline activity and conversion performance.' },
    ],
    modules: [
      { role: 'Sales & Account Workspace', capabilities: 'Manage assigned leads, update deal stages, log calls and track follow-up tasks.' },
      { role: 'Manager Insights', capabilities: 'Monitor team pipeline health, lead sources, stage progress and activity summaries.' },
      { role: 'Admin Configuration', capabilities: 'Customise pipeline stages, lead fields, role permissions and integration webhooks.' },
    ],
    deployment:
      'Available for cloud deployment with role-based permissions, custom pipeline fields and website enquiry integrations confirmed during onboarding.',
    pricing: 'CONTACT US FOR PRICING — Per-user subscription or enterprise licence options are shared after demo review.',
    faqs: [
      { q: 'Can we customise the deal pipeline stages and lead fields?', a: 'Yes, pipeline stages, lead sources and custom attributes can be tailored to match your sales process.' },
      { q: 'Does Codivox ClientSync connect with website enquiry forms?', a: 'Website forms, email notifications and supported third-party tools can be integrated based on your scope.' },
    ],
  },
];
