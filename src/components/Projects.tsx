import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FadeIn } from './FadeIn';
import { Scroll3D } from './Scroll3D';
import { projects } from '../data/projects';

function ProjectCard({ 
  project, 
  index, 
  targetScale 
}: { 
  project: typeof projects[0]; 
  index: number; 
  targetScale: number; 
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'start start'],
  });

  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);
  // Card tips forward out of the page as it locks into its sticky position.
  const rotateX = useTransform(scrollYProgress, [0, 1], [18, 0]);
  const z = useTransform(scrollYProgress, [0, 1], [-220, 0]);

  return (
    <div
      ref={containerRef}
      className="h-[62vh] sm:h-[68vh]"
      style={{ position: 'relative', perspective: '1400px' }}
    >
      <motion.div
        className="sticky origin-top"
        style={{
          scale,
          rotateX,
          z,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
          top: `${64 + index * 18}px`,
        }}
      >
        <div className="rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#101013]/95 p-5 sm:p-7 md:p-9 overflow-hidden">
          {/* Top row */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 sm:mb-8 gap-4">
            <div className="flex items-center gap-4 sm:gap-6">
              <span
                className="hero-heading font-black leading-none flex-shrink-0"
                style={{ fontSize: 'clamp(2.5rem, 8vw, 100px)' }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <div>
                <p className="text-[#D7E2EA]/50 text-xs sm:text-sm uppercase tracking-widest font-medium">
                  {project.category}
                </p>
                <h3
                  className="text-[#D7E2EA] font-medium uppercase"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2rem)', fontFamily: 'var(--font-heading)' }}
                >
                  {project.title}
                </h3>
              </div>
            </div>
            {project.link && project.link !== '#' ? (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest
                  px-8 py-3 sm:px-10 sm:py-3.5 text-sm sm:text-base
                  hover:bg-[#D7E2EA]/10 transition-colors duration-200 self-start"
              >
                View Details
              </a>
            ) : project.label ? (
              <span className="inline-flex items-center justify-center rounded-full border border-[#D7E2EA]/30 bg-[#D7E2EA]/[0.06] text-[#D7E2EA]/80 font-medium uppercase tracking-widest px-5 py-2 text-xs sm:text-sm self-start">
                {project.label}
              </span>
            ) : null}
          </div>

          {/* Description */}
          <p className="text-[#D7E2EA]/65 font-light leading-relaxed mb-6" style={{ fontSize: 'clamp(0.85rem, 1.4vw, 1.1rem)' }}>
            {project.description}
          </p>

          {/* Tech + Features */}
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span key={tech} className="text-[11px] sm:text-xs font-medium uppercase tracking-wider text-[#D7E2EA]/80 bg-[#D7E2EA]/[0.05] border border-[#D7E2EA]/25 rounded-full px-3 py-1">
                {tech}
              </span>
            ))}
            {project.features.map((f) => (
              <span key={f} className="text-[11px] sm:text-xs font-light tracking-wide text-[#D7E2EA]/45 border border-[#D7E2EA]/10 rounded-full px-3 py-1">
                {f}
              </span>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0C0C0C]/88 rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 relative z-10 px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32"
    >
      <Scroll3D tilt={24} depth={260}>
        <FadeIn delay={0} y={40}>
          <h2
            className="hero-heading font-black uppercase text-center mb-16 sm:mb-20 md:mb-28"
            style={{ fontSize: 'clamp(3rem, 12vw, 160px)', fontFamily: 'var(--font-heading)' }}
          >
            Projects
          </h2>
        </FadeIn>
      </Scroll3D>

      <div className="max-w-6xl mx-auto">
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            targetScale={1 - (projects.length - 1 - i) * 0.02}
          />
        ))}
      </div>
    </section>
  );
}
