import { motion } from 'framer-motion';

/**
 * 01: PrimeVista Developments — Compact 24/7 RAG AI Sales & Booking UI
 */
function RealEstateChatbotPreview() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#0F2742]/95 shadow-xl text-left">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0B1F33]/85 px-3 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-[#F97316] to-[#EA580C] font-display text-[9px] font-extrabold text-white">
            AI
          </span>
          <span className="truncate font-display text-[11px] font-bold text-white">
            PrimeVista Concierge
          </span>
        </div>
        <span className="inline-flex items-center gap-1 font-mono text-[8.5px] font-bold text-emerald-400 shrink-0">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          24/7 Live
        </span>
      </div>

      {/* Compact Chat Thread */}
      <div className="p-3 space-y-2">
        <div className="max-w-[88%] rounded-xl rounded-tl-sm border border-white/10 bg-white/[0.07] px-2.5 py-1.5 text-[10px] text-[#E2E8F0] leading-snug">
          3BR waterfront villa under $1.2M available?
        </div>

        <div className="ml-auto max-w-[90%] rounded-xl rounded-tr-sm border border-[#F97316]/35 bg-[#F97316]/16 px-2.5 py-1.5 text-[10px] text-[#FAF7F2] leading-snug">
          2 Marina Villas matched. Tour booked <strong className="text-[#FB923C]">Thu 4 PM</strong>.
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-emerald-400/25 bg-emerald-500/10 px-2.5 py-1.5">
          <span className="font-mono text-[9px] font-bold text-emerald-300 truncate">
            ✓ Visit Confirmed · CRM Synced
          </span>
          <span className="font-mono text-[8.5px] font-bold text-[#FAF7F2] shrink-0">
            &lt; 2s
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * 02: Finlytics Cloud AI — Compact SaaS Analytics & Ops Dashboard UI
 */
function FinlyticsDashboardPreview() {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#0F2742]/95 shadow-xl text-left">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0B1F33]/85 px-3 py-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span className="h-2 w-2 rounded-full bg-[#F97316]" />
          <span className="truncate font-display text-[11px] font-bold text-white">
            Finlytics Cloud AI
          </span>
        </div>
        <span className="font-mono text-[8.5px] font-bold text-[#FB923C] shrink-0">
          Auto Ops
        </span>
      </div>

      {/* Compact Metrics + Spline */}
      <div className="p-3 space-y-2.5">
        <div className="grid grid-cols-3 gap-1.5 text-center">
          <div className="rounded-lg border border-[#F97316]/35 bg-[#F97316]/12 py-1.5 px-1">
            <span className="block font-display text-[11px] font-extrabold text-white">
              40h/wk
            </span>
            <span className="block font-mono text-[7.5px] uppercase text-[#FB923C]">
              Saved
            </span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.05] py-1.5 px-1">
            <span className="block font-display text-[11px] font-extrabold text-[#FAF7F2]">
              100%
            </span>
            <span className="block font-mono text-[7.5px] uppercase text-[#94A3B8]">
              Invoiced
            </span>
          </div>
          <div className="rounded-lg border border-white/10 bg-white/[0.05] py-1.5 px-1">
            <span className="block font-display text-[11px] font-extrabold text-emerald-400">
              AI Live
            </span>
            <span className="block font-mono text-[7.5px] uppercase text-[#94A3B8]">
              Reports
            </span>
          </div>
        </div>

        {/* Sleek Animated Curve */}
        <div className="rounded-lg border border-white/10 bg-[#0B1F33]/75 px-2.5 py-2">
          <svg viewBox="0 0 240 54" className="w-full h-[46px]" aria-hidden="true">
            <defs>
              <linearGradient id="finCompactGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#F97316" stopOpacity="0.38" />
                <stop offset="100%" stopColor="#F97316" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M4 46 C46 42, 86 34, 124 26 C162 18, 196 14, 234 6 L234 52 L4 52 Z"
              fill="url(#finCompactGrad)"
            />
            <motion.path
              d="M4 46 C46 42, 86 34, 124 26 C162 18, 196 14, 234 6"
              fill="none"
              stroke="#F97316"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            />
            <circle cx="234" cy="6" r="3.5" fill="#FAF7F2" stroke="#F97316" strokeWidth="2" />
          </svg>
        </div>
      </div>
    </div>
  );
}

