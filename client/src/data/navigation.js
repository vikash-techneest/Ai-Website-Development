export const HEADER_NAV = [
  {
    label: 'Home',
    path: '/',
    type: 'link',
  },
  {
    label: 'Solutions',
    path: '/solutions/ride-hailing',
    type: 'dropdown',
    items: [
      { label: 'Ride Hailing', path: '/solutions/ride-hailing', desc: 'Passenger, driver & admin mobility platforms' },
      { label: 'Food Ordering', path: '/solutions/food-ordering', desc: 'Restaurants, menus, orders & delivery workflows' },
      { label: 'Quick Commerce', path: '/solutions/quick-commerce', desc: 'Stores, inventory & fast local fulfilment' },
      { label: 'E-commerce', path: '/solutions/ecommerce', desc: 'Online stores & multi-vendor marketplaces' },
      { label: 'Custom Software', path: '/solutions/custom-software', desc: 'Tailored internal tools & portals' },
      { label: 'Website Development', path: '/solutions/website-development', desc: 'Responsive sites, portals & web apps' },
      { label: 'HRMS', path: '/solutions/hrms', desc: 'Employee, attendance & leave workflows' },
      { label: 'CRM', path: '/solutions/crm', desc: 'Leads, pipelines & customer records' },
      { label: 'Business Automation', path: '/solutions/business-automation', desc: 'Connected workflows & AI assistance' },
    ],
  },
  {
    label: 'Services',
    path: '/services/mobile-app-development',
    type: 'dropdown',
    items: [
      { label: 'Mobile App Development', path: '/services/mobile-app-development', desc: 'iOS, Android & cross-platform apps' },
      { label: 'Web Development', path: '/services/web-development', desc: 'Web apps, portals & dashboards' },
      { label: 'UI/UX Design', path: '/services/ui-ux-design', desc: 'User flows, wireframes & design systems' },
      { label: 'Digital Marketing', path: '/services/digital-marketing', desc: 'Strategy, campaigns & performance' },
      { label: 'SEO', path: '/services/seo', desc: 'On-page, technical & content SEO' },
      { label: 'Social Media Marketing', path: '/services/social-media-marketing', desc: 'Consistent audience engagement' },
      { label: 'AI & Automation', path: '/services/ai-automation', desc: 'Intelligent workflows with human review' },
      { label: 'API Integration', path: '/services/api-integration', desc: 'Payments, CRM, SMS & platform sync' },
      { label: 'Maintenance & Support', path: '/services/maintenance', desc: 'Updates, monitoring & security' },
    ],
  },
  {
    label: 'Products',
    path: '/products',
    type: 'link',
  },
  {
    label: 'Industries',
    path: '/industries',
    type: 'link',
  },
  {
    label: 'Company',
    path: '/about',
    type: 'dropdown',
    items: [
      { label: 'About Us', path: '/about', desc: 'Who we are, mission & values' },
      { label: 'Our Team', path: '/team', desc: 'The people behind Codivox' },
      { label: 'Careers', path: '/careers', desc: 'Open roles & work culture' },
      { label: 'Contact', path: '/contact', desc: 'Project & product enquiries' },
    ],
  },
  {
    label: 'Resources',
    path: '/portfolio',
    type: 'dropdown',
    items: [
      { label: 'Portfolio', path: '/portfolio', desc: 'Selected digital projects & work' },
      { label: 'Case Studies', path: '/case-studies', desc: 'From challenge to digital solution' },
      { label: 'Blog', path: '/blog', desc: 'Ideas, insights & perspectives' },
      { label: 'FAQs', path: '/faq', desc: 'Answers to common questions' },
    ],
  },
];

export const FOOTER_COLUMNS = [
  {
    title: 'Company',
    links: [
      { label: 'About Us', path: '/about' },
      { label: 'Our Team', path: '/team' },
      { label: 'Careers', path: '/careers' },
      { label: 'Contact', path: '/contact' },
    ],
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Ride Hailing', path: '/solutions/ride-hailing' },
      { label: 'Food Ordering', path: '/solutions/food-ordering' },
      { label: 'Quick Commerce', path: '/solutions/quick-commerce' },
      { label: 'E-commerce', path: '/solutions/ecommerce' },
      { label: 'Custom Software', path: '/solutions/custom-software' },
      { label: 'Website Development', path: '/solutions/website-development' },
      { label: 'HRMS', path: '/solutions/hrms' },
      { label: 'CRM', path: '/solutions/crm' },
      { label: 'Business Automation', path: '/solutions/business-automation' },
    ],
  },
  {
    title: 'Services',
    links: [
      { label: 'Mobile App Development', path: '/services/mobile-app-development' },
      { label: 'Web Development', path: '/services/web-development' },
      { label: 'UI/UX Design', path: '/services/ui-ux-design' },
      { label: 'Digital Marketing', path: '/services/digital-marketing' },
      { label: 'SEO', path: '/services/seo' },
      { label: 'Social Media Marketing', path: '/services/social-media-marketing' },
      { label: 'AI & Automation', path: '/services/ai-automation' },
      { label: 'API Integration', path: '/services/api-integration' },
      { label: 'Maintenance & Support', path: '/services/maintenance' },
    ],
  },
  {
    title: 'Products',
    links: [
      { label: 'All Products', path: '/products' },
      { label: 'Request a Demo', path: '/request-demo' },
      { label: 'Product Support', path: '/product-support' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { label: 'Portfolio', path: '/portfolio' },
      { label: 'Case Studies', path: '/case-studies' },
      { label: 'Blog', path: '/blog' },
      { label: 'FAQs', path: '/faq' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Terms & Conditions', path: '/terms-and-conditions' },
  { label: 'Cookie Policy', path: '/cookie-policy' },
  { label: 'Refund Policy', path: '/refund-policy' },
];
