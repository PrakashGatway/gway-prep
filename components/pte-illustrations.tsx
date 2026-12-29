// Decorative illustrations for PTE goal and preparation cards.
export function PteStepIllustration({ index }: { index: number }) {
  return (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="h-10 w-10 shrink-0">
      {index % 4 === 0 ? <>
        <circle cx="34" cy="30" r="12" fill="#bc9aef" />
        <rect x="9" y="9" width="23" height="30" rx="3" fill="#e6e0ff" stroke="#51418c" strokeWidth="2" />
        <rect x="15" y="6" width="12" height="6" rx="2" fill="#b69cf5" stroke="#51418c" strokeWidth="2" />
        <path d="M14 18h3m3 0h8m-14 6h3m3 0h8m-14 6h3m3 0h6" stroke="#51418c" strokeWidth="2" strokeLinecap="round" />
      </> : index % 4 === 1 ? <>
        <path d="m5 19 19-13 19 13-19 10z" fill="#71b7e9" />
        <path d="M13 23v10q11 9 22 0V23l-11 6z" fill="#458ec6" />
        <path d="M8 20v15m12 2 4 5 5-5" fill="none" stroke="#f5b934" strokeWidth="3" />
      </> : index % 4 === 2 ? <>
        <rect x="5" y="14" width="34" height="23" rx="3" fill="#83c9ed" stroke="#427eaa" strokeWidth="2" />
        <path d="M2 38h41l-3 4H6z" fill="#559ac3" />
        <circle cx="31" cy="12" r="9" fill="#fff0bc" stroke="#e6a536" strokeWidth="2" />
        <path d="M31 7v5l4 2M11 20h11m-11 5h16" fill="none" stroke="#427eaa" strokeWidth="2" />
      </> : <>
        <path d="M6 13q10-3 18 3 8-6 18-3v24q-10-3-18 2-8-5-18-2z" fill="#c5eaf1" stroke="#427eaa" strokeWidth="2" />
        <path d="M24 17v20M10 19l10 2m-10 4 10 2m8-6 10-2m-10 8 10-2" stroke="#427eaa" strokeWidth="2" />
        <path d="m24 2 2 4 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1z" fill="#f7bb36" />
      </>}
    </svg>
  );
}
