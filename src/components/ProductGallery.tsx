import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Plus, Eye } from 'lucide-react';
import { SAREE_PRODUCTS, type SareeProduct } from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

interface ProductGalleryProps {
  onQuickView: (product: SareeProduct) => void;
  onAddToBag: (product: SareeProduct) => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export function ProductGallery({
  onQuickView,
  onAddToBag,
}: ProductGalleryProps) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add('(min-width: 1024px)', () => {
        const cols = sectionRef.current?.querySelectorAll<HTMLElement>('.gal-col');
        cols?.forEach((col) => {
          const speed = Number(col.dataset.speed || 0);
          gsap.fromTo(
            col,
            { y: -speed },
            {
              y: speed,
              ease: 'none',
              scrollTrigger: {
                trigger: sectionRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            }
          );
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const col1 = [SAREE_PRODUCTS[0], SAREE_PRODUCTS[3]];
  const col2 = [SAREE_PRODUCTS[1], SAREE_PRODUCTS[4]];
  const col3 = [SAREE_PRODUCTS[2], SAREE_PRODUCTS[5]];

  const renderPlate = (product: SareeProduct, aspectClass: string) => (
    <article
      key={product.id}
      data-cursor="DRAPE"
      className="group editorial-frame relative border border-[#542B22]/15 bg-[#F5EAD8] overflow-hidden"
    >
      <div
        onClick={() => onQuickView(product)}
        className={`cursor-pointer relative w-full overflow-hidden ${aspectClass}`}
      >
        <img
          src={product.image}
          alt={product.name}
          className="editorial-img h-full w-full object-cover"
          loading="lazy"
        />

        {/* Subtle gradient floor for legibility */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#260E0A]/80 via-[#260E0A]/25 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95"
        />

        {/* Top Corner Origin Tag */}
        <div className="pointer-events-none absolute top-4 left-4 bg-[#FFF7EB]/90 px-2.5 py-1 font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#542B22]">
          {product.origin}
        </div>

        {/* Bottom Editorial Caption Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-5 text-[#FFF7EB]">
          <p className="font-devanagari text-sm text-[#DFB773]">
            {product.marathiName}
          </p>
          <div className="mt-1 flex items-end justify-between gap-3">
            <div>
              <h3 className="font-serif-luxury text-xl sm:text-2xl font-normal leading-tight">
                {product.name}
              </h3>
              <p className="mt-1 font-mono-editorial text-xs tracking-wider text-[#FFF7EB]/85">
                {formatINR(product.price)}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onQuickView(product);
                }}
                aria-label={`Inspect ${product.name}`}
                className="flex h-9 w-9 items-center justify-center border border-[#FFF7EB]/40 bg-[#260E0A]/45 text-[#FFF7EB] backdrop-blur-sm transition-colors hover:border-[#C58B32] hover:bg-[#C58B32] hover:text-[#260E0A]"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onAddToBag(product);
                }}
                aria-label={`Add ${product.name} to bag`}
                className="flex h-9 w-9 items-center justify-center border border-[#C58B32] bg-[#861C2D] text-[#FFF7EB] transition-transform duration-300 hover:rotate-90 hover:bg-[#C58B32] hover:text-[#260E0A]"
              >
                <Plus className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative bg-[#FFF7EB] text-[#542B22] py-20 sm:py-28 lg:py-36 border-t border-[#542B22]/12 overflow-hidden"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#542B22]/15 pb-8">
          <div>
            <p className="font-mono-editorial text-[11px] tracking-[0.26em] uppercase text-[#861C2D]">
              03 / Editorial Lookbook
            </p>
            <h2 className="mt-2 font-serif-luxury text-[clamp(2.6rem,5.5vw,5rem)] font-normal leading-[0.96] tracking-tight">
              Cinematic <span className="italic text-[#861C2D]">Drapes</span>
            </h2>
          </div>
          <p className="max-w-md text-sm sm:text-base font-light leading-relaxed text-[#542B22]/80">
            Photographed across heritage sandstone courtyards and quiet teak
            galleries—each frame celebrates the architectural fall of pure silk.
          </p>
        </div>

        {/* 3-Column Parallax Gallery */}
        <div className="mt-14 sm:mt-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-start">
          <div data-speed="-42" className="gal-col space-y-6 lg:space-y-8">
            {col1.map((item) => renderPlate(item, 'aspect-[3/4]'))}
          </div>

          <div
            data-speed="48"
            className="gal-col space-y-6 lg:space-y-8 lg:mt-16"
          >
            {col2.map((item) => renderPlate(item, 'aspect-[4/5]'))}
          </div>

          <div
            data-speed="-28"
            className="gal-col space-y-6 lg:space-y-8 md:col-span-2 lg:col-span-1 lg:mt-6"
          >
            {col3.map((item) => renderPlate(item, 'aspect-[3/4]'))}
          </div>
        </div>
      </div>
    </section>
  );
}
