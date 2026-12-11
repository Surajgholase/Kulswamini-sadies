import { useEffect, useState, type FormEvent } from 'react';
import {
  X,
  Minus,
  Plus,
  Trash2,
  MessageCircle,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';
import { BRAND_CONTACT, type SareeProduct } from '../data/sarees';

export interface CartItem {
  product: SareeProduct;
  quantity: number;
}

interface ShoppingBagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
  onClearBag: () => void;
}

const formatINR = (amount: number) =>
  new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);

export function ShoppingBagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemove,
  onClearBag,
}: ShoppingBagDrawerProps) {
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [formError, setFormError] = useState('');
  const [reservationCode, setReservationCode] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setFormError('');
      setReservationCode(null);
      return;
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const whatsappText = encodeURIComponent(
    `Namaste Kulswamini Saree, I would like to reserve these pieces:\n${items
      .map(
        (i) =>
          `• ${i.product.name} (${i.quantity}x) — ${formatINR(
            i.product.price * i.quantity
          )}`
      )
      .join('\n')}\nTotal: ${formatINR(subtotal)}`
  );

  const handleReserveSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = clientName.trim();
    const digits = clientPhone.replace(/\D/g, '');

    if (trimmedName.length < 2) {
      setFormError('Please enter your full name for the atelier fitting.');
      return;
    }
    if (digits.length < 10) {
      setFormError('Please enter a valid 10-digit mobile or WhatsApp number.');
      return;
    }

    setFormError('');
    const refId = `KS-${Math.floor(100000 + Math.random() * 900000)}`;
    setReservationCode(refId);
    setClientName('');
    setClientPhone('');
    onClearBag();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-[80] flex justify-end bg-[#260E0A]/65 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-md flex-col justify-between bg-[#FFF7EB] text-[#542B22] border-l border-[#C58B32]/35 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#542B22]/15 px-5 sm:px-6 py-5">
          <div>
            <p className="font-mono-editorial text-[10px] tracking-[0.24em] uppercase text-[#C58B32]">
              Kulswamini Atelier
            </p>
            <h2 className="font-serif-luxury text-2xl font-normal">
              Your Shopping Bag ({items.reduce((a, b) => a + b.quantity, 0)})
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="flex h-9 w-9 items-center justify-center border border-[#542B22]/20 hover:bg-[#861C2D] hover:text-[#FFF7EB] transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-6">
          {reservationCode ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-10">
              <CheckCircle2 className="h-12 w-12 text-[#861C2D] stroke-[1.4]" />
              <p className="mt-4 font-devanagari text-lg text-[#861C2D]">
                धन्यवाद — आपली निवड नोंदवली आहे
              </p>
              <h3 className="mt-2 font-serif-luxury text-3xl text-[#542B22]">
                Atelier Reservation Confirmed
              </h3>
              <p className="mt-2 font-mono-editorial text-[11px] tracking-[0.2em] uppercase text-[#C58B32]">
                Reference: {reservationCode}
              </p>
              <p className="mt-3 text-sm font-light leading-relaxed text-[#542B22]/80 max-w-xs">
                Our senior stylist in Pune will contact you shortly to confirm
                fall-pico finishing and insured white-glove dispatch.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-8 border border-[#861C2D] px-6 py-3 font-mono-editorial text-[10px] tracking-[0.22em] uppercase text-[#861C2D] hover:bg-[#861C2D] hover:text-[#FFF7EB] transition-colors"
              >
                Continue Exploring
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center py-12">
              <p className="font-serif-luxury text-2xl text-[#542B22]">
                Your bag is currently empty.
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[#542B22]/70 max-w-xs">
                Explore our Yeola Paithani, Banarasi Katan, and Couture Silk
                collections to curate your heirloom wardrobe.
              </p>
            </div>
          ) : (
            <ul className="space-y-6">
              {items.map(({ product, quantity }) => (
                <li
                  key={product.id}
                  className="grid grid-cols-12 gap-4 border-b border-[#542B22]/12 pb-6"
                >
                  <div className="col-span-4 aspect-[3/4] overflow-hidden border border-[#542B22]/15 bg-[#EFE2CF]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="col-span-8 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-mono-editorial text-[9px] tracking-[0.2em] uppercase text-[#C58B32]">
                            {product.collection}
                          </p>
                          <h3 className="mt-0.5 font-serif-luxury text-lg leading-snug">
                            {product.name}
                          </h3>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(product.id)}
                          aria-label={`Remove ${product.name}`}
                          className="text-[#542B22]/50 hover:text-[#861C2D] transition-colors p-1"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                      <p className="mt-1 font-mono-editorial text-xs text-[#861C2D]">
                        {formatINR(product.price)}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#542B22]/25">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="px-2.5 py-1.5 hover:bg-[#542B22]/10"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="px-3 font-mono-editorial text-xs">
                          {quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="px-2.5 py-1.5 hover:bg-[#542B22]/10"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="font-serif-luxury text-lg">
                        {formatINR(product.price * quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer Totals & Validated Reservation Form */}
        {items.length > 0 && !reservationCode && (
          <form
            noValidate
            onSubmit={handleReserveSubmit}
            className="border-t border-[#542B22]/15 bg-[#F8EDDB] px-5 sm:px-6 py-5 space-y-3"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#542B22]/70">
                Atelier Subtotal
              </span>
              <span className="font-serif-luxury text-3xl text-[#861C2D]">
                {formatINR(subtotal)}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <div>
                <label
                  htmlFor="bag-client-name"
                  className="block font-mono-editorial text-[9px] tracking-[0.18em] uppercase text-[#542B22]/70 mb-1"
                >
                  Your Name
                </label>
                <input
                  id="bag-client-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => {
                    setClientName(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="w-full border border-[#542B22]/25 bg-[#FFF7EB] px-3 py-2 text-xs text-[#542B22] focus:border-[#861C2D] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="bag-client-phone"
                  className="block font-mono-editorial text-[9px] tracking-[0.18em] uppercase text-[#542B22]/70 mb-1"
                >
                  Mobile / WhatsApp
                </label>
                <input
                  id="bag-client-phone"
                  type="tel"
                  value={clientPhone}
                  onChange={(e) => {
                    setClientPhone(e.target.value);
                    if (formError) setFormError('');
                  }}
                  className="w-full border border-[#542B22]/25 bg-[#FFF7EB] px-3 py-2 text-xs text-[#542B22] focus:border-[#861C2D] focus:outline-none"
                />
              </div>
            </div>

            {formError && (
              <p
                role="alert"
                className="flex items-center gap-1.5 text-xs text-[#861C2D]"
              >
                <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                <span>{formError}</span>
              </p>
            )}

            <div className="grid grid-cols-1 gap-2 pt-1">
              <button
                type="submit"
                className="w-full border border-[#861C2D] bg-[#861C2D] py-3.5 font-mono-editorial text-[11px] tracking-[0.22em] uppercase text-[#FFF7EB] hover:bg-[#542B22] hover:border-[#542B22] transition-colors"
              >
                Reserve Piece &amp; Request Fitting
              </button>

              <a
                href={`https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${whatsappText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 border border-[#542B22]/30 bg-transparent py-2.5 font-mono-editorial text-[10px] tracking-[0.2em] uppercase text-[#542B22] hover:border-[#861C2D] hover:text-[#861C2D] transition-colors"
              >
                <MessageCircle className="h-3.5 w-3.5" />
                <span>Order via WhatsApp Concierge</span>
              </a>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
