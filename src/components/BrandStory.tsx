import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function BrandStory() {
  const sectionRef = useRef<HTMLElement>(null);
  const portraitWrapRef = useRef<HTMLDivElement>(null);
  const portraitImgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Staggered text line reveals
      const lines = sectionRef.current?.querySelectorAll('.story-reveal');
      if (lines && lines.length > 0) {
        gsap.fromTo(
          lines,
          { y: 38, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 72%',
              once: true,
            },
          }
        );
      }

      // Masked curtain image reveal
      if (portraitWrapRef.current) {
        gsap.fromTo(
          portraitWrapRef.current,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.3,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: portraitWrapRef.current,
              start: 'top 80%',
              once: true,
            },
          }
        );
      }

      // Subtle inner parallax on portrait
      if (portraitImgRef.current) {
        gsap.fromTo(
          portraitImgRef.current,
          { scale: 1.14, yPercent: -5 },
          {
            scale: 1.0,
            yPercent: 5,
            ease: 'none',
            scrollTrigger: {
              trigger: portraitWrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#FFF7EB] text-[#542B22] py-24 sm:py-32 lg:py-40 border-b border-[#542B22]/12"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Eyebrow + Devanagari Header */}
        <div className="story-reveal flex flex-wrap items-center justify-between gap-4 border-b border-[#542B22]/15 pb-6">
          <span className="font-mono-editorial text-[11px] tracking-[0.26em] uppercase text-[#861C2D]">
            01 / The House of Kulswamini
          </span>
          <span className="font-devanagari text-sm tracking-[0.16em] text-[#C58B32]">
            परंपरा • सौंदर्य • विश्वास
          </span>
        </div>

        {/* Oversized Editorial Statement */}
        <h2 className="story-reveal mt-12 sm:mt-16 max-w-5xl font-serif-luxury text-[clamp(2.4rem,5.4vw,5.2rem)] font-normal leading-[1.02] tracking-[-0.02em] text-[#542B22]">
          Six yards of living poetry, woven from{' '}
          <span className="italic text-[#861C2D]">pure mulberry silk</span> and
          generations of Maharashtrian grace.
        </h2>

        {/* Asymmetric Editorial Grid */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Portrait Frame */}
          <div className="lg:col-span-5">
            <div
              ref={portraitWrapRef}
              data-cursor="HERITAGE"
              className="editorial-frame relative aspect-[3/4] w-full overflow-hidden bg-[#EBDCC7]"
            >
              <img
                ref={portraitImgRef}
                src="/images/gallery-drape-3.jpg"
                alt="Editorial portrait of an Indian woman draping a deep maroon and antique gold zari saree in a carved teakwood Wada veranda"
                className="editorial-img h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#542B22]/65">
              <span>Wada Courtyard Archive</span>
              <span>Yeola Pure Zari</span>
            </div>
          </div>

          {/* Right Narrative & Heritage Pillars */}
          <div className="lg:col-span-7 lg:pl-8 flex flex-col justify-between">
            <div className="story-reveal space-y-6 max-w-2xl">
              <p className="font-devanagari text-lg sm:text-xl text-[#861C2D] leading-relaxed">
                प्रत्येक धाग्यात जपलेला वारसा आणि आधुनिक राजेशाही अभिजातता.
              </p>
              <p className="text-base sm:text-lg leading-[1.75] text-[#542B22]/85 font-light">
                Born from a reverence for Maharashtra’s royal weaving guilds,
                Kulswamini Saree bridges sacred heirloom craft with the poise of
                an international couture house. Every drape begins on quiet
                wooden pit looms in Yeola and Kashi, where gold-dipped silver
                zari is interlocked by hand into deep sindoor maroons and warm
                sandstone ivories.
              </p>
              <p className="text-base sm:text-lg leading-[1.75] text-[#542B22]/85 font-light">
                Nothing here is rushed or mass-produced. A single ceremonial
                Paithani passes through master hands for up to four hundred
                hours—yielding a textile meant to be draped at a wedding,
                cherished for a lifetime, and passed down as a family blessing.
              </p>
            </div>

            {/* Architectural Proof Metrics */}
            <div className="story-reveal mt-14 grid grid-cols-3 border-t border-b border-[#542B22]/15 py-8 gap-4">
              <div>
                <p className="font-serif-luxury text-3xl sm:text-5xl text-[#861C2D]">
                  420+
                </p>
                <p className="mt-1.5 font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/70">
                  Artisan Loom Hours
                </p>
              </div>
              <div className="border-l border-[#542B22]/15 pl-4 sm:pl-6">
                <p className="font-serif-luxury text-3xl sm:text-5xl text-[#861C2D]">
                  100%
                </p>
                <p className="mt-1.5 font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/70">
                  Pure Silk &amp; Zari
                </p>
              </div>
              <div className="border-l border-[#542B22]/15 pl-4 sm:pl-6">
                <p className="font-serif-luxury text-3xl sm:text-5xl text-[#861C2D]">
                  4
                </p>
                <p className="mt-1.5 font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/70">
                  Heritage Weaving Houses
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
