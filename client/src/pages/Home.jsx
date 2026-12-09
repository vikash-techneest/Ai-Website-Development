import { HOME_DATA } from '../data/homeData';
import { FinalCTA } from '../components/FinalCTA';
import { FaqSection } from '../components/home/FaqSection';
import { FeaturedWorkSection } from '../components/home/FeaturedWorkSection';
import { HeroSection } from '../components/home/HeroSection';
import { IndustriesSection } from '../components/home/IndustriesSection';
import { IntroSection } from '../components/home/IntroSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { ProductsSection } from '../components/home/ProductsSection';
import { ServicesSection } from '../components/home/ServicesSection';
import { SolutionsSection } from '../components/home/SolutionsSection';
import { TestimonialsSection } from '../components/home/TestimonialsSection';
import { TwoWaysSection } from '../components/home/TwoWaysSection';
import { WhyCodivoxSection } from '../components/home/WhyCodivoxSection';

export function Home() {
  return (
    <div className="overflow-x-clip">
      <HeroSection />
      <IntroSection />
      <TwoWaysSection />
      <SolutionsSection />
      <ProductsSection />
      <ServicesSection />
      <IndustriesSection />
      <FeaturedWorkSection />
      <WhyCodivoxSection />
      <ProcessSection />
      <TestimonialsSection />
      <FaqSection />
      <FinalCTA
        heading={HOME_DATA.finalCta.heading}
        description={HOME_DATA.finalCta.content}
        primaryLabel={HOME_DATA.finalCta.primaryBtn.label}
        primaryPath={HOME_DATA.finalCta.primaryBtn.path}
        secondaryLabel={HOME_DATA.finalCta.secondaryBtn.label}
        secondaryPath={HOME_DATA.finalCta.secondaryBtn.path}
      />
    </div>
  );
}
