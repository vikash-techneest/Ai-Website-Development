import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FaLinkedinIn,
  FaInstagram,
  FaFacebookF,
  FaYoutube,
} from 'react-icons/fa6';
import { FiChevronDown, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { BrandLogo } from './BrandLogo';
import { FOOTER_COLUMNS, LEGAL_LINKS } from '../data/navigation';
import { SITE_CONFIG } from '../data/siteConfig';

export function Footer() {
  const [openSection, setOpenSection] = useState('Company');

  const socialLinks = [
    {
      name: 'LinkedIn',
      href: SITE_CONFIG.social.linkedin,
      Icon: FaLinkedinIn,
      hoverClass: 'hover:bg-[#0A66C2] hover:border-[#0A66C2] hover:shadow-[0_6px_18px_-4px_rgba(10,102,194,0.55)]',
    },
    {
      name: 'Instagram',
      href: SITE_CONFIG.social.instagram,
      Icon: FaInstagram,
      hoverClass:
        'hover:bg-gradient-to-tr hover:from-[#F58529] hover:via-[#DD2A7B] hover:to-[#8134AF] hover:border-transparent hover:shadow-[0_6px_18px_-4px_rgba(221,42,123,0.55)]',
    },
    {
      name: 'Facebook',
      href: SITE_CONFIG.social.facebook,
      Icon: FaFacebookF,
      hoverClass: 'hover:bg-[#1877F2] hover:border-[#1877F2] hover:shadow-[0_6px_18px_-4px_rgba(24,119,242,0.55)]',
    },
    {
      name: 'YouTube',
      href: SITE_CONFIG.social.youtube,
      Icon: FaYoutube,
      hoverClass: 'hover:bg-[#FF0000] hover:border-[#FF0000] hover:shadow-[0_6px_18px_-4px_rgba(255,0,0,0.55)]',
    },
  ];

  return (
    <footer className="bg-[#0B0F19] text-slate-300 border-t border-slate-800">
      <div className="site-container py-8 sm:py-12">
        <div className="grid grid-cols-1 gap-7 lg:gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4" data-aos="fade-up">
            <div className="flex flex-col items-start gap-2.5">
              <BrandLogo variant="dark" />
              <p className="text-[11px] font-semibold uppercase tracking-widest text-cyan-400">
                {SITE_CONFIG.shortName} • {SITE_CONFIG.brandLine}
              </p>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed max-w-sm">
                {SITE_CONFIG.footerDescription}
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((item) => {
                const SocialIcon = item.Icon;
                return (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-label={item.name}
                    title={item.name}
                    className={`w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-300 hover:text-white hover:-translate-y-0.5 transition-all duration-200 ${item.hoverClass}`}
                  >
                    <SocialIcon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>

            <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-3.5 sm:p-4 space-y-2 text-xs sm:text-sm text-slate-300">
              <div className="flex items-start gap-2.5">
                <FiMail className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                <span className="break-all">{SITE_CONFIG.contact.email}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <FiPhone className="w-4 h-4 text-[#0EA5E9] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.phone}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <FiMapPin className="w-4 h-4 text-[#A855F7] shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.contact.address}</span>
              </div>
            </div>
          </div>

          <div className="sm:hidden divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.02] overflow-hidden">
            {FOOTER_COLUMNS.map((col) => {
              const isOpen = openSection === col.title;
              return (
                <div key={col.title}>
                  <button
                    type="button"
                    onClick={() => setOpenSection(isOpen ? '' : col.title)}
                    className="w-full flex items-center justify-between px-4 py-3.5 text-left text-sm font-bold text-white cursor-pointer"
                    aria-expanded={isOpen}
                  >
                    <span>{col.title}</span>
                    <FiChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <ul className="px-4 pb-3.5 pt-1 grid grid-cols-2 gap-x-4 gap-y-2">
                      {col.links.map((link) => (
                        <li key={link.path}>
                          <Link
                            to={link.path}
                            className="text-xs text-slate-400 hover:text-white transition-colors block py-0.5"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              );
            })}
          </div>

          <div className="hidden sm:grid lg:col-span-8 sm:grid-cols-3 lg:grid-cols-5 gap-6" data-aos="fade-up" data-aos-delay="80">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="text-sm font-bold text-white tracking-wide mb-3.5">
                  {col.title}
                </h3>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link.path}>
                      <Link
                        to={link.path}
                        className="text-sm text-slate-400 hover:text-white transition-colors leading-snug block"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 sm:mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs text-slate-400">
          <p>
            © {SITE_CONFIG.currentYear} {SITE_CONFIG.companyLegalName} All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5">
            {LEGAL_LINKS.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="hover:text-white transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
