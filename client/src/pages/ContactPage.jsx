import { PageHero } from '../components/PageHero';
import { FinalCTA } from '../components/FinalCTA';
import { ContactFormCard } from '../components/contact/ContactFormCard';
import { DirectChannelsCard } from '../components/contact/DirectChannelsCard';

export function ContactPage() {
  return (
    <div>
      <PageHero
        eyebrow="CONTACT US"
        heading="Let's Start a Conversation."
        description="Have a project in mind, want to explore a software product or simply need more information? Tell us a little about what you are looking for."
        breadcrumbs={[{ label: 'Company' }, { label: 'Contact' }]}
      />

      <section className="py-8 sm:py-14 bg-white">
        <div className="mx-auto max-w-[1400px] px-3 sm:px-5 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          <ContactFormCard />
          <DirectChannelsCard />
        </div>
      </section>

      <FinalCTA
        heading="Have a requirement related to Contact Us?"
        description="Tell us what you want to build. Our team will discuss your requirements and help you identify the right next step."
        primaryLabel="Start a Project"
        primaryPath="/start-a-project"
      />
    </div>
  );
}
