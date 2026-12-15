'use client';

import { m } from 'framer-motion';
import type { ReactNode } from 'react';

interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
}

export function MotionReveal({
  children,
  className,
  delay = 0,
  y = 14,
  duration = 0.42,
}: MotionRevealProps) {
  return (
    <m.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className ? `${className} print:!opacity-100 print:!transform-none` : 'print:!opacity-100 print:!transform-none'}
    >
      {children}
    </m.div>
  );
}
