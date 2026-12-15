'use client';

import { useRef, type ReactNode, type PointerEvent } from 'react';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article';
}

export function SpotlightCard({
  children,
  className = '',
  as = 'div',
}: SpotlightCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      if (!ref.current) return;
      ref.current.style.setProperty('--spot-x', `${x}px`);
      ref.current.style.setProperty('--spot-y', `${y}px`);
    });
  };

  const Component = as;

  return (
    <Component
      ref={ref}
      onPointerMove={handlePointerMove}
      className={`group/spot relative surface-card transition-[transform,border-color,box-shadow] duration-300 ease-out hover:-translate-y-0.5 hover:border-border-bright ${className}`}
    >
      {/* Pointer-following subtle radial glow (desktop mouse only) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover/spot:opacity-100"
        style={{
          background:
            'radial-gradient(480px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(96, 165, 250, 0.08), transparent 45%)',
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  );
}
