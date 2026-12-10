import React, { useEffect, useState } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndAudience from './components/AboutAndAudience';
import ToolsCovered from './components/ToolsCovered';
import CurriculumSection from './components/CurriculumSection';
import NexoraProjectSection from './components/NexoraProjectSection';
import {
  EnrollModal,
  Footer,
  PricingSection,
} from './components/PricingAndFooter';
import ScrollToTopButton from './components/ScrollToTopButton';

export default function App() {
  const [enrollOpen, setEnrollOpen] = useState(false);

  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
    });
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip font-sans text-[#0B1026]">
      <Navbar onEnrollClick={() => setEnrollOpen(true)} />
      <main className="pt-[68px]">
        <Hero onEnrollClick={() => setEnrollOpen(true)} />
        <AboutAndAudience />
        <ToolsCovered />
        <CurriculumSection />
        <NexoraProjectSection />
        <PricingSection onEnrollClick={() => setEnrollOpen(true)} />
      </main>
      <Footer onEnrollClick={() => setEnrollOpen(true)} />
      <ScrollToTopButton />
      <EnrollModal isOpen={enrollOpen} onClose={() => setEnrollOpen(false)} />
    </div>
  );
}
