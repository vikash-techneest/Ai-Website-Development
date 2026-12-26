import React, { useState } from 'react';
import { LuArrowRight, LuMenu, LuX } from 'react-icons/lu';
import techneestLogo from '../assets/techneest-logo.jpg';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Audience', href: '#audience' },
  { label: 'Tools', href: '#tools' },
  { label: 'Curriculum', href: '#curriculum' },
  { label: 'NEXORA Project', href: '#project' },
  { label: 'Pricing', href: '#pricing' },
];

export default function Navbar({ onEnrollClick, priceLabel = '₹999' }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#0B1026]/8 bg-white/90 shadow-xs backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-[1480px] items-center justify-between px-3 py-3 sm:px-5 lg:px-6">
        {/* Brand */}
        <a href="#top" className="flex items-center gap-3 group">
          <div className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl border border-[#0B1026]/10 bg-white p-1 shadow-sm transition-transform duration-200 group-hover:scale-105">
            <img
              src={techneestLogo}
              alt="TechNeest Academy Logo"
              className="h-full w-full object-contain"
            />
          </div>
          <div className="leading-tight">
            <span className="block font-display text-base font-bold tracking-tight text-[#0B1026] sm:text-lg">
              TechNeest Academy
            </span>
            <span className="block text-[11px] font-semibold uppercase tracking-wider text-[#0057FF]">
              AI Website Development
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-[#0B1026]/75 transition-colors hover:text-[#0057FF]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onEnrollClick}
            className="btn-3d-primary hidden cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-sm font-bold text-white sm:inline-flex"
          >
            <span>Enroll • {priceLabel}</span>
            <LuArrowRight className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="btn-3d-white inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl text-[#0B1026] lg:hidden"
          >
            {mobileOpen ? <LuX className="h-5 w-5" /> : <LuMenu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#0B1026]/8 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#0B1026]/80 transition-colors hover:bg-[#F8FAFF] hover:text-[#0057FF]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onEnrollClick();
              }}
              className="btn-3d-primary mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-bold text-white"
            >
              <span>Enroll Now — {priceLabel}</span>
              <LuArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
