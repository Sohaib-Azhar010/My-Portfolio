import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform, useReducedMotion } from 'framer-motion';

interface Scroll3DProps {
  children: ReactNode;
  className?: string;
  /** Degrees of X-axis tilt at the start/end of the scroll range. */
  tilt?: number;
  /** Degrees of Y-axis swing. Positive swings in from the right. */
  swing?: number;
  /** How far back (px) the element sits in Z at the edges of the range. */
  depth?: number;
  /** Perspective strength on the wrapper. Lower = more dramatic. */
  perspective?: number;
  /** Fade the element out toward the edges of its scroll range. */
  fade?: boolean;
}

/**
 * Wraps content in a perspective container and drives rotateX / rotateY /
 * translateZ from the element's own scroll progress, so it appears to rise up
 * out of the page as it enters and recede as it leaves.
 */
export function Scroll3D({
  children,
  className = '',
  tilt = 16,
  swing = 0,
  depth = 180,
  perspective = 1200,
  fade = true,
}: Scroll3DProps) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 32,
    mass: 0.4,
    restDelta: 0.001,
  });

  const rotateX = useTransform(smooth, [0, 0.5, 1], [tilt, 0, -tilt * 0.6]);
  const rotateY = useTransform(smooth, [0, 0.5, 1], [swing, 0, -swing * 0.6]);
  const z = useTransform(smooth, [0, 0.5, 1], [-depth, 0, -depth * 0.6]);
  const opacity = useTransform(smooth, [0, 0.18, 0.82, 1], [0.25, 1, 1, 0.35]);

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div style={{ perspective: `${perspective}px` }} className={className}>
      <motion.div
        ref={ref}
        style={{
          rotateX,
          rotateY,
          z,
          opacity: fade ? opacity : 1,
          transformStyle: 'preserve-3d',
          willChange: 'transform, opacity',
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}
