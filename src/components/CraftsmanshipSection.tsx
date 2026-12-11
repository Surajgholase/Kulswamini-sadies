import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CRAFTSMANSHIP_PILLARS } from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

export function CraftsmanshipSection() {
  const zoomWrapRef = useRef<HTMLDivElement>(null);
  const zoomBoxRef = useRef<HTMLDivElement>(null);
  const zoomImgRef = useRef<HTMLImageElement>(null);
  const zoomTitleRef = useRef<HTMLHeadingElement>(null);
  const zoomMetaRef = useRef<HTMLDivElement>(null);
  const pillarsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add('(min-width: 768px)', () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: zoomWrapRef.current,
            start: 'top top',
            end: '+=135%',
            pin: true,
            scrub: 0.9,
          },
        });

        tl.fromTo(
          zoomBoxRef.current,
          { width: '44vw', height: '56vh' },
          { width: '100vw', height: '100vh', ease: 'power2.inOut' },
          0
        )
          .fromTo(
            zoomImgRef.current,
            { scale: 1.22 },
            { scale: 1.0, ease: 'power2.inOut' },
            0
          )
          .fromTo(
            zoomTitleRef.current,
            { opacity: 0.25, y: 24 },
            { opacity: 1, y: 0, ease: 'power2.out' },
            0.25
          )
          .fromTo(
            zoomMetaRef.current,
            { opacity: 0 },
            { opacity: 1, ease: 'power2.out' },
            0.5
          );
      });

      const cards = pillarsRef.current?.querySelectorAll('.pillar-item');
      if (cards && cards.length > 0) {
        gsap.fromTo(
          cards,
          { y: 32, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: pillarsRef.current,
              start: 'top 76%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="craftsmanship"
      className="relative bg-[#542B22] text-[#FFF7EB]"
    >
      {/* Part 1: Pinned Full-Bleed Zoom Cinema Stage */}
      <div
        ref={zoomWrapRef}
        className="relative h-[85vh] md:h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#2E1410]"
      >
        <div
          ref={zoomBoxRef}
          className="relative w-[90vw] h-[64vh] md:w-[44vw] md:h-[56vh] overflow-hidden border border-[#C58B32]/40 will-change-[width,height]"
        >
          <img
            ref={zoomImgRef}
            src="/images/craft-loom.jpg"
            alt="Master weaver interlocking antique gold zari into deep maroon mulberry silk on a wooden pit loom"
            className="h-full w-full object-cover will-change-transform"
            loading="lazy"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[#260E0A]/45"
          />

          {/* Centered Editorial Title */}
          <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
            <span className="font-mono-editorial text-[10px] tracking-[0.3em] uppercase text-[#DFB773]">
              04 / Handloom Craftsmanship
            </span>
            <h2
              ref={zoomTitleRef}
              className="mt-4 max-w-4xl font-serif-luxury text-[clamp(2.4rem,6vw,5.8rem)] font-normal leading-[0.96] tracking-tight text-[#FFF7EB]"
            >
              Woven by Hand, <br />
              <span className="italic text-[#DFB773]">Blessed by Heritage</span>
            </h2>
          </div>

          {/* Corner Specs */}
          <div
            ref={zoomMetaRef}
            className="absolute inset-x-6 bottom-6 flex items-center justify-between font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#FFF7EB]/85"
          >
            <span>100% Pure Mulberry Silk</span>
            <span>Tested Silver-Gold Zari</span>
          </div>
        </div>
      </div>

      {/* Part 2: Macro Textile Study & Weaving Pillars */}
      <div
        ref={pillarsRef}
        className="mx-auto max-w-[1440px] px-5 py-24 sm:px-10 sm:py-32 lg:px-14"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div
              data-cursor="ZARI"
              className="editorial-frame relative aspect-[3/4] overflow-hidden border border-[#C58B32]/30 bg-[#3B1D17]"
            >
              <img
                src="/images/craft-zari.jpg"
                alt="Macro view of gold zari peacock and lotus motifs woven into deep maroon silk"
                className="editorial-img h-full w-full object-cover"
                loading="lazy"
              />
            </div>
            <p className="mt-3 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#DFB773]/80">
              Macro Study — Yeola Asavali &amp; Mor Pallu
            </p>
          </div>

          <div className="lg:col-span-7 space-y-10">
            <div className="pillar-item border-b border-[#FFF7EB]/15 pb-8">
              <p className="font-devanagari text-xl text-[#DFB773]">
                कलाकुसर आणि अस्सल जरीचा संगम
              </p>
              <h3 className="mt-2 font-serif-luxury text-3xl sm:text-5xl font-normal text-[#FFF7EB]">
                Anatomy of an Heirloom Saree
              </h3>
              <p className="mt-4 text-base font-light leading-relaxed text-[#FFF7EB]/75 max-w-2xl">
                Every Kulswamini saree undergoes 14 hand-inspections—from raw
                silk reeling and natural mineral dyeing to zari purity testing
                and reverse-side knot finishing.
              </p>
            </div>

            <div className="space-y-8">
              {CRAFTSMANSHIP_PILLARS.map((pillar) => (
                <div
                  key={pillar.code}
                  className="pillar-item grid grid-cols-1 sm:grid-cols-12 gap-3 border-b border-[#FFF7EB]/12 pb-7"
                >
                  <span className="sm:col-span-3 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#C58B32]">
                    {pillar.code}
                  </span>
                  <div className="sm:col-span-9">
                    <h4 className="font-serif-luxury text-2xl font-normal text-[#FFF7EB]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm sm:text-base font-light leading-relaxed text-[#FFF7EB]/75">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
