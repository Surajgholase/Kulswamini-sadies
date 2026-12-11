import { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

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
import type { CollectionCategory, SareeProduct } from './data/sarees';

gsap.registerPlugin(ScrollTrigger);

export function App() {
  const [introDone, setIntroDone] = useState(false);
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

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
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
  }, []);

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

  const handleToggleWishlist = (id: string) => {
    setWishlistIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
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

  const totalBagCount = bagItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#FFF7EB] text-[#542B22]">
      <CustomCursor />

      {!introDone && <CinematicIntro onComplete={() => setIntroDone(true)} />}

      <Navbar
        cartCount={totalBagCount}
        wishlistCount={wishlistIds.length}
        onOpenBag={() => setBagOpen(true)}
        onFilterWishlist={handleFilterWishlist}
      />

      <main>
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

      <InstagramFooter />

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
    </div>
  );
}

export default App;
