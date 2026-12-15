import React from 'react';
import Image from 'next/image';
import { personal } from '@/content/personal';
import { MotionReveal } from '@/components/motion/MotionReveal';

const LINKEDIN_TOPICS = ['React & TypeScript', 'Python & FastAPI', 'HACK IT ON 2026'];

export function LinkedInSection() {
  return (
    <section id="updates" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16">
      <MotionReveal>
        <div className="mb-10 sm:mb-12">
          <p className="section-label">Professional Updates</p>
          <h2 className="section-title">Latest on LinkedIn</h2>
          <p className="text-foreground-muted mt-2 max-w-xl text-sm md:text-base leading-relaxed">
            Thoughts on software development, project updates, and professional milestones.
          </p>
        </div>

        <div className="rounded-2xl surface-card overflow-hidden">
          <div className="flex items-center justify-between gap-2 px-4 py-2.5 border-b border-border-subtle bg-surface-2/60">
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] font-mono text-foreground-muted hover:text-primary transition-colors min-w-0 truncate"
            >
              linkedin.com/in/james-christopher-tagupa
            </a>
            <span className="hidden sm:inline-flex items-center gap-1.5 text-[11px] font-mono text-primary shrink-0">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Live Feed
            </span>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="sm:hidden inline-flex items-center gap-1 text-[11px] font-mono text-primary shrink-0"
            >
              Profile ↗
            </a>
          </div>

          {/* Mobile (< 640px): Clean native card instead of squished cross-origin iframe */}
          <div className="block sm:hidden p-5 space-y-4 bg-[#050810]/60">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="relative w-14 h-14 rounded-full overflow-hidden border border-border-bright bg-surface shrink-0">
                <Image
                  src="/images/profile.webp"
                  alt={personal.name}
                  fill
                  className="object-cover object-top scale-[1.06]"
                />
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-base text-foreground leading-snug">
                  {personal.name}
                </h3>
                <p className="text-xs text-foreground-muted mt-0.5 leading-snug">
                  Full-Stack Software Developer · BSIT @ USTP
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-300 leading-relaxed">
              Sharing engineering notes, full-stack builds like <strong className="text-foreground">AI Chat Manager</strong> and{' '}
              <strong className="text-foreground">SerbiSure</strong>, and student tech community milestones from{' '}
              <strong className="text-foreground">HACK IT ON 2026</strong>.
            </p>

            <div className="flex flex-wrap gap-1.5">
              {LINKEDIN_TOPICS.map((topic) => (
                <span
                  key={topic}
                  className="text-[11px] font-mono px-2.5 py-0.5 rounded-md bg-surface-2 text-foreground-muted border border-border"
                >
                  {topic}
                </span>
              ))}
            </div>

            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full !py-2.5 !text-xs"
            >
              View Posts on LinkedIn ↗
            </a>
          </div>

          {/* Tablet & Desktop (>= 640px): Live SociableKIT embed */}
          <div className="hidden sm:block bg-[#050810]/60">
            <iframe
              src="https://widgets.sociablekit.com/linkedin-profile-posts/iframe/25714526"
              className="w-full h-[640px] md:h-[720px] border-0 bg-transparent"
              title="LinkedIn Feed"
              loading="lazy"
            />
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
