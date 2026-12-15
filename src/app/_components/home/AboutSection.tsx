import { personal } from '@/content/personal';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/MotionStagger';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function AboutSection() {
  return (
    <section id="about" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <MotionReveal className="lg:col-span-7 space-y-6">
          <div>
            <p className="section-label">Background &amp; Approach</p>
            <h2 className="section-title">About James Christopher Tagupa</h2>
          </div>

          <p className="text-foreground-muted leading-relaxed text-base">
            My journey in software began in Senior High School at <strong className="text-foreground">PHINMA COC</strong>, where I specialized in ICT and computer programming and graduated with honors. Writing my first lines of code showed me early on that software development isn&apos;t about chasing hype—it&apos;s about eliminating friction and organizing messy workflows.
          </p>

          <p className="text-foreground-muted leading-relaxed text-base">
            Currently, I am pursuing my Bachelor of Science in Information Technology at the <strong className="text-foreground">University of Science and Technology of Southern Philippines (USTP)</strong>. My focus centers on the modern React and TypeScript ecosystem for interfaces, complemented by Python services and relational databases for backend stability.
          </p>

          <p className="text-foreground-muted leading-relaxed text-base">
            Whether architecting <strong className="text-foreground">AI Chat Manager</strong> as a sole developer or collaborating on team backends like <strong className="text-foreground">SerbiSure</strong> and <strong className="text-foreground">Vibeo</strong>, I care about type-safety, semantic web standards, predictable state, and writing software that people can use smoothly.
          </p>

          <div className="pt-2">
            <a href={`mailto:${personal.email}`} className="btn-primary">
              Reach Out via Email
            </a>
          </div>
        </MotionReveal>

        {/* Key Facts / Highlights */}
        <StaggerContainer className="lg:col-span-5 space-y-4">
          <StaggerItem>
            <SpotlightCard className="p-5 rounded-2xl border-l-2 border-l-primary">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l9-5-9-5-9 5 9 5z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-primary font-semibold mb-1">
                    Education
                  </p>
                  <p className="font-display font-semibold text-sm text-foreground">
                    BS in Information Technology
                  </p>
                  <p className="text-xs text-foreground-muted mt-1 leading-relaxed">
                    University of Science and Technology of Southern Philippines (USTP)
                  </p>
                  <p className="text-xs text-foreground-muted mt-0.5">
                    Senior High School ICT Programming Honors (PHINMA COC)
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          <StaggerItem>
            <SpotlightCard className="p-5 rounded-2xl border-l-2 border-l-accent">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-accent/10 border border-accent/25 text-accent flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold mb-1">
                    Primary Focus
                  </p>
                  <p className="font-display font-semibold text-sm text-foreground">
                    Frontend &amp; Full-Stack Web Development
                  </p>
                  <p className="text-xs text-foreground-muted mt-1 leading-relaxed">
                    Specializing in React, TypeScript, and Python APIs with strong database modeling fundamentals.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>

          <StaggerItem>
            <SpotlightCard className="p-5 rounded-2xl border-l-2 border-l-indigo">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-lg bg-indigo/10 border border-indigo/25 text-indigo flex items-center justify-center shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-wider text-indigo font-semibold mb-1">
                    Target Role
                  </p>
                  <p className="font-display font-semibold text-sm text-foreground">
                    Software Engineering Intern / Junior Developer
                  </p>
                  <p className="text-xs text-foreground-muted mt-1 leading-relaxed">
                    Seeking a role where I can contribute to production systems, write maintainable code, and learn from experienced engineers.
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        </StaggerContainer>
      </div>
    </section>
  );
}
