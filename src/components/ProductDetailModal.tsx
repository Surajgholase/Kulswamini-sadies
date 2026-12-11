import { useEffect, useState } from 'react';
import { X, Heart, Plus, ShieldCheck, Sparkles } from 'lucide-react';
import type { SareeProduct } from '../data/sarees';

interface ProductDetailModalProps {
  product: SareeProduct | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToBag: (product: SareeProduct) => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToBag,
}: ProductDetailModalProps) {
  const [activeImg, setActiveImg] = useState<'main' | 'secondary'>('main');

  useEffect(() => {
    setActiveImg('main');
    if (!product) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const displaySrc =
    activeImg === 'main' ? product.image : product.secondaryImage;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={product.name}
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#260E0A]/75 backdrop-blur-sm p-3 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative grid max-h-[92vh] w-full max-w-5xl grid-cols-1 lg:grid-cols-12 overflow-y-auto bg-[#FFF7EB] text-[#542B22] border border-[#C58B32]/40 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close saree details"
          className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center border border-[#542B22]/20 bg-[#FFF7EB]/90 text-[#542B22] hover:bg-[#861C2D] hover:text-[#FFF7EB] transition-colors"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left Editorial Gallery */}
        <div className="lg:col-span-6 bg-[#EFE2CF] p-5 sm:p-7 flex flex-col justify-between">
          <div className="aspect-[3/4] max-h-[54vh] mx-auto w-auto max-w-full overflow-hidden border border-[#542B22]/15">
            <img
              src={displaySrc}
              alt={product.name}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setActiveImg('main')}
              className={`border py-2 font-mono-editorial text-[10px] tracking-[0.2em] uppercase transition-colors ${
                activeImg === 'main'
                  ? 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB]'
                  : 'border-[#542B22]/20 text-[#542B22] hover:border-[#861C2D]'
              }`}
            >
              Full Drape
            </button>
            <button
              type="button"
              onClick={() => setActiveImg('secondary')}
              className={`border py-2 font-mono-editorial text-[10px] tracking-[0.2em] uppercase transition-colors ${
                activeImg === 'secondary'
                  ? 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB]'
                  : 'border-[#542B22]/20 text-[#542B22] hover:border-[#861C2D]'
              }`}
            >
              Zari &amp; Weave Detail
            </button>
          </div>
        </div>

        {/* Right Atelier Dossier */}
        <div className="lg:col-span-6 p-5 sm:p-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-3 font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
              <span>{product.collection}</span>
              <span>•</span>
              <span>{product.origin}</span>
            </div>

            <p className="mt-3 font-devanagari text-lg text-[#861C2D]">
              {product.marathiName}
            </p>
            <h3 className="mt-1 font-serif-luxury text-2xl sm:text-3xl font-normal leading-tight pr-8">
              {product.name}
            </h3>

            <p className="mt-3 font-serif-luxury text-2xl sm:text-3xl text-[#861C2D]">
              {formatINR(product.price)}
            </p>
            <p className="font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#542B22]/55">
              Inclusive of Silk Mark Certificate &amp; Insured Delivery
            </p>

            <p className="mt-4 text-sm font-light leading-relaxed text-[#542B22]/85">
              {product.story}
            </p>

            {/* Specifications Table */}
            <dl className="mt-5 space-y-2 border-t border-b border-[#542B22]/15 py-3.5 text-xs">
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/60">
                  Weave Time
                </dt>
                <dd className="col-span-2">{product.weaveHours}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/60">
                  Zari Purity
                </dt>
                <dd className="col-span-2">{product.zariSpec}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/60">
                  Fabric
                </dt>
                <dd className="col-span-2">{product.fabric}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/60">
                  Blouse
                </dt>
                <dd className="col-span-2">{product.blouse}</dd>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <dt className="font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#542B22]/60">
                  Care
                </dt>
                <dd className="col-span-2">{product.care}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product);
                  onClose();
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 border border-[#861C2D] bg-[#861C2D] px-6 py-4 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] transition-colors hover:bg-[#542B22] hover:border-[#542B22]"
              >
                <Plus className="h-4 w-4" />
                <span>Add to Shopping Bag</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label={isWishlisted ? 'Remove from saved' : 'Save saree'}
                className={`flex h-[50px] w-[50px] items-center justify-center border transition-colors ${
                  isWishlisted
                    ? 'border-[#861C2D] bg-[#861C2D] text-[#FFF7EB]'
                    : 'border-[#542B22]/25 text-[#542B22] hover:border-[#861C2D]'
                }`}
              >
                <Heart
                  className={`h-4 w-4 ${isWishlisted ? 'fill-current' : ''}`}
                />
              </button>
            </div>

            <div className="flex items-center justify-between text-[11px] text-[#542B22]/70 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 text-[#C58B32]" />
                Handloom Mark Certified
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="h-3.5 w-3.5 text-[#C58B32]" />
                Muslin Heirloom Trunk Included
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
