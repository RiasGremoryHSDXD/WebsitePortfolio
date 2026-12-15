import { ProjectsList } from './_components/ProjectsList';

export const metadata = {
  title: 'Projects | James Christopher Tagupa',
  description: 'Archive of software engineering projects, full-stack builds, and academic works.',
};

export default function ProjectsPage() {
  return (
    <div className="relative pt-16 min-h-screen">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[420px] hero-subtle-glow pointer-events-none" />
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <ProjectsList />
      </div>
    </div>
  );
}
