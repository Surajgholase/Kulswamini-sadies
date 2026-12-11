import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  introDone: boolean;
}

export function HeroSection({ introDone }: HeroSectionProps) {
  const heroRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const marathiRef = useRef<HTMLParagraphElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!introDone) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('.hero-word');

      const tl = gsap.timeline();
      tl.fromTo(
        bgRef.current,
        { scale: 1.16 },
        { scale: 1.02, duration: 1.8, ease: 'power3.out' }
      )
        .fromTo(
          eyebrowRef.current,
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
          0.15
        )
        .fromTo(
          marathiRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
          0.28
        );

      if (words && words.length > 0) {
        tl.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.05,
            stagger: 0.08,
            ease: 'power4.out',
          },
          0.32
        );
      }

      tl.fromTo(
        ctaRef.current,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out' },
        0.65
      ).fromTo(
        scrollCueRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.8 },
        0.9
      );

      // Gentle parallax scrub as the visitor scrolls past the hero
      gsap.to(bgRef.current, {
        yPercent: 14,
        scale: 1.1,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, heroRef);

    return () => ctx.revert();
  }, [introDone]);

  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="top"
      ref={heroRef}
      className="relative h-[100svh] min-h-[680px] w-full overflow-hidden bg-[#2E1410] text-[#FFF7EB]"
    >
      {/* Fullscreen Editorial Campaign Visual */}
      <img
        ref={bgRef}
        src="/images/campaign-hero.jpg"
        alt="Indian model in a deep maroon luxury Paithani saree with antique gold zari pallu in a sandstone palace colonnade"
        className="absolute inset-0 h-full w-full object-cover object-[56%_22%] lg:object-center will-change-transform"
        fetchPriority="high"
      />

      {/* Editorial Atmospheric Vignettes (preserving rich fabric detail while anchoring typography) */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#260E0A]/85 via-[#260E0A]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#260E0A]/80 via-transparent to-[#260E0A]/35"
      />

      {/* Foreground Copy Stage */}
      <div className="relative z-10 mx-auto flex h-full max-w-[1440px] flex-col justify-end px-5 pb-16 pt-28 sm:px-10 sm:pb-20 lg:px-14 lg:pb-24">
        <div className="max-w-4xl">
          <p
            ref={eyebrowRef}
            className="font-mono-editorial text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#DFB773]"
          >
            Yeola &amp; Pune Atelier • Autumn / Bridal Couture
          </p>

          <p
            ref={marathiRef}
            className="mt-4 font-devanagari text-xl sm:text-2xl lg:text-3xl font-normal tracking-wide text-[#FFF7EB]/95"
          >
            परंपरेचा साज, सौंदर्याचा ठेवा
          </p>

          <h1
            ref={headlineRef}
            className="mt-3 font-serif-luxury text-[clamp(3.1rem,8.2vw,7.4rem)] font-normal leading-[0.9] tracking-[-0.025em] text-[#FFF7EB]"
          >
            <span className="reveal-line-wrap mr-[0.22em]">
              <span className="hero-word inline-block">Elegance</span>
            </span>
            <span className="reveal-line-wrap mr-[0.22em]">
              <span className="hero-word inline-block italic text-[#DFB773]">
                Woven
              </span>
            </span>
            <br className="hidden sm:block" />
            <span className="reveal-line-wrap mr-[0.22em]">
              <span className="hero-word inline-block">in</span>
            </span>
            <span className="reveal-line-wrap">
              <span className="hero-word inline-block">Tradition</span>
            </span>
          </h1>

          <div
            ref={ctaRef}
            className="mt-8 sm:mt-10 flex flex-wrap items-center gap-4 sm:gap-6"
          >
            <button
              type="button"
              onClick={() => scrollTo('#collections')}
              data-cursor="EXPLORE"
              className="group inline-flex items-center gap-3 border border-[#C58B32] bg-[#861C2D] px-7 py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] transition-all duration-400 hover:bg-[#C58B32] hover:text-[#2A120E]"
            >
              <span>Explore Collections</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('#story')}
              className="inline-flex items-center gap-2 border border-[#FFF7EB]/35 bg-[#260E0A]/30 backdrop-blur-sm px-7 py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] transition-colors duration-300 hover:border-[#DFB773] hover:text-[#DFB773]"
            >
              <span>The Heritage Story</span>
            </button>
          </div>
        </div>

        {/* Bottom Scroll Indicator */}
        <div
          ref={scrollCueRef}
          className="mt-10 hidden sm:flex items-center justify-between border-t border-[#FFF7EB]/15 pt-5"
        >
          <span className="font-mono-editorial text-[10px] tracking-[0.25em] uppercase text-[#FFF7EB]/70">
            कुलस्वामिनी साडी — परंपरा • सौंदर्य • विश्वास
          </span>
          <div className="flex items-center gap-3">
            <span className="font-mono-editorial text-[10px] tracking-[0.28em] uppercase text-[#DFB773]">
              Scroll
            </span>
            <span className="relative h-6 w-px overflow-hidden bg-[#FFF7EB]/25">
              <span className="absolute inset-x-0 top-0 h-3 bg-[#C58B32] animate-bounce" />
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
