export const COURSE_INFO = {
  name: 'AI Website Development',
  tagline: 'Your Ideas. AI Tools. Your Own Website.',
  provider: 'TechNeest Academy',
  price: '₹999',
  aboutParagraphs: [
    'AI Website Development is a beginner-friendly course designed to teach people how to plan, build and deploy websites using AI tools.',
    "The main objective is to help learners create their own websites with the assistance of AI, even if they don't have prior coding knowledge or a technical background.",
    'The course focuses on practical learning, where students will understand how to use AI tools throughout the website development process, from initial planning to final deployment.',
  ],
  providerNote:
    'The course is intended for anyone who wants to explore website development using AI tools, regardless of their educational or professional background.',
};

export const TARGET_AUDIENCE = [
  {
    title: 'IT Students',
    desc: 'Accelerate project delivery and build real-world full-stack prototypes faster with AI workflows.',
    iconKey: 'laptop',
    accent: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    title: 'Non-IT Students',
    desc: 'Launch modern websites without feeling intimidated by syntax or prior programming.',
    iconKey: 'book',
    accent: 'from-[#0057FF] to-[#6A00F4]',
  },
  {
    title: 'College Students',
    desc: 'Stand out in placements and hackathons with a deployed, production-ready portfolio project.',
    iconKey: 'grad',
    accent: 'from-[#6A00F4] to-[#FF007A]',
  },
  {
    title: 'Business Owners',
    desc: 'Create and update your own business website or online storefront without heavy agency costs.',
    iconKey: 'store',
    accent: 'from-[#FF007A] to-[#FF6B00]',
  },
  {
    title: 'Freelancers',
    desc: 'Deliver client websites in days instead of weeks and expand your digital service offerings.',
    iconKey: 'sparkles',
    accent: 'from-[#FFB800] to-[#FF6B00]',
  },
  {
    title: 'Working Professionals',
    desc: 'Upskill with practical AI development workflows to automate side projects or transition roles.',
    iconKey: 'briefcase',
    accent: 'from-[#00D4FF] to-[#6A00F4]',
  },
  {
    title: 'Complete Beginners',
    desc: 'Zero prior coding experience needed—start with simple ideas and finish with a live URL.',
    iconKey: 'compass',
    accent: 'from-[#0057FF] to-[#00D4FF]',
  },
];

export const TOOLS_COVERED = [
  {
    step: '01',
    role: 'Idea & Planning',
    name: 'ChatGPT',
    description:
      'For website ideas, planning, requirements and prompt generation.',
    highlights: ['Project Prompts', 'Page Structure'],
    iconKey: 'openai',
    iconBg: 'from-[#00D4FF] to-[#0057FF]',
    badgeClass: 'bg-[#00D4FF]/15 text-[#0057FF] border-[#00D4FF]/30',
    glowClass: 'hover:border-[#00D4FF]/60 hover:shadow-[#00D4FF]/15',
    gradientBar: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    step: '02',
    role: 'AI Implementation',
    name: 'Google Antigravity',
    description:
      'For AI-assisted website development and implementation.',
    highlights: ['AI Code Agent', 'UI & Features'],
    iconKey: 'antigravity',
    iconBg: 'from-[#0057FF] via-[#6A00F4] to-[#FF007A]',
    badgeClass: 'bg-[#6A00F4]/10 text-[#6A00F4] border-[#6A00F4]/25',
    glowClass: 'hover:border-[#6A00F4]/60 hover:shadow-[#6A00F4]/15',
    gradientBar: 'from-[#0057FF] via-[#6A00F4] to-[#FF007A]',
  },
  {
    step: '03',
    role: 'Code Management',
    name: 'GitHub',
    description:
      'For managing and storing project code.',
    highlights: ['Code Backup', 'Version History'],
    iconKey: 'github',
    iconBg: 'from-[#1E293B] to-[#0B1026]',
    badgeClass: 'bg-[#0B1026]/10 text-[#0B1026] border-[#0B1026]/20',
    glowClass: 'hover:border-[#0B1026]/45 hover:shadow-[#0B1026]/12',
    gradientBar: 'from-[#0B1026] to-[#0057FF]',
  },
  {
    step: '04',
    role: 'Live Deployment',
    name: 'Vercel',
    description:
      'For deploying websites and making them live.',
    highlights: ['1-Click Deploy', 'Live HTTPS URL'],
    iconKey: 'vercel',
    iconBg: 'from-[#FFB800] via-[#FF6B00] to-[#FF007A]',
    badgeClass: 'bg-[#FF007A]/10 text-[#FF007A] border-[#FF007A]/25',
    glowClass: 'hover:border-[#FF007A]/60 hover:shadow-[#FF007A]/15',
    gradientBar: 'from-[#FFB800] via-[#FF007A] to-[#6A00F4]',
  },
];

