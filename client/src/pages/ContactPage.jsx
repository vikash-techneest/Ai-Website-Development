import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { ContactFormCard } from '../components/contact/ContactFormCard';
import { DirectChannelsCard } from '../components/contact/DirectChannelsCard';
import { GoogleMapSection } from '../components/contact/GoogleMapSection';

export function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="CONTACT US"
        heading="Let's Start a Conversation."
        description="Have a project in mind, want to explore a software product or simply need more information? Tell us a little about what you are looking for."
        breadcrumbs={[{ label: 'Company' }, { label: 'Contact' }]}
        image="/images/home-intro.jpg"
        imageAlt="Contact Codivox team"
      />

      <section className="py-6 sm:py-9 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7">
          <ContactFormCard />
          <DirectChannelsCard />
        </div>
      </section>

      <GoogleMapSection />

      <FinalCTA
        heading="Have a requirement related to Contact Us?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Start a Project"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
