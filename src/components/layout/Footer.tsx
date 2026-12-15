import { personal } from '@/content/personal';
import Link from 'next/link';

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative bg-[#050810] mt-24 sm:mt-32 print:hidden">
      <div className="divider" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
          <div>
            <p className="font-mono font-bold text-primary text-lg tracking-tight">JCT</p>
            <p className="text-sm text-foreground-muted mt-1">
              James Christopher Tagupa · Full-Stack Developer
            </p>
          </div>
          <nav aria-label="Footer links" className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link
              href="/resume"
              className="text-sm text-foreground-muted hover:text-primary transition-colors font-semibold"
            >
              Resume
            </Link>
            <a
              href={`mailto:${personal.email}`}
              aria-label="Email James Christopher Tagupa"
              className="text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              Email
            </a>
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open James Christopher Tagupa's GitHub profile"
              className="text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open James Christopher Tagupa's LinkedIn profile"
              className="text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={personal.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open James Christopher Tagupa's Facebook profile"
              className="text-sm text-foreground-muted hover:text-primary transition-colors"
            >
              Facebook
            </a>
          </nav>
        </div>
        <div className="divider mt-8" />
        <p className="text-center text-xs text-foreground-muted mt-6 font-mono">
          © {year} James Christopher Tagupa · Built with Next.js &amp; Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