export const LEARNING_MODULES = [
  {
    number: '01',
    title: 'Understanding AI Website Development',
    stage: 'Foundation',
    iconKey: 'brain',
  },
  {
    number: '02',
    title: 'Website planning and project requirements',
    stage: 'Planning',
    iconKey: 'clipboard',
  },
  {
    number: '03',
    title: 'Using ChatGPT for website planning and prompting',
    stage: 'Prompting',
    iconKey: 'prompt',
  },
  {
    number: '04',
    title: 'Working with Google Antigravity AI Agent',
    stage: 'AI Agent',
    iconKey: 'agent',
  },
  {
    number: '05',
    title: 'Creating websites using AI',
    stage: 'Building',
    iconKey: 'layout',
  },
  {
    number: '06',
    title: 'Understanding website design and functionality',
    stage: 'UI & UX',
    iconKey: 'palette',
  },
  {
    number: '07',
    title: 'Making changes and improvements using AI',
    stage: 'Iteration',
    iconKey: 'sliders',
  },
  {
    number: '08',
    title: 'Testing and debugging websites',
    stage: 'Quality',
    iconKey: 'bug',
  },
  {
    number: '09',
    title: 'Managing projects using GitHub',
    stage: 'Version Control',
    iconKey: 'git',
  },
  {
    number: '10',
    title: 'Deploying websites using Vercel',
    stage: 'Go Live',
    iconKey: 'rocket',
  },
];

export const COURSE_HIGHLIGHTS = [
  'Beginner-friendly learning',
  'No prior coding knowledge required',
  'Practical, project-based approach',
  'Learn to work with popular AI tools',
  'Build a real website project',
  'Learn website deployment',
];

export const NEXORA_FEATURES = [
  { label: 'Product Listings', iconKey: 'grid' },
  { label: 'Product Details', iconKey: 'tag' },
  { label: 'Categories', iconKey: 'layers' },
  { label: 'Search', iconKey: 'search' },
  { label: 'Filters', iconKey: 'filter' },
  { label: 'Cart Functionality', iconKey: 'cart' },
];

export const NEXORA_DEMO_PRODUCTS = [
  {
    id: 1,
    name: 'NEXORA Pulse ANC Headphones',
    category: 'Audio',
    price: 4999,
    rating: '4.9',
    badge: 'Bestseller',
    specs: '40h Battery • Spatial Audio • USB-C',
    iconKey: 'headphones',
  },
  {
    id: 2,
    name: 'NEXORA AeroBook 14 Pro',
    category: 'Laptops',
    price: 64999,
    rating: '4.8',
    badge: 'New',
    specs: '16GB RAM • 512GB NVMe • OLED',
    iconKey: 'laptop',
  },
  {
    id: 3,
    name: 'NEXORA ChronoFit Watch S3',
    category: 'Wearables',
    price: 7499,
    rating: '4.7',
    badge: 'Trending',
    specs: 'AMOLED • GPS • 14-Day Battery',
    iconKey: 'watch',
  },
  {
    id: 4,
    name: 'NEXORA NovaPhone X1',
    category: 'Smartphones',
    price: 38999,
    rating: '4.9',
    badge: 'Top Rated',
    specs: '120Hz Display • 5G • 50MP AI Cam',
    iconKey: 'smartphone',
  },
];
