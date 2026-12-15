'use client';

import { useState } from 'react';
import { m } from 'framer-motion';
import { projects } from '@/content/projects';
import Link from 'next/link';
import Image from 'next/image';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

type FilterType = 'all' | 'featured' | 'academic';

export function ProjectsList() {
  const [filter, setFilter] = useState<FilterType>('all');

  const featuredCount = projects.filter(
    (p) => p.category === 'Original' || p.category === 'Fork/Team'
  ).length;
  const academicCount = projects.filter((p) => p.category === 'Academic').length;

  const tabs: { key: FilterType; label: string }[] = [
    { key: 'all', label: `All (${projects.length})` },
    { key: 'featured', label: `Full-Stack & Modern (${featuredCount})` },
    { key: 'academic', label: `Academic (${academicCount})` },
  ];

  const filteredProjects = projects.filter((project) => {
    if (filter === 'featured') {
      return project.category === 'Original' || project.category === 'Fork/Team';
    }
    if (filter === 'academic') {
      return project.category === 'Academic';
    }
    return true;
  });

  return (
    <>
      {/* Header & Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-10 sm:mb-12 gap-6 border-b border-border-subtle pb-8 sm:pb-10">
        <div>
          <p className="section-label">Project Archive</p>
          <h1 className="section-title">All Software Projects</h1>
          <p className="text-foreground-muted mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
            Full-stack web applications, collaborative team platforms, and academic software built across my engineering studies at USTP and PHINMA COC.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter projects"
          className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl surface-card self-start lg:self-auto max-w-full"
        >
          {tabs.map((tab) => {
            const active = filter === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(tab.key)}
                className={`relative px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  active ? 'text-background font-semibold' : 'text-foreground-muted hover:text-foreground'
                }`}
              >
                {active && (
                  <m.span
                    layoutId="projects-filter-pill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-primary shadow-sm"
                  />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <m.div
            key={project.slug}
            layout
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            <SpotlightCard as="article" className="rounded-2xl overflow-hidden h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#050810]/80 border-b border-border-subtle relative overflow-hidden p-3">
                    <div className="rounded-xl overflow-hidden border border-border bg-surface">
                      <div className="flex items-center justify-between px-3 py-1.5 border-b border-border-subtle bg-surface-2/80">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                          <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                          <span className="w-2 h-2 rounded-full bg-slate-500/60" />
                        </div>
                        <span className="text-[10px] font-mono text-foreground-muted truncate">
                          {project.slug}
                        </span>
                        <span className="w-4" />
                      </div>
                      <div className="relative h-44 sm:h-48 overflow-hidden">
                        <Image
                          src={project.image}
                          alt={`${project.title} screenshot`}
                          width={600}
                          height={340}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/spot:scale-[1.03]"
                        />
                        <div className="absolute top-2.5 left-2.5">
                          <span
                            className={`badge backdrop-blur-md ${
                              project.flagship
                                ? 'badge-blue'
                                : project.category === 'Academic'
                                ? 'badge-purple'
                                : 'badge-green'
                            }`}
                          >
                            {project.category === 'Academic' ? 'Academic Project' : project.role}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-3">
                    <h2 className="font-display text-lg font-bold text-foreground group-hover/spot:text-primary transition-colors">
                      {project.title}
                    </h2>
                    <p className="text-xs text-foreground-muted leading-relaxed line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="text-[11px] font-mono px-2 py-0.5 rounded-md bg-surface-2 text-foreground-muted border border-border"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="p-5 pt-4 border-t border-border-subtle/70 mt-2 flex items-center gap-3">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="btn-primary !py-2 !px-3 !text-xs flex-1 justify-center"
                  >
                    Case Study
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2 !px-3 !text-xs flex-1 justify-center"
                  >
                    Repository ↗
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </m.div>
        ))}
      </div>
    </>
  );
}
