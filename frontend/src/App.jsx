import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import HomePage from './pages/HomePage';
import ServicesPage from './pages/ServicesPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import DigitalTeamPage from './pages/DigitalTeamPage';
import SpdoPage from './pages/SpdoPage';
import BackToTopButton from './components/BackToTopButton';
import './App.css';

function ScrollToTopOnRoute() {
  const { pathname, state, hash } = useLocation();

  useEffect(() => {
    if (
      (pathname.startsWith('/blog') ||
        pathname === '/services' ||
        pathname === '/digital-team' ||
        pathname === '/spdo') &&
      !state?.scrollToServiceId &&
      !hash
    ) {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [pathname, state?.scrollToServiceId, hash]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTopOnRoute />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/ai-solutions" element={<HomePage defaultSection="ai-solutions" />} />
          <Route path="/capabilities" element={<HomePage defaultSection="capabilities" />} />
          <Route path="/case-studies" element={<HomePage defaultSection="case-studies" />} />
          <Route path="/portfolio" element={<HomePage defaultSection="case-studies" />} />
          <Route path="/process" element={<HomePage defaultSection="process" />} />
          <Route path="/team" element={<HomePage defaultSection="team" />} />
          <Route path="/why-us" element={<HomePage defaultSection="why-us" />} />
          <Route path="/about" element={<HomePage defaultSection="why-us" />} />
          <Route path="/contact" element={<HomePage defaultSection="contact" />} />
          <Route path="/digital-team" element={<DigitalTeamPage />} />
          <Route path="/spdo" element={<SpdoPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/blog/:slug" element={<BlogPostPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
        <BackToTopButton />
      </BrowserRouter>
    </ThemeProvider>
  );
}
