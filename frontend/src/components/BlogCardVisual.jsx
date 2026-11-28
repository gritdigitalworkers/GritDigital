export function BlogCardVisual({ slug, compact = false }) {

  const heightClass = compact ? 'h-[126px]' : 'h-[175px] sm:h-[210px]';

  switch (slug) {
    case 'ai-automation-24-7-lead-conversion':
      return (
        <div
          className={`flex ${heightClass} flex-col justify-between rounded-lg bg-white p-3.5 shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F26A21]" />
              <span className="font-mono text-[9px] font-bold text-[#0B1F33]">
                AI LEAD PIPELINE
              </span>
            </div>
            <span className="rounded bg-[#F5F0E6] px-2 py-0.5 font-mono text-[8px] font-bold text-[#F26A21]">
              &lt; 15s REPLY
            </span>
          </div>

          <div className="space-y-2 my-auto py-1">
            <div className="w-[78%] rounded-lg rounded-tl-xs bg-[#F5F0E6] px-2.5 py-1.5 text-[9.5px] font-semibold text-[#173B57]">
              Hi! Interested in scaling our e-commerce ads.
            </div>
            <div className="ml-auto w-[84%] rounded-lg rounded-tr-xs bg-[#0B1F33] px-2.5 py-1.5 text-[9.5px] font-semibold text-white">
              Booked your strategy call — Thu 2:00 PM synced!
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[8px] font-semibold text-[#173B57]">
            <span>WhatsApp + CRM Sync</span>
            <span className="text-[#F26A21]">24/7 Active</span>
          </div>
        </div>
      );

    case 'high-converting-ecommerce-ux-playbook':
      return (
        <div
          className={`flex ${heightClass} overflow-hidden rounded-lg bg-white shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex w-11 shrink-0 flex-col justify-between bg-[#173B57] p-2.5">
            <div className="space-y-1.5">
              <span className="block h-2 w-2 rounded-full bg-[#F26A21]" />
              <span className="block h-1 w-full rounded bg-white/80" />
              <span className="block h-1 w-3/4 rounded bg-white/40" />
              <span className="block h-1 w-4/5 rounded bg-white/40" />
            </div>
            <span className="font-mono text-[7px] font-bold text-[#F5F0E6]/80">UX</span>
          </div>
          <div className="flex flex-1 flex-col justify-between p-3">
            <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-1.5">
              <span className="font-mono text-[8.5px] font-bold text-[#0B1F33]">
                CHECKOUT VELOCITY
              </span>
              <span className="font-mono text-[8.5px] font-bold text-[#F26A21]">0.8s LCP</span>
            </div>
            <div className="grid grid-cols-2 gap-2 my-auto py-1">
              <div className="rounded-md border border-[#173B57]/12 bg-[#F5F0E6] p-2">
                <span className="block font-mono text-[7px] text-[#173B57]">DROP-OFF</span>
                <span className="font-display text-sm font-extrabold text-[#0B1F33]">-45%</span>
              </div>
              <div className="rounded-md bg-[#0B1F33] p-2 text-white">
                <span className="block font-mono text-[7px] text-[#F5F0E6]/70">CONVERSION</span>
                <span className="font-display text-sm font-extrabold text-[#F26A21]">4.7%</span>
              </div>
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#F5F0E6]">
              <div className="h-full w-4/5 rounded-full bg-[#F26A21]" />
            </div>
          </div>
        </div>
      );

    case 'scaling-meta-google-ads-2026-roas':
      return (
        <div
          className={`flex ${heightClass} flex-col justify-between rounded-lg bg-white p-3.5 shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-1.5">
            <span className="font-mono text-[8.5px] font-bold text-[#0B1F33]">
              PAID MEDIA ROAS
            </span>
            <span className="font-mono text-[9px] font-bold text-[#F26A21]">4.8x SCALE</span>
          </div>

          <svg className="h-14 w-full my-auto" viewBox="0 0 180 50" fill="none">
            <line x1="0" y1="12" x2="180" y2="12" stroke="#173B57" strokeOpacity="0.12" strokeWidth="1" />
            <line x1="0" y1="28" x2="180" y2="28" stroke="#173B57" strokeOpacity="0.12" strokeWidth="1" />
            <line x1="0" y1="44" x2="180" y2="44" stroke="#173B57" strokeOpacity="0.12" strokeWidth="1" />
            <path
              d="M 6 42 C 38 38, 62 29, 96 22 C 126 16, 148 11, 174 6"
              stroke="#0B1F33"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="96" cy="22" r="3" fill="#173B57" />
            <circle cx="174" cy="6" r="4" fill="#F26A21" />
          </svg>

          <div className="flex items-center justify-between font-mono text-[8px] text-[#173B57]">
            <span>Meta + Google CAPI</span>
            <span className="font-bold text-[#0B1F33]">$50K+/mo Ready</span>
          </div>
        </div>
      );

    case 'short-form-reels-retention-framework':
      return (
        <div
          className={`flex ${heightClass} items-stretch gap-2.5 rounded-lg bg-white p-3 shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex w-16 shrink-0 flex-col justify-between rounded-lg bg-[#0B1F33] p-2 text-white">
            <span className="font-mono text-[7px] text-[#F5F0E6]/75">HOOK 3s</span>
            <div className="mx-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#F26A21] text-white">
              <svg className="ml-0.5 h-3 w-3" viewBox="0 0 12 12" fill="currentColor">
                <path d="M3 2.2v7.6L9.8 6 3 2.2z" />
              </svg>
            </div>
            <span className="font-mono text-[7.5px] font-bold text-center">68% WT</span>
          </div>
          <div className="flex flex-1 flex-col justify-between py-0.5">
            <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-1">
              <span className="font-mono text-[8.5px] font-bold text-[#0B1F33]">
                RETENTION CURVE
              </span>
              <span className="font-mono text-[9px] font-bold text-[#F26A21]">+340%</span>
            </div>
            <div className="flex h-12 items-end gap-1.5 my-auto pt-1">
              {[38, 52, 48, 66, 78, 88, 100].map((h, i) => (
                <div
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-[2px] ${i === 6 ? 'bg-[#F26A21]' : i >= 4 ? 'bg-[#0B1F33]' : 'bg-[#173B57]/30'
                    }`}
                />
              ))}
            </div>
            <div className="flex items-center justify-between font-mono text-[8px] text-[#173B57]">
              <span>IG + TikTok Studio</span>
              <span className="font-bold text-[#0B1F33]">Direct DM CTA</span>
            </div>
          </div>
        </div>
      );

    case 'b2b-saas-landing-page-architecture':
      return (
        <div
          className={`flex ${heightClass} flex-col justify-between rounded-lg bg-white p-3.5 shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-1.5">
            <span className="font-mono text-[8.5px] font-bold text-[#0B1F33]">
              SAAS CONVERSION UX
            </span>
            <span className="font-mono text-[8.5px] font-bold text-[#F26A21]">5.6% DEMO</span>
          </div>

          <div className="grid grid-cols-3 gap-2 my-auto py-1">
            <div className="rounded-md border border-[#173B57]/12 bg-[#F5F0E6] p-2">
              <span className="block font-mono text-[7px] text-[#173B57]">BOUNCE</span>
              <span className="font-display text-xs font-extrabold text-[#0B1F33]">-38%</span>
            </div>
            <div className="rounded-md bg-[#0B1F33] p-2 text-white">
              <span className="block font-mono text-[7px] text-[#F5F0E6]/75">DEMOS</span>
              <span className="font-display text-xs font-extrabold text-[#F26A21]">2.4x</span>
            </div>
            <div className="rounded-md border border-[#173B57]/12 bg-[#F5F0E6] p-2">
              <span className="block font-mono text-[7px] text-[#173B57]">CPA</span>
              <span className="font-display text-xs font-extrabold text-[#0B1F33]">-42%</span>
            </div>
          </div>

          <div className="flex items-center justify-between font-mono text-[8px] text-[#173B57]">
            <span>5-Second Value Clarity</span>
            <span className="font-bold text-[#0B1F33]">Enterprise Trust</span>
          </div>
        </div>
      );

    case 'unified-agency-vs-freelancer-silos':
    default:
      return (
        <div
          className={`flex ${heightClass} flex-col justify-between rounded-lg bg-white p-3.5 shadow-md select-none`}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between border-b border-[#173B57]/12 pb-1.5">
            <span className="font-mono text-[8.5px] font-bold text-[#0B1F33]">
              UNIFIED GROWTH POD
            </span>
            <span className="font-mono text-[8.5px] font-bold text-[#F26A21]">2x VELOCITY</span>
          </div>

          <div className="grid grid-cols-2 gap-2 my-auto py-1">
            {[
              { label: 'Web & AI', active: true },
              { label: 'Paid Media', active: false },
              { label: 'Reels Studio', active: false },
              { label: 'CRO Sprints', active: true },
            ].map((pod) => (
              <div
                key={pod.label}
                className={`rounded-md px-2.5 py-1.5 font-mono text-[8px] font-bold flex items-center justify-between ${pod.active
                    ? 'bg-[#0B1F33] text-white'
                    : 'bg-[#F5F0E6] text-[#0B1F33] border border-[#173B57]/12'
                  }`}
              >
                <span>{pod.label}</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[#F26A21]" />
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between font-mono text-[8px] text-[#173B57]">
            <span>25+ In-House Specialists</span>
            <span className="font-bold text-[#0B1F33]">1 Shared KPI</span>
          </div>
        </div>
      );
  }
}
