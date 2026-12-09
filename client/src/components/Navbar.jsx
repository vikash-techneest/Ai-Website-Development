import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { FiChevronDown, FiMenu, FiX, FiArrowRight } from 'react-icons/fi';
import { BrandLogo } from './BrandLogo';
import { HEADER_NAV } from '../data/navigation';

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

  // Keep visible desktop bar clean & identical to hero image:
  // Home | Services v | Products | Work | About | Contact | Get a Quote ->
  const servicesMenu = HEADER_NAV.find((n) => n.label === 'Services');
  const solutionsMenu = HEADER_NAV.find((n) => n.label === 'Solutions');
  const companyMenu = HEADER_NAV.find((n) => n.label === 'Company');
  const resourcesMenu = HEADER_NAV.find((n) => n.label === 'Resources');

  return (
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

      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6">
        <div className="flex h-15 sm:h-[72px] items-center justify-between gap-4">
          <BrandLogo variant="light" />

          {/* Clean 6-item Desktop Nav matching exact reference */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-3" aria-label="Main navigation">
            <NavLink
              to="/"
              className={({ isActive }) =>
                `px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Home
            </NavLink>

            {/* Services + Solutions Mega Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Services')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                onClick={() => setOpenDropdown(openDropdown === 'Services' ? null : 'Services')}
                className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-full text-sm font-medium transition-all cursor-pointer ${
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

              {openDropdown === 'Services' && (
                <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 z-50 w-[680px]">
                  <div className="rounded-2xl bg-white p-4 shadow-xl border border-slate-100 ring-1 ring-black/5 grid grid-cols-2 gap-4">
                    <div>
                      <p className="px-2.5 pb-2 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                        Services
                      </p>
                      <div className="space-y-1">
                        {servicesMenu?.items.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            className={({ isActive }) =>
                              `block rounded-xl px-2.5 py-2 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'bg-[#EFEAFF] text-[#6D28D9]'
                                  : 'text-slate-800 hover:bg-[#FAF8FF]'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                    <div className="border-l border-slate-100 pl-4">
                      <p className="px-2.5 pb-2 text-xs font-bold uppercase tracking-wider text-[#6D28D9]">
                        Solutions
                      </p>
                      <div className="space-y-1">
                        {solutionsMenu?.items.map((sub) => (
                          <NavLink
                            key={sub.path}
                            to={sub.path}
                            className={({ isActive }) =>
                              `block rounded-xl px-2.5 py-2 text-sm font-medium transition-colors ${
                                isActive
                                  ? 'bg-[#EFEAFF] text-[#6D28D9]'
                                  : 'text-slate-800 hover:bg-[#FAF8FF]'
                              }`
                            }
                          >
                            {sub.label}
                          </NavLink>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/products"
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive || location.pathname.startsWith('/request-demo')
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Products
            </NavLink>

            {/* Work (Portfolio, Case Studies, Blog, FAQs) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('Work')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/portfolio"
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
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
              </NavLink>
              {openDropdown === 'Work' && (
                <div className="absolute left-0 top-full pt-2 z-50 w-56">
                  <div className="rounded-2xl bg-white p-2 shadow-xl border border-slate-100 ring-1 ring-black/5 space-y-1">
                    {resourcesMenu?.items.map((sub) => (
                      <NavLink
                        key={sub.path}
                        to={sub.path}
                        className={({ isActive }) =>
                          `block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                            isActive
                              ? 'bg-[#EFEAFF] text-[#6D28D9]'
                              : 'text-slate-800 hover:bg-[#FAF8FF]'
                          }`
                        }
                      >
                        {sub.label}
                      </NavLink>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* About (About Us, Our Team, Careers, Industries) */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('About')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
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
              </NavLink>
              {openDropdown === 'About' && (
                <div className="absolute left-0 top-full pt-2 z-50 w-56">
                  <div className="rounded-2xl bg-white p-2 shadow-xl border border-slate-100 ring-1 ring-black/5 space-y-1">
                    {companyMenu?.items
                      .filter((i) => i.path !== '/contact')
                      .map((sub) => (
                        <NavLink
                          key={sub.path}
                          to={sub.path}
                          className={({ isActive }) =>
                            `block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-[#EFEAFF] text-[#6D28D9]'
                                : 'text-slate-800 hover:bg-[#FAF8FF]'
                            }`
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    <NavLink
                      to="/industries"
                      className={({ isActive }) =>
                        `block rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                          isActive
                            ? 'bg-[#EFEAFF] text-[#6D28D9]'
                            : 'text-slate-800 hover:bg-[#FAF8FF]'
                        }`
                      }
                    >
                      Industries We Serve
                    </NavLink>
                  </div>
                </div>
              )}
            </div>

            <NavLink
              to="/contact"
              className={({ isActive }) =>
                `px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                    : 'text-[#0B0F19] hover:text-[#6D28D9]'
                }`
              }
            >
              Contact
            </NavLink>
          </nav>

          {/* Right CTA matching exact reference */}
          <div className="hidden lg:flex items-center">
            <Link
              to="/start-a-project"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 hover:-translate-y-0.5 transition-all"
            >
              Get a Quote
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden inline-flex items-center justify-center p-2 rounded-xl text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-100 bg-white max-h-[calc(100vh-4rem)] overflow-y-auto shadow-lg">
          <div className="px-3 py-3 space-y-1">
            {HEADER_NAV.map((item) => {
              if (item.type === 'link') {
                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    className={({ isActive }) =>
                      `block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                          : 'text-slate-800 hover:bg-slate-50'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                );
              }

              const isExpanded = mobileExpanded === item.label;
              return (
                <div key={item.label} className="rounded-xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setMobileExpanded(isExpanded ? null : item.label)}
                    className="w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-medium text-slate-800 hover:bg-slate-50 cursor-pointer"
                  >
                    <span>{item.label}</span>
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                    />
                  </button>
                  {isExpanded && (
                    <div className="bg-[#FAF8FF] px-3 py-1.5 space-y-1">
                      {item.items.map((sub) => (
                        <NavLink
                          key={sub.path}
                          to={sub.path}
                          className={({ isActive }) =>
                            `block px-3 py-2 rounded-lg text-xs sm:text-sm transition-colors ${
                              isActive
                                ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                                : 'text-slate-700 hover:text-[#6D28D9]'
                            }`
                          }
                        >
                          {sub.label}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="pt-3 mt-3 border-t border-slate-100 flex flex-col gap-2">
              <Link
                to="/request-demo"
                className="w-full text-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                Request a Demo
              </Link>
              <Link
                to="/start-a-project"
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25"
              >
                Get a Quote
                <FiArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
