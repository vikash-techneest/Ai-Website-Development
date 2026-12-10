import AOS from 'aos';
import 'aos/dist/aos.css';
import { useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import './App.css';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ScrollToTopButton } from './components/ScrollToTopButton';
import { AboutPage } from './pages/AboutPage';
import { BlogArticlePage } from './pages/BlogArticlePage';
import { BlogPage } from './pages/BlogPage';
import { CareersPage } from './pages/CareersPage';
import { CaseStudiesPage } from './pages/CaseStudiesPage';
import { CaseStudyDetailPage } from './pages/CaseStudyDetailPage';
import { ContactPage } from './pages/ContactPage';
import { FaqPage } from './pages/FaqPage';
import { Home } from './pages/Home';
import { IndustriesPage } from './pages/IndustriesPage';
import { LegalPage } from './pages/LegalPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { PortfolioPage } from './pages/PortfolioPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductSupportPage } from './pages/ProductSupportPage';
import { RequestDemoPage } from './pages/RequestDemoPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolutionDetailPage } from './pages/SolutionDetailPage';
import { StartProjectPage } from './pages/StartProjectPage';
import { TeamPage } from './pages/TeamPage';
import { ThankYouPage } from './pages/ThankYouPage';

function ScrollToTopAndAOS() {
  const { pathname } = useLocation();

  useEffect(() => {
    AOS.init({
      duration: 700,
      easing: 'ease-out-cubic',
      once: false,
      mirror: true,
      offset: 70,
      throttleDelay: 30,
      debounceDelay: 50,
      anchorPlacement: 'top-bottom',
    });
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReducedMotion) return;

    let targetY = window.scrollY;
    let currentY = window.scrollY;
    let rafId = null;
    let isAnimating = false;

    const hasScrollableParent = (node) => {
      let el = node;
      while (el && el !== document.body && el !== document.documentElement) {
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const animate = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        currentY = targetY;
        window.scrollTo({ top: targetY, behavior: 'instant' });
        isAnimating = false;
        rafId = null;
        return;
      }
      currentY += diff * 0.11;
      window.scrollTo({ top: currentY, behavior: 'instant' });
      rafId = requestAnimationFrame(animate);
    };

    const onWheel = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (hasScrollableParent(e.target)) return;
      e.preventDefault();

      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
      targetY = Math.max(0, Math.min(maxScroll, targetY + delta));

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(animate);
      }
    };

    const onScroll = () => {
      if (!isAnimating) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [pathname]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    const timer1 = setTimeout(() => {
      AOS.refreshHard();
    }, 50);
    const timer2 = setTimeout(() => {
      AOS.refresh();
    }, 260);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-white text-[#0B0F19]">
      <ScrollToTopAndAOS />
      <Navbar />
      <main className="flex-1 overflow-x-clip">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/team" element={<TeamPage />} />
          <Route path="/careers" element={<CareersPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/solutions/:slug" element={<SolutionDetailPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/request-demo" element={<RequestDemoPage />} />
          <Route path="/product-support" element={<ProductSupportPage />} />
          <Route path="/industries" element={<IndustriesPage />} />
          <Route path="/portfolio" element={<PortfolioPage />} />
          <Route path="/case-studies" element={<CaseStudiesPage />} />
          <Route path="/case-studies/:slug" element={<CaseStudyDetailPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogArticlePage />} />
          <Route path="/faq" element={<FaqPage />} />
          <Route path="/privacy-policy" element={<LegalPage pageKey="privacy-policy" />} />
          <Route path="/terms-and-conditions" element={<LegalPage pageKey="terms-and-conditions" />} />
          <Route path="/cookie-policy" element={<LegalPage pageKey="cookie-policy" />} />
          <Route path="/refund-policy" element={<LegalPage pageKey="refund-policy" />} />
          <Route path="/start-a-project" element={<StartProjectPage />} />
          <Route path="/thank-you" element={<ThankYouPage />} />
          <Route path="/404" element={<NotFoundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  );
}

export default App;
