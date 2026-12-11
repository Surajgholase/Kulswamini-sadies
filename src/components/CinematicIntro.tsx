import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const logoWrapRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<SVGCircleElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const lineLeftRef = useRef<HTMLSpanElement>(null);
  const lineRightRef = useRef<HTMLSpanElement>(null);
  const completedRef = useRef(false);

  const finishIntro = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    const overlay = overlayRef.current;
    if (!overlay) {
      onComplete();
      return;
    }
    gsap.to(overlay, {
      clipPath: 'inset(0% 0% 100% 0%)',
      duration: 1.05,
      ease: 'power4.inOut',
      onComplete,
    });
  };

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          finishIntro();
        },
      });

      if (ringRef.current) {
        const length = ringRef.current.getTotalLength();
        gsap.set(ringRef.current, { strokeDasharray: length, strokeDashoffset: length });
        tl.to(ringRef.current, {
          strokeDashoffset: 0,
          duration: 1.15,
          ease: 'power2.inOut',
        });
      }

      tl.fromTo(
        logoWrapRef.current,
        { opacity: 0, scale: 0.9 },
        { opacity: 1, scale: 1, duration: 0.9, ease: 'power3.out' },
        0.15
      )
        .fromTo(
          [lineLeftRef.current, lineRightRef.current],
          { scaleX: 0 },
          { scaleX: 1, duration: 0.7, ease: 'power3.out' },
          0.45
        )
        .fromTo(
          textRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.75, ease: 'power3.out' },
          0.55
        )
        .to({}, { duration: 0.55 });
    }, overlayRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[90] flex flex-col items-center justify-center bg-[#FFF7EB] px-6"
      style={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      aria-label="Kulswamini Saree cinematic entrance"
    >
      {/* Subtle architectural corner ornaments */}
      <div className="pointer-events-none absolute inset-6 border border-[#C58B32]/25" />
      <div className="pointer-events-none absolute inset-8 border border-[#861C2D]/10" />

      <div className="relative flex flex-col items-center text-center">
        {/* Animated gold SVG ring framing the official medallion logo */}
        <div className="relative flex items-center justify-center">
          <svg
            className="h-52 w-52 sm:h-64 sm:w-64 -rotate-90"
            viewBox="0 0 240 240"
            fill="none"
            aria-hidden="true"
          >
            <circle
              ref={ringRef}
              cx="120"
              cy="120"
              r="114"
              stroke="#C58B32"
              strokeWidth="1.25"
            />
          </svg>

          <div
            ref={logoWrapRef}
            className="absolute inset-4 overflow-hidden rounded-full border border-[#C58B32]/50 shadow-[0_24px_60px_-20px_rgba(84,43,34,0.22)]"
          >
            <img
              src="/images/kulswamini-logo.jpg"
              alt="Kulswamini Saree Official Emblem"
              className="h-full w-full object-cover"
            />
          </div>
        </div>

        {/* Hairline + Brand Signature */}
        <div className="mt-8 flex items-center gap-4">
          <span
            ref={lineLeftRef}
            className="h-px w-12 origin-right bg-[#C58B32]/70 sm:w-20"
          />
          <span className="font-mono-editorial text-[10px] tracking-[0.28em] uppercase text-[#861C2D]">
            Maison de Soie
          </span>
          <span
            ref={lineRightRef}
            className="h-px w-12 origin-left bg-[#C58B32]/70 sm:w-20"
          />
        </div>

        <div ref={textRef} className="mt-4 space-y-1.5">
          <p className="font-devanagari text-xl sm:text-2xl font-medium tracking-wide text-[#861C2D]">
            कुलस्वामिनी साडी
          </p>
          <p className="font-serif-luxury text-sm sm:text-base tracking-[0.28em] uppercase text-[#542B22]">
            Kulswamini Saree
          </p>
          <p className="font-devanagari text-xs tracking-[0.18em] text-[#C58B32]">
            परंपरा • सौंदर्य • विश्वास
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={finishIntro}
        className="mt-10 font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#542B22]/60 hover:text-[#861C2D] transition-colors border-b border-transparent hover:border-[#861C2D] pb-0.5"
      >
        Enter Atelier
      </button>
    </div>
  );
}
