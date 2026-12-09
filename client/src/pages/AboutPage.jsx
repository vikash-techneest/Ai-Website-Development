import { ABOUT_DATA } from '../data/companyData';
import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { AboutOverviewSection } from '../components/about/AboutOverviewSection';
import { AboutMissionSection } from '../components/about/AboutMissionSection';
import { AboutValuesSection } from '../components/about/AboutValuesSection';

export function AboutPage() {
  return (
    <div>
      <PageHero
        eyebrow={ABOUT_DATA.eyebrow}
        heading={ABOUT_DATA.heading}
        description={ABOUT_DATA.description}
        breadcrumbs={[{ label: 'Company' }, { label: 'About Us' }]}
        image="/images/about-team.jpg"
        imageAlt="Codivox team collaborating in studio"
      />
      <AboutOverviewSection />
      <AboutMissionSection />
      <AboutValuesSection />
      <FinalCTA
        heading="Have a requirement related to About Us?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Talk to Codivox"
        primaryPath="/contact"
      />
    </div>
  );
}
