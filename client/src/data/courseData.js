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
    tag: 'Fast Prototypes',
    track: 'students',
    outcome: 'Ship full-stack demos & hackathon apps 5x faster with AI.',
    desc: 'Accelerate project delivery and build real-world full-stack prototypes faster with AI workflows.',
    iconKey: 'laptop',
    accent: 'from-[#00D4FF] to-[#0057FF]',
  },
  {
    title: 'Non-IT Students',
    tag: 'Zero Syntax',
    track: 'students',
    outcome: 'Build modern websites using plain English prompts—no coding fear.',
    desc: 'Launch modern websites without feeling intimidated by syntax or prior programming.',
    iconKey: 'book',
    accent: 'from-[#0057FF] to-[#6A00F4]',
  },
  {
    title: 'College Students',
    tag: 'Placement Edge',
    track: 'students',
    outcome: 'Showcase a live, deployed NEXORA store in interviews & resumes.',
    desc: 'Stand out in placements and hackathons with a deployed, production-ready portfolio project.',
    iconKey: 'grad',
    accent: 'from-[#6A00F4] to-[#FF007A]',
  },
  {
    title: 'Business Owners',
    tag: 'Save Agency Cost',
    track: 'business',
    outcome: 'Launch & update your own storefront independently anytime.',
    desc: 'Create and update your own business website or online storefront without heavy agency costs.',
    iconKey: 'store',
    accent: 'from-[#FF007A] to-[#FF6B00]',
  },
  {
    title: 'Freelancers',
    tag: 'Client Delivery',
    track: 'business',
    outcome: 'Deliver polished client websites in days and scale your income.',
    desc: 'Deliver client websites in days instead of weeks and expand your digital service offerings.',
    iconKey: 'sparkles',
    accent: 'from-[#FFB800] to-[#FF6B00]',
  },
  {
    title: 'Working Professionals',
    tag: 'Career Boost',
    track: 'beginners',
    outcome: 'Add AI web development skills for side projects or role growth.',
    desc: 'Upskill with practical AI development workflows to automate side projects or transition roles.',
    iconKey: 'briefcase',
    accent: 'from-[#00D4FF] to-[#6A00F4]',
  },
  {
    title: 'Complete Beginners',
    tag: 'Start Fresh',
    track: 'beginners',
    outcome: 'Go from zero technical background to your own live URL.',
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

export const CURRICULUM_SUMMARY = {
  totalModules: 5,
  totalLectures: 10,
};

export const LEARNING_MODULES = [
  {
    number: '01',
    title: 'Introduction & Development Fundamentals',
    stage: 'Fundamentals',
    lectures: 3,
    iconKey: 'brain',
    topics: [
      'How modern websites work (frontend, backend & hosting basics)',
      'AI-first web development mindset vs. traditional coding',
      'Understanding project structure without memorizing syntax',
    ],
  },
  {
    number: '02',
    title: 'Website Planning & AI Development Setup',
    stage: 'Planning & AI',
    lectures: 2,
    iconKey: 'clipboard',
    topics: [
      'Turning rough ideas into clear prompts & specs with ChatGPT',
      'Setting up Google Antigravity for rapid AI website generation',
    ],
  },
  {
    number: '03',
    title: 'Frontend Development & UI Customization',
    stage: 'Frontend & UI',
    lectures: 1,
    iconKey: 'palette',
    topics: [
      'Building & customizing responsive layouts, cards, search, filters & cart UI for NEXORA',
    ],
  },
  {
    number: '04',
    title: 'Backend Development & Third-Party Integrations',
    stage: 'Backend & APIs',
    lectures: 2,
    iconKey: 'server',
    topics: [
      'Connecting dynamic product data, forms & API workflows',
      'Integrating third-party services smoothly with AI assistance',
    ],
  },
  {
    number: '05',
    title: 'Git, Deployment & Server Hosting',
    stage: 'Git & Hosting',
    lectures: 2,
    iconKey: 'rocket',
    topics: [
      'Saving & managing project versions cleanly on GitHub',
      'One-click live HTTPS deployment & custom updates on Vercel',
    ],
  },
];

export const PROMPT_DEMO_PRESETS = [
  {
    id: 'nexora',
    label: 'NEXORA Store',
    badge: 'Course Capstone',
    prompt:
      'Build NEXORA — a Precision Tech electronics store with Hero Carousel, 8 departments, Trending deals, Compare bar, Wishlist, and Cart.',
    stack: ['ChatGPT Spec', 'Google Antigravity UI', 'Vercel Live'],
    previewTitle: 'NEXORA — Precision Tech',
    previewSubtitle: 'Technology That Moves You Forward • Flagship Electronics',
    accent: 'from-[#00D4FF] via-[#0057FF] to-[#6A00F4]',
    cards: [
      { title: 'iPhone 16 Pro', tag: '₹1,19,900', color: 'bg-[#2563EB]/25 text-[#93C5FD]' },
      { title: 'S24 Ultra 5G', tag: '₹1,09,999', color: 'bg-[#EF4444]/25 text-[#FCA5A5]' },
      { title: 'MacBook Pro M4', tag: '₹1,69,900', color: 'bg-[#00D4FF]/20 text-[#00D4FF]' },
    ],
    liveUrl: 'https://nexora-omega-jade.vercel.app',
  },
  {
    id: 'agency',
    label: 'Business Site',
    badge: 'Client Ready',
    prompt:
      'Create a high-converting digital studio landing page with service packages, hero CTA, and mobile-first inquiry form.',
    stack: ['Prompt Blueprint', 'Responsive Layout', 'GitHub Repo'],
    previewTitle: 'NovaCraft Studio',
    previewSubtitle: 'Design & AI launch partner for modern brands',
    accent: 'from-[#FF007A] via-[#FF6B00] to-[#FFB800]',
    cards: [
      { title: 'Brand UI', tag: '48h Build', color: 'bg-[#FFB800]/20 text-[#FFB800]' },
      { title: 'Storefront', tag: 'E-Com', color: 'bg-[#FF007A]/20 text-[#FF85C0]' },
      { title: 'SEO Ready', tag: '99 Score', color: 'bg-[#00D4FF]/20 text-[#00D4FF]' },
    ],
    liveUrl: 'https://novacraft-studio.vercel.app',
  },
  {
    id: 'portfolio',
    label: 'Creator Portfolio',
    badge: 'Personal Brand',
    prompt:
      'Design a sleek personal portfolio showcasing featured projects, skills, and a direct booking call-to-action.',
    stack: ['AI Copywriting', 'Interactive Cards', 'HTTPS Live'],
    previewTitle: 'Aarav Verma • Portfolio',
    previewSubtitle: 'Product Builder & AI Web Creator',
    accent: 'from-[#6A00F4] via-[#0057FF] to-[#00D4FF]',
    cards: [
      { title: '3 Live Apps', tag: 'Deployed', color: 'bg-[#00D4FF]/20 text-[#00D4FF]' },
      { title: 'Case Studies', tag: 'Interactive', color: 'bg-[#FFB800]/20 text-[#FFB800]' },
      { title: 'Book Call', tag: 'Instant', color: 'bg-[#6A00F4]/25 text-[#C4B5FD]' },
    ],
    liveUrl: 'https://aarav-builds.vercel.app',
  },
];

export const COURSE_FAQS = [
  {
    question: 'Do I need any prior coding or technical background?',
    answer:
      'Not at all. The course starts from absolute fundamentals and shows you how to describe your ideas in plain English using ChatGPT and Google Antigravity to generate, customize, and launch a real website.',
  },
  {
    question: 'What tools will I learn inside this course?',
    answer:
      'You will master a complete 4-tool modern workflow: ChatGPT for ideation, planning & prompts; Google Antigravity for AI-assisted website building; GitHub for storing & managing code; and Vercel for deploying your website live.',
  },
  {
    question: 'What real project will I build?',
    answer:
      'You will build NEXORA — Precision Tech, a complete electronics e-commerce storefront featuring a hero carousel, 8 curated categories, trending deals, smart search, product compare bar, wishlist, and live cart deployed on Vercel.',
  },
  {
    question: 'How is this helpful for non-IT students, freelancers, or business owners?',
    answer:
      'Non-IT and college students get a real deployed portfolio project, business owners can launch their own storefront without heavy agency fees, and freelancers can deliver client websites much faster.',
  },
  {
    question: 'How does the enrollment and checkout process work?',
    answer:
      'Click Enroll Now, enter your details (name, email, phone, and background), verify your 6-digit email OTP, and you will be securely redirected to TechNeest Academy checkout to complete enrollment.',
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
  { label: 'Hero Carousel & Deals', iconKey: 'sparkles' },
  { label: '8 Curated Categories', iconKey: 'grid' },
  { label: 'Product Compare Bar', iconKey: 'layers' },
  { label: 'Smart Search & Filters', iconKey: 'search' },
  { label: 'Wishlist & Ratings', iconKey: 'heart' },
  { label: 'Live Cart Drawer', iconKey: 'cart' },
];

export const NEXORA_DEMO_PRODUCTS = [
  {
    id: 1,
    brand: 'APPLE',
    name: 'iPhone 16 Pro 256GB',
    category: 'Smartphones',
    price: 119900,
    mrp: 129900,
    discount: '-8%',
    rating: '4.9',
    reviews: 428,
    badge: 'Trending',
    specs: 'A18 Pro • 120Hz ProMotion • Titanium',
    iconKey: 'smartphone',
  },
  {
    id: 2,
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy S24 Ultra 5G',
    category: 'Smartphones',
    price: 109999,
    mrp: 129999,
    discount: '-15%',
    rating: '4.8',
    reviews: 365,
    badge: 'Best Seller',
    specs: '200MP AI Cam • S-Pen • Titanium',
    iconKey: 'smartphone',
  },
  {
    id: 3,
    brand: 'APPLE',
    name: 'Apple MacBook Pro 14" M4',
    category: 'Laptops',
    price: 169900,
    mrp: 179900,
    discount: '-6%',
    rating: '4.9',
    reviews: 289,
    badge: 'Trending',
    specs: 'M4 Chip • Liquid Retina XDR • 16GB',
    iconKey: 'laptop',
  },
  {
    id: 4,
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy Z Flip6 5G',
    category: 'Smartphones',
    price: 89999,
    mrp: 109999,
    discount: '-18%',
    rating: '4.6',
    reviews: 142,
    badge: 'Hot Deal',
    specs: 'FlexCam • Foldable AMOLED • 5G',
    iconKey: 'smartphone',
  },
  {
    id: 5,
    brand: 'APPLE',
    name: 'iPhone 15 128GB',
    category: 'Smartphones',
    price: 64900,
    mrp: 79900,
    discount: '-19%',
    rating: '4.8',
    reviews: 612,
    badge: 'Value Pick',
    specs: 'Dynamic Island • 48MP • USB-C',
    iconKey: 'smartphone',
  },
  {
    id: 6,
    brand: 'SAMSUNG',
    name: 'Samsung Galaxy A55 5G',
    category: 'Smartphones',
    price: 34999,
    mrp: 42999,
    discount: '-19%',
    rating: '4.5',
    reviews: 274,
    badge: 'Popular',
    specs: '120Hz Super AMOLED • 50MP OIS',
    iconKey: 'smartphone',
  },
];
