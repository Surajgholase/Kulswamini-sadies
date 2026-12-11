import { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Menu, X } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenBag: () => void;
  onFilterWishlist: () => void;
}

const NAV_LINKS = [
  { label: 'Story', href: '#story' },
  { label: 'Collections', href: '#collections' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Craft', href: '#craftsmanship' },
  { label: 'Bestsellers', href: '#bestsellers' },
];

export function Navbar({
  cartCount,
  wishlistCount,
  onOpenBag,
  onFilterWishlist,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > window.innerHeight * 0.55);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 2px Antique Gold Scroll Progress Hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#C58B32] origin-left pointer-events-none"
        style={{ transform: `scaleX(${progress})` }}
      />

      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#FFF7EB]/90 backdrop-blur-md border-b border-[#542B22]/15 py-3.5 text-[#542B22]'
            : 'bg-gradient-to-b from-[#2A120E]/65 to-transparent py-5 text-[#FFF7EB]'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-14">
          {/* Official Brand Logo + Signature */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-3 group"
          >
            <span className="relative h-10 w-10 sm:h-11 sm:w-11 overflow-hidden rounded-full border border-[#C58B32]/80 shrink-0 transition-transform duration-500 group-hover:scale-105">
              <img
                src="/images/kulswamini-logo.jpg"
                alt="Kulswamini Saree Logo"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-devanagari text-base sm:text-lg font-medium tracking-wide">
                कुलस्वामिनी साडी
              </span>
              <span
                className={`font-mono-editorial text-[9px] tracking-[0.26em] uppercase mt-1 ${
                  scrolled ? 'text-[#861C2D]' : 'text-[#DFB773]'
                }`}
              >
                Kulswamini
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-9"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="editorial-link font-mono-editorial text-[11px] tracking-[0.2em] uppercase opacity-85 hover:opacity-100 transition-opacity"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Actions: Wishlist & Bag */}
          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={onFilterWishlist}
              aria-label={`View wishlist (${wishlistCount} saved)`}
              className="relative flex items-center gap-1.5 font-mono-editorial text-[11px] tracking-[0.18em] uppercase opacity-90 hover:opacity-100 transition-opacity"
            >
              <Heart className="h-4 w-4 stroke-[1.5]" />
              <span className="hidden sm:inline">Saved</span>
              {wishlistCount > 0 && (
                <span className="text-[#C58B32]">({wishlistCount})</span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenBag}
              aria-label={`Open shopping bag (${cartCount} items)`}
              className={`flex items-center gap-2.5 border px-4 py-2 font-mono-editorial text-[11px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled
                  ? 'border-[#542B22]/30 hover:border-[#861C2D] hover:bg-[#861C2D] hover:text-[#FFF7EB]'
                  : 'border-[#FFF7EB]/40 hover:border-[#C58B32] hover:bg-[#C58B32] hover:text-[#2A120E]'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.6]" />
              <span>Bag</span>
              <span
                className={`inline-flex h-4 min-w-4 items-center justify-center px-1 text-[10px] ${
                  scrolled
                    ? 'bg-[#861C2D] text-[#FFF7EB]'
                    : 'bg-[#C58B32] text-[#2A120E]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              className="lg:hidden p-1.5"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col justify-between bg-[#542B22] text-[#FFF7EB] px-7 py-8 lg:hidden">
          <div className="flex items-center justify-between border-b border-[#FFF7EB]/15 pb-5">
            <div className="flex items-center gap-3">
              <img
                src="/images/kulswamini-logo.jpg"
                alt="Kulswamini Saree"
                className="h-10 w-10 rounded-full border border-[#C58B32]"
              />
              <div>
                <p className="font-devanagari text-lg">कुलस्वामिनी साडी</p>
                <p className="font-mono-editorial text-[9px] tracking-[0.25em] uppercase text-[#C58B32]">
                  परंपरा • सौंदर्य • विश्वास
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="p-2 border border-[#FFF7EB]/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-5 my-auto">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="flex items-baseline justify-between border-b border-[#FFF7EB]/10 pb-4 font-serif-luxury text-4xl tracking-tight hover:text-[#DFB773] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono-editorial text-xs text-[#C58B32]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-between pt-4 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#FFF7EB]/70">
            <span>Yeola • Pune • Mumbai</span>
            <a
              href="https://wa.me/919823000000"
              target="_blank"
              rel="noreferrer"
              className="text-[#DFB773] underline underline-offset-4"
            >
              WhatsApp Atelier
            </a>
          </div>
        </div>
      )}
    </>
  );
}
