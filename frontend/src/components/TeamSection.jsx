import { useState, useRef } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion';
import { TEAM_MEMBERS } from '../data/agencyData';
import { SECTION_REVEAL, STAGGER_CONTAINER, STAGGER_ITEM } from '../data/motionVariants';

/**
 * Per-photo optical framing calibration so all 5 portraits align on the exact
 * same studio eye-line and shoulder proportion without awkward cropping.
 */
const PHOTO_FRAMING = [
  { objectPosition: '50% 18%', restScale: 1.02, hoverScale: 1.09 }, // Muntazir
  { objectPosition: '50% 15%', restScale: 1.03, hoverScale: 1.1 },  // Mudasir
  { objectPosition: '50% 25%', restScale: 1.2, hoverScale: 1.28 },  // Rida
  { objectPosition: '50% 17%', restScale: 1.15, hoverScale: 1.23 }, // Inam
  { objectPosition: '50% 15%', restScale: 1.0, hoverScale: 1.07 },  // Sadia
];

function ModernPortraitCard({ member, index, reducedMotion }) {
  const cardRef = useRef(null);
  const [failedSrc, setFailedSrc] = useState(null);
  const [isHovered, setIsHovered] = useState(false);

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 260, damping: 24 });

  const framing = PHOTO_FRAMING[index] || PHOTO_FRAMING[0];
  const showPhoto = Boolean(member.image) && failedSrc !== member.image;
  const indexLabel = String(index + 1).padStart(2, '0');

  const handleMouseMove = (e) => {
    if (reducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const normX = (e.clientX - rect.left) / rect.width - 0.5;
    const normY = (e.clientY - rect.top) / rect.height - 0.5;
    rawRotateY.set(normX * 8);
    rawRotateX.set(-normY * 7);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.div
      variants={STAGGER_ITEM}
      style={{ perspective: 950 }}
      className="h-full"
    >
      <motion.article
        ref={cardRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        animate={reducedMotion ? undefined : { y: isHovered ? -8 : 0 }}
        style={
          reducedMotion
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
        }
        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
        className={`group relative flex h-full flex-col rounded-[26px] border bg-white p-2.5 transition-all duration-400 cursor-pointer ${
          isHovered
            ? 'border-[#F97316]/65 shadow-[0_28px_56px_-18px_rgba(249,115,22,0.24)]'
            : 'border-[#173B57]/12 shadow-[0_16px_40px_-20px_rgba(11,31,51,0.14)]'
        }`}
      >
        {/* Unobstructed Optically Calibrated Portrait Frame */}
        <div className="relative aspect-[4/4.65] w-full overflow-hidden rounded-[18px] bg-[#EFE8DA]">
          {showPhoto ? (
            <motion.img
              key={member.image}
              src={member.image}
              alt={`${member.name} — ${member.role}`}
              onError={() => setFailedSrc(member.image)}
              style={{ objectPosition: framing.objectPosition }}
              animate={{
                scale: isHovered && !reducedMotion ? framing.hoverScale : framing.restScale,
              }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full object-cover will-change-transform"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F7F3EA] to-[#E6DEC9]">
              <span className="font-display text-3xl font-extrabold text-[#0B1F33]/40">
                {member.initials}
              </span>
            </div>
          )}

          {/* Off-White Silk Lens Sheen Sweep on Hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-full"
          />

          {/* Precision Viewfinder Corner Focus Brackets (Snap In On Hover) */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-3 transition-all duration-300 ${
              isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}
          >
            <span className="absolute top-0 left-0 h-3.5 w-3.5 rounded-tl-md border-t-2 border-l-2 border-[#F97316]" />
            <span className="absolute top-0 right-0 h-3.5 w-3.5 rounded-tr-md border-t-2 border-r-2 border-[#F97316]" />
            <span className="absolute bottom-0 left-0 h-3.5 w-3.5 rounded-bl-md border-b-2 border-l-2 border-[#F97316]" />
            <span className="absolute bottom-0 right-0 h-3.5 w-3.5 rounded-br-md border-b-2 border-r-2 border-[#F97316]" />
          </div>

          {/* Minimal Frosted Index Pill */}
          <span
            className={`pointer-events-none absolute top-3 right-3 rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-wider backdrop-blur-md transition-all duration-300 ${
              isHovered
                ? 'bg-[#F97316] text-white shadow-sm shadow-[#F97316]/35'
                : 'bg-white/80 text-[#0B1F33]/80 border border-white/60'
            }`}
          >
            {indexLabel}
          </span>
        </div>

        {/* Clean Editorial Typography Directly Below Photo (ONLY Name & Role) */}
        <div className="flex flex-1 flex-col justify-between px-2.5 pt-4 pb-3">
          <div>
            <div className="mb-2.5 flex items-center gap-2">
              <span
                className={`h-[2.5px] rounded-full bg-[#F97316] transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isHovered ? 'w-11' : 'w-6'
                }`}
              />
              <span
                className={`h-1 w-1 rounded-full transition-colors duration-300 ${
                  isHovered ? 'bg-[#F97316]' : 'bg-[#173B57]/20'
                }`}
              />
            </div>

            <h3
              className={`font-display text-[17px] xl:text-[18px] font-extrabold tracking-tight leading-snug transition-colors duration-300 ${
                isHovered ? 'text-[#F97316]' : 'text-[#0B1F33]'
              }`}
            >
              {member.name}
            </h3>

            <p className="mt-1 font-mono text-[10.5px] font-bold uppercase tracking-[0.1em] text-[#173B57]/80 leading-snug">
              {member.role}
            </p>
          </div>
        </div>
      </motion.article>
    </motion.div>
  );
}

export default function TeamSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="team"
      className="relative scroll-mt-16 overflow-hidden bg-gradient-to-b from-[#FFFFFF] via-[#F8F5EE] to-[#F1EAE0] py-16 sm:py-24 lg:py-28 text-[#0B1F33] border-t border-[#173B57]/12"
    >
      {/* Subtle Architectural Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-light-grid opacity-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-72 w-[620px] rounded-full bg-[#F97316]/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 lg:pr-14 xl:pr-12">
        {/* Clean Editorial Header */}
        <motion.div
          {...SECTION_REVEAL}
          className="mx-auto max-w-3xl text-center space-y-3.5"
        >
          <div className="inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-[#F97316]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#F97316] animate-pulse" />
            <span>MEET THE TEAM</span>
          </div>
          <h2 className="font-display text-[1.95rem] leading-[1.14] font-extrabold text-[#0B1F33] sm:text-4xl lg:text-5xl">
            The Minds Behind{' '}
            <span className="text-[#F97316]">Grit Digital</span>
          </h2>
          <p className="text-sm sm:text-base lg:text-lg text-[#173B57] leading-relaxed">
            Dedicated AI architects, full-stack engineers, designers, and growth leaders.
          </p>
        </motion.div>

        {/* 5-Column Balanced Modern Portrait Grid (Zero Squishing, Aligned Eye-Lines) */}
        <motion.div
          variants={STAGGER_CONTAINER}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.12 }}
          className="mt-12 xl:mt-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5 xl:gap-6 items-stretch"
        >
          {TEAM_MEMBERS.map((member, index) => (
            <ModernPortraitCard
              key={member.name}
              member={member}
              index={index}
              reducedMotion={Boolean(reducedMotion)}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
