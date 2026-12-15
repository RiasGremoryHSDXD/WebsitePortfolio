'use client';

import React from 'react';
import Link from 'next/link';
import { TechIcon } from '@/components/ui/TechIcon';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/MotionStagger';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

interface CoreCapability {
  name: string;
  domain: string;
  summary: string;
  projectEvidence: {
    projectTitle: string;
    projectSlug: string;
    detail: string;
  };
}

const CORE_CAPABILITIES: CoreCapability[] = [
  {
    name: 'React',
    domain: 'Frontend Architecture',
    summary: 'Component hierarchy, client state management, responsive UI, and custom hooks.',
    projectEvidence: {
      projectTitle: 'AI Chat Manager',
      projectSlug: 'ai-chat-manager',
      detail: 'Architected the complete single-page application interface, search indexing, and conversation trees.',
    },
  },
  {
    name: 'TypeScript',
    domain: 'Type-Safe Development',
    summary: 'Strict compile-time safety, interface modeling, and predictable component contracts.',
    projectEvidence: {
      projectTitle: 'AI Chat Manager & SerbiSure',
      projectSlug: 'ai-chat-manager',
      detail: 'Applied end-to-end typed schemas across state structures, form validation, and external payloads.',
    },
  },
  {
    name: 'Python (FastAPI & Django)',
    domain: 'Backend & APIs',
    summary: 'RESTful API construction, request routing, async handlers, and business logic.',
    projectEvidence: {
      projectTitle: 'SerbiSure Backend',
      projectSlug: 'serbisure',
      detail: 'Engineered service endpoints for helper profile verification, booking workflows, and user records.',
    },
  },
  {
    name: 'PostgreSQL & Supabase',
    domain: 'Relational Data & Serverless',
    summary: 'Data normalization, ACID transactions, serverless Postgres (Neon), and authentication.',
    projectEvidence: {
      projectTitle: 'SerbiSure & Portfolio',
      projectSlug: 'serbisure',
      detail: 'Designed relational tables for booking states, helper credentials, and client review records.',
    },
  },
  {
    name: 'Tailwind CSS',
    domain: 'Modern UI & Design Systems',
    summary: 'Utility-first styling, tokenized design systems, responsive layouts, and clean dark modes.',
    projectEvidence: {
      projectTitle: 'AI Chat Manager & Portfolio',
      projectSlug: 'ai-chat-manager',
      detail: 'Built custom interface layouts and theme tokens without bulky UI framework dependencies.',
    },
  },
  {
    name: 'Docker & Git / GitHub',
    domain: 'DevOps & Collaboration',
    summary: 'Reproducible local container environments, branch workflows, and version control.',
    projectEvidence: {
      projectTitle: 'Multi-Repo Workflows',
      projectSlug: 'vibeo',
      detail: 'Containerized development services and managed collaborative team repositories.',
    },
  },
];

const ADDITIONAL_TECHNOLOGIES = [
  'JavaScript (ES6+)',
  'React Native',
  'Express.js',
  'MongoDB',
  'Firebase',
  'Neon Postgres',
  'Cloudinary',
  'MySQL',
  'Java',
  'PHP',
  'C',
  'Astro',
];

export function TechStackSection() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 scroll-mt-16">
      <MotionReveal>
        <div className="mb-10 sm:mb-12">
          <p className="section-label">Core Capabilities</p>
          <h2 className="section-title">Technical Strengths &amp; Project Proof</h2>
          <p className="text-foreground-muted mt-2 max-w-2xl text-sm md:text-base leading-relaxed">
            Rather than listing twenty disconnected tools, here are the core technologies I use to build software,
            paired directly with the projects where I applied them.
          </p>
        </div>
      </MotionReveal>

      {/* Core Capabilities Grid with Evidence */}
      <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-8 sm:mb-10">
        {CORE_CAPABILITIES.map((cap) => (
          <StaggerItem key={cap.name} className="h-full">
            <SpotlightCard className="rounded-2xl p-5 sm:p-6 h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  {/* Header */}
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-10 h-10 rounded-xl bg-surface-2 border border-border-bright/60 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] flex items-center justify-center shrink-0">
                      <TechIcon name={cap.name.split(' ')[0]} size={20} />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display font-semibold text-sm text-foreground truncate">
                        {cap.name}
                      </h3>
                      <p className="text-[11px] font-mono text-primary truncate">{cap.domain}</p>
                    </div>
                  </div>

                  <p className="text-xs text-foreground-muted leading-relaxed mb-4">
                    {cap.summary}
                  </p>
                </div>

                {/* Project Evidence Card */}
                <div className="pt-3.5 border-t border-border-subtle">
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-foreground-muted shrink-0">
                      Applied In
                    </span>
                    <Link
                      href={`/projects/${cap.projectEvidence.projectSlug}`}
                      className="inline-flex items-center gap-1 text-[11px] text-primary hover:text-primary-hover font-medium transition-colors truncate"
                    >
                      <span className="truncate">{cap.projectEvidence.projectTitle}</span>
                      <span className="transition-transform duration-200 group-hover/spot:translate-x-0.5 shrink-0">→</span>
                    </Link>
                  </div>
                  <p className="text-[11.5px] text-slate-300 leading-relaxed">
                    {cap.projectEvidence.detail}
                  </p>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerContainer>

      {/* Additional Tools Shelf */}
      <MotionReveal>
        <div className="p-4 sm:p-5 rounded-2xl surface-card flex flex-col sm:flex-row sm:items-center gap-3">
          <span className="text-xs font-mono text-foreground-muted uppercase tracking-wider whitespace-nowrap shrink-0">
            Additional Tools:
          </span>
          <div className="flex flex-wrap gap-1.5">
            {ADDITIONAL_TECHNOLOGIES.map((tech) => (
              <span
                key={tech}
                className="text-xs font-mono px-2.5 py-1 rounded-md bg-surface-2/90 text-foreground-muted border border-border hover:border-border-bright hover:text-foreground transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </MotionReveal>
    </section>
  );
}
