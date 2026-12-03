import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/agencyData';
import { SECTION_REVEAL } from '../data/motionVariants';

/**
 * Renders either a calibrated studio portrait photo or an intentional
 * architectural placeholder canvas for ready-to-fill team slots.
 */
function PortraitVisual({
  member,
  indexLabel,
  className = '',
  imgClassName = '',
}) {
  const [failedSrc, setFailedSrc] = useState(null);
  const showPhoto = Boolean(member.image) && failedSrc !== member.image;

  if (showPhoto) {
    return (
      <img
        key={member.image}
        src={member.image}
        alt={`${member.name} — ${member.role}`}
        loading="lazy"
        decoding="async"
        width="400"
        height="450"
        onError={() => setFailedSrc(member.image)}
        style={{ objectPosition: member.objectPosition || '50% 18%' }}
        className={`h-full w-full object-cover ${imgClassName} ${className}`}
      />
    );
  }

  return (
    <div
      className={`relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#0B1F33] via-[#112B44] to-[#173B57] text-white ${className}`}
    >
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-28 w-28 rounded-full bg-[#F97316]/25 blur-2xl"
      />

      {/* Clean studio silhouette emblem */}
      <div className="relative z-10 flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] backdrop-blur-xs">
        <span
          aria-hidden="true"
          className="absolute inset-1 rounded-full border border-dashed border-[#F97316]/55"
        />
        <svg
          className="h-9 w-9 sm:h-11 sm:w-11 text-white/80"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
          <circle cx="12" cy="7" r="4" />
        </svg>
      </div>

      <div className="relative z-10 mt-3.5 text-center px-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F97316]/40 bg-[#F97316]/15 px-2.5 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#FDBA74]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F97316]" />
          <span>Slot {indexLabel} Ready</span>
        </span>
      </div>
    </div>
  );
}

/**
 * Symmetrical 4x2 Studio Grid Portrait Card
 */
function StudioGridCard({ member, index, reducedMotion }) {
  const indexLabel = String(index + 1).padStart(2, '0');
  const skills = (member.skills || []).slice(0, 2);

  return (
    <motion.article
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.4,
        delay: reducedMotion ? 0 : Math.min(index * 0.045, 0.32),
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={reducedMotion ? undefined : { y: -5 }}
      className="group relative flex h-full flex-col rounded-[22px] border border-[#0B1F33]/10 dark:border-white/12 bg-white dark:bg-[#0D2136] p-2 sm:p-2.5 shadow-[0_14px_34px_-18px_rgba(11,31,51,0.12)] dark:shadow-[0_18px_38px_-18px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#F97316]/55 hover:shadow-[0_22px_46px_-18px_rgba(11,31,51,0.18)]"
    >
      {/* Portrait Container */}
      <div className="relative aspect-[4/4.5] w-full overflow-hidden rounded-[16px] bg-[#EFE8DA] dark:bg-[#081523]">
        <PortraitVisual
          member={member}
          indexLabel={indexLabel}
          imgClassName="transition-transform duration-600 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
        />

        {/* Subtle Silk Sweep on Hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
        />

        {/* Corner Viewfinder Brackets on Hover */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 opacity-0 scale-95 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100"
        >
          <span className="absolute top-0 left-0 h-3 w-3 rounded-tl border-t-2 border-l-2 border-[#F97316]" />
          <span className="absolute top-0 right-0 h-3 w-3 rounded-tr border-t-2 border-r-2 border-[#F97316]" />
          <span className="absolute bottom-0 left-0 h-3 w-3 rounded-bl border-b-2 border-l-2 border-[#F97316]" />
          <span className="absolute bottom-0 right-0 h-3 w-3 rounded-br border-b-2 border-r-2 border-[#F97316]" />
        </div>

        {/* Top-Right Studio Index Badge */}
        <span className="pointer-events-none absolute top-2.5 right-2.5 rounded-full border border-[#0B1F33]/10 bg-white/85 px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#0B1F33] backdrop-blur-md transition-colors duration-300 group-hover:border-transparent group-hover:bg-[#F97316] group-hover:text-white">
          {indexLabel}
        </span>

        {/* Slide-Up Frosted Expertise Strip on Hover (Desktop) */}
        {skills.length > 0 && (
          <div className="pointer-events-none absolute inset-x-2 bottom-2 hidden sm:flex flex-wrap items-center gap-1 rounded-xl bg-[#0B1F33]/82 px-2.5 py-1.5 backdrop-blur-md translate-y-3 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            {skills.map((skill) => (
              <span
                key={skill}
                className="rounded-md bg-white/12 px-1.5 py-0.5 font-mono text-[9px] font-medium text-white/95 truncate"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Crisp Typography Footer */}
      <div className="flex flex-1 flex-col justify-between px-2 pt-3 pb-2">
        <div>
          <span className="mb-1 inline-block font-mono text-[9px] font-semibold uppercase tracking-[0.14em] text-[#F97316] truncate">
            {member.department || 'Core Studio'}
          </span>

          <h3 className="font-display text-[15px] sm:text-base font-bold tracking-tight text-[#0B1F33] dark:text-white leading-snug truncate transition-colors duration-200 group-hover:text-[#F97316]">
            {member.name}
          </h3>

          <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#173B57]/75 dark:text-slate-300 leading-snug truncate">
            {member.role}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

export default function TeamSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      aria-labelledby="team-section-heading"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#FAF7F2] to-[#F5F0E6] dark:from-[#06111D] dark:via-[#081523] dark:to-[#06111D] py-16 sm:py-22 lg:py-26 text-[#0B1F33] dark:text-slate-100 border-t border-[#173B57]/12 dark:border-white/10 transition-colors duration-300"
    >
      {/* Subtle Architectural Grid & Warm Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[620px] rounded-full bg-[#F97316]/[0.06] dark:bg-[#F97316]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 lg:pr-14">
        {/* Section Heading */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-2xl text-center space-y-2.5"
        >
          <h2
            id="team-section-heading"
            className="font-display text-[1.95rem] leading-[1.12] font-bold tracking-tight text-[#0B1F33] dark:text-white sm:text-4xl lg:text-[2.85rem]"
          >
            The Minds Behind{' '}
            <span className="text-[#F97316]">Grit Digital</span>
          </h2>

          <p className="text-sm sm:text-base text-[#173B57] dark:text-slate-300 leading-relaxed">
            Dedicated AI architects, automation engineers, full-stack developers, and delivery leaders building practical AI systems together.
          </p>
        </motion.div>

        {/* All 8 Studio Grid */}
        <div className="mt-8 sm:mt-10 grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6 items-stretch">
          {TEAM_MEMBERS.map((member, index) => (
            <StudioGridCard
              key={member.id || index}
              member={member}
              index={index}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
