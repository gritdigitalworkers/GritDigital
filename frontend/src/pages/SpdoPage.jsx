import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import {
  SpdoHeroSection,
  SpdoSectorsSection,
  SpdoPartnershipSection,
  SpdoGovernanceContactSection,
} from '../components/spdo';
import Footer from '../components/Footer';

export default function SpdoPage() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const previousTitle = document.title;
    document.title =
      'SPDO — Shelter & Peace Development Organization | Development Sector Partner | Grit Digital';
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

  const handleNavClick = (e, targetId) => {
    if (e && e.preventDefault) e.preventDefault();
    setMobileMenuOpen(false);
    if (targetId === 'home') {
      navigate('/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (targetId === 'spdo') {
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
        activeSection="spdo"
        handleNavClick={handleNavClick}
        onSelectServiceItem={handleSelectServiceItem}
      />

      <main className="flex-grow">
        <SpdoHeroSection onPartnerInquiry={handleSelectService} />
        <SpdoSectorsSection onSelectSector={handleSelectService} />
        <SpdoPartnershipSection />
        <SpdoGovernanceContactSection onPartnerInquiry={handleSelectService} />
      </main>

      <Footer
        onSelectService={handleSelectService}
        handleNavClick={handleNavClick}
      />
    </div>
  );
}
