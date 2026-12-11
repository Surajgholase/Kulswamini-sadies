import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, Plus, Check, Eye } from 'lucide-react';
import {
  SAREE_PRODUCTS,
  type CollectionCategory,
  type SareeProduct,
} from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

export type FilterOption = 'All' | CollectionCategory | 'Wishlist';

interface BestsellersSectionProps {
  activeFilter: FilterOption;
  onFilterChange: (filter: FilterOption) => void;
  wishlistIds: string[];
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: SareeProduct) => void;
  onQuickView: (product: SareeProduct) => void;
  recentlyAddedId: string | null;
}

const FILTER_TABS: FilterOption[] = [
  'All',
  'Paithani',
  'Banarasi',
  'Silk',
  'Designer',
  'Wishlist',
];

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export function BestsellersSection({
  activeFilter,
  onFilterChange,
  wishlistIds,
  onToggleWishlist,
  onAddToBag,
  onQuickView,
  recentlyAddedId,
}: BestsellersSectionProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredProducts = SAREE_PRODUCTS.filter((p) => {
    if (activeFilter === 'All') return true;
    if (activeFilter === 'Wishlist') return wishlistIds.includes(p.id);
    return p.collection === activeFilter;
  });

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !gridRef.current) return;

    const items = gridRef.current.querySelectorAll('.bestseller-plate');
    gsap.fromTo(
      items,
      { y: 28, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      }
    );
  }, [activeFilter]);

  return (
    <section
      id="bestsellers"
      className="relative bg-[#FFF7EB] text-[#542B22] py-24 sm:py-32 lg:py-40 border-b border-[#542B22]/15"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 border-b border-[#542B22]/15 pb-8">
          <div>
            <p className="font-mono-editorial text-[11px] tracking-[0.26em] uppercase text-[#861C2D]">
              06 / The Salon Bestsellers
            </p>
            <h2 className="mt-2 font-serif-luxury text-[clamp(2.6rem,5.2vw,4.8rem)] font-normal leading-[0.96] tracking-tight">
              Curated <span className="italic text-[#861C2D]">Creations</span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter sarees by collection"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onFilterChange(tab)}
                  className={`border px-4 py-2 font-mono-editorial text-[10px] tracking-[0.2em] uppercase transition-all duration-300 ${
                    isActive
                      ? 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB]'
                      : 'border-[#542B22]/20 bg-transparent text-[#542B22] hover:border-[#C58B32] hover:text-[#861C2D]'
                  }`}
                >
                  {tab === 'Wishlist' ? `Saved (${wishlistIds.length})` : tab}
                </button>
              );
            })}
          </div>
        </div>

        {/* Empty Wishlist State */}
        {filteredProducts.length === 0 ? (
          <div className="py-24 text-center border-b border-[#542B22]/12">
            <p className="font-serif-luxury text-3xl text-[#542B22]">
              Your saved archive is currently empty.
            </p>
            <p className="mt-2 text-sm text-[#542B22]/70">
              Select the heart icon on any saree to curate your personal
              trousseau shortlist.
            </p>
            <button
              type="button"
              onClick={() => onFilterChange('All')}
              className="mt-6 border border-[#861C2D] px-6 py-3 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#861C2D] hover:bg-[#861C2D] hover:text-[#FFF7EB] transition-colors"
            >
              View All Sarees
            </button>
          </div>
        ) : (
          <div
            ref={gridRef}
            className="mt-12 sm:mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
          >
            {filteredProducts.map((product) => {
              const isWishlisted = wishlistIds.includes(product.id);
              const isAdded = recentlyAddedId === product.id;

              return (
                <article
                  key={product.id}
                  className="bestseller-plate group flex flex-col justify-between"
                >
                  <div>
                    {/* Architectural Photo Plate (Dual-Image Crossfade on Hover) */}
                    <div
                      data-cursor="VIEW"
                      onClick={() => onQuickView(product)}
                      className="relative aspect-[3/4] w-full cursor-pointer overflow-hidden border border-[#542B22]/15 bg-[#EFE2CF]"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                        loading="lazy"
                      />
                      <img
                        src={product.secondaryImage}
                        alt={`${product.name} alternate detail`}
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100"
                        loading="lazy"
                      />

                      {product.badge && (
                        <span className="absolute top-4 left-4 bg-[#861C2D] px-3 py-1 font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#FFF7EB]">
                          {product.badge}
                        </span>
                      )}

                      {/* Wishlist Toggle */}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleWishlist(product.id);
                        }}
                        aria-label={
                          isWishlisted
                            ? `Remove ${product.name} from wishlist`
                            : `Save ${product.name} to wishlist`
                        }
                        className={`absolute top-4 right-4 flex h-9 w-9 items-center justify-center border transition-colors duration-300 ${
                          isWishlisted
                            ? 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB]'
                            : 'border-[#542B22]/20 bg-[#FFF7EB]/90 text-[#542B22] hover:border-[#861C2D] hover:text-[#861C2D]'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${
                            isWishlisted ? 'fill-current' : ''
                          }`}
                        />
                      </button>

                      {/* Quick View Reveal Bar */}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-full bg-[#260E0A]/75 px-4 py-2.5 text-[#FFF7EB] backdrop-blur-sm transition-transform duration-500 ease-out group-hover:translate-y-0 flex items-center justify-between">
                        <span className="font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#DFB773]">
                          {product.weaveHours} • {product.origin}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono-editorial text-[9px] tracking-[0.2em] uppercase">
                          <Eye className="h-3.5 w-3.5" />
                          Inspect
                        </span>
                      </div>
                    </div>

                    {/* Product Metadata */}
                    <div className="mt-5">
                      <div className="flex items-center justify-between font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#C58B32]">
                        <span>{product.collection}</span>
                        <span className="text-[#542B22]/60">
                          {product.zariSpec}
                        </span>
                      </div>
                      <p className="mt-2 font-devanagari text-sm text-[#861C2D]">
                        {product.marathiName}
                      </p>
                      <h3
                        onClick={() => onQuickView(product)}
                        className="mt-0.5 cursor-pointer font-serif-luxury text-2xl font-normal leading-snug text-[#542B22] hover:text-[#861C2D] transition-colors"
                      >
                        {product.name}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#542B22]/75 line-clamp-2 font-light">
                        {product.story}
                      </p>
                    </div>
                  </div>

                  {/* Price & Functional Bag Bar */}
                  <div className="mt-5 flex items-center justify-between border-t border-[#542B22]/15 pt-4">
                    <div>
                      <span className="block font-mono-editorial text-[9px] tracking-[0.18em] uppercase text-[#542B22]/55">
                        Atelier Price
                      </span>
                      <span className="font-serif-luxury text-2xl font-medium text-[#542B22]">
                        {formatINR(product.price)}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        className="border border-[#542B22]/25 px-3.5 py-2.5 font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22] hover:border-[#542B22] transition-colors"
                      >
                        Details
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToBag(product)}
                        className={`inline-flex items-center gap-1.5 border px-4 py-2.5 font-mono-editorial text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                          isAdded
                            ? 'border-[#C58B32] bg-[#C58B32] text-[#260E0A]'
                            : 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB] hover:bg-[#542B22] hover:border-[#542B22]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>Added</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3.5 w-3.5" />
                            <span>Add to Bag</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
