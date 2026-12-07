const BrandLogo = ({ light = true, compact = false }) => {
  return (
    <div className="inline-flex items-center gap-3 select-none">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-500 text-white shadow-sm">
        <svg
          viewBox="0 0 32 32"
          fill="none"
          className="h-6 w-6"
          aria-hidden="true"
        >
          <path
            d="M4 13.5L16 5L28 13.5V27H21.5V17.5H10.5V27H4V13.5Z"
            fill="currentColor"
          />
          <rect x="13" y="20" width="6" height="7" rx="1" fill="#0B1D36" />
        </svg>
      </div>
      <div className="leading-tight">
        <span
          className={`block text-base font-extrabold tracking-tight ${
            light ? 'text-white' : 'text-navy-900'
          }`}
        >
          HELP <span className="text-brand-500">&amp;</span> HAPPINESS
        </span>
        {!compact && (
          <span
            className={`block text-[10px] font-semibold uppercase tracking-[0.16em] ${
              light ? 'text-slate-300' : 'text-slate-500'
            }`}
          >
            Warehouse &amp; Logistics
          </span>
        )}
      </div>
    </div>
  );
};

export default BrandLogo;
