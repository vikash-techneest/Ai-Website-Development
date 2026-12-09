import {
  FiBriefcase,
  FiClock,
  FiCpu,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiNavigation,
  FiShield,
  FiShoppingBag,
  FiShoppingCart,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi';

export const PROJECT_CATEGORIES = [
  { label: 'Custom Website', icon: FiGlobe },
  { label: 'Mobile App', icon: FiSmartphone },
  { label: 'Web Application', icon: FiLayers },
  { label: 'Ride Hailing', icon: FiNavigation },
  { label: 'Food Ordering', icon: FiShoppingBag },
  { label: 'Quick Commerce', icon: FiZap },
  { label: 'E-commerce', icon: FiShoppingCart },
  { label: 'HRMS', icon: FiUsers },
  { label: 'CRM', icon: FiBriefcase },
  { label: 'Automation', icon: FiCpu },
  { label: 'Digital Marketing', icon: FiTrendingUp },
  { label: 'Other', icon: FiGrid },
];

export const PLATFORM_TARGETS = [
  'Web App / Portal',
  'iOS & Android Mobile',
  'Admin Dashboard',
  'Backend & Cloud API',
  'UI/UX Redesign',
];

export const BUDGET_OPTIONS = [
  { value: 'Not Sure', label: 'Not Sure Yet', hint: 'Need help scoping' },
  { value: 'Starter / MVP', label: 'Starter / MVP', hint: 'Core launch scope' },
  { value: 'Growth Platform', label: 'Growth Platform', hint: 'Multi-module system' },
  { value: 'Enterprise / Custom Scope', label: 'Enterprise', hint: 'Custom architecture' },
];

export const TIMELINE_PRESETS = [
  'Flexible',
  '2–4 Weeks',
  '1–3 Months',
  '3+ Months',
];

export const BRIEF_STARTERS = [
  'New MVP from scratch',
  'Upgrade existing software',
  'Need UI/UX + development',
  'Exploring custom integrations',
];

export const NEXT_STEPS = [
  {
    step: '01',
    title: 'Requirement Review',
    description: 'Our product and engineering leads review your brief within 24 business hours.',
  },
  {
    step: '02',
    title: 'Discovery Conversation',
    description: 'We schedule a focused call to clarify workflows, timelines, and technical options.',
  },
  {
    step: '03',
    title: 'Clear Proposal & Roadmap',
    description: 'You receive a structured scope breakdown, milestone plan, and transparent estimate.',
  },
];

export const PROJECT_ASSURANCES = [
  {
    icon: FiShield,
    title: 'NDA & IP Protection',
    description: 'Your ideas, documents, and code stay strictly confidential.',
  },
  {
    icon: FiUsers,
    title: 'Senior-Led Consultation',
    description: 'Discuss directly with architects and product specialists, not scripts.',
  },
  {
    icon: FiClock,
    title: 'Fast Response Window',
    description: 'Structured initial feedback within one business day.',
  },
];
