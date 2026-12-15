import Image from 'next/image';
import { resume } from '@/content/resume';
import { personal } from '@/content/personal';

function SectionTag({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="inline-block px-2 py-0.5 rounded-[3px] bg-[#e4e4fa] text-[#1e1b4b] text-[10px] sm:text-[10.5px] print:text-[8pt] font-bold uppercase tracking-[0.09em] mb-3 print:mb-2">
      {children}
    </h2>
  );
}

export function ResumeView() {
  const skillGroups = [
    { label: 'Languages', items: resume.skills.languages, accentWidth: 'w-4/5' },
    { label: 'Frontend', items: resume.skills.frontend, accentWidth: 'w-11/12' },
    { label: 'Backend', items: resume.skills.backend, accentWidth: 'w-3/4' },
    { label: 'Databases', items: resume.skills.databases, accentWidth: 'w-3/4' },
    { label: 'Tools & DevOps', items: resume.skills.tools, accentWidth: 'w-4/5' },
  ];

  return (
    <article
      aria-label="Resume"
      className="bg-white text-neutral-900 rounded-xl shadow-[0_24px_80px_rgba(0,0,0,0.55)] ring-1 ring-white/15 p-6 sm:p-10 md:p-11 print:bg-white print:p-0 print:shadow-none print:ring-0 print:rounded-none max-w-[850px] mx-auto text-[13px] sm:text-[13.5px] print:text-[8.8pt] leading-[1.45] print:leading-[1.35]"
    >
      {/* Header: Portrait Left + Name & Summary Right */}
      <header className="flex flex-col sm:flex-row print:flex-row items-center sm:items-start print:items-start gap-5 sm:gap-6 print:gap-5 border-b border-neutral-200 pb-5 print:pb-3.5 mb-6 print:mb-4">
        <div className="relative w-20 h-20 sm:w-[92px] sm:h-[92px] print:w-[76px] print:h-[76px] rounded-lg overflow-hidden bg-neutral-100 border border-neutral-200/80 shrink-0">
          <Image
            src="/images/profile.webp"
            alt={personal.name}
            fill
            className="object-cover object-top scale-[1.06]"
            priority
            unoptimized
          />
        </div>

        <div className="min-w-0 flex-1 text-center sm:text-left print:text-left">
          <h1 className="font-display text-2xl sm:text-[32px] print:text-[21pt] font-extrabold tracking-tight text-neutral-950 leading-tight">
            {personal.name}
          </h1>
          <p className="text-neutral-600 text-[13px] sm:text-[14px] print:text-[9.2pt] leading-[1.5] print:leading-[1.4] mt-1.5">
            {resume.summary}
          </p>
        </div>
      </header>

      {/* Main 2-Column Editorial Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 print:grid-cols-12 gap-8 md:gap-9 print:gap-7">
        {/* Left Column: Selected Projects & Leadership */}
        <div className="md:col-span-8 print:col-span-8 space-y-6 print:space-y-4 min-w-0">
          {/* Selected Projects */}
          <section>
            <SectionTag>Selected Projects</SectionTag>

            <div className="relative ml-1.5 pl-5 border-l border-neutral-200 space-y-5 print:space-y-3.5">
              {resume.projects.map((project) => (
                <div key={project.projectSlug} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[24.5px] top-[5px] w-2 h-2 rounded-full bg-white border-[1.5px] border-neutral-400"
                  />
                  <h3 className="font-bold text-neutral-950 text-[13.5px] sm:text-[14px] print:text-[9.5pt] leading-snug">
                    {project.title}, <span className="font-semibold text-neutral-800">{project.role}</span>
                  </h3>
                  <p className="text-[11.5px] sm:text-xs print:text-[8pt] text-neutral-500 mt-0.5 flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
                    <span>{project.tech}</span>
                    <span aria-hidden="true">•</span>
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-neutral-600 hover:text-[#4338ca] underline decoration-neutral-300 underline-offset-2 print:no-underline break-all"
                    >
                      {project.repoLabel}
                    </a>
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1.5 print:mt-1 space-y-1 print:space-y-0.5 text-[#374151]">
                    {project.bullets.map((bullet, idx) => (
                      <li key={idx} className="pl-0.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Leadership & Activities */}
          <section>
            <SectionTag>Leadership &amp; Activities</SectionTag>

            <div className="relative ml-1.5 pl-5 border-l border-neutral-200 space-y-4 print:space-y-3">
              {resume.leadership.map((item) => (
                <div key={item.organization} className="relative">
                  <span
                    aria-hidden="true"
                    className="absolute -left-[24.5px] top-[5px] w-2 h-2 rounded-full bg-white border-[1.5px] border-neutral-400"
                  />
                  <h3 className="font-bold text-neutral-950 text-[13.5px] sm:text-[14px] print:text-[9.5pt] leading-snug">
                    {item.role}, <span className="font-semibold text-neutral-800">{item.organization}</span>
                  </h3>
                  <p className="text-[11.5px] sm:text-xs print:text-[8pt] text-neutral-500 mt-0.5">
                    {resume.location} • {item.period}
                  </p>
                  <ul className="list-disc list-outside ml-4 mt-1.5 print:mt-1 space-y-1 print:space-y-0.5 text-[#374151]">
                    {item.bullets.map((bullet, idx) => (
                      <li key={idx} className="pl-0.5">
                        {bullet}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right Sidebar: Profile, Education, Technical Skills */}
        <aside className="md:col-span-4 print:col-span-4 space-y-6 print:space-y-4 min-w-0">
          {/* Profile / Contact */}
          <section>
            <SectionTag>Profile</SectionTag>
            <ul className="space-y-2 print:space-y-1.5 text-[11.5px] print:text-[7.2pt] text-neutral-700">
              <li className="flex items-start gap-2 min-w-0">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                  />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span className="min-w-0">{resume.location}</span>
              </li>
              <li className="flex items-start gap-2 min-w-0">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
                <a
                  href={`mailto:${personal.email}`}
                  className="min-w-0 break-all text-neutral-800 hover:text-[#4338ca] underline decoration-neutral-300 underline-offset-2 print:no-underline"
                >
                  {personal.email}
                </a>
              </li>
              <li className="flex items-start gap-2 min-w-0">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"
                  />
                </svg>
                <a
                  href={resume.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-all text-neutral-800 hover:text-[#4338ca] underline decoration-neutral-300 underline-offset-2 print:no-underline"
                >
                  {resume.websiteLabel}
                </a>
              </li>
              <li className="flex items-start gap-2 min-w-0">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
                <a
                  href={personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-all text-neutral-800 hover:text-[#4338ca] underline decoration-neutral-300 underline-offset-2 print:no-underline"
                >
                  {resume.githubLabel}
                </a>
              </li>
              <li className="flex items-start gap-2 min-w-0">
                <svg
                  aria-hidden="true"
                  className="w-3.5 h-3.5 text-neutral-500 shrink-0 mt-0.5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                <a
                  href={personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-w-0 break-all text-neutral-800 hover:text-[#4338ca] underline decoration-neutral-300 underline-offset-2 print:no-underline"
                >
                  {resume.linkedinLabel}
                </a>
              </li>
            </ul>
          </section>

          {/* Education */}
          <section>
            <SectionTag>Education</SectionTag>
            <div className="space-y-3 print:space-y-2.5">
              {resume.education.map((edu) => (
                <div key={edu.institution} className="space-y-0.5">
                  <h3 className="font-bold text-neutral-950 text-[12.5px] sm:text-[13px] print:text-[8.8pt] leading-snug">
                    {edu.institution}
                  </h3>
                  <p className="text-[11.5px] print:text-[8pt] text-neutral-500">
                    {edu.location}
                  </p>
                  <p className="text-[11.5px] print:text-[8pt] text-neutral-500">
                    {edu.period}
                  </p>
                  <p className="text-[12px] print:text-[8.3pt] text-neutral-800 pt-0.5">
                    {edu.degree}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <SectionTag>Technical Skills</SectionTag>
            <div className="space-y-2.5 print:space-y-2">
              {skillGroups.map((group) => (
                <div key={group.label}>
                  <p className="text-[12px] print:text-[8.2pt] text-neutral-800 leading-snug">
                    <span className="font-semibold text-neutral-950">{group.label}: </span>
                    <span>{group.items.join(', ')}</span>
                  </p>
                  <div className="mt-1 h-[2px] w-full bg-neutral-200 overflow-hidden rounded-full">
                    <div className={`h-full ${group.accentWidth} bg-[#4f46e5]`} />
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </article>
  );
}
