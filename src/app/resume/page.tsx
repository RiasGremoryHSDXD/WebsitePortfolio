import { Metadata } from 'next';
import { ResumeView } from './_components/ResumeView';
import { ResumeActions } from './_components/ResumeActions';

export const metadata: Metadata = {
  title: 'Resume | James Christopher Tagupa',
  description: 'Software developer resume for James Christopher Tagupa.',
};

export default function ResumePage() {
  return (
    <div className="relative min-h-screen bg-background print:bg-white text-foreground print:text-black pt-20 sm:pt-24 print:pt-0 pb-16 print:pb-0">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[420px] hero-subtle-glow print:hidden pointer-events-none"
      />
      <div className="relative z-10 max-w-[850px] mx-auto px-4 sm:px-6 print:px-0">
        <ResumeActions />
        <ResumeView />
      </div>
    </div>
  );
}
