import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [label, setLabel] = useState<string>('');
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!canHover || reducedMotion) return;

    document.body.classList.add('has-custom-cursor');
    const cursor = cursorRef.current;
    if (!cursor) return;

    const xTo = gsap.quickTo(cursor, 'x', { duration: 0.32, ease: 'power3.out' });
    const yTo = gsap.quickTo(cursor, 'y', { duration: 0.32, ease: 'power3.out' });

    const onMove = (e: MouseEvent) => {
      if (!isVisible) setIsVisible(true);
      xTo(e.clientX);
      yTo(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const cursorTarget = target.closest('[data-cursor]') as HTMLElement | null;
      const interactive = target.closest('a, button, input, [role="button"]') as HTMLElement | null;

      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || 'VIEW';
        setLabel(text);
        gsap.to(cursor, {
          width: 76,
          height: 76,
          backgroundColor: 'rgba(134, 28, 45, 0.92)',
          borderColor: '#C58B32',
          duration: 0.3,
          ease: 'power3.out',
        });
      } else if (interactive) {
        setLabel('');
        gsap.to(cursor, {
          width: 34,
          height: 34,
          backgroundColor: 'rgba(197, 139, 50, 0.16)',
          borderColor: '#C58B32',
          duration: 0.25,
          ease: 'power3.out',
        });
      } else {
        setLabel('');
        gsap.to(cursor, {
          width: 12,
          height: 12,
          backgroundColor: '#C58B32',
          borderColor: '#C58B32',
          duration: 0.25,
          ease: 'power3.out',
        });
      }
    };

    const onLeave = () => setIsVisible(false);

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseover', onMouseOver);
    document.addEventListener('mouseleave', onLeave);

    return () => {
      document.body.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onMouseOver);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [isVisible]);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed top-0 left-0 z-[100] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C58B32] bg-[#C58B32] flex items-center justify-center transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
      style={{ width: 12, height: 12 }}
    >
      <span
        ref={labelRef}
        className={`font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#FFF7EB] transition-opacity duration-200 ${
          label ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {label}
      </span>
    </div>
  );
}
