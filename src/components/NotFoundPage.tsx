import { ArrowLeft, Phone, Mail } from 'lucide-react';
import { BRAND_CONTACT } from '../data/sarees';

interface NotFoundPageProps {
  onReturnHome: () => void;
}

export function NotFoundPage({ onReturnHome }: NotFoundPageProps) {
  return (
    <div className="min-h-screen flex flex-col justify-between bg-[#FFF7EB] text-[#542B22] px-5 py-8 sm:px-10 lg:px-14">
      {/* Top Clickable Brand Header */}
      <header className="flex items-center justify-between border-b border-[#542B22]/15 pb-5">
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            onReturnHome();
          }}
          className="flex items-center gap-3 group"
        >
          <span className="h-11 w-11 overflow-hidden rounded-full border border-[#C58B32] shrink-0 transition-transform duration-300 group-hover:scale-105">
            <img
              src="/images/kulswamini-logo.jpg"
              alt="Kulswamini Saree Logo"
              className="h-full w-full object-cover"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-devanagari text-lg font-medium text-[#861C2D]">
              {BRAND_CONTACT.marathiName}
            </span>
            <span className="font-mono-editorial text-[9px] tracking-[0.26em] uppercase text-[#542B22]/70 mt-1">
              {BRAND_CONTACT.brandName}
            </span>
          </span>
        </a>

        <span className="font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#C58B32]">
          Error 404
        </span>
      </header>

      {/* Main 404 Editorial Stage */}
      <main className="mx-auto my-auto max-w-2xl py-16 text-center">
        <p className="font-devanagari text-xl sm:text-2xl text-[#861C2D]">
          हा मार्ग सापडला नाही
        </p>
        <h1 className="mt-2 font-serif-luxury text-[clamp(4.5rem,14vw,9rem)] font-normal leading-none tracking-tight text-[#542B22]">
          404
        </h1>
        <h2 className="mt-2 font-serif-luxury text-2xl sm:text-4xl font-normal text-[#542B22]">
          This Loom Archive Cannot Be Found
        </h2>
        <p className="mx-auto mt-4 max-w-md text-sm sm:text-base font-light leading-relaxed text-[#542B22]/80">
          The page you requested may have been moved or retired from our
          seasonal lookbook. Return to the main atelier to explore our current
          Paithani, Banarasi, and Silk collections.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <button
            type="button"
            onClick={onReturnHome}
            className="inline-flex items-center gap-2.5 border border-[#861C2D] bg-[#861C2D] px-7 py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] hover:bg-[#542B22] hover:border-[#542B22] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Return to Atelier</span>
          </button>
        </div>
      </main>

      {/* Clickable Contact Footer */}
      <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#542B22]/15 pt-6 font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#542B22]/70">
        <span>
          © {new Date().getFullYear()} {BRAND_CONTACT.brandName}
        </span>
        <div className="flex flex-wrap items-center justify-center gap-6">
          <a
            href={BRAND_CONTACT.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#861C2D] transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            <span>{BRAND_CONTACT.phoneDisplay}</span>
          </a>
          <a
            href={BRAND_CONTACT.emailHref}
            className="inline-flex items-center gap-1.5 hover:text-[#861C2D] transition-colors"
          >
            <Mail className="h-3.5 w-3.5" />
            <span>{BRAND_CONTACT.email}</span>
          </a>
        </div>
      </footer>
    </div>
  );
}
