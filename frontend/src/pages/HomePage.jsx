import { useState, useEffect, useRef, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import {
  AGENCY_INFO,
  PORTFOLIO_PROJECTS,
  CASE_STUDY_CATEGORIES,
} from '../data/agencyData';
import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import ServicesSection from '../components/ServicesSection';
import CapabilitiesSection from '../components/CapabilitiesSection';
import PortfolioSection from '../components/PortfolioSection';
import ProcessSection from '../components/ProcessSection';
import TeamSection from '../components/TeamSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import ContactSection from '../components/ContactSection';
import Footer from '../components/Footer';
import PortfolioModal from '../components/PortfolioModal';
import PageScrollIndicator from '../components/PageScrollIndicator';
import MobileBottomNav from '../components/MobileBottomNav';

const SECTION_IDS = [
  'home',
  'ai-solutions',
  'capabilities',
  'case-studies',
  'process',
  'team',
  'why-us',
  'contact',
];

export default function HomePage({ defaultSection = null }) {
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState(defaultSection || 'home');
  const [portfolioFilter, setPortfolioFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);
  const [highlightedServiceId, setHighlightedServiceId] = useState(null);

  // Bottom CTA Contact Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    service: location.state?.selectedService || 'AI Agents & Workflow Automation',
    details: '',
  });
  const [formStatus, setFormStatus] = useState({
    submitting: false,
    submitted: false,
    error: null,
  });

  const isNavigatingRef = useRef(false);
  const navTimeoutRef = useRef(null);
  const highlightTimeoutRef = useRef(null);

  const handleNavClick = useCallback((e, targetId) => {
    if (e && e.preventDefault) e.preventDefault();
    setActiveSection(targetId);
    setMobileMenuOpen(false);
    isNavigatingRef.current = true;

    if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);

    const el = document.getElementById(targetId);
    if (el) {
      const yOffset = -72;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({
        top: targetId === 'home' ? 0 : Math.max(0, y),
        behavior: 'smooth',
      });
    }

    navTimeoutRef.current = setTimeout(() => {
      isNavigatingRef.current = false;
    }, 850);
  }, []);

  const handleScrollToServiceItem = useCallback(
    (service) => {
      const serviceId = typeof service === 'string' ? service : service?.id;
      if (!serviceId) {
        handleNavClick(null, 'ai-solutions');
        return;
      }

      setActiveSection('ai-solutions');
      setMobileMenuOpen(false);
      isNavigatingRef.current = true;
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
      if (highlightTimeoutRef.current) clearTimeout(highlightTimeoutRef.current);

      const el = document.getElementById(`service-${serviceId}`);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 92;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
        setHighlightedServiceId(serviceId);
        highlightTimeoutRef.current = setTimeout(() => {
          setHighlightedServiceId(null);
        }, 2000);
      } else {
        handleNavClick(null, 'ai-solutions');
      }

      navTimeoutRef.current = setTimeout(() => {
        isNavigatingRef.current = false;
      }, 850);
    },
    [handleNavClick]
  );

  useEffect(() => {
    const targetServiceId = location.state?.scrollToServiceId;
    if (targetServiceId) {
      const timer = setTimeout(() => {
        handleScrollToServiceItem(targetServiceId);
      }, 200);
      return () => clearTimeout(timer);
    }
    if (defaultSection && defaultSection !== 'home') {
      const timer = setTimeout(() => {
        handleNavClick(null, defaultSection);
      }, 180);
      return () => clearTimeout(timer);
    }
  }, [defaultSection, location.state?.scrollToServiceId, handleNavClick, handleScrollToServiceItem]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      if (isNavigatingRef.current) return;

      if (window.scrollY < 100) {
        setActiveSection('home');
        return;
      }

      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 120;
      if (nearBottom) {
        setActiveSection('contact');
        return;
      }

      const scrollPosition = window.scrollY + 210;
      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const id = SECTION_IDS[i];
        const el = document.getElementById(id);
        if (el && scrollPosition >= el.offsetTop) {
          setActiveSection(id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (navTimeoutRef.current) clearTimeout(navTimeoutRef.current);
      if (highlightTimeoutRef.current) clearTimeout(highlightTimeoutRef.current);
    };
  }, []);

  const handleSelectServiceAndScroll = (serviceTitle, customNote = '') => {
    setFormData((prev) => ({
      ...prev,
      service: serviceTitle || prev.service,
      details: customNote || prev.details,
    }));
    setSelectedProject(null);
    setMobileMenuOpen(false);
    handleNavClick(null, 'contact');
  };

  const buildContactEmailLinks = useCallback((data) => {
    const service = (data?.service || 'Custom AI & Software Inquiry').trim();
    const fullName = (data?.fullName || '').trim();
    const email = (data?.email || '').trim();
    const details = (data?.details || '').trim();

    const subject = `Project Brief: ${service}${fullName ? ` — ${fullName}` : ''}`;
    const bodyLines = [
      `Hello ${AGENCY_INFO.shortName} Team,`,
      '',
      'I would like to discuss a new project. Here are my submitted details:',
      '',
      `Focus Area: ${service}`,
      `Full Name: ${fullName || 'N/A'}`,
      `Work Email: ${email || 'N/A'}`,
      '',
      'Project Scope & Goals:',
      details || 'N/A',
      '',
      'Best regards,',
      fullName || 'Client',
    ];

    const mailtoUrl = `mailto:${AGENCY_INFO.email}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(bodyLines.join('\r\n'))}`;

    const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      AGENCY_INFO.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      bodyLines.join('\n')
    )}`;

    return { mailtoUrl, gmailComposeUrl };
  }, []);

  const handleContactSubmit = (e) => {
    e.preventDefault();

    const { mailtoUrl, gmailComposeUrl } = buildContactEmailLinks(formData);
    const isMobileDevice =
      typeof navigator !== 'undefined' &&
      /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    if (isMobileDevice) {
      window.location.href = mailtoUrl;
    } else {
      const opened = window.open(
        gmailComposeUrl,
        '_blank',
        'noopener,noreferrer'
      );
      if (!opened) {
        window.location.href = gmailComposeUrl;
      }
    }

    // Optional background API log when local backend is running (non-blocking)
    const payload = {
      ...formData,
      phone: 'Website Consultation CTA',
      budget: 'Strategy Call',
    };
    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    }).catch(() => {});
  };

  const filteredPortfolio =
    portfolioFilter === 'All'
      ? PORTFOLIO_PROJECTS
      : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);

  const whatsappDirectUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    `Hello ${AGENCY_INFO.shortName}! I would like to book a free AI & technical strategy call regarding ${formData.service}.`
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      {/* Section 1: Sticky Navbar */}
      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection={activeSection}
        handleNavClick={handleNavClick}
        onSelectServiceItem={handleScrollToServiceItem}
      />

      <main className="flex-grow">
        {/* Section 2: Hero Section (Interactive 3D AI Neural Brain) */}
        <HeroSection />

        {/* Section 3: Core Services Bento Container (#0B1F33) */}
        <ServicesSection
          onSelectService={handleSelectServiceAndScroll}
          highlightedServiceId={highlightedServiceId}
        />

        {/* Section 4: Detailed Capabilities (6 Clean Editorial Rows) */}
        <CapabilitiesSection onSelectService={handleSelectServiceAndScroll} />

        {/* Section 5: Case Studies (Animated layoutId Filter Tabs) */}
        <PortfolioSection
          portfolioFilter={portfolioFilter}
          setPortfolioFilter={setPortfolioFilter}
          portfolioCategories={CASE_STUDY_CATEGORIES}
          filteredPortfolio={filteredPortfolio}
          onSelectProject={setSelectedProject}
        />

        {/* Section 6: 4-Step Engineering Process */}
        <ProcessSection />

        {/* Section 7: Team Section (Dark Navy Background + 5 White Cards) */}
        <TeamSection />

        {/* Section 8: Why Choose Us (Split Layout + Animated Counters) */}
        <WhyChooseUsSection />

        {/* Section 9 (Top): Bottom Conversion CTA Box (#0B1F33) */}
        <ContactSection
          formData={formData}
          setFormData={setFormData}
          formStatus={formStatus}
          setFormStatus={setFormStatus}
          handleContactSubmit={handleContactSubmit}
          whatsappDirectUrl={whatsappDirectUrl}
        />
      </main>

      {/* Section 9 (Bottom): 4-Column Light Footer */}
      <Footer
        onSelectService={handleSelectServiceAndScroll}
        handleNavClick={handleNavClick}
      />

      {/* Case Study Detail Modal */}
      <PortfolioModal
        selectedProject={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelectServiceAndScroll={(srv) => handleSelectServiceAndScroll(srv)}
      />

      {/* Desktop Depth Scroll Indicator */}
      <PageScrollIndicator />

      {/* Mobile Fixed Bottom Dock */}
      <MobileBottomNav
        activeSection={activeSection}
        handleNavClick={handleNavClick}
      />
    </div>
  );
}
