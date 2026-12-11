import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import {
  COLLECTION_CHAPTERS,
  type CollectionCategory,
} from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

interface CollectionShowcaseProps {
  onSelectCollection: (cat: CollectionCategory) => void;
}

export function CollectionShowcase({
  onSelectCollection,
}: CollectionShowcaseProps) {
  const horizontalWrapperRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const alternatingRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      // Desktop horizontal pinned runway
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const track = horizontalTrackRef.current;
        const wrapper = horizontalWrapperRef.current;
        if (!track || !wrapper) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - window.innerWidth + 112);

        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: wrapper,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            end: () => `+=${getScrollDistance()}`,
          },
        });
      });

      // Alternating editorial sections masked reveal
      const blocks = alternatingRef.current?.querySelectorAll('.alt-chapter');
      blocks?.forEach((block) => {
        const media = block.querySelector('.alt-media');
        const copy = block.querySelector('.alt-copy');

        if (media) {
          gsap.fromTo(
            media,
            { clipPath: 'inset(0% 0% 100% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.25,
              ease: 'power4.inOut',
              scrollTrigger: {
                trigger: block,
                start: 'top 76%',
                once: true,
              },
            }
          );
        }

        if (copy) {
          gsap.fromTo(
            copy,
            { y: 36, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.95,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: block,
                start: 'top 72%',
                once: true,
              },
            }
          );
        }
      });
    });

    return () => ctx.revert();
  }, []);

  const handleExplore = (cat: CollectionCategory) => {
    onSelectCollection(cat);
    document
      .querySelector('#bestsellers')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="collections"
      className="relative bg-[#542B22] text-[#FFF7EB] overflow-x-clip"
    >
      {/* Part 1: Horizontal Scrolling Collection Runway */}
      <div
        ref={horizontalWrapperRef}
        className="relative overflow-hidden py-20 lg:py-0 lg:h-[100svh] lg:flex lg:flex-col lg:justify-center border-b border-[#FFF7EB]/12"
      >
        <div className="mx-auto w-full max-w-[1440px] px-5 sm:px-10 lg:px-14 mb-8 lg:mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="font-mono-editorial text-[10px] tracking-[0.28em] uppercase text-[#C58B32]">
              02 / Curated Weaving Houses
            </p>
            <h2 className="mt-2 font-serif-luxury text-4xl sm:text-6xl font-normal tracking-tight text-[#FFF7EB]">
              The Signature <span className="italic text-[#DFB773]">Archives</span>
            </h2>
          </div>
          <p className="font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#FFF7EB]/65">
            Scroll to traverse the runway →
          </p>
        </div>

        {/* Horizontal Track */}
        <div
          ref={horizontalTrackRef}
          className="flex flex-col lg:flex-row gap-8 lg:gap-10 px-5 sm:px-10 lg:px-14 will-change-transform"
        >
          {COLLECTION_CHAPTERS.map((ch) => (
            <article
              key={ch.id}
              data-cursor="EXPLORE"
              onClick={() => handleExplore(ch.category)}
              className="group editorial-frame cursor-pointer flex-shrink-0 w-full lg:w-[44vw] xl:w-[38vw] border border-[#FFF7EB]/15 bg-[#44211A] p-4 sm:p-5 transition-colors duration-500 hover:border-[#C58B32]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                <div className="sm:col-span-6 aspect-[3/4] overflow-hidden bg-[#2D1410]">
                  <img
                    src={ch.image}
                    alt={`${ch.title} editorial saree`}
                    className="editorial-img h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
                <div className="sm:col-span-6 flex flex-col justify-between h-full py-1">
                  <div>
                    <div className="flex items-center justify-between font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
                      <span>Series {ch.number}</span>
                      <span>{ch.category}</span>
                    </div>
                    <p className="mt-4 font-devanagari text-lg text-[#DFB773]">
                      {ch.marathiTitle}
                    </p>
                    <h3 className="mt-1 font-serif-luxury text-3xl sm:text-4xl font-normal text-[#FFF7EB]">
                      {ch.title}
                    </h3>
                    <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#FFF7EB]/75 font-light">
                      {ch.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#FFF7EB]/12 pt-4 flex items-center justify-between">
                    <span className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#FFF7EB]/60">
                      {ch.origin}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#DFB773] group-hover:translate-x-1 transition-transform">
                      <span>View Edit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Part 2: Large Alternating Editorial Sections */}
      <div
        ref={alternatingRef}
        className="bg-[#FFF7EB] text-[#542B22] py-20 sm:py-28 lg:py-36"
      >
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14 space-y-24 sm:space-y-32">
          {COLLECTION_CHAPTERS.map((chapter, idx) => {
            const isEven = idx % 2 === 1;
            return (
              <div
                key={chapter.id}
                className="alt-chapter grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center"
              >
                <div
                  className={`lg:col-span-6 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                >
                  <div
                    data-cursor="VIEW"
                    onClick={() => handleExplore(chapter.category)}
                    className="alt-media editorial-frame cursor-pointer relative aspect-[3/4] w-full overflow-hidden bg-[#EBDCC7]"
                  >
                    <img
                      src={chapter.image}
                      alt={chapter.title}
                      className="editorial-img h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="pointer-events-none absolute top-5 left-5 bg-[#FFF7EB]/92 px-3 py-1.5 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#861C2D]">
                      {chapter.number} — {chapter.category}
                    </div>
                  </div>
                </div>

                <div
                  className={`alt-copy lg:col-span-6 ${
                    isEven ? 'lg:order-1 lg:pr-10' : 'lg:order-2 lg:pl-10'
                  }`}
                >
                  <p className="font-mono-editorial text-[11px] tracking-[0.24em] uppercase text-[#C58B32]">
                    {chapter.origin}
                  </p>
                  <p className="mt-3 font-devanagari text-2xl text-[#861C2D]">
                    {chapter.marathiTitle}
                  </p>
                  <h3 className="mt-1 font-serif-luxury text-4xl sm:text-6xl font-normal tracking-tight text-[#542B22]">
                    {chapter.title}
                  </h3>
                  <p className="mt-2 font-serif-luxury italic text-xl sm:text-2xl text-[#542B22]/75">
                    {chapter.subtitle}
                  </p>

                  <p className="mt-6 text-base sm:text-lg leading-[1.75] text-[#542B22]/85 font-light max-w-xl">
                    {chapter.description}
                  </p>

                  <div className="mt-8 border-t border-[#542B22]/15 pt-5 flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <span className="block font-mono-editorial text-[9px] tracking-[0.22em] uppercase text-[#542B22]/55">
                        Technique
                      </span>
                      <span className="mt-1 block text-sm text-[#542B22]">
                        {chapter.technique}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleExplore(chapter.category)}
                      className="inline-flex items-center gap-2 border border-[#861C2D] px-6 py-3 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#861C2D] transition-colors duration-300 hover:bg-[#861C2D] hover:text-[#FFF7EB]"
                    >
                      <span>Shop {chapter.category}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
