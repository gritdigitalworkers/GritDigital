import { useState, useEffect } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion, useScroll, useSpring } from 'framer-motion';
import { AGENCY_INFO } from '../data/agencyData';
import { BLOG_POSTS } from '../data/blogData';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import MobileBottomNav from '../components/MobileBottomNav';
import { BlogCardVisual } from '../components/BlogCardVisual';

export default function BlogPostPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const { scrollYProgress } = useScroll();
  const readingProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const post = BLOG_POSTS.find((p) => p.slug === slug);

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

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    }
  };

  const whatsappDirectUrl = `https://wa.me/${AGENCY_INFO.whatsappRaw}?text=${encodeURIComponent(
    `Hello Grit Digital! I just read "${post?.title || 'your blog'}" and would love to discuss a strategy call.`
  )}`;

  if (!post) {
    return (
      <div className="subpage-theme min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 transition-colors duration-300">
        <Navbar
          isScrolled={isScrolled}
          mobileMenuOpen={mobileMenuOpen}
          setMobileMenuOpen={setMobileMenuOpen}
          activeSection="blog"
          handleNavClick={handleNavClick}
          onSelectServiceItem={handleSelectServiceItem}
        />
        <main className="flex-grow flex items-center justify-center px-4 pt-32 pb-20">
          <div className="max-w-md w-full rounded-3xl border border-[#173B57]/15 bg-white p-8 sm:p-10 text-center shadow-xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 border border-orange-200 px-3 py-1 font-mono text-[11px] font-bold uppercase text-[#EA580C]">
              404 — Article Not Found
            </span>
            <h1 className="font-display text-2xl font-extrabold text-[#0B1F33]">
              We couldn&rsquo;t find that article
            </h1>
            <p className="text-sm text-[#173B57] leading-relaxed">
              The playbook you are looking for may have been moved or renamed. Browse our latest growth insights instead.
            </p>
            <div className="pt-2">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full bg-[#F97316] px-6 py-3 font-display text-sm font-bold text-white hover:bg-[#EA580C] transition shadow-md shadow-[#F97316]/25"
              >
                <span>← Back to All Articles</span>
              </Link>
            </div>
          </div>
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

  const relatedPosts = BLOG_POSTS.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <div className="subpage-theme min-h-screen flex flex-col bg-[#F5F0E6] dark:bg-[#06111D] text-[#0B1F33] dark:text-slate-100 overflow-x-clip transition-colors duration-300">
      {/* Top Reading Progress Indicator */}
      <motion.div
        style={{ scaleX: readingProgress }}
        className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-[#F97316]"
      />

      <Navbar
        isScrolled={isScrolled}
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        activeSection="blog"
        handleNavClick={handleNavClick}
        onSelectServiceItem={handleSelectServiceItem}
      />

      <main className="flex-grow">
        {/* Article Hero Header (Warm Cream) */}
        <section className="bg-[#FAF7F2] pt-28 pb-12 sm:pt-36 sm:pb-14 border-b border-[#173B57]/15">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-6">
            {/* Breadcrumb & Back Link */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/blog"
                className="inline-flex items-center gap-2 rounded-full border border-[#173B57]/20 bg-white px-4 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-[#0B1F33] shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316]"
              >
                <span aria-hidden="true">←</span>
                <span>All Articles</span>
              </Link>

              <nav
                aria-label="Breadcrumb"
                className="flex items-center gap-2 font-mono text-[11px] text-[#173B57]/70"
              >
                <Link to="/" className="hover:text-[#F97316] transition">
                  Home
                </Link>
                <span>/</span>
                <Link to="/blog" className="hover:text-[#F97316] transition">
                  Blog
                </Link>
                <span>/</span>
                <span className="text-[#F97316] font-semibold">{post.category}</span>
              </nav>
            </div>

            {/* Meta Chips */}
            <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-bold uppercase tracking-wider">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F97316] px-3 py-1 text-white">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {post.category}
              </span>
              <span className="rounded-full border border-[#173B57]/20 bg-white px-3 py-1 text-[#0B1F33]">
                {post.metric}
              </span>
              <span className="text-[#173B57]">{post.date}</span>
              <span className="text-[#F97316]">•</span>
              <span className="text-[#173B57]">{post.readTime}</span>
            </div>

            {/* Article Title & Subtitle */}
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[3rem] font-extrabold tracking-[-0.025em] leading-[1.12] text-[#0B1F33]">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-[#173B57] leading-relaxed max-w-3xl">
              {post.excerpt}
            </p>

            {/* Author & Share Strip */}
            <div className="pt-4 border-t border-[#173B57]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="relative flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-sm font-extrabold text-white shadow-md">
                  {post.author.initials}
                  <span className="absolute -bottom-1 -right-1 flex h-3.5 w-3.5 items-center justify-center rounded-full bg-white">
                    <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                  </span>
                </div>
                <div>
                  <p className="font-display text-sm sm:text-base font-extrabold text-[#0B1F33]">
                    {post.author.name}
                  </p>
                  <p className="text-xs font-semibold text-[#F97316]">
                    {post.author.role} · Grit Digital
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleCopyLink}
                className="inline-flex items-center gap-2 rounded-xl border border-[#173B57]/20 bg-white px-4 py-2 font-mono text-xs font-bold text-[#0B1F33] shadow-2xs transition hover:border-[#F97316] hover:text-[#F97316] cursor-pointer"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                  <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                </svg>
                <span>{copiedLink ? '✓ Link Copied' : 'Share Article'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* Main Reading Canvas + Sticky Sidebar */}
        <section className="bg-white py-12 sm:py-16 lg:py-20 border-y border-[#173B57]/15">
          <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
            {/* Hero Visual Showcase Banner */}
            <div className="mb-10 sm:mb-12 overflow-hidden rounded-3xl bg-[#0B1F33] p-5 sm:p-7 border border-[#173B57]/40 shadow-xl relative">
              <div className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#F97316]/20 blur-2xl" />
              <div className="flex items-center justify-between gap-2 pb-4 relative z-10">
                <span className="inline-flex items-center gap-2 font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-orange-200">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                  GRIT DIGITAL ARCHITECTURE PREVIEW
                </span>
                <span className="rounded-full bg-white/10 border border-white/20 px-3 py-1 font-mono text-[10.5px] font-bold text-[#F97316]">
                  {post.metric}
                </span>
              </div>
              <div className="relative z-10 max-w-2xl mx-auto">
                <BlogCardVisual slug={post.slug} />
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Left: Article Content Body */}
              <article className="lg:col-span-8 space-y-8">
                {/* Key Takeaways Highlight Box */}
                <div className="rounded-2xl border border-orange-200 bg-orange-50/50 p-5 sm:p-6">
                  <div className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-[#0B1F33] mb-3.5">
                    <span className="h-2 w-2 rounded-full bg-[#F97316]" />
                    <span>Executive Key Takeaways</span>
                  </div>
                  <ul className="space-y-2.5 text-sm text-[#173B57]">
                    {post.keyTakeaways.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 leading-relaxed">
                        <span className="mt-0.5 font-bold text-[#F97316]">✓</span>
                        <span className="font-medium text-[#0B1F33]">{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Article Sections */}
                {post.sections.map((section) => (
                  <div key={section.heading} className="space-y-4">
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-tight text-[#0B1F33]">
                      {section.heading}
                    </h2>

                    {section.paragraphs?.map((para, i) => (
                      <p
                        key={i}
                        className="text-[15px] sm:text-base text-[#173B57] leading-[1.8]"
                      >
                        {para}
                      </p>
                    ))}

                    {section.bullets && (
                      <ul className="space-y-3 pt-1">
                        {section.bullets.map((bullet) => {
                          const [lead, ...rest] = bullet.split(':');
                          return (
                            <li
                              key={bullet}
                              className="flex items-start gap-3 rounded-xl border border-[#173B57]/15 bg-[#FAF7F2] px-4 py-3 text-sm sm:text-[15px] text-[#173B57] leading-relaxed"
                            >
                              <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#F97316]" />
                              <span>
                                {rest.length > 0 ? (
                                  <>
                                    <strong className="text-[#0B1F33] font-bold">
                                      {lead}:
                                    </strong>
                                    {rest.join(':')}
                                  </>
                                ) : (
                                  bullet
                                )}
                              </span>
                            </li>
                          );
                        })}
                      </ul>
                    )}

                    {section.callout && (
                      <div className="mt-4 rounded-2xl border-l-4 border-[#F97316] bg-orange-50/60 border border-orange-200 p-5 sm:p-6 text-[#0B1F33] shadow-sm">
                        <span className="block font-mono text-[10.5px] font-bold uppercase tracking-[0.18em] text-[#EA580C]">
                          {section.callout.label}
                        </span>
                        <p className="mt-2 text-sm sm:text-[15px] text-[#173B57] leading-relaxed font-medium">
                          {section.callout.text}
                        </p>
                      </div>
                    )}
                  </div>
                ))}

                {/* Article Tags Footer */}
                <div className="pt-6 border-t border-[#173B57]/15 flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#173B57]/70 mr-1">
                    Topics:
                  </span>
                  {post.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#173B57]/15 bg-[#FAF7F2] px-3 py-1 text-xs font-semibold text-[#0B1F33]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </article>

              {/* Right: Sticky Executive Sidebar */}
              <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
                {/* In This Article Box */}
                <div className="rounded-2xl border border-[#173B57]/15 bg-[#FAF7F2] p-5 space-y-3">
                  <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0B1F33]">
                    In This Playbook
                  </h3>
                  <div className="h-[2px] w-7 rounded-full bg-[#F97316]" />
                  <ul className="space-y-2.5 pt-1 text-xs sm:text-[13px] font-medium text-[#173B57]">
                    {post.sections.map((sec, idx) => (
                      <li key={sec.heading} className="flex items-start gap-2.5">
                        <span className="font-mono text-[11px] font-bold text-[#F97316]">
                          0{idx + 1}
                        </span>
                        <span className="hover:text-[#F97316] transition-colors">{sec.heading}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Free Audit Conversion Card */}
                <div className="rounded-2xl border border-[#173B57]/40 bg-[#0B1F33] p-6 text-white space-y-4 shadow-xl">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-orange-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
                    NEED CUSTOM ARCHITECTURE?
                  </div>
                  <h4 className="font-display text-base font-extrabold leading-snug">
                    Get an Engineering Roadmap tailored for your scale.
                  </h4>
                  <p className="text-xs text-[#CBD5E1] leading-relaxed">
                    Our team will audit your bottlenecks, APIs, and AI integration readiness with a detailed blueprint.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectService('Custom AI Chatbot & Agent')}
                    className="w-full rounded-xl bg-[#F97316] hover:bg-[#EA580C] py-2.5 font-display text-xs font-bold text-white shadow-md shadow-[#F97316]/25 transition cursor-pointer"
                  >
                    Request AI Consultation →
                  </button>
                </div>
              </aside>
            </div>

            {/* Related Articles Strip */}
            {relatedPosts.length > 0 && (
              <div className="mt-16 sm:mt-20 pt-12 border-t border-[#173B57]/15">
                <div className="flex items-center justify-between mb-8">
                  <div>
                    <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33]">
                      Related Growth Playbooks
                    </h3>
                    <div className="mt-1.5 h-[2px] w-7 rounded-full bg-[#F97316]" />
                  </div>
                  <Link
                    to="/blog"
                    className="font-display text-xs font-bold text-[#F97316] hover:text-[#EA580C] transition"
                  >
                    View All →
                  </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {relatedPosts.map((rel) => (
                    <article
                      key={rel.slug}
                      className="group flex flex-col justify-between rounded-2xl border border-[#173B57]/15 bg-[#FAF7F2] p-5 transition hover:border-[#F97316]/40 hover:shadow-lg text-[#0B1F33]"
                    >
                      <div>
                        <span className="font-mono text-[10px] font-bold uppercase text-[#F97316]">
                          {rel.category}
                        </span>
                        <h4 className="font-display text-base font-bold text-[#0B1F33] group-hover:text-[#F97316] transition mt-1.5 leading-snug">
                          <Link to={`/blog/${rel.slug}`}>{rel.title}</Link>
                        </h4>
                        <p className="text-xs text-[#173B57] line-clamp-2 mt-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-[#173B57]/15 flex items-center justify-between text-xs">
                        <span className="text-[#173B57]/70 font-mono text-[11px]">{rel.readTime}</span>
                        <Link
                          to={`/blog/${rel.slug}`}
                          className="font-bold text-[#F97316] group-hover:translate-x-0.5 transition"
                        >
                          Read →
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )}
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
