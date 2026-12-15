import { TypingLab } from '@/features/games/typing-lab/TypingLab';

export const metadata = {
  title: 'Developer Lab | James Christopher Tagupa',
  description: 'Test your typing speed with real code snippets.',
};

export default function LabPage() {
  return (
    <div className="relative pt-24 pb-16 min-h-screen flex flex-col items-center justify-center px-4 sm:px-6">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[420px] hero-subtle-glow pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl">
        <div className="text-center mb-10 sm:mb-12">
          <p className="section-label">{'// Interactivity'}</p>
          <h1 className="section-title">
            Developer <span className="text-gradient">Lab</span>
          </h1>
          <p className="text-foreground-muted mt-4 max-w-lg mx-auto text-sm sm:text-base">
            Warm up your fingers. Type the code snippets below as fast and accurately as possible.
          </p>
        </div>

        <TypingLab />
      </div>
    </div>
  );
}
