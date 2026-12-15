import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function FeaturedProject() {
  const flagshipProject = projects.find((p) => p.flagship) ?? projects[0];

  if (!flagshipProject) return null;

  return (
    <MotionReveal className="mb-10 sm:mb-12">
      <SpotlightCard as="article" className="rounded-2xl overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0">
          {/* Product Screenshot inside minimal window chrome */}
          <div className="lg:col-span-7 bg-[#050810]/80 border-b lg:border-b-0 lg:border-r border-border-subtle relative overflow-hidden flex items-center justify-center p-4 sm:p-6">
            <div className="relative w-full rounded-xl overflow-hidden border border-border bg-surface shadow-2xl">
              {/* Minimal App Window Top Bar */}
              <div className="flex items-center justify-between px-3.5 py-2 border-b border-border-subtle bg-surface-2/80">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
                </div>
                <span className="text-[11px] font-mono text-foreground-muted truncate">
                  {flagshipProject.slug}.app
                </span>
                <span className="w-8" />
              </div>

              <div className="overflow-hidden">
                <Image
                  src={flagshipProject.image}
                  alt={`${flagshipProject.title} Interface Preview`}
                  width={800}
                  height={450}
                  className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover/spot:scale-[1.02]"
                />
              </div>
            </div>
          </div>

          {/* Product Details */}
          <div className="lg:col-span-5 p-5 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <span className="badge badge-blue">Flagship Project</span>
                <span className="badge badge-neutral">{flagshipProject.role}</span>
              </div>

              <h3 className="font-display text-2xl font-bold text-foreground tracking-tight">
                {flagshipProject.title}
              </h3>

              <p className="text-sm text-foreground-muted leading-relaxed">
                {flagshipProject.description}
              </p>

              {/* What James Built */}
              <div className="pt-1 space-y-2">
                <p className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                  What I Personally Built
                </p>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {flagshipProject.whatBuilt.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-primary mt-0.5 shrink-0">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Outcome */}
              <div className="p-3.5 rounded-xl bg-surface-2/80 border border-border border-l-2 border-l-accent">
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  <p className="text-[11px] font-mono text-accent uppercase tracking-wide font-semibold">
                    Key Technical Outcome
                  </p>
                </div>
                <p className="text-xs text-foreground mt-1 leading-relaxed">
                  {flagshipProject.keyOutcome}
                </p>
              </div>
            </div>

            {/* Footer / Tech & Links */}
            <div className="pt-4 border-t border-border-subtle space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {flagshipProject.techStack.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-surface-2 text-foreground-muted border border-border"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <Link
                  href={`/projects/${flagshipProject.slug}`}
                  className="btn-primary !py-2 !px-4 !text-xs"
                >
                  Read Case Study
                </Link>
                <a
                  href={flagshipProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary !py-2 !px-4 !text-xs"
                >
                  View Code on GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      </SpotlightCard>
    </MotionReveal>
  );
}
