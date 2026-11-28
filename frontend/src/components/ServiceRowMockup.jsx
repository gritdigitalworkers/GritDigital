export default function ServiceRowMockup({ serviceId }) {
  switch (serviceId) {
    case 'website-development':
      return (
        <div className="flex h-[124px] overflow-hidden rounded-lg border border-[#173B57]/15 bg-white select-none" aria-hidden="true">
          {/* Deep Navy Mini Sidebar */}
          <div className="flex w-10 shrink-0 flex-col gap-2 bg-[#0B1F33] p-2">
            <div className="flex gap-1">
              <span className="h-1.5 w-1.5 rounded-full bg-[#173B57]" />
              <span className="h-1.5 w-1.5 rounded-full bg-[#F26A21]" />
            </div>
            <div className="mt-2 space-y-1.5">
              <div className="h-1.5 w-full rounded-full bg-[#F26A21]" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#173B57]" />
              <div className="h-1.5 w-3/5 rounded-full bg-[#173B57]/70" />
              <div className="h-1.5 w-4/5 rounded-full bg-[#173B57]/50" />
            </div>
          </div>
          {/* Right Dashboard Area */}
          <div className="flex flex-1 flex-col justify-between p-2.5">
            <div className="grid grid-cols-3 gap-1.5">
              <div className="rounded bg-[#F5F0E6] p-1.5 border border-[#173B57]/10">
                <div className="h-1 w-5 rounded bg-[#173B57]/30" />
                <div className="mt-1 h-1.5 w-7 rounded bg-[#0B1F33]" />
              </div>
              <div className="rounded bg-[#F5F0E6] p-1.5 border border-[#173B57]/10">
                <div className="h-1 w-5 rounded bg-[#173B57]/30" />
                <div className="mt-1 h-1.5 w-6 rounded bg-[#F26A21]" />
              </div>
              <div className="rounded bg-[#F26A21]/10 p-1.5 border border-[#F26A21]/20">
                <div className="h-1 w-5 rounded bg-[#F26A21]/40" />
                <div className="mt-1 h-1.5 w-7 rounded bg-[#F26A21]" />
              </div>
            </div>
            {/* Line Chart */}
            <svg className="h-8 w-full" viewBox="0 0 120 32" fill="none">
              <path
                d="M 2 26 L 26 20 L 48 23 L 76 11 L 98 14 L 118 4"
                stroke="#F26A21"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="118" cy="4" r="2.5" fill="#F26A21" />
            </svg>
            {/* Bottom Bars */}
            <div className="flex h-6 items-end gap-1">
              {[35, 55, 42, 70, 58, 86, 65, 95, 78].map((h, i) => (
                <span
                  key={i}
                  style={{ height: `${h}%` }}
                  className={`flex-1 rounded-t-[2px] ${i >= 6 ? 'bg-[#F26A21]' : 'bg-[#173B57]/25'}`}
                />
              ))}
            </div>
          </div>
        </div>
      );

    case 'ai-marketing-automation':
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-3 select-none" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-[#173B57]/10 pb-1.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-[#F26A21]" />
              <span className="font-mono text-[9px] font-semibold text-[#0B1F33]">AI AGENT · 24/7</span>
            </div>
            <span className="rounded bg-[#F26A21]/10 px-1.5 py-0.5 font-mono text-[8px] font-semibold text-[#F26A21]">
              AUTO
            </span>
          </div>
          <div className="space-y-1.5">
            <div className="w-[78%] rounded-lg rounded-tl-xs bg-[#F5F0E6] px-2.5 py-1.5 text-[9.5px] font-medium text-[#173B57]">
              Qualify new leads automatically?
            </div>
            <div className="ml-auto w-[82%] rounded-lg rounded-tr-xs bg-[#F26A21] px-2.5 py-1.5 text-[9.5px] font-medium text-white">
              Done · Call booked &amp; CRM synced
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1 rounded-full bg-[#F26A21]/10 px-2 py-1">
              <span className="h-1 w-1 rounded-full bg-[#F26A21]" />
              <span className="h-1 w-1 rounded-full bg-[#F26A21]/60" />
              <span className="h-1 w-1 rounded-full bg-[#F26A21]/35" />
            </div>
            <span className="font-mono text-[8.5px] text-[#173B57]/60">&lt; 1.2s response</span>
          </div>
        </div>
      );

    case 'social-media-marketing':
      return (
        <div className="flex h-[124px] items-center justify-center gap-2.5 rounded-lg border border-[#173B57]/15 bg-[#F5F0E6]/50 p-2.5 select-none" aria-hidden="true">
          {/* Dual Phone Wireframe */}
          <div className="flex h-full w-[76px] flex-col justify-between rounded-xl border-2 border-[#0B1F33] bg-white p-1.5">
            <div className="mx-auto h-1 w-6 rounded-full bg-[#173B57]/20" />
            <div className="space-y-1.5">
              <div className="flex items-center gap-1">
                <span className="h-3 w-3 rounded-full bg-[#F26A21]/20" />
                <div className="h-1.5 flex-1 rounded bg-[#173B57]/20" />
              </div>
              <div className="h-8 rounded-md bg-gradient-to-br from-[#F5F0E6] to-[#F26A21]/10 border border-[#173B57]/10" />
              <div className="flex gap-1">
                <span className="h-1.5 w-6 rounded bg-[#F26A21]" />
                <span className="h-1.5 w-4 rounded bg-[#173B57]/20" />
              </div>
            </div>
            <div className="mx-auto h-1 w-5 rounded-full bg-[#173B57]/30" />
          </div>

          <div className="flex h-full w-[76px] flex-col justify-between rounded-xl border-2 border-[#0B1F33] bg-white p-1.5">
            <div className="mx-auto h-1 w-6 rounded-full bg-[#173B57]/20" />
            <svg className="h-10 w-full" viewBox="0 0 60 36" fill="none">
              <path
                d="M 6 30 C 18 26, 24 12, 52 8"
                stroke="#F26A21"
                strokeWidth="1.8"
                strokeDasharray="3 2.5"
                strokeLinecap="round"
              />
              <circle cx="52" cy="8" r="3" fill="#F26A21" />
              <circle cx="6" cy="30" r="2.2" fill="#0B1F33" />
            </svg>
            <div className="space-y-1">
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#F26A21]" />
                <div className="h-1.5 flex-1 rounded bg-[#173B57]/20" />
              </div>
              <div className="flex items-center gap-1">
                <span className="h-2 w-2 rounded-full bg-[#173B57]/30" />
                <div className="h-1.5 w-3/4 rounded bg-[#173B57]/20" />
              </div>
            </div>
          </div>
        </div>
      );

    case 'meta-google-ads':
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-3 select-none" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-[#173B57]/10 pb-1.5">
            <span className="font-mono text-[9px] font-semibold text-[#173B57]">META · GOOGLE</span>
            <span className="font-mono text-[10px] font-bold text-[#F26A21]">4.8x ROAS</span>
          </div>
          <div className="space-y-2">
            {[
              { label: 'REACH', val: '148k', w: '100%', cls: 'bg-[#173B57]/30' },
              { label: 'LEADS', val: '3.4k', w: '72%', cls: 'bg-[#173B57]' },
              { label: 'SALES', val: '$84k', w: '50%', cls: 'bg-[#F26A21]' },
            ].map((row) => (
              <div key={row.label} className="space-y-0.5">
                <div className="flex justify-between font-mono text-[8px]">
                  <span className="text-[#173B57]/60">{row.label}</span>
                  <span className="font-semibold text-[#0B1F33]">{row.val}</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#F5F0E6]">
                  <div style={{ width: row.w }} className={`h-full rounded-full ${row.cls}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'branding-graphic-design':
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-3 select-none" aria-hidden="true">
          <div className="flex items-center justify-between">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F33] font-display text-sm font-extrabold text-[#F26A21]">
              GD
            </div>
            <div className="flex gap-1.5">
              <span className="h-7 w-7 rounded-lg bg-[#F26A21]" />
              <span className="h-7 w-7 rounded-lg bg-[#0B1F33]" />
              <span className="h-7 w-7 rounded-lg border border-[#173B57]/20 bg-[#F5F0E6]" />
            </div>
          </div>
          <div className="space-y-1.5 border-t border-[#173B57]/10 pt-2">
            <div className="flex items-center justify-between font-mono text-[8.5px] text-[#173B57]">
              <span>IDENTITY SYSTEM</span>
              <span className="font-semibold text-[#F26A21]">Aa Bb</span>
            </div>
            <div className="grid grid-cols-3 gap-1.5">
              <div className="h-4 rounded bg-[#F5F0E6]" />
              <div className="h-4 rounded bg-[#F26A21]/15 border border-[#F26A21]/30" />
              <div className="h-4 rounded bg-[#173B57]/20" />
            </div>
          </div>
        </div>
      );

    case 'crm-whatsapp-automation':
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-2.5 select-none" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-[#173B57]/10 pb-1.5">
            <span className="font-mono text-[9px] font-semibold text-[#0B1F33]">CRM PIPELINE</span>
            <span className="font-mono text-[8.5px] font-semibold text-[#F26A21]">SYNCED</span>
          </div>
          <div className="grid flex-1 grid-cols-3 gap-1.5 pt-2">
            {[
              { col: 'IN', active: false },
              { col: 'QUAL', active: false },
              { col: 'WON', active: true },
            ].map((stage) => (
              <div
                key={stage.col}
                className="flex flex-col rounded-md border border-[#173B57]/10 bg-[#F5F0E6] p-1.5"
              >
                <span className="font-mono text-[7.5px] font-semibold text-[#173B57]">{stage.col}</span>
                <div
                  className={`mt-1.5 rounded p-1.5 ${
                    stage.active ? 'bg-[#F26A21]' : 'bg-white border border-[#173B57]/15'
                  }`}
                >
                  <div className={`h-1 w-4/5 rounded ${stage.active ? 'bg-white/90' : 'bg-[#173B57]/30'}`} />
                  <div className={`mt-1 h-1 w-1/2 rounded ${stage.active ? 'bg-white/50' : 'bg-[#173B57]/20'}`} />
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'video-editing-reels':
      return (
        <div className="flex h-[124px] items-stretch gap-2.5 rounded-lg border border-[#173B57]/15 bg-white p-2.5 select-none" aria-hidden="true">
          <div className="flex w-14 shrink-0 flex-col justify-between rounded-lg bg-[#0B1F33] p-2">
            <span className="font-mono text-[7px] text-[#F5F0E6]">REEL</span>
            <div className="mx-auto flex h-6 w-6 items-center justify-center rounded-full bg-[#F26A21] text-white">
              <svg className="ml-0.5 h-2.5 w-2.5" viewBox="0 0 12 12" fill="currentColor">
                <path d="M3 2.2v7.6L9.8 6 3 2.2z" />
              </svg>
            </div>
            <div className="h-1 w-full rounded-full bg-white/20">
              <div className="h-full w-2/3 rounded-full bg-[#F26A21]" />
            </div>
          </div>
          <div className="flex flex-1 flex-col justify-between py-0.5">
            <div className="flex items-center justify-between border-b border-[#173B57]/10 pb-1">
              <span className="font-mono text-[8.5px] text-[#173B57]">RETENTION</span>
              <span className="font-mono text-[10px] font-bold text-[#F26A21]">78%</span>
            </div>
            <div className="space-y-1.5">
              {['88%', '70%', '94%'].map((w, idx) => (
                <div key={idx} className="h-2 w-full rounded-full bg-[#F5F0E6]">
                  <div
                    style={{ width: w }}
                    className={`h-full rounded-full ${idx === 2 ? 'bg-[#F26A21]' : 'bg-[#173B57]/40'}`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    case 'seo-content-marketing':
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-3 select-none" aria-hidden="true">
          <div className="flex items-center justify-between rounded-md border border-[#173B57]/15 bg-[#F5F0E6] px-2 py-1">
            <span className="font-mono text-[8.5px] text-[#173B57]">grit digital agency</span>
            <span className="font-mono text-[9px] font-bold text-[#F26A21]">#1</span>
          </div>
          <svg className="h-12 w-full" viewBox="0 0 150 48" fill="none">
            <line x1="0" y1="14" x2="150" y2="14" stroke="#173B57" strokeOpacity="0.15" strokeWidth="1" />
            <line x1="0" y1="30" x2="150" y2="30" stroke="#173B57" strokeOpacity="0.15" strokeWidth="1" />
            <path
              d="M 4 42 C 34 40, 56 32, 86 24 C 110 18, 126 14, 144 6"
              stroke="#F26A21"
              strokeWidth="2.2"
              strokeLinecap="round"
            />
            <circle cx="144" cy="6" r="3.5" fill="#F26A21" />
          </svg>
          <div className="flex justify-between font-mono text-[8px] text-[#173B57]">
            <span>ORGANIC TRAFFIC</span>
            <span className="font-semibold text-[#F26A21]">+218%</span>
          </div>
        </div>
      );

    default:
      return (
        <div className="flex h-[124px] flex-col justify-between rounded-lg border border-[#173B57]/15 bg-white p-3 select-none" aria-hidden="true">
          <div className="flex items-center justify-between border-b border-[#173B57]/10 pb-1.5">
            <span className="font-mono text-[9px] font-semibold text-[#173B57]">GROWTH ROADMAP</span>
            <span className="font-mono text-[10px] font-bold text-[#F26A21]">+3.8x</span>
          </div>
          <div className="flex h-14 items-end gap-2 pt-2">
            {[
              { q: 'Q1', h: '34%', active: false },
              { q: 'Q2', h: '54%', active: false },
              { q: 'Q3', h: '76%', active: false },
              { q: 'Q4', h: '100%', active: true },
            ].map((bar) => (
              <div key={bar.q} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <div
                  style={{ height: bar.h }}
                  className={`w-full rounded-t-sm ${bar.active ? 'bg-[#F26A21]' : 'bg-[#173B57]/25'}`}
                />
                <span className="font-mono text-[7.5px] text-[#173B57]">{bar.q}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}
