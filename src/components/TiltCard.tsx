import { useRef, useState, type MouseEvent, type ReactNode } from 'react';
import { useReducedMotion } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltCard({ children, className = '' }: TiltCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<{
    transform: string;
    glowX: number;
    glowY: number;
    hovering: boolean;
  }>({
    transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)',
    glowX: 50,
    glowY: 50,
    hovering: false,
  });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const px = x / rect.width;
    const py = y / rect.height;

    const rotateY = (px - 0.5) * 9;
    const rotateX = (0.5 - py) * 9;

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-4px)`,
      glowX: px * 100,
      glowY: py * 100,
      hovering: true,
    });
  };

  const handleMouseLeave = () => {
    setStyle((prev) => ({
      ...prev,
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
      hovering: false,
    }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: prefersReducedMotion ? undefined : style.transform,
        transition: style.hovering
          ? 'transform 120ms ease-out, border-color 250ms ease, box-shadow 250ms ease'
          : 'transform 380ms cubic-bezier(0.22, 1, 0.36, 1), border-color 250ms ease, box-shadow 250ms ease',
      }}
      className={`glass-card relative overflow-hidden ${
        style.hovering
          ? 'border-cyan-400/50 shadow-[0_0_38px_-10px_rgba(34,211,238,0.45)]'
          : ''
      } ${className}`}
    >
      {/* Dynamic cursor-tracked neon glow */}
      {!prefersReducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: style.hovering ? 1 : 0,
            background: `radial-gradient(360px circle at ${style.glowX}% ${style.glowY}%, rgba(34, 211, 238, 0.14), transparent 62%)`,
          }}
        />
      )}
      <div className="relative z-10 flex h-full flex-col">{children}</div>
    </div>
  );
}
