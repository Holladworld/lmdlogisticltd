export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-3">
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-600">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-5 w-5">
          <path
            d="M12 3l7 4v10l-7 4-7-4V7z"
            stroke="#FFFFFF"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <circle cx="12" cy="12" r="2.4" fill="#FACC15" />
        </svg>
        <span className="absolute bottom-0 left-0 h-1 w-full bg-accent-400" />
      </span>
      <span className={compact ? 'hidden sm:block' : ''}>
        <span className="block font-display text-base font-extrabold leading-tight text-slate-900">
          LMD
          <span className="text-brand-600"> International</span>
        </span>
        <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
          Logistics Limited
        </span>
      </span>
    </a>
  );
}
