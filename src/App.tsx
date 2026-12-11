import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, X } from 'lucide-react';

import { CustomCursor } from './components/CustomCursor';
import { CinematicIntro } from './components/CinematicIntro';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandStory } from './components/BrandStory';
import { CollectionShowcase } from './components/CollectionShowcase';
import { ProductGallery } from './components/ProductGallery';
import { CraftsmanshipSection } from './components/CraftsmanshipSection';
import { SignatureCampaign } from './components/SignatureCampaign';
import {
  BestsellersSection,
  type FilterOption,
} from './components/BestsellersSection';
import { ProductDetailModal } from './components/ProductDetailModal';
import {
  ShoppingBagDrawer,
  type CartItem,
} from './components/ShoppingBagDrawer';
import { InstagramFooter } from './components/InstagramFooter';
import { NotFoundPage } from './components/NotFoundPage';
import {
  BRAND_CONTACT,
  type CollectionCategory,
  type SareeProduct,
} from './data/sarees';

gsap.registerPlugin(ScrollTrigger);

const isHomeRoute = (pathname: string) =>
  pathname === '/' || pathname === '/index.html';

export function App() {
  const [pathname, setPathname] = useState(() => window.location.pathname);
  const [introDone, setIntroDone] = useState(
    () => !isHomeRoute(window.location.pathname)
  );
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('kulswamini_wishlist');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [bagItems, setBagItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('kulswamini_bag');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [bagOpen, setBagOpen] = useState(false);
  const [inspectProduct, setInspectProduct] = useState<SareeProduct | null>(
    null
  );
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [toast, setToast] = useState<{
    message: string;
    showBagBtn?: boolean;
  } | null>(null);

  const isNotFound = !isHomeRoute(pathname);

  // Listen to browser navigation
  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Dynamic page titles & meta descriptions
  useEffect(() => {
    const descMeta = document.querySelector('meta[name="description"]');
    if (isNotFound) {
      document.title = `Page Not Found (404) | ${BRAND_CONTACT.brandName}`;
      descMeta?.setAttribute(
        'content',
        'The requested Kulswamini Saree archive page could not be found. Return to explore our Yeola Paithani, Banarasi, and Silk collections.'
      );
      return;
    }

    if (inspectProduct) {
      document.title = `${inspectProduct.name} | ${BRAND_CONTACT.brandName}`;
      descMeta?.setAttribute('content', inspectProduct.story);
      return;
    }

    if (activeFilter !== 'All') {
      document.title = `${activeFilter} Collection | ${BRAND_CONTACT.brandName}`;
      return;
    }

    document.title = `${BRAND_CONTACT.brandName} | Luxury Maharashtrian Paithani & Silk Atelier`;
    descMeta?.setAttribute(
      'content',
      `${BRAND_CONTACT.brandName} (${BRAND_CONTACT.marathiName}) — ${BRAND_CONTACT.tagline}. Handwoven Yeola Paithani, Banarasi Katan, Pure Temple Silk, and Couture Designer Sarees.`
    );
  }, [isNotFound, inspectProduct, activeFilter]);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger on homepage
  useEffect(() => {
    if (isNotFound) return;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, [isNotFound]);

  useEffect(() => {
    try {
      localStorage.setItem('kulswamini_wishlist', JSON.stringify(wishlistIds));
    } catch {
      // ignore storage errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem('kulswamini_bag', JSON.stringify(bagItems));
    } catch {
      // ignore storage errors
    }
  }, [bagItems]);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(id);
      setToast({
        message: exists
          ? 'Removed from your saved archive.'
          : 'Saved to your personal trousseau shortlist.',
      });
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  const handleAddToBag = (product: SareeProduct) => {
    setBagItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + 1 }
            : i
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setRecentlyAddedId(product.id);
    setToast({
      message: `Added "${product.name}" to your bag.`,
      showBagBtn: true,
    });
    window.setTimeout(() => setRecentlyAddedId(null), 1500);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setBagItems((prev) =>
      prev
        .map((item) =>
          item.product.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setBagItems((prev) => prev.filter((item) => item.product.id !== id));
  };

  const handleSelectCollection = (cat: CollectionCategory) => {
    setActiveFilter(cat);
  };

  const handleFilterWishlist = () => {
    setActiveFilter('Wishlist');
    document.querySelector('#bestsellers')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    window.history.pushState({}, '', '/');
    setPathname('/');
    setIntroDone(true);
    window.scrollTo({ top: 0 });
  };

  if (isNotFound) {
    return <NotFoundPage onReturnHome={handleReturnHome} />;
  }

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-[#FFF7EB] text-[#542B22]">
      <CustomCursor />

      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

      <Navbar
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenBag={() => setBagOpen(true)}
        onFilterWishlist={handleFilterWishlist}
      />

      <main className="overflow-x-clip">
        <HeroSection introDone={introDone} />
        <BrandStory />
        <CollectionShowcase onSelectCollection={handleSelectCollection} />
        <ProductGallery
          onQuickView={setInspectProduct}
          onAddToBag={handleAddToBag}
        />
        <CraftsmanshipSection />
        <SignatureCampaign />
        <BestsellersSection
          activeFilter={activeFilter}
          onFilterChange={setActiveFilter}
          wishlistIds={wishlistIds}
          onToggleWishlist={handleToggleWishlist}
          onAddToBag={handleAddToBag}
          onQuickView={setInspectProduct}
          recentlyAddedId={recentlyAddedId}
        />
      </main>

      <InstagramFooter onSelectCollection={handleSelectCollection} />

      <ProductDetailModal
        product={inspectProduct}
        isWishlisted={
          inspectProduct ? wishlistIds.includes(inspectProduct.id) : false
        }
        onClose={() => setInspectProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToBag={handleAddToBag}
      />

      <ShoppingBagDrawer
        isOpen={bagOpen}
        items={bagItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveItem}
        onClearBag={() => setBagItems([])}
      />

      {/* Global Success Toast Notification */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-4 right-4 left-4 sm:left-auto z-[75] flex items-center justify-between gap-4 border border-[#C58B32] bg-[#542B22] px-4 py-3 text-[#FFF7EB] shadow-xl sm:max-w-sm"
        >
          <div className="flex items-center gap-2.5 text-xs">
            <Check className="h-4 w-4 shrink-0 text-[#DFB773]" />
            <span>{toast.message}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {toast.showBagBtn && (
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  setBagOpen(true);
                }}
                className="font-mono-editorial text-[10px] tracking-[0.16em] uppercase text-[#DFB773] underline underline-offset-4"
              >
                View Bag
              </button>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label="Dismiss notification"
              className="p-0.5 text-[#FFF7EB]/70 hover:text-[#FFF7EB]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