/**
 * 03: NovaGrid Enterprise Systems — Compact Lighthouse & Organic Growth UI
 */
function NovaGridSeoPreview() {
  const scores = [
    { label: 'Perf', value: 99, color: '#F97316' },
    { label: 'SEO', value: 100, color: '#34D399' },
    { label: 'Best', value: 98, color: '#34D399' },
    { label: 'A11y', value: 100, color: '#34D399' },
  ];

  const radius = 16;
  const circumference = 2 * Math.PI * radius;

  return (
    <div className="relative overflow-hidden rounded-xl border border-white/12 bg-[#0F2742]/95 shadow-xl text-left">
      {/* Compact Header */}
      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-[#0B1F33]/85 px-3 py-2">
        <span className="truncate font-mono text-[10px] font-bold text-white">
          novagrid.io · Lighthouse
        </span>
        <span className="font-mono text-[8.5px] font-bold text-emerald-400 shrink-0">
          ✓ Schema OK
        </span>
      </div>

      {/* 4 Crisp Lighthouse Score Rings + Compact Traffic Bar */}
      <div className="p-3 space-y-2.5">
        <div className="grid grid-cols-4 gap-1.5">
          {scores.map((item, idx) => {
            const offset = circumference - (item.value / 100) * circumference;
            return (
              <div
                key={item.label}
                className="flex flex-col items-center rounded-lg border border-white/10 bg-[#0B1F33]/70 py-1.5"
              >
                <div className="relative flex h-9 w-9 items-center justify-center">
                  <svg viewBox="0 0 40 40" className="h-full w-full -rotate-90" aria-hidden="true">
                    <circle
                      cx="20"
                      cy="20"
                      r={radius}
                      fill="none"
                      stroke="rgba(255,255,255,0.1)"
                      strokeWidth="3"
                    />
                    <motion.circle
                      cx="20"
                      cy="20"
                      r={radius}
                      fill="none"
                      stroke={item.color}
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeDasharray={circumference}
                      initial={{ strokeDashoffset: circumference }}
                      whileInView={{ strokeDashoffset: offset }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.85, delay: idx * 0.08 }}
                    />
                  </svg>
                  <span className="absolute font-display text-[10px] font-extrabold text-white">
                    {item.value}
                  </span>
                </div>
                <span className="mt-1 font-mono text-[7.5px] font-bold uppercase text-[#94A3B8]">
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-[#0B1F33]/75 px-2.5 py-2">
          <div>
            <span className="font-display text-xs font-extrabold text-[#F97316]">
              3.2x Organic
            </span>
            <span className="ml-1.5 font-mono text-[9px] text-[#CBD5E1]">
              · 2x Demos
            </span>
          </div>
          <div className="flex items-end gap-1 h-5" aria-hidden="true">
            {[35, 52, 72, 100].map((h, i) => (
              <span
                key={h}
                style={{ height: `${h}%` }}
                className={`w-1.5 rounded-t-xs ${
                  i === 3 ? 'bg-[#F97316]' : 'bg-white/25'
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function PortfolioCardVisual({ projectId }) {
  if (
    projectId === 'real-estate-ai-assistant' ||
    projectId === 'real-estate-lead-gen'
  ) {
    return <RealEstateChatbotPreview />;
  }

  if (
    projectId === 'ai-saas-analytics-crm' ||
    projectId === 'saas-landing-page'
  ) {
    return <FinlyticsDashboardPreview />;
  }

  return <NovaGridSeoPreview />;
}
