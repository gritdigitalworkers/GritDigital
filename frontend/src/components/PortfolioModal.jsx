export default function PortfolioModal({
  selectedProject,
  onClose,
  onSelectServiceAndScroll,
}) {
  if (!selectedProject) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#0B1F33]/70 p-0 sm:p-4 backdrop-blur-md"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="portfolio-modal-title"
    >
      <div
        className="relative max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl sm:rounded-3xl bg-white dark:bg-[#0B1D30] p-5 sm:p-8 text-[#0B1F33] dark:text-slate-100 shadow-2xl border border-[#173B57]/15 dark:border-white/12"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#173B57]/15 dark:border-white/12 pb-4">
          <div className="min-w-0">
            <span className="inline-block rounded-full bg-orange-50 dark:bg-[#F97316]/15 border border-orange-200 dark:border-[#F97316]/35 px-3 py-1 text-[11px] sm:text-xs font-bold text-[#EA580C] dark:text-[#FDBA74]">
              {selectedProject.category} • {selectedProject.metric}
            </span>
            <h3
              id="portfolio-modal-title"
              className="font-display text-xl sm:text-2xl font-extrabold text-[#0B1F33] dark:text-white mt-2"
            >
              {selectedProject.title}
            </h3>
            <p className="text-xs font-semibold text-[#173B57] dark:text-slate-300">
              Client: {selectedProject.client}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 flex h-9 w-9 items-center justify-center rounded-xl bg-[#FAF7F2] dark:bg-white/10 border border-[#173B57]/15 dark:border-white/12 text-[#0B1F33] dark:text-white hover:bg-[#F5F0E6] dark:hover:bg-white/20 active:scale-95 transition cursor-pointer"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        <div className="mt-5 space-y-5 text-sm text-[#173B57] dark:text-slate-300">
          <p className="text-sm sm:text-base text-[#0B1F33] dark:text-slate-100 font-medium leading-relaxed">
            {selectedProject.summary}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
            <div className="rounded-2xl bg-[#FAF7F2] dark:bg-white/[0.05] p-4 border border-[#173B57]/15 dark:border-white/10">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#F97316]">
                The Challenge
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#173B57] dark:text-slate-300">
                {selectedProject.challenge}
              </p>
            </div>
            <div className="rounded-2xl bg-orange-50/60 dark:bg-[#F97316]/12 p-4 border border-orange-200 dark:border-[#F97316]/30">
              <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#EA580C] dark:text-[#FDBA74]">
                Our AI &amp; Digital Solution
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#0B1F33] dark:text-slate-100">
                {selectedProject.solution}
              </p>
            </div>
          </div>

          <div>
            <h4 className="font-display text-xs font-extrabold uppercase tracking-wider text-[#0B1F33] dark:text-white mb-2.5">
              Key Verified Results
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {(selectedProject.results || []).map((res) => (
                <div
                  key={res}
                  className="rounded-xl border border-orange-200 dark:border-[#F97316]/35 bg-orange-50/80 dark:bg-[#F97316]/12 px-3.5 py-2.5 text-xs font-bold text-[#EA580C] dark:text-[#FDBA74]"
                >
                  ✓ {res}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-[#173B57]/15 dark:border-white/12 flex flex-col-reverse sm:flex-row items-center justify-end gap-2.5 sm:gap-3">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto rounded-full border border-[#173B57]/20 dark:border-white/15 bg-white dark:bg-white/[0.06] px-5 py-3 sm:py-2.5 text-xs font-bold text-[#173B57] dark:text-slate-200 hover:bg-[#FAF7F2] dark:hover:bg-white/12 transition cursor-pointer"
          >
            Close Preview
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectServiceAndScroll(
                selectedProject.category === 'AI Chatbots'
                  ? 'Custom AI Chatbot & Agent'
                  : selectedProject.category === 'AI Web Apps'
                  ? 'AI-Powered Web App / SaaS'
                  : 'Technical & AI SEO',
                `I explored the "${selectedProject.title}" case study and would like to build a similar system for my business.`
              );
            }}
            className="w-full sm:w-auto rounded-full bg-[#F97316] hover:bg-[#EA580C] px-6 py-3 sm:py-2.5 text-xs font-bold text-white shadow-lg shadow-[#F97316]/25 transition cursor-pointer"
          >
            Build a Similar Project →
          </button>
        </div>
      </div>
    </div>
  );
}
  