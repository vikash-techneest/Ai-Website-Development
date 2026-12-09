import { FiClock, FiExternalLink, FiMapPin, FiNavigation } from 'react-icons/fi';
import { SITE_CONFIG } from '../../data/siteConfig';

export function GoogleMapSection() {
  const hasApprovedAddress =
    SITE_CONFIG.contact.address && !SITE_CONFIG.contact.address.startsWith('[');
  const rawQuery = hasApprovedAddress
    ? SITE_CONFIG.contact.address
    : SITE_CONFIG.contact.mapQuery || 'India';
  const mapQuery = encodeURIComponent(rawQuery);
  const zoom = hasApprovedAddress ? 14 : 5;
  const embedSrc = `https://maps.google.com/maps?q=${mapQuery}&t=&z=${zoom}&ie=UTF8&iwloc=&output=embed`;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  return (
    <section className="border-t border-slate-100 bg-[#F8F7FF] py-6 sm:py-9">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8">
        <div
          data-aos="fade-up"
          className="overflow-hidden rounded-2xl sm:rounded-3xl border border-slate-200/80 bg-white shadow-lg shadow-[#6D28D9]/10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Location Info */}
            <div className="flex flex-col justify-between bg-gradient-to-br from-[#0F0B29] via-[#15123B] to-[#0B0F19] p-5 text-white sm:p-7 lg:col-span-4 lg:p-8">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold tracking-wider text-cyan-300 uppercase ring-1 ring-white/15">
                  <FiMapPin className="h-3.5 w-3.5 text-[#A855F7]" />
                  Our Location
                </span>
                <h2 className="mt-3.5 font-display text-xl font-extrabold sm:text-2xl lg:text-3xl">
                  Find {SITE_CONFIG.brandWordmark} on Google Maps
                </h2>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-300">
                  Connect with our team in India or schedule a discovery call from anywhere worldwide.
                </p>

                <div className="mt-5 space-y-3.5 border-t border-white/10 pt-4 text-xs sm:text-sm">
                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#7C3AED]/25 text-purple-300 ring-1 ring-[#7C3AED]/40">
                      <FiMapPin className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        Office Address
                      </p>
                      <p className="mt-0.5 font-medium text-white">
                        {SITE_CONFIG.contact.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0EA5E9]/20 text-cyan-300 ring-1 ring-[#0EA5E9]/35">
                      <FiClock className="h-4 w-4" />
                    </span>
                    <div>
                      <p className="text-[10px] font-bold tracking-wider text-slate-400 uppercase">
                        Working Hours
                      </p>
                      <p className="mt-0.5 font-medium text-white">
                        {SITE_CONFIG.contact.officeHours}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-full bg-codivox-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-[#6D28D9]/30 transition-all hover:opacity-95"
                >
                  <FiNavigation className="h-4 w-4" />
                  <span>Open in Google Maps</span>
                  <FiExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>

            {/* Right Google Maps Embed */}
            <div className="relative min-h-[280px] bg-slate-100 sm:min-h-[360px] lg:col-span-8 lg:min-h-[400px]">
              <iframe
                title="Codivox Innovations Location on Google Maps"
                src={embedSrc}
                className="h-full min-h-[280px] w-full border-0 sm:min-h-[360px] lg:min-h-[400px]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
