import { Link, NavLink } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiBookOpen,
  FiBriefcase,
  FiCode,
  FiCpu,
  FiFileText,
  FiFolder,
  FiGlobe,
  FiHelpCircle,
  FiLayers,
  FiLink,
  FiNavigation,
  FiSettings,
  FiShare2,
  FiShield,
  FiShoppingBag,
  FiShoppingCart,
  FiSmartphone,
  FiTrendingUp,
  FiUsers,
  FiZap,
} from 'react-icons/fi';

const ITEM_ICONS = {
  'Mobile App Development': FiSmartphone,
  'Web Development': FiGlobe,
  'UI/UX Design': FiLayers,
  'Digital Marketing': FiTrendingUp,
  SEO: FiTrendingUp,
  'Social Media Marketing': FiShare2,
  'AI & Automation': FiCpu,
  'API Integration': FiLink,
  'Maintenance & Support': FiShield,
  'Ride Hailing': FiNavigation,
  'Food Ordering': FiShoppingBag,
  'Quick Commerce': FiZap,
  'E-commerce': FiShoppingCart,
  'Custom Software': FiCode,
  'Website Development': FiGlobe,
  HRMS: FiUsers,
  CRM: FiBriefcase,
  'Business Automation': FiSettings,
  Portfolio: FiFolder,
  'Case Studies': FiFileText,
  Blog: FiBookOpen,
  FAQs: FiHelpCircle,
  'About Us': FiLayers,
  'Our Team': FiUsers,
  Careers: FiAward,
  'Industries We Serve': FiGlobe,
};

function DropdownItemRow({ item, onSelect }) {
  const Icon = ITEM_ICONS[item.label] || FiLayers;
  return (
    <NavLink
      to={item.path}
      onClick={onSelect}
      className={({ isActive }) =>
        `group flex items-start gap-3 rounded-xl p-2.5 transition-all duration-150 ${
          isActive
            ? 'bg-[#EFEAFF]/90 text-[#6D28D9]'
            : 'text-slate-800 hover:bg-[#FAF8FF]'
        }`
      }
    >
      <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFEAFF] text-[#6D28D9] group-hover:bg-codivox-gradient group-hover:text-white transition-all mt-0.5">
        <Icon className="w-4 h-4" />
      </span>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-1 text-[13px] font-bold text-[#0B0F19] group-hover:text-[#6D28D9] transition-colors">
          <span className="truncate">{item.label}</span>
          <FiArrowRight className="w-3.5 h-3.5 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all shrink-0 text-[#6D28D9]" />
        </div>
        {item.desc && (
          <p className="mt-0.5 text-[11px] text-slate-500 leading-snug line-clamp-1">
            {item.desc}
          </p>
        )}
      </div>
    </NavLink>
  );
}

export function ServicesMegaMenu({ isOpen, services = [], solutions = [], onClose }) {
  return (
    <div
      className={`absolute lg:left-0 lg:translate-x-0 xl:left-1/2 xl:-translate-x-1/2 top-full pt-2.5 z-50 w-[min(780px,calc(100vw-2rem))] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? 'opacity-100 translate-y-0 visible pointer-events-auto'
          : 'opacity-0 translate-y-2 invisible pointer-events-none'
      }`}
    >
      <div className="overflow-hidden rounded-2xl bg-white shadow-[0_24px_60px_-15px_rgba(15,23,42,0.22)] border border-slate-200/80 ring-1 ring-black/5">
        <div className="p-4 grid grid-cols-2 gap-4">
          <div>
            <p className="px-2.5 pb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-codivox-gradient" />
              Engineering & Growth Services
            </p>
            <div className="space-y-0.5">
              {services.map((sub) => (
                <DropdownItemRow key={sub.path} item={sub} onSelect={onClose} />
              ))}
            </div>
          </div>

          <div className="border-l border-slate-100 pl-4">
            <p className="px-2.5 pb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#0EA5E9] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
              Industry Software Solutions
            </p>
            <div className="space-y-0.5">
              {solutions.map((sub) => (
                <DropdownItemRow key={sub.path} item={sub} onSelect={onClose} />
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-[#0B0F19] via-[#17153B] to-[#0B0F19] px-5 py-3 flex items-center justify-between gap-4 text-white">
          <div className="text-xs text-slate-300">
            <span className="font-bold text-white">Need custom architecture or a quick MVP?</span>{' '}
            Let&apos;s map out the right tech stack together.
          </div>
          <Link
            to="/start-a-project"
            onClick={onClose}
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full bg-codivox-gradient px-4 py-1.5 text-xs font-bold text-white shadow-md hover:opacity-95 transition-opacity"
          >
            Start a Project
            <FiArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export function CompactNavDropdown({ isOpen, title, items = [], onClose }) {
  return (
    <div
      className={`absolute left-0 top-full pt-2.5 z-50 w-[min(330px,calc(100vw-2rem))] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        isOpen
          ? 'opacity-100 translate-y-0 visible pointer-events-auto'
          : 'opacity-0 translate-y-2 invisible pointer-events-none'
      }`}
    >
      <div className="rounded-2xl bg-white p-2.5 shadow-[0_22px_55px_-15px_rgba(15,23,42,0.2)] border border-slate-200/80 ring-1 ring-black/5">
        {title && (
          <p className="px-2.5 pt-1 pb-2 text-[11px] font-extrabold uppercase tracking-wider text-[#6D28D9]">
            {title}
          </p>
        )}
        <div className="space-y-0.5">
          {items.map((sub) => (
            <DropdownItemRow key={sub.path} item={sub} onSelect={onClose} />
          ))}
        </div>
      </div>
    </div>
  );
}
