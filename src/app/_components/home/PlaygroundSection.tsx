import Link from 'next/link';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function PlaygroundSection() {
  return (
    <section className="max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
      <MotionReveal>
        <SpotlightCard className="rounded-3xl p-7 sm:p-12 overflow-hidden">
          {/* Decorative subtle dot grid + ambient glow */}
          <div aria-hidden="true" className="absolute inset-0 bg-dot-grid opacity-60 pointer-events-none" />
          <div aria-hidden="true" className="absolute inset-0 hero-subtle-glow opacity-75 pointer-events-none" />

          <div className="relative z-10">
            <p className="section-label">Developer Playground</p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-foreground mt-3 mb-5">
              Take a break and test your skills.
            </h2>
            <p className="text-foreground-muted text-sm sm:text-base max-w-lg mx-auto mb-8 leading-relaxed">
              Measure your WPM in the Typing Lab, try typing the Konami Code for a hidden surprise, or intentionally break the site to play the 404 Dino Runner.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
              <Link href="/lab" className="btn-primary w-full sm:w-auto">
                Enter the Typing Lab
              </Link>
              <Link href="/this-is-a-404-page" className="btn-secondary w-full sm:w-auto">
                Play the 404 Dino Runner
              </Link>
            </div>

            <div className="mt-8 flex justify-center">
              <div className="text-xs sm:text-sm font-mono text-foreground-muted bg-background/70 border border-border-bright rounded-xl px-4 py-2.5 inline-block max-w-full overflow-x-auto">
                Code: <span className="text-accent font-bold whitespace-nowrap">↑ ↑ ↓ ↓ ← → ← → B A</span>
              </div>
            </div>
          </div>
        </SpotlightCard>
      </MotionReveal>
    </section>
  );
}
