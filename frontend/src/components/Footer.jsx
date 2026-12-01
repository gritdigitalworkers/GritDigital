import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { BrandLogo, SocialIcon } from './Icons';

export default function Footer({ onSelectService, handleNavClick }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setNewsletterSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => {
      setNewsletterSubscribed(false);
    }, 4500);
  };

  const aiSoftwareLinks = [
    { label: 'AI Agents & Workflows', service: 'AI Agents & Workflow Automation' },
    { label: 'AI Voice Agents', service: 'AI Voice Agents' },
    { label: 'AI Chatbots & Messaging', service: 'AI Chatbots & Messaging' },
    { label: 'Custom Knowledge AI', service: 'Custom Knowledge Assistant' },
  ];

  const growthCompanyLinks = [
    { label: 'SEO & AI Search', to: '/digital-team#seo-ai-search-visibility' },
    { label: 'Paid Ads & Creative', to: '/digital-team#paid-ads-performance-marketing' },
    { label: 'Web & E-Commerce', to: '/digital-team#web-ecommerce-maintenance' },
    { label: 'Contact', section: 'contact' },
  ];

  const socialLinks = [
    { name: 'linkedin', label: 'LinkedIn' },
    { name: 'github', label: 'GitHub' },
    { name: 'twitter', label: 'X' },
  ];

  return (
    <footer className="relative bg-[#FAF7F2] dark:bg-[#050E18] text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/15 dark:border-white/10 pt-14 sm:pt-16 lg:pt-20 pb-28 lg:pb-12 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* 4-Column Balanced Grid */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:gap-8 xl:gap-12 items-start">
          {/* Column 1: Brand Logo + Tagline + Social Icons */}
          <div className="text-left space-y-4">
            <a
              href="#home"
              onClick={(e) => handleNavClick?.(e, 'home')}
              aria-label="Grit Digital Home"
              className="inline-block cursor-pointer"
            >
              <BrandLogo darkText={true} />
            </a>

            <p className="text-sm text-[#334155] dark:text-slate-300 leading-relaxed max-w-sm">
              Enterprise AI Engineering, Custom Software &amp; Technical SEO Studio — deploying custom AI agents, scalable full-stack web apps, and high-ROI SEO systems worldwide.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href="#contact"
                  onClick={(e) => handleNavClick?.(e, 'contact')}
                  aria-label={social.label}
                  title={social.label}
                  className="flex h-9 w-9 items-center justify-center rounded-xl border border-gray-200 dark:border-white/12 bg-white dark:bg-[#0D2136] text-[#0B1F33] dark:text-slate-100 shadow-2xs transition-all duration-200 hover:border-[#F97316] hover:bg-[#F97316] hover:text-white hover:-translate-y-0.5 cursor-pointer"
                >
                  <SocialIcon platform={social.name} className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2: AI & Software */}
          <div className="text-left">
            <p className="font-display text-[15px] font-bold text-[#0B1F33] dark:text-white tracking-tight">
              AI &amp; Software
            </p>
            <div className="mt-1.5 mb-4 h-[2px] w-6 rounded-full bg-[#F97316]" />

            <ul className="space-y-2.5 text-sm font-medium text-[#334155] dark:text-slate-300">
              {aiSoftwareLinks.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => onSelectService?.(item.service)}
                    className="inline-block text-left transition-colors duration-150 hover:text-[#F97316] cursor-pointer"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Growth & Company */}
          <div className="text-left">
            <p className="font-display text-[15px] font-bold text-[#0B1F33] dark:text-white tracking-tight">
              Growth &amp; Company
            </p>
            <div className="mt-1.5 mb-4 h-[2px] w-6 rounded-full bg-[#F97316]" />

            <ul className="space-y-2.5 text-sm font-medium text-[#334155] dark:text-slate-300">
              {growthCompanyLinks.map((item) => (
                <li key={item.label}>
                  {item.to ? (
                    <Link
                      to={item.to}
                      className="inline-block transition-colors duration-150 hover:text-[#F97316]"
                    >
                      {item.label}
                    </Link>
                  ) : item.service ? (
                    <button
                      type="button"
                      onClick={() => onSelectService?.(item.service)}
                      className="inline-block text-left transition-colors duration-150 hover:text-[#F97316] cursor-pointer"
                    >
                      {item.label}
                    </button>
                  ) : (
                    <a
                      href={`#${item.section}`}
                      onClick={(e) => handleNavClick?.(e, item.section)}
                      className="inline-block transition-colors duration-150 hover:text-[#F97316] cursor-pointer"
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="text-left space-y-3">
            <div>
              <p className="font-display text-[15px] font-bold text-[#0B1F33] dark:text-white tracking-tight">
                Newsletter
              </p>
              <div className="mt-1.5 mb-3 h-[2px] w-6 rounded-full bg-[#F97316]" />
              <p className="text-sm text-[#334155] dark:text-slate-300">
                Get weekly AI automation tips
              </p>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="space-y-3 pt-1">
              <div className="relative">
                <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="4" width="20" height="16" rx="2" />
                    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                  </svg>
                </span>
                <input
                  type="email"
                  required
                  aria-label="Work email for AI tips"
                  placeholder="Enter your work email"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="h-11 w-full rounded-xl border border-gray-200 dark:border-white/12 bg-white dark:bg-[#0D2136] pl-10 pr-3.5 text-sm text-[#0B1F33] dark:text-white placeholder:text-gray-400 dark:placeholder:text-slate-400 shadow-2xs transition focus:border-[#F97316] focus:bg-white dark:focus:bg-[#112A45] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full h-11 inline-flex items-center justify-center rounded-xl bg-[#F97316] hover:bg-[#EA580C] px-5 text-sm font-bold text-white shadow-md shadow-[#F97316]/25 transition-all duration-200 cursor-pointer"
              >
                {newsletterSubscribed ? '✓ Subscribed' : 'Subscribe'}
              </motion.button>
            </form>
          </div>
        </div>

        {/* Clean Divider Line */}
        <div className="mt-14 mb-7 border-t border-gray-200/70 dark:border-white/10" />

        {/* Bottom Utility Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-[13px] text-[#334155] dark:text-slate-300">
          <p className="font-bold text-[#0B1F33] dark:text-white text-center sm:text-left">
            © 2026 Grit Digital. All Rights Reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-6">
            <Link to="/services" className="font-semibold hover:text-[#F97316] transition-colors">
              Full Services Index
            </Link>
            <Link to="/blog" className="font-semibold hover:text-[#F97316] transition-colors">
              AI &amp; Growth Blog
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
