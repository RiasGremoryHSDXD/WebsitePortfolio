import Image from 'next/image';
import Link from 'next/link';
import { projects } from '@/content/projects';
import { MotionReveal } from '@/components/motion/MotionReveal';
import { StaggerContainer, StaggerItem } from '@/components/motion/MotionStagger';
import { SpotlightCard } from '@/components/motion/SpotlightCard';

export function AcademicProjects() {
  const academicProjects = projects.filter((p) => p.category === 'Academic');

  return (
    <div className="pt-10 sm:pt-12 border-t border-border-subtle">
      <MotionReveal>
        <div className="mb-8">
          <p className="section-label">Academic &amp; Foundational Work</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold text-foreground">
            Early Software Projects &amp; Coursework
          </h3>
          <p className="text-sm text-foreground-muted mt-1">
            Practical software built in Python, Java, C, and HTML/CSS during Senior High School and university studies.
          </p>
        </div>
      </MotionReveal>

      <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {academicProjects.map((project) => (
          <StaggerItem key={project.slug} className="h-full">
            <SpotlightCard as="article" className="rounded-xl overflow-hidden h-full">
              <div className="flex flex-col justify-between h-full">
                <div>
                  <div className="bg-[#050810]/80 border-b border-border-subtle h-40 p-2.5 relative overflow-hidden flex items-center justify-center">
                    <div className="w-full h-full rounded-lg overflow-hidden border border-border">
                      <Image
                        src={project.image}
                        alt={project.title}
                        width={400}
                        height={240}
                        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover/spot:scale-105"
                      />
                    </div>
                  </div>

                  <div className="p-4 space-y-2">
                    <span className="inline-block text-[11px] font-mono text-primary">
                      {project.techStack.join(' · ')}
                    </span>
                    <h4 className="font-display font-bold text-sm text-foreground group-hover/spot:text-primary transition-colors">
                      <Link href={`/projects/${project.slug}`} className="hover:underline">
                        {project.title}
                      </Link>
                    </h4>
                    <p className="text-xs text-foreground-muted line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0 flex items-center gap-2">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="btn-secondary !py-2 !px-2.5 !text-xs flex-1 justify-center font-medium"
                  >
                    Details
                  </Link>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary !py-2 !px-2.5 !text-xs flex-1 justify-center font-medium"
                  >
                    Repo ↗
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </StaggerItem>
        ))}
      </StaggerContainer>
    </div>
  );
}
