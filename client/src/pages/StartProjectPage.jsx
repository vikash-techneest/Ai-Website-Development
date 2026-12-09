import { FiCheckCircle, FiLayers, FiShield, FiZap } from 'react-icons/fi';
import { PageHero } from '../components/PageHero';
import { ProjectBriefForm } from '../components/project/ProjectBriefForm';
import { ProjectSidebar } from '../components/project/ProjectSidebar';

const QUICK_HIGHLIGHTS = [
  { icon: FiZap, label: '24h Initial Review', sub: 'Fast architect feedback' },
  { icon: FiLayers, label: 'Custom or MVP Scope', sub: 'Flexible milestone delivery' },
  { icon: FiShield, label: 'NDA Ready', sub: 'Strict IP & data privacy' },
  { icon: FiCheckCircle, label: 'End-to-End Build', sub: 'Design, build & launch' },
];

export function StartProjectPage() {
  return (
    <div>
      <PageHero
        eyebrow="START A PROJECT"
        heading="Tell Us What You Want to Build."
        description="Share your idea, business challenge or project requirements. Our team will review your enquiry and get in touch to discuss the next steps."
        breadcrumbs={[{ label: 'Start a Project' }]}
        image="/images/service-development.jpg"
        imageAlt="Start your software project with Codivox"
        hideImageOnMobile
      />

      {/* Mobile Horizontal Auto-Scroll Trust Strip + Desktop Grid */}
      <section className="bg-white border-b border-slate-100 py-2.5 sm:py-4 overflow-hidden">
        {/* Mobile auto-scroll marquee */}
        <div className="sm:hidden w-full overflow-hidden">
          <div className="flex w-max gap-2.5 animate-marquee-x px-3">
            {[...QUICK_HIGHLIGHTS, ...QUICK_HIGHLIGHTS].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.label}-${idx}`}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FAF8FF] border border-slate-200/80 px-3 py-1.5 shrink-0"
                >
                  <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EFEAFF] text-[#6D28D9]">
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  <span className="text-xs font-bold text-[#0B0F19] whitespace-nowrap">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Tablet & Desktop clean grid */}
        <div className="hidden sm:block mx-auto max-w-[1400px] px-5 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {QUICK_HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="flex items-center gap-2.5 rounded-xl bg-[#FAF8FF] border border-slate-200/70 px-3.5 py-2.5"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EFEAFF] text-[#6D28D9]">
                    <Icon className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[#0B0F19] truncate">
                      {item.label}
                    </div>
                    <div className="text-[11px] text-slate-500 truncate">{item.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Main 12-Column Interactive Project Workspace */}
      <section className="py-4 sm:py-8 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-7 items-start">
          <ProjectBriefForm />
          <ProjectSidebar />
        </div>
      </section>
    </div>
  );
}
