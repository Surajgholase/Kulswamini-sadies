import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight } from 'lucide-react';
import { BRAND_CONTACT } from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

export function SignatureCampaign() {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const ctaWrapRef = useRef<HTMLDivElement>(null);
  const mediaMaskRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Opposing horizontal kinetic marquee + scroll velocity skew
      if (row1Ref.current && row2Ref.current) {
        gsap.to(row1Ref.current, {
          xPercent: -18,
          ease: 'none',
          scrollTrigger: {
            trigger: marqueeRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        });

        gsap.fromTo(
          row2Ref.current,
          { xPercent: -18 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: marqueeRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.6,
            },
          }
        );

        ScrollTrigger.create({
          trigger: marqueeRef.current,
          start: 'top bottom',
          end: 'bottom top',
          onUpdate: (self) => {
            const vel = gsap.utils.clamp(-8, 8, self.getVelocity() / 320);
            gsap.to(row1Ref.current, {
              skewX: -vel,
              duration: 0.35,
              overwrite: 'auto',
            });
            gsap.to(row2Ref.current, {
              skewX: vel,
              duration: 0.35,
              overwrite: 'auto',
            });
          },
        });
      }

      // Circular clip-path expansion inspired by luxury campaign reveal
      if (ctaWrapRef.current && mediaMaskRef.current) {
        gsap.fromTo(
          mediaMaskRef.current,
          { clipPath: 'circle(14% at 50% 50%)' },
          {
            clipPath: 'circle(78% at 50% 50%)',
            ease: 'none',
            scrollTrigger: {
              trigger: ctaWrapRef.current,
              start: 'top 75%',
              end: 'bottom bottom',
              scrub: true,
            },
          }
        );
      }

      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll('.camp-word');
        gsap.fromTo(
          words,
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 1.0,
            stagger: 0.08,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: ctaWrapRef.current,
              start: 'top 45%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const marqueeTokens = [
    'Kulswamini Saree',
    'Yeola Paithani',
    'Banarasi Katan',
    'परंपरा • सौंदर्य • विश्वास',
  ];

  return (
    <section className="relative bg-[#861C2D] text-[#FFF7EB] overflow-hidden">
      {/* Part 1: Kinetic Editorial Marquee */}
      <div
        ref={marqueeRef}
        className="border-y border-[#FFF7EB]/20 py-10 sm:py-14 select-none overflow-hidden"
      >
        <div
          ref={row1Ref}
          className="flex whitespace-nowrap gap-8 sm:gap-14 will-change-transform"
        >
          {[...marqueeTokens, ...marqueeTokens, ...marqueeTokens].map(
            (token, idx) => (
              <span
                key={`r1-${idx}`}
                className="inline-flex items-center gap-8 sm:gap-14 font-serif-luxury text-[clamp(2.8rem,6.5vw,6rem)] leading-none tracking-tight"
              >
                <span>{token}</span>
                <span className="text-[#C58B32] text-2xl sm:text-4xl">✦</span>
              </span>
            )
          )}
        </div>

        <div
          ref={row2Ref}
          className="mt-4 flex whitespace-nowrap gap-8 sm:gap-14 will-change-transform"
        >
          {[...marqueeTokens, ...marqueeTokens, ...marqueeTokens]
            .reverse()
            .map((token, idx) => (
              <span
                key={`r2-${idx}`}
                className="inline-flex items-center gap-8 sm:gap-14 font-serif-luxury text-[clamp(2.8rem,6.5vw,6rem)] leading-none tracking-tight text-stroke-ivory"
              >
                <span>{token}</span>
                <span className="text-[#DFB773] text-2xl sm:text-4xl not-italic">
                  ✦
                </span>
              </span>
            ))}
        </div>
      </div>

      {/* Part 2: Sticky Circular Reveal Full-Width Campaign */}
      <div
        ref={ctaWrapRef}
        className="relative h-[135svh] bg-[#2E1410]"
      >
        <div className="sticky top-0 h-[100svh] w-full overflow-hidden flex items-center justify-center">
          <div
            ref={mediaMaskRef}
            className="absolute inset-0 will-change-[clip-path]"
            style={{ clipPath: 'circle(78% at 50% 50%)' }}
          >
            <img
              src="/images/col-paithani.jpg"
              alt="Kulswamini Saree Royal Bridal Campaign on sandstone palace steps"
              className="h-full w-full object-cover object-[50%_20%]"
              loading="lazy"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#260E0A]/80 via-[#260E0A]/35 to-[#260E0A]/45"
            />
          </div>

          {/* Campaign Overlay Typography */}
          <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
            <p className="font-mono-editorial text-[11px] tracking-[0.3em] uppercase text-[#DFB773]">
              05 / Signature Bridal Campaign • {new Date().getFullYear()}
            </p>
            <p className="mt-3 font-devanagari text-xl sm:text-2xl text-[#FFF7EB]/95">
              राजेशाही नववधू सोहळा
            </p>
            <h2
              ref={titleRef}
              className="mt-3 font-serif-luxury text-[clamp(3rem,8vw,7rem)] font-normal leading-[0.9] tracking-tight text-[#FFF7EB]"
            >
              <span className="reveal-line-wrap mr-[0.2em]">
                <span className="camp-word inline-block">Draped</span>
              </span>
              <span className="reveal-line-wrap mr-[0.2em]">
                <span className="camp-word inline-block italic text-[#DFB773]">
                  for
                </span>
              </span>
              <span className="reveal-line-wrap">
                <span className="camp-word inline-block">Eternity</span>
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm sm:text-base font-light leading-relaxed text-[#FFF7EB]/85">
              Bespoke trousseau curation and heirloom bridal Paithanis, styled
              privately for weddings across Pune, Mumbai, and worldwide.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <button
                type="button"
                onClick={() =>
                  document
                    .querySelector('#bestsellers')
                    ?.scrollIntoView({ behavior: 'smooth' })
                }
                data-cursor="SHOP"
                className="inline-flex items-center gap-3 border border-[#C58B32] bg-[#FFF7EB] px-8 py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#542B22] transition-colors duration-300 hover:bg-[#C58B32] hover:text-[#260E0A]"
              >
                <span>Shop Bestsellers</span>
                <ArrowDownRight className="h-4 w-4" />
              </button>

              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=Namaste%20Kulswamini%20Saree%2C%20I%20would%20like%20to%20book%20a%20private%20bridal%20trousseau%20consultation.`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#FFF7EB]/45 bg-[#260E0A]/40 backdrop-blur-sm px-7 py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] transition-colors duration-300 hover:border-[#DFB773] hover:text-[#DFB773]"
              >
                <span>Book Bridal Salon</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
