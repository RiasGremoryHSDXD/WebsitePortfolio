import { personal } from '@/content/personal';
import { ProgressiveAvatar } from '@/components/ui/ProgressiveAvatar';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden hero-subtle-glow border-b border-border-subtle">
      {/* Subtle atmospheric dot-grid */}
      <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-14 sm:py-20 md:py-28">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-10 sm:gap-12 lg:gap-16">
          {/* Intro Text — instant render at opacity: 1 for LCP */}
          <div className="flex-1 space-y-6 text-left min-w-0">
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-surface-2/80 border border-border-bright/70 text-xs font-mono text-primary shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping motion-reduce:animate-none absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
              </span>
              <span>Available for internships &amp; junior roles</span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.4rem] font-extrabold tracking-tight text-foreground leading-[1.12]">
                I build practical web applications with{' '}
                <span className="text-gradient">React, TypeScript, and Python.</span>
              </h1>
              <p className="text-base md:text-lg text-foreground-muted leading-relaxed max-w-2xl">
                I&apos;m <strong className="text-foreground font-semibold">James Christopher Tagupa</strong>, a BSIT student at USTP.
                I focus on building reliable, responsive user interfaces and full-stack software—from AI conversation managers to community service platforms.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a href="#work" className="btn-primary">
                <span>View Selected Work</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              <Link href="/resume" className="btn-secondary">
                <span>View Resume</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              </Link>
              <a href={`mailto:${personal.email}`} className="btn-secondary">
                <span>Email Me</span>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </a>
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="btn-secondary !px-3.5"
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </a>
            </div>

            {/* Verified Foundations Row */}
            <div className="pt-6 border-t border-border-subtle flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-foreground-muted font-mono">
              <div>
                <span className="text-foreground font-semibold">USTP</span> — BS Information Technology
              </div>
              <div className="h-3 w-px bg-border hidden sm:block" />
              <div>
                <span className="text-foreground font-semibold">PHINMA COC</span> — ICT Programming Honors
              </div>
            </div>
          </div>

          {/* Profile Avatar (Progressive WebP -> HD PNG) */}
          <div className="shrink-0 relative">
            {/* Soft dual ambient halo */}
            <div
              aria-hidden="true"
              className="absolute -inset-6 rounded-full bg-gradient-to-tr from-primary/20 via-indigo/15 to-transparent blur-2xl pointer-events-none"
            />
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 p-[2px] rounded-full bg-gradient-to-b from-primary/60 via-indigo/30 to-border shadow-[0_24px_60px_-15px_rgba(0,0,0,0.75)]">
              <div className="relative w-full h-full rounded-full overflow-hidden bg-surface">
                <ProgressiveAvatar
                  webpSrc="/images/profile.webp"
                  pngSrc="/images/profile.png"
                  alt="James Christopher Tagupa"
                  minDisplayMs={1500}
                  showBadge={false}
                />
              </div>
            </div>

            {/* Subtle glass credential chips on >= sm screens, kept safely inside wrapper */}
            <div className="hidden sm:flex items-center gap-1.5 absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full surface-card text-[11px] font-mono text-foreground whitespace-nowrap shadow-lg">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Full-Stack · React &amp; Python</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
