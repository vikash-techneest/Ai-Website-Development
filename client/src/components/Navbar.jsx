import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  FiArrowRight,
  FiChevronDown,
  FiCode,
  FiMail,
  FiMenu,
  FiPhone,
  FiX,
} from 'react-icons/fi';
import { BrandLogo } from './BrandLogo';
import { MobileNavDrawer } from './MobileNavDrawer';
import { CompactNavDropdown, ServicesMegaMenu } from './nav/DesktopDropdownMenus';
import { HEADER_NAV } from '../data/navigation';
import { SITE_CONFIG } from '../data/siteConfig';

export function Navbar() {
  const [dropdownState, setDropdownState] = useState({ label: null, path: '' });
  const [mobileState, setMobileState] = useState({ open: false, path: '' });
  const [mobileExpanded, setMobileExpanded] = useState(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const headerRef = useRef(null);
  const location = useLocation();

  const openDropdown =
    dropdownState.path === location.pathname ? dropdownState.label : null;
  const mobileOpen =
    mobileState.path === location.pathname ? mobileState.open : false;

  const setOpenDropdown = (label) =>
    setDropdownState({ label, path: location.pathname });
  const setMobileOpen = (open) =>
    setMobileState({ open, path: location.pathname });

  useEffect(() => {
    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrolled(scrollTop > 24);
      setScrollProgress(progress);
    };

    const rafId = requestAnimationFrame(updateScroll);
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
    };
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setDropdownState({ label: null, path: '' });
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const servicesMenu = HEADER_NAV.find((n) => n.label === 'Services');
  const solutionsMenu = HEADER_NAV.find((n) => n.label === 'Solutions');
  const companyMenu = HEADER_NAV.find((n) => n.label === 'Company');
  const resourcesMenu = HEADER_NAV.find((n) => n.label === 'Resources');
  const aboutDropdownItems = [
    ...(companyMenu?.items.filter((i) => i.path !== '/contact') || []),
    {
      label: 'Industries We Serve',
      path: '/industries',
      desc: 'Mobility, food, retail, logistics & more',
    },
  ];

  const topLocation =
    SITE_CONFIG.contact.address && !SITE_CONFIG.contact.address.startsWith('[')
      ? SITE_CONFIG.contact.address
      : 'India • Global Delivery';

  return (
    <>
      <div className="bg-[#070B14] text-slate-300 border-b border-white/10">
        <div className="site-container flex h-9 sm:h-10 items-center justify-between gap-3 text-[11px] sm:text-xs">
          <div className="flex items-center gap-2.5 sm:gap-3.5 min-w-0">
            <span className="inline-flex items-center gap-1.5 text-slate-200 font-medium min-w-0">
              <span className="w-1.5 h-1.5 rounded-full bg-[#6366F1] shrink-0" />
              <span className="truncate">{topLocation}</span>
            </span>

            <span className="hidden md:inline-block h-3.5 w-px bg-white/15 shrink-0" aria-hidden="true" />

            <Link
              to="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors min-w-0"
            >
              <FiPhone className="w-3.5 h-3.5 text-[#7C3AED] shrink-0" />
              <span className="truncate">{SITE_CONFIG.contact.phone}</span>
            </Link>

            <Link
              to="/contact"
              className="hidden md:inline-flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors min-w-0"
            >
              <FiMail className="w-3.5 h-3.5 text-[#0EA5E9] shrink-0" />
              <span className="truncate">{SITE_CONFIG.contact.email}</span>
            </Link>
          </div>

          <Link
            to="/start-a-project"
            className="shrink-0 inline-flex items-center gap-1.5 rounded-full border border-[#7C3AED]/40 bg-[#7C3AED]/10 px-2.5 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-[11px] font-medium text-slate-200 hover:border-[#7C3AED]/70 hover:bg-[#7C3AED]/20 transition-colors"
          >
            <FiCode className="w-3 h-3 text-[#38BDF8] shrink-0" />
            <span className="whitespace-nowrap">{SITE_CONFIG.brandLine}</span>
          </Link>
        </div>
      </div>

      <header
        ref={headerRef}
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-xl shadow-sm border-b border-slate-200/80'
          : 'bg-white shadow-[0_1px_12px_rgba(15,23,42,0.04)] border-b border-slate-100'
      }`}
    >
      <div
        className="h-[2.5px] bg-codivox-gradient transition-[width] duration-75"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <div className="site-container">
        <div className="flex h-15 sm:h-[72px] items-center justify-between gap-2 lg:gap-3">
          <BrandLogo variant="light" />

          <nav className="hidden lg:flex items-center gap-1 xl:gap-2.5" aria-label="Main navigation">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Home
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'Services' ? null : 'Services')}
                className={`inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer whitespace-nowrap ${
                  openDropdown === 'Services' ||
                  location.pathname.startsWith('/services') ||
                  location.pathname.startsWith('/solutions')
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`}
              >
                Services
                <FiChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'Services' ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <ServicesMegaMenu
                isOpen={openDropdown === 'Services'}
                services={servicesMenu?.items}
                solutions={solutionsMenu?.items}
                onClose={() => setOpenDropdown(null)}
              />
            </div>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  isActive || location.pathname.startsWith('/request-demo')
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Products
            </NavLink>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Work')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    isActive ||
                    location.pathname.startsWith('/case-studies') ||
                    location.pathname.startsWith('/blog') ||
                    location.pathname.startsWith('/faq')
                      ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                      : 'text-[#0B0F19] hover:text-[#6D28D9]'
                  }`
                }
              >
                Work
                <FiChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'Work' ? 'rotate-180' : ''
                  }`}
                />
              </NavLink>
              <CompactNavDropdown
                isOpen={openDropdown === 'Work'}
                title="Work & Resources"
                items={resourcesMenu?.items}
                onClose={() => setOpenDropdown(null)}
              />
            </div>

            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('About')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `inline-flex items-center gap-1 px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                    isActive ||
                    location.pathname.startsWith('/team') ||
                    location.pathname.startsWith('/careers') ||
                    location.pathname.startsWith('/industries')
                      ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                      : 'text-[#0B0F19] hover:text-[#6D28D9]'
                  }`
                }
              >
                About
                <FiChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    openDropdown === 'About' ? 'rotate-180' : ''
                  }`}
                />
              </NavLink>
              <CompactNavDropdown
                isOpen={openDropdown === 'About'}
                title="Company & Sectors"
                items={aboutDropdownItems}
                onClose={() => setOpenDropdown(null)}
              />
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-2.5 xl:px-3.5 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          <div className="hidden lg:flex items-center">
            <Link
              to="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-4 xl:px-6 py-2 xl:py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all whitespace-nowrap"
            >
              Get a Quote
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-700 hover:bg-slate-100 active:scale-95 transition-all cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            <FiMenu
              className={`w-6 h-6 absolute transition-all duration-300 ease-out ${
                mobileOpen ? 'opacity-0 rotate-90 scale-75' : 'opacity-100 rotate-0 scale-100'
              }`}
            />
            <FiX
              className={`w-6 h-6 absolute transition-all duration-300 ease-out ${
                mobileOpen ? 'opacity-100 rotate-0 scale-100' : 'opacity-0 -rotate-90 scale-75'
              }`}
            />
          </button>
        </div>
      </div>
    </header>

    <MobileNavDrawer
      isOpen={mobileOpen}
      onClose={() => setMobileOpen(false)}
      expandedLabel={mobileExpanded}
      onToggleExpand={setMobileExpanded}
    />
    </>
  );
}
