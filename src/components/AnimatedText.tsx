import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
}

export function AnimatedText({ text, className = '' }: AnimatedTextProps) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.9', 'end 0.55'],
  });

  // Split into words to preserve natural wrapping
  const words = text.split(' ');

  return (
    <p ref={ref} className={className} style={{ fontSize: 'clamp(1rem, 2vw, 1.35rem)' }}>
      {words.map((word, wi) => (
        <AnimatedWord
          key={wi}
          word={word}
          index={wi}
          total={words.length}
          progress={scrollYProgress}
        />
      ))}
    </p>
  );
}

function AnimatedWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  const start = index / total;
  const end = Math.min(start + 1.5 / total, 1);
  const opacity = useTransform(progress, [start, end], [0.15, 1]);

  return (
    <motion.span className="inline-block mr-[0.3em]" style={{ opacity }}>
      {word}
    </motion.span>
  );
}
