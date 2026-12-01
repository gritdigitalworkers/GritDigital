import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  DigitalHeroSection,
  DigitalServicesSection,
  DigitalIndustriesSection,
  DigitalTeamMembersSection,
  DigitalCtaSection,
} from '../components/digital-team';
import Footer from '../components/Footer';

export default function DigitalTeamPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'Our Digital Team — SEO, Paid Ads, Creative & Web Development | Grit Digital';
    return () => {
      document.title = previousTitle;
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const targetId = location.hash?.replace('#', '');
    if (!targetId) return undefined;
    const timer = window.setTimeout(() => {
      const el = document.getElementById(targetId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.pageYOffset - 86;
        window.scrollTo({ top: Math.max(0, y), behavior: 'smooth' });
      }
    }, 180);
    return () => window.clearTimeout(timer);
  }, [location.hash]);

  const handleNavClick = (e, targetId) => {
    if (e && e.preventDefault) e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId === 'home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === 'digital-team') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate(`/${targetId}`);
    }
  };

  const handleSelectService = (serviceTitle) => {
    setMobileMenuOpen(false);
    navigate('/contact', { state: { selectedService: serviceTitle } });
  };

  const handleSelectServiceItem = (service) => {
    setMobileMenuOpen(false);
    if (service?.id) {
      navigate('/', { state: { scrollToServiceId: service.id } });
    } else {
      navigate('/ai-solutions');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection="digital-team"
        handleNavClick={handleNavClick}
        onSelectServiceItem={handleSelectServiceItem}
      />

      <main className="flex-grow">
        <DigitalHeroSection onBookAudit={handleSelectService} />
        <DigitalServicesSection onSelectService={handleSelectService} />
        <DigitalTeamMembersSection />
        <DigitalIndustriesSection />
        <DigitalCtaSection onBookAudit={handleSelectService} />
      </main>

      <Footer
        onSelectService={handleSelectService}
        handleNavClick={handleNavClick}
      />
    </div>
  );
}
