import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const techStack = [
  'React.js', 'Next.js', 'Laravel', 'NestJS', 'TypeScript',
  'PostgreSQL', 'MySQL', 'Prisma', 'Docker', 'Jest',
  'Git', 'Supabase', 'REST APIs', 'Tailwind CSS', 'Node.js',
  'Redis', 'GraphQL', 'Postman', 'PgAdmin', 'Vite',
  'Bootstrap',
];

const row1 = techStack.slice(0, 11);
const row2 = techStack.slice(11);
const tripled1 = [...row1, ...row1, ...row1];
const tripled2 = [...row2, ...row2, ...row2];

export function MarqueeSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], [-220, 180]);
  const x2 = useTransform(scrollYProgress, [0, 1], [180, -220]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#0C0C0C]/85 pt-24 sm:pt-32 md:pt-40 pb-10 overflow-hidden"
      style={{ perspective: '900px' }}
    >
      {/* Row 1 — moves right */}
      <motion.div
        className="flex gap-3 mb-3"
        style={{
          x: x1,
          rotateX: 9,
          z: -40,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {tripled1.map((tech, i) => (
          <div
            key={`r1-${i}`}
            className="flex-shrink-0 flex items-center justify-center rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.03] px-8 py-5 min-w-[200px]"
          >
            <span className="text-[#D7E2EA] font-medium text-lg whitespace-nowrap tracking-wide">
              {tech}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Row 2 — moves left */}
      <motion.div
        className="flex gap-3"
        style={{
          x: x2,
          rotateX: -9,
          z: -40,
          transformStyle: 'preserve-3d',
          willChange: 'transform',
        }}
      >
        {tripled2.map((tech, i) => (
          <div
            key={`r2-${i}`}
            className="flex-shrink-0 flex items-center justify-center rounded-2xl border border-[#D7E2EA]/10 bg-[#D7E2EA]/[0.03] px-8 py-5 min-w-[200px]"
          >
            <span className="text-[#D7E2EA] font-medium text-lg whitespace-nowrap tracking-wide">
              {tech}
            </span>
          </div>
        ))}
      </motion.div>
    </section>
  );
}
