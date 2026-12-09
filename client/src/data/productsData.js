export const PRODUCT_CATEGORIES = [
  'All',
  'Mobility',
  'Food & Delivery',
  'Commerce',
  'Workforce Management',
  'Customer Management',
];

// Only publish verified products or clearly labelled Pilot / Coming Soon previews.
export const PRODUCTS_LIST = [
  {
    slug: 'codivox-mobility-suite',
    name: '[PRODUCT NAME] — Mobility Suite',
    category: 'Mobility',
    availability: 'Pilot / Coming Soon',
    tagline: 'Connected passenger, driver and dispatch operations in one software suite.',
    shortDescription:
      'Ready-made mobility platform preview designed for ride booking, driver workflows and fleet administration.',
    description:
      'Designed for mobility operators seeking a structured platform covering passenger bookings, driver trip workflows and centralised dispatch administration.',
    keyFeatures: [
      'Passenger & Driver app modules',
      'Trip workflow & status management',
      'Admin operations dashboard',
    ],
    overview:
      'This product template represents Codivox Mobility Suite, currently in Pilot / Coming Soon stage. Final features, supported platforms and integrations are confirmed during product demo and onboarding.',
    detailedFeatures: [
      {
        title: 'Passenger Booking Flow',
        description: 'Structured ride booking, fare preview and live trip status updates.',
      },
      {
        title: 'Driver Operations',
        description: 'Driver availability toggle, trip request handling and trip summary views.',
      },
      {
        title: 'Central Admin Panel',
        description: 'Manage service areas, users, drivers, bookings and operational settings.',
      },
    ],
    modules: [
      {
        role: 'Passenger App',
        capabilities: 'Account onboarding, ride request, trip details and notifications.',
      },
      {
        role: 'Driver App',
        capabilities: 'Availability management, ride acceptance, navigation handoff and earnings view.',
      },
      {
        role: 'Admin Dashboard',
        capabilities: 'User & driver oversight, fare configuration and operational reports.',
      },
    ],
    deployment:
      'Hosting, deployment architecture, licence model, customisation scope and third-party map/payment gateway requirements are confirmed in the product agreement.',
    pricing: 'CONTACT US FOR PRICING — Subscription, licence or custom deployment options are shared after demo review.',
    faqs: [
      {
        q: 'Is this product currently available for deployment?',
        a: 'This product is marked Pilot / Coming Soon. Request a demo to check current release availability.',
      },
      {
        q: 'Can the platform be customised for our operating region?',
        a: 'Yes, regional rules, payment providers and branding customisations can be scoped during onboarding.',
      },
    ],
  },
  {
    slug: 'codivox-food-delivery-hub',
    name: '[PRODUCT NAME] — Food & Delivery Hub',
    category: 'Food & Delivery',
    availability: 'Pilot / Coming Soon',
    tagline: 'Unified digital ordering for restaurants, menus and delivery teams.',
    shortDescription:
      'Purpose-built ordering and restaurant management platform preview with customer, kitchen and admin views.',
    description:
      'Helps food businesses and multi-restaurant networks organise digital menus, incoming orders and delivery coordination without building from scratch.',
    keyFeatures: [
      'Customer menu & checkout flow',
      'Restaurant order acceptance',
      'Delivery status coordination',
    ],
    overview:
      'Codivox Food & Delivery Hub connects customer ordering, restaurant preparation and delivery tracking in one workflow. Currently in Pilot / Coming Soon stage.',
    detailedFeatures: [
      {
        title: 'Digital Menu Catalogue',
        description: 'Organise items, variants, categories and real-time item availability.',
      },
      {
        title: 'Order Lifecycle Tracking',
        description: 'Clear status progression from order placement to preparation and delivery.',
      },
      {
        title: 'Admin Controls',
        description: 'Manage partner outlets, categories, promotions and platform configuration.',
      },
    ],
    modules: [
      {
        role: 'Customer Storefront / App',
        capabilities: 'Browse menus, customise items, place orders and track updates.',
      },
      {
        role: 'Restaurant Portal',
        capabilities: 'Accept orders, update preparation status and manage menu availability.',
      },
      {
        role: 'Admin Dashboard',
        capabilities: 'Oversee outlets, orders, settlements and platform settings.',
      },
    ],
    deployment:
      'Cloud hosting, custom domain setup, payment gateway approval and notification integrations are confirmed prior to launch.',
    pricing: 'CONTACT US FOR PRICING — Contact our team for pilot access and licencing details.',
    faqs: [
      {
        q: 'Can we integrate our preferred payment gateway?',
        a: 'Supported payment gateways can be integrated subject to provider approval and regional availability.',
      },
      {
        q: 'Does it support single and multi-restaurant models?',
        a: 'Configuration options can be reviewed during a personalised product walkthrough.',
      },
    ],
  },
  {
    slug: 'codivox-workforce-hrms',
    name: '[PRODUCT NAME] — Workforce HRMS',
    category: 'Workforce Management',
    availability: 'Pilot / Coming Soon',
    tagline: 'Organise employee records, attendance and leave workflows in one place.',
    shortDescription:
      'Structured HR operations platform preview for employee profiles, shift tracking and leave approvals.',
    description:
      'Built for growing organisations looking to replace scattered spreadsheets with a clear, role-based human resource management workspace.',
    keyFeatures: [
      'Employee directory & profiles',
      'Attendance & shift workflows',
      'Leave request & approval system',
    ],
    overview:
      'Workforce HRMS centralises core HR records and everyday team requests. Payroll compliance and tax rules are scoped separately where required.',
    detailedFeatures: [
      {
        title: 'Employee Records',
        description: 'Maintain structured profiles, roles, departments and document references.',
      },
      {
        title: 'Leave & Attendance',
        description: 'Streamline daily check-ins, shift rosters and manager leave approvals.',
      },
      {
        title: 'Role-Based Access',
        description: 'Separate views for employees, managers and HR administrators.',
      },
    ],
    modules: [
      {
        role: 'Employee Self-Service',
        capabilities: 'View profile, mark attendance and submit leave requests.',
      },
      {
        role: 'Manager View',
        capabilities: 'Review team attendance and approve or decline leave requests.',
      },
      {
        role: 'HR Admin Panel',
        capabilities: 'Configure policies, roles, shifts and generate operational HR reports.',
      },
    ],
    deployment:
      'Available for cloud deployment with organisation-specific policy configuration and custom role permissions.',
    pricing: 'CONTACT US FOR PRICING — Per-user subscription or enterprise licence options available upon enquiry.',
    faqs: [
      {
        q: 'Does it handle regional payroll compliance automatically?',
        a: 'Payroll compliance and calculations must be scoped and validated separately based on your jurisdiction.',
      },
      {
        q: 'Can approval hierarchies be customised?',
        a: 'Yes, approval workflows can be configured around your company structure.',
      },
    ],
  },
];
