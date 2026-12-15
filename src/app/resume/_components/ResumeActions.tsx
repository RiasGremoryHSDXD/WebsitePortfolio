'use client';

export function ResumeActions() {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 print:hidden mb-6 pb-4 border-b border-border-subtle">
      <p className="text-xs font-mono text-foreground-muted">
        Editorial layout · ATS-parseable text · 1-page A4/Letter
      </p>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          suppressHydrationWarning
          onClick={() => window.print()}
          className="btn-secondary !text-xs sm:!text-sm !py-2 !px-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
            />
          </svg>
          <span>Print</span>
        </button>
        <a
          href="/resume.pdf"
          download="james-christopher-tagupa-resume.pdf"
          className="btn-primary !text-xs sm:!text-sm !py-2 !px-4"
        >
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
            />
          </svg>
          <span>Download PDF</span>
        </a>
      </div>
    </div>
  );
}
