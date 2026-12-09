import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FiArrowRight, FiChevronDown, FiX } from 'react-icons/fi';
import { BrandLogo } from './BrandLogo';
import { HEADER_NAV } from '../data/navigation';

export function MobileNavDrawer({
  isOpen,
  onClose,
  expandedLabel,
  onToggleExpand,
}) {
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`lg:hidden fixed inset-0 z-[70] transition-[visibility] duration-300 ${
        isOpen ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      }`}
      aria-hidden={!isOpen}
    >
      {/* Blurred backdrop overlay */}
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-[#0B0F19]/45 backdrop-blur-xs transition-opacity duration-300 ease-out ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Smooth slide-over drawer */}
      <aside
        aria-label="Mobile navigation drawer"
        className={`absolute top-0 right-0 bottom-0 w-[86vw] max-w-[340px] bg-white shadow-2xl border-l border-slate-100 flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between px-4 py-3.5 border-b border-slate-100 bg-gradient-to-r from-[#FAF8FF] to-white shrink-0">
          <BrandLogo variant="light" onClick={onClose} />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation drawer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 hover:border-[#7C3AED]/40 hover:text-[#6D28D9] active:scale-95 transition-all cursor-pointer"
          >
            <FiX className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Navigation Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
          {HEADER_NAV.map((item) => {
            if (item.type === 'link') {
              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `block px-3.5 py-2.5 rounded-xl text-sm font-semibold transition-colors ${
                      isActive
                        ? 'bg-[#EFEAFF] text-[#6D28D9]'
                        : 'text-slate-800 hover:bg-slate-50 active:bg-slate-100'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              );
            }

            const isExpanded = expandedLabel === item.label;
            return (
              <div key={item.label} className="rounded-xl overflow-hidden">
                <button
                  type="button"
                  onClick={() => onToggleExpand(isExpanded ? null : item.label)}
                  aria-expanded={isExpanded}
                  className={`w-full flex items-center justify-between px-3.5 py-2.5 text-sm font-semibold rounded-xl transition-colors cursor-pointer ${
                    isExpanded
                      ? 'bg-[#F8F7FF] text-[#6D28D9]'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>{item.label}</span>
                  <FiChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ease-out ${
                      isExpanded ? 'rotate-180 text-[#6D28D9]' : ''
                    }`}
                  />
                </button>

                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="mt-1 ml-2 pl-2.5 border-l-2 border-[#EFEAFF] py-1 space-y-0.5">
                      {item.items.map((sub) => (
                        <NavLink
                          key={sub.path}
                          to={sub.path}
                          onClick={onClose}
                          className={({ isActive }) =>
                            `block px-3 py-2 rounded-lg text-[13px] transition-colors ${
                              isActive
                                ? 'bg-[#EFEAFF] text-[#6D28D9] font-semibold'
                                : 'text-slate-600 hover:bg-[#FAF8FF] hover:text-[#6D28D9]'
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
            );
          })}
        </nav>

        {/* Drawer Footer CTAs */}
        <div className="p-3.5 border-t border-slate-100 bg-[#FAF8FF]/70 space-y-2 shrink-0">
          <Link
            to="/request-demo"
            onClick={onClose}
            className="block w-full text-center rounded-full border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 hover:border-[#7C3AED]/40 active:scale-[0.99] transition-all"
          >
            Request a Demo
          </Link>
          <Link
            to="/start-a-project"
            onClick={onClose}
            className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#5B21B6] to-[#7C3AED] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#6D28D9]/25 hover:opacity-95 active:scale-[0.99] transition-all"
          >
            Get a Quote
            <FiArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </aside>
    </div>
  );
}
