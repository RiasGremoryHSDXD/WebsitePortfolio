import { notFound } from 'next/navigation';
import { projects } from '@/content/projects';
import { TechIcon } from '@/components/ui/TechIcon';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';
import { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((p) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Not Found' };

  return {
    title: `${project.title} | Case Study`,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="relative pt-16 min-h-screen">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[420px] hero-subtle-glow pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        {/* Back button */}
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-foreground-muted hover:text-primary transition-colors mb-8 font-mono"
        >
          ← Back to Projects
        </Link>

        {/* Header */}
        <div className="space-y-6 mb-10 sm:mb-12 border-b border-border-subtle pb-10 sm:pb-12">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
              {project.title}
            </h1>
            <span className="badge badge-blue text-xs sm:text-sm px-3 py-1 shrink-0">
              {project.role}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5 text-xs font-mono text-foreground-muted">
            <span className="px-3 py-1 rounded-lg bg-surface-2 border border-border">
              Category: {project.category}
            </span>
            <span className="px-3 py-1 rounded-lg bg-surface-2 border border-border">
              Role: {project.role}
            </span>
          </div>

          <p className="text-base sm:text-xl text-foreground-muted max-w-3xl leading-relaxed">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              View on GitHub ↗
            </a>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary"
              >
                Live Demo ↗
              </a>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 items-start">
          {/* Main Case Study */}
          <div className="lg:col-span-2 space-y-8 sm:space-y-10 min-w-0">
            {/* Key Technical Outcome Callout */}
            {project.keyOutcome && (
              <MotionReveal>
                <div className="p-5 rounded-2xl surface-card border-l-2 border-l-accent">
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="w-2 h-2 rounded-full bg-accent" />
                    <p className="text-xs font-mono uppercase tracking-wider text-accent font-semibold">
                      Key Technical Outcome
                    </p>
                  </div>
                  <p className="text-sm sm:text-base text-foreground font-medium leading-relaxed">
                    {project.keyOutcome}
                  </p>
                </div>
              </MotionReveal>
            )}

            {/* What I Engineered */}
            {project.whatBuilt.length > 0 && (
              <MotionReveal>
                <div className="p-5 sm:p-6 rounded-2xl surface-card space-y-3">
                  <p className="section-label !mb-1">{'// Contributions'}</p>
                  <h2 className="font-display text-xl font-bold text-foreground">
                    What I Personally Engineered
                  </h2>
                  <ul className="space-y-2.5 text-sm text-slate-300">
                    {project.whatBuilt.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2.5">
                        <span className="w-5 h-5 rounded-md bg-primary/10 border border-primary/25 text-primary flex items-center justify-center shrink-0 mt-0.5 text-xs">
                          ✓
                        </span>
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            )}

            {project.context && project.context !== 'NOT VERIFIED' && (
              <MotionReveal>
                <div>
                  <p className="section-label">{'// Overview'}</p>
                  <h2 className="font-display text-xl font-bold text-foreground mb-3">
                    Context &amp; Background
                  </h2>
                  <p className="text-foreground-muted leading-relaxed whitespace-pre-wrap">
                    {project.context}
                  </p>
                </div>
              </MotionReveal>
            )}

            {project.problem && project.problem !== 'NOT VERIFIED' && (
              <MotionReveal>
                <div>
                  <p className="section-label">{'// Challenge'}</p>
                  <h2 className="font-display text-xl font-bold text-foreground mb-3">
                    Problem Statement
                  </h2>
                  <p className="text-foreground-muted leading-relaxed whitespace-pre-wrap">
                    {project.problem}
                  </p>
                </div>
              </MotionReveal>
            )}

            {project.technicalChallenge && project.technicalChallenge !== 'NOT VERIFIED' && (
              <MotionReveal>
                <div>
                  <p className="section-label">{'// Engineering'}</p>
                  <h2 className="font-display text-xl font-bold text-foreground mb-3">
                    Technical Implementation
                  </h2>
                  <p className="text-foreground-muted leading-relaxed whitespace-pre-wrap">
                    {project.technicalChallenge}
                  </p>
                </div>
              </MotionReveal>
            )}

            {/* Engineering Decisions, Tradeoffs, Future Improvements */}
            {(project.keyDecisions?.length || project.tradeoffs?.length || project.improvements?.length) ? (
              <MotionReveal>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {project.keyDecisions && project.keyDecisions.length > 0 && (
                    <div className="p-5 rounded-2xl surface-card space-y-2.5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-primary font-semibold">
                        Key Decisions
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.keyDecisions.map((d, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-primary mt-0.5 shrink-0">•</span>
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.tradeoffs && project.tradeoffs.length > 0 && (
                    <div className="p-5 rounded-2xl surface-card space-y-2.5">
                      <h3 className="font-mono text-xs uppercase tracking-wider text-indigo font-semibold">
                        Tradeoffs &amp; Next Steps
                      </h3>
                      <ul className="space-y-2 text-xs sm:text-sm text-slate-300 leading-relaxed">
                        {project.tradeoffs.map((t, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="text-indigo mt-0.5 shrink-0">•</span>
                            <span>{t}</span>
                          </li>
                        ))}
                        {project.improvements?.map((imp, idx) => (
                          <li key={`imp-${idx}`} className="flex items-start gap-2 text-foreground-muted">
                            <span className="text-accent mt-0.5 shrink-0">→</span>
                            <span>{imp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </MotionReveal>
            ) : null}

            {/* Architecture Diagram */}
            <MotionReveal>
              <div className="pt-2">
                <p className="section-label">{'// Flow'}</p>
                <h2 className="font-display text-xl font-bold text-foreground mb-4">
                  Architecture &amp; Data Flow
                </h2>
                <div className="surface-card rounded-2xl p-4 sm:p-6 min-h-56 flex items-center justify-center overflow-x-auto">
                  <Image
                    src={project.architecture}
                    alt={`${project.title} architecture diagram`}
                    className="max-w-full h-auto rounded-lg"
                    width={800}
                    height={600}
                  />
                </div>
                {project.dataFlow && project.dataFlow !== 'NOT VERIFIED' && (
                  <p className="text-foreground-muted leading-relaxed whitespace-pre-wrap mt-4 text-sm font-mono surface-card p-4 rounded-xl">
                    {project.dataFlow}
                  </p>
                )}
              </div>
            </MotionReveal>
          </div>

          {/* Sticky Sidebar */}
          <aside className="space-y-6 lg:sticky lg:top-24">
            <SpotlightCard className="p-5 sm:p-6 rounded-2xl">
              <h3 className="font-mono text-xs uppercase tracking-wider text-primary mb-4 font-bold">
                Tech Stack
              </h3>
              <div className="flex flex-col gap-2">
                {project.techStack.map((tech) => (
                  <div
                    key={tech}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-surface-2/80 border border-border"
                  >
                    <TechIcon name={tech} size={16} />
                    <span className="font-medium text-xs text-foreground">{tech}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>

            <div className="p-5 sm:p-6 rounded-2xl surface-card space-y-3">
              <h3 className="font-mono text-xs uppercase tracking-wider text-foreground-muted font-bold">
                Quick Links
              </h3>
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary w-full !py-2.5 !text-xs"
              >
                Open GitHub Repository ↗
              </a>
              <Link href="/projects" className="btn-secondary w-full !py-2.5 !text-xs">
                ← All Projects
              </Link>
              <Link href="/contact" className="btn-secondary w-full !py-2.5 !text-xs">
                Ask About This Build
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
