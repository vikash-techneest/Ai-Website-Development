import {
  FiTruck,
  FiShoppingBag,
  FiZap,
  FiShoppingCart,
  FiCode,
  FiGlobe,
  FiUsers,
  FiBriefcase,
  FiCpu,
  FiSmartphone,
  FiLayout,
  FiPenTool,
  FiTrendingUp,
  FiSearch,
  FiShare2,
  FiLink,
  FiShield,
  FiHeart,
  FiBookOpen,
  FiHome,
  FiLayers,
  FiPackage,
} from 'react-icons/fi';

const SOLUTION_ICONS = {
  'ride-hailing': FiTruck,
  'food-ordering': FiShoppingBag,
  'quick-commerce': FiZap,
  ecommerce: FiShoppingCart,
  'custom-software': FiCode,
  'website-development': FiGlobe,
  hrms: FiUsers,
  crm: FiBriefcase,
  'business-automation': FiCpu,
};

const SERVICE_ICONS = {
  'mobile-app-development': FiSmartphone,
  'web-development': FiLayout,
  'ui-ux-design': FiPenTool,
  'digital-marketing': FiTrendingUp,
  seo: FiSearch,
  'social-media-marketing': FiShare2,
  'ai-automation': FiCpu,
  'api-integration': FiLink,
  maintenance: FiShield,
};

const INDUSTRY_ICONS = {
  'Transportation & Mobility': FiTruck,
  'Food & Restaurant': FiShoppingBag,
  'Retail & E-commerce': FiShoppingCart,
  'Logistics & Delivery': FiPackage,
  Healthcare: FiHeart,
  Education: FiBookOpen,
  'Real Estate': FiHome,
  'Startups & Enterprises': FiLayers,
};

export function getSolutionIcon(slug) {
  return SOLUTION_ICONS[slug] || FiCode;
}

export function getServiceIcon(slug) {
  return SERVICE_ICONS[slug] || FiLayers;
}

export function getIndustryIcon(name) {
  return INDUSTRY_ICONS[name] || FiBriefcase;
}
