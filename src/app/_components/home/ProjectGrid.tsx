import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { StaggerContainer, StaggerItem } from '@/components/motion/MotionStagger';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function ProjectGrid() {
  const collaborativeProjects = projects.filter((p) => p.category === 'Fork/Team');

  return (
    <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14 sm:mb-16">
      {collaborativeProjects.map((project) => (
        <StaggerItem key={project.slug} className="h-full">
          <SpotlightCard as="article" className="rounded-2xl overflow-hidden h-full">
            <div className="flex flex-col justify-between h-full">
              <div>
                {/* Screenshot in minimal browser chrome */}
                <div className="bg-[#050810]/80 border-b border-border-subtle p-4 relative overflow-hidden">
                  <div className="rounded-xl overflow-hidden border border-border bg-surface shadow-lg">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-border-subtle bg-surface-2/80">
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                        <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                        <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                      </div>
                      <span className="text-[10px] font-mono text-foreground-muted truncate">
                        {project.slug}
                      </span>
                      <span className="w-5" />
                    </div>
                    <div className="overflow-hidden">
                      <Image
                        src={project.image}
                        alt={`${project.title} Interface Preview`}
                        width={600}
                        height={340}
                        className="w-full h-48 sm:h-56 object-cover object-top transition-transform duration-500 ease-out group-hover/spot:scale-[1.03]"
                      />
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="p-5 sm:p-6 space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="badge badge-green">{project.role}</span>
                    <span className="badge badge-neutral">Team Project</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-foreground">
                    {project.title}
                  </h3>

                  <p className="text-sm text-foreground-muted leading-relaxed">
                    {project.description}
                  </p>

                  {/* Contributions */}
                  <div className="space-y-1.5 pt-1">
                    <p className="text-xs font-mono uppercase tracking-wider text-foreground font-semibold">
                      My Contributions
                    </p>
                    <ul className="space-y-1 text-xs text-slate-300">
                      {project.whatBuilt.slice(0, 2).map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-accent mt-0.5 shrink-0">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-5 sm:p-6 pt-0 space-y-4">
                <div className="flex flex-wrap gap-1.5 pt-3 border-t border-border-subtle">
                  {project.techStack.map((t) => (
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
                    href={`/projects/${project.slug}`}
                    className="btn-primary !py-1.5 !px-3.5 !text-xs"
                  >
                    Case Study
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-1.5 !px-3.5 !text-xs"
                  >
                    GitHub ↗
                  </a>
                </div>
              </div>
            </div>
          </SpotlightCard>
        </StaggerItem>
      ))}
    </StaggerContainer>
  );
}
