import { useEffect, useRef, useState, type FormEvent } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Instagram,
  MessageCircle,
  ArrowRight,
  Check,
  AlertCircle,
  Phone,
  Mail,
} from 'lucide-react';
import {
  BRAND_CONTACT,
  INSTAGRAM_FEED,
  type CollectionCategory,
} from '../data/sarees';

gsap.registerPlugin(ScrollTrigger);

interface InstagramFooterProps {
  onSelectCollection: (cat: CollectionCategory) => void;
}

const HOUSE_LINKS: { label: string; category: CollectionCategory }[] = [
  { label: 'Yeola Paithani', category: 'Paithani' },
  { label: 'Banarasi Katan', category: 'Banarasi' },
  { label: 'Pure Temple Silk', category: 'Silk' },
  { label: 'Couture Organza', category: 'Designer' },
];

export function InstagramFooter({ onSelectCollection }: InstagramFooterProps) {
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const wordmarkRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !wordmarkRef.current) return;

    const ctx = gsap.context(() => {
      const chars = wordmarkRef.current?.querySelectorAll('.foot-char');
      if (chars && chars.length > 0) {
        gsap.fromTo(
          chars,
          { yPercent: 105 },
          {
            yPercent: 0,
            duration: 1.0,
            stagger: 0.04,
            ease: 'power4.out',
            scrollTrigger: {
              trigger: wordmarkRef.current,
              start: 'top 90%',
              once: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    setSubscribed(true);
    setEmail('');
  };

  const handleHouseClick = (category: CollectionCategory) => {
    onSelectCollection(category);
    document
      .querySelector('#bestsellers')
      ?.scrollIntoView({ behavior: 'smooth' });
  };

  const word = 'Kulswamini';

  return (
    <footer className="relative bg-[#542B22] text-[#FFF7EB] overflow-x-clip">
      {/* Instagram Editorial Journal */}
      <div className="bg-[#FFF7EB] text-[#542B22] py-20 sm:py-28 border-b border-[#542B22]/12">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-10">
            <div>
              <p className="font-mono-editorial text-[11px] tracking-[0.26em] uppercase text-[#861C2D]">
                07 / From the Atelier Journal
              </p>
              <h2 className="mt-2 font-serif-luxury text-4xl sm:text-5xl font-normal">
                In Motion{' '}
                <span className="italic text-[#861C2D]">
                  {BRAND_CONTACT.instagramHandle}
                </span>
              </h2>
            </div>

            <a
              href={BRAND_CONTACT.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#542B22] border-b border-[#542B22]/40 pb-1 hover:border-[#861C2D] hover:text-[#861C2D] transition-colors"
            >
              <Instagram className="h-3.5 w-3.5" />
              <span>Follow Journal</span>
            </a>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {INSTAGRAM_FEED.map((post) => (
              <a
                key={post.id}
                href={BRAND_CONTACT.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="JOURNAL"
                className="group editorial-frame relative aspect-[3/4] overflow-hidden border border-[#542B22]/15 bg-[#EFE2CF]"
              >
                <img
                  src={post.image}
                  alt={post.caption}
                  className="editorial-img h-full w-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-[#260E0A]/65 opacity-0 transition-opacity duration-400 group-hover:opacity-100 flex flex-col justify-between p-4 sm:p-5 text-[#FFF7EB]">
                  <span className="font-mono-editorial text-[9px] tracking-[0.22em] uppercase text-[#DFB773]">
                    {post.tag}
                  </span>
                  <p className="text-xs sm:text-sm font-light leading-relaxed">
                    {post.caption}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main Luxury Footer */}
      <div className="mx-auto max-w-[1440px] px-5 pt-20 pb-10 sm:px-10 lg:px-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 border-b border-[#FFF7EB]/15 pb-16">
          {/* Brand Crest & Tagline (Clickable Logo) */}
          <div className="lg:col-span-4 space-y-5">
            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              aria-label="Scroll to top — Kulswamini Saree"
              className="inline-flex items-center gap-4 group"
            >
              <img
                src="/images/kulswamini-logo.jpg"
                alt="Kulswamini Saree Emblem"
                className="h-16 w-16 rounded-full border border-[#C58B32] transition-transform duration-300 group-hover:scale-105"
              />
              <div>
                <p className="font-devanagari text-2xl text-[#FFF7EB]">
                  {BRAND_CONTACT.marathiName}
                </p>
                <p className="font-devanagari text-xs tracking-[0.18em] text-[#DFB773]">
                  {BRAND_CONTACT.tagline}
                </p>
              </div>
            </a>
            <p className="text-sm font-light leading-relaxed text-[#FFF7EB]/75 max-w-sm">
              A Maharashtrian luxury silk house celebrating Yeola Paithani,
              Banarasi Katan, and bespoke bridal weaves crafted for heirloom
              collections.
            </p>
            <a
              href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=Namaste%20Kulswamini%20Saree%2C%20I%20would%20like%20assistance%20with%20a%20saree%20order.`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#C58B32]/70 px-5 py-3 font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#DFB773] hover:bg-[#C58B32] hover:text-[#260E0A] transition-colors"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp Styling Concierge</span>
            </a>
          </div>

          {/* Navigation & Clickable Contact Columns */}
          <div className="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div>
              <h3 className="font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
                Houses
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#FFF7EB]/80">
                {HOUSE_LINKS.map((item) => (
                  <li key={item.category}>
                    <a
                      href="#bestsellers"
                      onClick={(e) => {
                        e.preventDefault();
                        handleHouseClick(item.category);
                      }}
                      className="editorial-link"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
                Ateliers &amp; Concierge
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm font-light text-[#FFF7EB]/80">
                <li>{BRAND_CONTACT.flagshipAddress}</li>
                <li>Yeola Pit-Loom Guild, Nashik</li>
                <li>
                  <a
                    href={BRAND_CONTACT.phoneHref}
                    className="inline-flex items-center gap-1.5 text-[#DFB773] hover:text-[#FFF7EB] transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" />
                    <span>{BRAND_CONTACT.phoneDisplay}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={BRAND_CONTACT.emailHref}
                    className="inline-flex items-center gap-1.5 text-[#DFB773] hover:text-[#FFF7EB] transition-colors break-all text-xs sm:text-sm"
                  >
                    <Mail className="h-3.5 w-3.5 shrink-0" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Private Preview Newsletter with Error & Success Messages */}
          <div className="lg:col-span-4">
            <h3 className="font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
              Private Trousseau Dispatch
            </h3>
            <p className="mt-3 text-sm font-light leading-relaxed text-[#FFF7EB]/75">
              Receive invitations to limited Yeola loom unveilings and seasonal
              bridal lookbooks.
            </p>

            {subscribed ? (
              <div
                role="status"
                className="mt-5 flex items-center gap-2.5 border border-[#C58B32]/50 bg-[#44211A] px-4 py-3 text-xs text-[#DFB773]"
              >
                <Check className="h-4 w-4 shrink-0" />
                <span>
                  Welcome to the Kulswamini Private Circle. Your seasonal
                  lookbook invitation is confirmed.
                </span>
              </div>
            ) : (
              <form
                noValidate
                onSubmit={handleSubscribe}
                className="mt-5 space-y-2"
              >
                <label
                  htmlFor="newsletter-email"
                  className="block font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#FFF7EB]/60"
                >
                  Email Address
                </label>
                <div className="flex border-b border-[#FFF7EB]/35 pb-2 focus-within:border-[#C58B32] transition-colors">
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (emailError) setEmailError('');
                    }}
                    className="w-full bg-transparent text-sm text-[#FFF7EB] focus:outline-none"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe to newsletter"
                    className="inline-flex items-center gap-1.5 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#DFB773] hover:text-[#FFF7EB] transition-colors shrink-0 pl-3"
                  >
                    <span>Join</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                {emailError && (
                  <p
                    role="alert"
                    className="flex items-center gap-1.5 pt-1 text-xs text-[#DFB773]"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                    <span>{emailError}</span>
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        {/* Monumental Full-Bleed Animated Wordmark */}
        <div
          ref={wordmarkRef}
          aria-hidden="true"
          className="pt-10 pb-6 overflow-hidden select-none text-center"
        >
          <div className="font-serif-luxury text-[16vw] leading-[0.8] tracking-[-0.04em] text-[#FFF7EB]/95">
            {word.split('').map((ch, idx) => (
              <span key={idx} className="char-wrap">
                <span className="foot-char inline-block">{ch}</span>
              </span>
            ))}
          </div>
        </div>

        {/* Bottom Copyright Strip */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-[#FFF7EB]/12 pt-6 font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#FFF7EB]/55 text-center sm:text-left">
          <span>
            © {new Date().getFullYear()} {BRAND_CONTACT.brandName} •{' '}
            {BRAND_CONTACT.marathiName}
          </span>
          <span>Handcrafted in Maharashtra • Pure Silk Mark Certified</span>
        </div>
      </div>
    </footer>
  );
}
