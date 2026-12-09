import { HOME_DATA } from '../../data/homeData';
import { SectionHeading } from '../SectionHeading';

export function IntroSection() {
  return (
    <section className="py-8 sm:py-14 bg-white border-t border-slate-100">
      <div className="mx-auto max-w-4xl px-3 sm:px-5 lg:px-6 text-center">
        <SectionHeading
          heading={HOME_DATA.intro.heading}
          description={HOME_DATA.intro.content}
        />
      </div>
    </section>
  );
}
