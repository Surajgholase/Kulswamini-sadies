import { useEffect, useState } from 'react';
import { Heart, ShoppingBag, Menu, X, Phone, Mail } from 'lucide-react';
import { BRAND_CONTACT } from '../data/sarees';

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

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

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
            ? 'bg-[#FFF7EB]/92 backdrop-blur-md border-b border-[#542B22]/15 py-3 text-[#542B22]'
            : 'bg-gradient-to-b from-[#2A120E]/68 to-transparent py-4 sm:py-5 text-[#FFF7EB]'
        }`}
      >
        <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-3 px-4 sm:px-10 lg:px-14">
          {/* Official Brand Logo + Signature (Clickable) */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setMobileOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label="Kulswamini Saree Home"
            className="flex items-center gap-2.5 sm:gap-3 group min-w-0"
          >
            <span className="relative h-9 w-9 sm:h-11 sm:w-11 overflow-hidden rounded-full border border-[#C58B32]/85 shrink-0 transition-transform duration-500 group-hover:scale-105">
              <img
                src="/images/kulswamini-logo.jpg"
                alt="Kulswamini Saree Logo"
                className="h-full w-full object-cover"
              />
            </span>
            <span className="flex flex-col leading-none min-w-0">
              <span className="font-devanagari text-sm sm:text-lg font-medium tracking-wide truncate">
                {BRAND_CONTACT.marathiName}
              </span>
              <span
                className={`font-mono-editorial text-[8px] sm:text-[9px] tracking-[0.22em] sm:tracking-[0.26em] uppercase mt-1 ${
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

          {/* Actions: Wishlist, Bag & Mobile Menu Button */}
          <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onFilterWishlist}
              aria-label={`View wishlist (${wishlistCount} saved)`}
              className="relative flex items-center gap-1.5 font-mono-editorial text-[11px] tracking-[0.16em] uppercase opacity-90 hover:opacity-100 transition-opacity p-1.5"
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
              className={`flex items-center gap-2 border px-3 py-2 sm:px-4 font-mono-editorial text-[10px] sm:text-[11px] tracking-[0.18em] uppercase transition-colors duration-300 ${
                scrolled
                  ? 'border-[#542B22]/30 hover:border-[#861C2D] hover:bg-[#861C2D] hover:text-[#FFF7EB]'
                  : 'border-[#FFF7EB]/45 hover:border-[#C58B32] hover:bg-[#C58B32] hover:text-[#2A120E]'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5 stroke-[1.6]" />
              <span className="hidden xs:inline sm:inline">Bag</span>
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
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden flex h-9 w-9 items-center justify-center border border-current/25"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Editorial Drawer */}
      {mobileOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#542B22] text-[#FFF7EB] px-6 py-6 lg:hidden"
        >
          <div className="flex items-center justify-between border-b border-[#FFF7EB]/15 pb-4">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setMobileOpen(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-3"
            >
              <img
                src="/images/kulswamini-logo.jpg"
                alt="Kulswamini Saree Logo"
                className="h-10 w-10 rounded-full border border-[#C58B32]"
              />
              <div>
                <p className="font-devanagari text-lg">
                  {BRAND_CONTACT.marathiName}
                </p>
                <p className="font-mono-editorial text-[9px] tracking-[0.22em] uppercase text-[#C58B32]">
                  {BRAND_CONTACT.tagline}
                </p>
              </div>
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center border border-[#FFF7EB]/25"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <nav className="flex flex-col gap-4 my-6">
            {NAV_LINKS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.href);
                }}
                className="flex items-baseline justify-between border-b border-[#FFF7EB]/12 pb-3.5 font-serif-luxury text-3xl tracking-tight hover:text-[#DFB773] transition-colors"
              >
                <span>{item.label}</span>
                <span className="font-mono-editorial text-xs text-[#C58B32]">
                  0{idx + 1}
                </span>
              </a>
            ))}
          </nav>

          <div className="space-y-3 border-t border-[#FFF7EB]/15 pt-5 text-xs">
            <div className="flex flex-wrap items-center justify-between gap-3 font-mono-editorial text-[10px] tracking-[0.18em] uppercase text-[#FFF7EB]/80">
              <a
                href={BRAND_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 text-[#DFB773]"
              >
                <Phone className="h-3.5 w-3.5" />
                <span>{BRAND_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#DFB773] underline underline-offset-4"
              >
                WhatsApp Atelier
              </a>
            </div>
            <a
              href={BRAND_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 font-mono-editorial text-[10px] tracking-[0.14em] text-[#FFF7EB]/75 break-all"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#C58B32]" />
              <span>{BRAND_CONTACT.email}</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
