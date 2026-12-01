import { useState, useEffect, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { AGENCY_INFO } from '../data/agencyData';
import { BLOG_CATEGORIES, BLOG_POSTS } from '../data/blogData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import { BlogCardVisual } from '../components/BlogCardVisual';

const REVEAL_EASE = [0.22, 1, 0.36, 1];

export default function BlogPage() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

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
    navigate('/services', { state: { scrollToServiceId: service?.id } });
  };

  const whatsappDirectUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    'Hello Grit Digital! I read your blog insights and would like to book a free strategy consultation.'
  )}`;

  const featuredPost = useMemo(
    () => BLOG_POSTS.find((post) => post.featured) || BLOG_POSTS[0],
    []
  );

  const filteredPosts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return BLOG_POSTS.filter((post) => {
      const matchesCategory =
        activeCategory === 'All' || post.category === activeCategory;
      const matchesQuery =
        !query ||
        post.title.toLowerCase().includes(query) ||
        post.excerpt.toLowerCase().includes(query) ||
        post.category.toLowerCase().includes(query) ||
        post.tags.some((t) => t.toLowerCase().includes(query));
      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, searchQuery]);

  const showFeaturedSpotlight =
    activeCategory === 'All' && !searchQuery.trim() && Boolean(featuredPost);

  const gridPosts = showFeaturedSpotlight
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="subpage-theme min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection="blog"
        handleNavClick={handleNavClick}
        onSelectServiceItem={handleSelectServiceItem}
      />

      <main className="flex-grow">
        {/* Blog Editorial Hero Header (Warm Cream) */}
        <section className="relative bg-[#FAF7F2] pt-28 pb-12 sm:pt-36 sm:pb-16 border-b border-[#173B57]/15">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
              <div className="max-w-2xl space-y-4">
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 rounded-full border border-[#173B57]/20 bg-white px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B1F33] shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316]"
                >
                  <span aria-hidden="true">←</span>
                  <span>Back to Home</span>
                </Link>

                <div className="flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F97316]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  <span>GRIT DIGITAL JOURNAL</span>
                </div>

                <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-[-0.03em] leading-[1.1] text-[#0B1F33]">
                  Playbooks, AI Systems &amp;{' '}
                  <span className="text-[#F97316]">Growth Engineering</span>
                </h1>

                <p className="text-sm sm:text-base lg:text-lg text-[#173B57] leading-relaxed">
                  Actionable breakdowns from our strategists, engineers, and creative directors on scaling revenue through custom web UX, AI automation, and paid media.
                </p>
              </div>

              {/* Search Input Box */}
              <div className="w-full lg:w-[360px] shrink-0">
                <label htmlFor="blog-search" className="sr-only">
                  Search blog articles
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4 text-[#173B57]/60">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </span>
                  <input
                    id="blog-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search playbooks, AI, ROAS, UX..."
                    className="h-12 w-full rounded-2xl border border-[#173B57]/20 bg-white pl-11 pr-4 text-sm text-[#0B1F33] placeholder:text-[#173B57]/60 shadow-xs transition focus:border-[#F97316] focus:outline-none focus:ring-2 focus:ring-[#F97316]/20"
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Rail */}
            <div
              className="mt-8 flex flex-nowrap overflow-x-auto no-scrollbar -mx-4 px-4 pb-1 sm:mx-0 sm:px-0 sm:pb-0 sm:flex-wrap gap-2"
              role="tablist"
              aria-label="Filter Blog Articles by Category"
            >
              {BLOG_CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveCategory(category)}
                    className={`shrink-0 inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs sm:text-[13px] font-semibold transition-all duration-200 cursor-pointer ${
                      isSelected
                        ? 'bg-[#F97316] text-white shadow-md shadow-[#F97316]/25'
                        : 'bg-white text-[#173B57] border border-[#173B57]/15 hover:border-[#F97316] hover:text-[#F97316]'
                    }`}
                  >
                    {isSelected && (
                      <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    )}
                    <span>{category}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Featured Article + Articles Grid */}
        <section className="py-12 sm:py-16 lg:py-20 bg-[#F5F0E6]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 sm:space-y-16">
            {/* Featured Spotlight Card */}
            {showFeaturedSpotlight && (
              <motion.article
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: REVEAL_EASE }}
                className="group overflow-hidden rounded-3xl border border-[#173B57]/15 bg-white p-5 sm:p-7 lg:p-9 shadow-[0_18px_42px_-18px_rgba(11,31,51,0.12)] transition-all duration-300 hover:border-[#F97316]/40 hover:shadow-[0_24px_52px_-16px_rgba(249,115,22,0.18)] text-[#0B1F33]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
                  {/* Left: Deep Navy Framed Visual */}
                  <div className="lg:col-span-5">
                    <Link
                      to={`/blog/${featuredPost.slug}`}
                      className="block overflow-hidden rounded-2xl bg-[#0B1F33] p-4 sm:p-5 border border-[#173B57]/40 relative"
                    >
                      <div className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F97316]/20 blur-2xl" />
                      <div className="flex items-center justify-between gap-2 pb-3 relative z-10">
                        <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-orange-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                          FEATURED PLAYBOOK
                        </span>
                        <span className="shrink-0 rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F97316]">
                          {featuredPost.metric}
                        </span>
                      </div>
                      <div className="relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5">
                        <BlogCardVisual slug={featuredPost.slug} />
                      </div>
                    </Link>
                  </div>

                  {/* Right: Featured Copy */}
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-wider">
                      <span className="rounded-full bg-[#F97316] px-3 py-1 text-white">
                        {featuredPost.category}
                      </span>
                      <span className="text-[#173B57]">{featuredPost.date}</span>
                      <span className="text-[#F97316]">•</span>
                      <span className="text-[#173B57]">{featuredPost.readTime}</span>
                    </div>

                    <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.1rem] font-extrabold tracking-tight leading-tight text-[#0B1F33] transition-colors group-hover:text-[#F97316]">
                      <Link to={`/blog/${featuredPost.slug}`}>
                        {featuredPost.title}
                      </Link>
                    </h2>

                    <p className="text-sm sm:text-base text-[#173B57] leading-relaxed">
                      {featuredPost.excerpt}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {featuredPost.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-lg border border-[#173B57]/15 bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-semibold text-[#173B57]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-4 border-t border-[#173B57]/15 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-xs font-extrabold text-white">
                          {featuredPost.author.initials}
                        </div>
                        <div>
                          <p className="font-display text-sm font-bold text-[#0B1F33]">
                            {featuredPost.author.name}
                          </p>
                          <p className="text-xs text-[#173B57]">
                            {featuredPost.author.role}
                          </p>
                        </div>
                      </div>

                      <Link
                        to={`/blog/${featuredPost.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 font-display text-xs sm:text-sm font-bold text-white shadow-md shadow-[#F97316]/25 transition-all hover:bg-[#EA580C] hover:-translate-y-0.5"
                      >
                        <span>Read Full Article</span>
                        <span aria-hidden="true">→</span>
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.article>
            )}

            {/* Articles Grid */}
            <div>
              <div className="flex items-center justify-between gap-4 mb-7">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                    {activeCategory === 'All' && !searchQuery.trim()
                      ? 'Latest Insights'
                      : `Showing ${filteredPosts.length} ${
                          filteredPosts.length === 1 ? 'Article' : 'Articles'
                        }`}
                  </h2>
                  <div className="mt-1.5 h-[2px] w-8 rounded-full bg-[#F97316]" />
                </div>

                {(activeCategory !== 'All' || searchQuery.trim()) && (
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="rounded-xl border border-[#173B57]/20 bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B1F33] transition hover:border-[#F97316] hover:text-[#F97316] cursor-pointer"
                  >
                    Reset Filters
                  </button>
                )}
              </div>

              {gridPosts.length === 0 ? (
                <div className="rounded-3xl border border-[#173B57]/15 bg-white p-10 sm:p-14 text-center space-y-4 shadow-sm">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-[#F97316]">
                    <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <circle cx="11" cy="11" r="8" />
                      <line x1="21" y1="21" x2="16.65" y2="16.65" />
                    </svg>
                  </div>
                  <h3 className="font-display text-xl font-extrabold text-[#0B1F33]">
                    No articles matched your search
                  </h3>
                  <p className="text-sm text-[#173B57] max-w-md mx-auto">
                    Try another keyword like &ldquo;AI&rdquo;, &ldquo;ROAS&rdquo;, &ldquo;Reels&rdquo;, or browse all categories.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCategory('All');
                      setSearchQuery('');
                    }}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#F97316] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#EA580C] transition cursor-pointer"
                  >
                    View All Articles
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-7">
                  {gridPosts.map((post, idx) => {
                    const indexNumber = String(idx + 1).padStart(2, '0');
                    return (
                      <motion.article
                        key={post.slug}
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          duration: 0.4,
                          delay: Math.min(idx * 0.06, 0.24),
                          ease: REVEAL_EASE,
                        }}
                        className="group flex flex-col justify-between rounded-2xl sm:rounded-[22px] border border-[#173B57]/15 bg-white p-5 sm:p-6 shadow-[0_14px_34px_-16px_rgba(11,31,51,0.08)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F97316]/40 hover:shadow-[0_24px_48px_-16px_rgba(249,115,22,0.18)] text-[#0B1F33]"
                      >
                        <div>
                          {/* Deep Navy Editorial Preview Stage */}
                          <Link
                            to={`/blog/${post.slug}`}
                            className="block overflow-hidden rounded-xl bg-[#0B1F33] p-3.5 border border-[#173B57]/40 relative"
                          >
                            <div className="flex items-center justify-between gap-2 pb-2.5">
                              <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-orange-200">
                                <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                                INSIGHT {indexNumber}
                              </span>
                              <span className="shrink-0 rounded-full bg-white/10 border border-white/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#F97316]">
                                {post.metric}
                              </span>
                            </div>
                            <div className="transition-transform duration-300 group-hover:-translate-y-0.5">
                              <BlogCardVisual slug={post.slug} compact />
                            </div>
                          </Link>

                          {/* Meta + Title + Excerpt */}
                          <div className="mt-5 space-y-2">
                            <div className="flex items-center justify-between gap-2 font-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F97316]">
                              <span>{post.category}</span>
                              <span className="text-[#173B57]">{post.readTime}</span>
                            </div>

                            <h3 className="font-display text-lg sm:text-[19px] font-extrabold tracking-tight leading-snug text-[#0B1F33] transition-colors group-hover:text-[#F97316]">
                              <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                            </h3>

                            <p className="text-sm text-[#173B57] leading-relaxed line-clamp-3">
                              {post.excerpt}
                            </p>
                          </div>

                          {/* Tags */}
                          <div className="mt-4 flex flex-wrap gap-1.5">
                            {post.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-lg border border-[#173B57]/15 bg-[#FAF7F2] px-2.5 py-1 text-[11px] font-semibold text-[#173B57]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Footer: Author + Read CTA */}
                        <div className="mt-5 pt-4 border-t border-[#173B57]/15 flex items-center justify-between gap-3">
                          <div className="flex items-center gap-2.5 min-w-0">
                            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-[11px] font-extrabold text-white">
                              {post.author.initials}
                            </div>
                            <div className="min-w-0">
                              <span className="block font-display text-xs font-bold text-[#0B1F33] truncate">
                                {post.author.name}
                              </span>
                              <span className="block text-[11px] text-[#173B57]">
                                {post.date}
                              </span>
                            </div>
                          </div>

                          <Link
                            to={`/blog/${post.slug}`}
                            className="shrink-0 inline-flex items-center gap-1.5 rounded-xl border border-orange-200 bg-orange-50/80 px-3.5 py-2 font-display text-xs font-bold text-[#EA580C] transition-all duration-200 group-hover:border-[#F97316] group-hover:bg-[#F97316] group-hover:text-white"
                          >
                            <span>Read</span>
                            <span
                              aria-hidden="true"
                              className="text-[#EA580C] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-white"
                            >
                              →
                            </span>
                          </Link>
                        </div>
                      </motion.article>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Deep Navy Strategy Call CTA Banner */}
            <div className="relative overflow-hidden rounded-3xl bg-[#0B1F33] border border-[#173B57]/40 p-7 sm:p-10 lg:p-12 text-white shadow-2xl">
              <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-[#F97316]/20 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-[#173B57]/30 blur-3xl" />
              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                <div className="max-w-2xl space-y-2.5">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                    READY TO IMPLEMENT THESE PLAYBOOKS?
                  </span>
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                    Turn These Strategies Into Predictable Revenue for Your Brand
                  </h2>
                  <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed">
                    Book a free 1-on-1 strategy session with our founders to audit your funnel, website speed, AI workflows, and paid acquisition roadmap.
                  </p>
                </div>

                <div className="shrink-0 flex flex-wrap gap-3">
                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-[#F97316] hover:bg-[#EA580C] px-7 py-3.5 font-display text-sm font-bold text-white shadow-lg shadow-[#F97316]/30 transition hover:-translate-y-0.5"
                  >
                    <span>Book Free Strategy Call</span>
                    <span aria-hidden="true">→</span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer
        onSelectService={handleSelectService}
        handleNavClick={handleNavClick}
        whatsappDirectUrl={whatsappDirectUrl}
      />

      <MobileBottomNav activeSection="blog" handleNavClick={handleNavClick} />
    </div>
  );
}
