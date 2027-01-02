import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { SmoothScroll } from './components/animations';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutAndAudience from './components/AboutAndAudience';
import ToolsCovered from './components/ToolsCovered';
import PromptToSiteDemo from './components/PromptToSiteDemo';
import CurriculumSection from './components/CurriculumSection';
import NexoraProjectSection from './components/NexoraProjectSection';
import TestimonialsSection from './components/TestimonialsSection';
import FaqSection from './components/FaqSection';
import {
  EnrollModal,
  Footer,
  PricingSection,
} from './components/PricingAndFooter';
import ScrollToTopButton from './components/ScrollToTopButton';
import { API_BASE_URL, TARGET_COURSE_ID } from './config/checkoutConfig';
import { COURSE_INFO } from './data/courseData';

export default function App() {
  const [enrollOpen, setEnrollOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);
  const [courseMeta, setCourseMeta] = useState({
    priceLabel: COURSE_INFO.price,
    available: true,
    error: '',
  });

  useEffect(() => {
    let active = true;
    fetch(`${API_BASE_URL}/landing/course/${TARGET_COURSE_ID}`)
      .then(async (res) => {
        const data = await res.json().catch(() => null);
        if (!active || !data) return;
        if (!res.ok || !data.success || !data.course) {
          if (res.status === 404) {
            setCourseMeta((prev) => ({
              ...prev,
              available: false,
              error: data.message || 'This course is currently unavailable.',
            }));
          }
          return;
        }
        const amount = Number(data.course.finalAmount ?? data.course.price);
        setCourseMeta({
          priceLabel:
            !Number.isNaN(amount) && amount > 0
              ? `₹${amount}`
              : amount === 0
                ? 'Free'
                : COURSE_INFO.price,
          available: data.course.available !== false,
          error:
            data.course.available === false
              ? 'This course is currently unavailable for enrollment.'
              : '',
        });
      })
      .catch(() => {
        // Keep graceful fallback display; backend will validate authoritatively on submit
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <MotionConfig reducedMotion="never">
      <SmoothScroll paused={enrollOpen || videoModalOpen} navbarOffset={-74}>
        <div className="min-h-screen overflow-x-clip font-sans text-[#0B1026]">
          <Navbar
            onEnrollClick={() => setEnrollOpen(true)}
            priceLabel={courseMeta.priceLabel}
          />
          <main className="pt-[68px]">
            <Hero
              onEnrollClick={() => setEnrollOpen(true)}
              priceLabel={courseMeta.priceLabel}
            />
            <AboutAndAudience priceLabel={courseMeta.priceLabel} />
            <ToolsCovered />
            <PromptToSiteDemo
              onEnrollClick={() => setEnrollOpen(true)}
              priceLabel={courseMeta.priceLabel}
            />
            <CurriculumSection />
            <NexoraProjectSection />
            <TestimonialsSection
              onEnrollClick={() => setEnrollOpen(true)}
              priceLabel={courseMeta.priceLabel}
              onModalChange={setVideoModalOpen}
            />
            <PricingSection
              onEnrollClick={() => setEnrollOpen(true)}
              priceLabel={courseMeta.priceLabel}
            />
            <FaqSection
              onEnrollClick={() => setEnrollOpen(true)}
              priceLabel={courseMeta.priceLabel}
            />
          </main>
          <Footer
            onEnrollClick={() => setEnrollOpen(true)}
            priceLabel={courseMeta.priceLabel}
          />
          <ScrollToTopButton />
          <EnrollModal
            isOpen={enrollOpen}
            onClose={() => setEnrollOpen(false)}
            courseMeta={courseMeta}
          />
        </div>
      </SmoothScroll>
    </MotionConfig>
  );
}
