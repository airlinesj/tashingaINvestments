"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Minus, Plus, ShoppingBasket, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { StoreProduct } from "@/data/storeData";

export type ProductSelection = Record<string, string>;

type Props = {
  product: StoreProduct | null;
  onClose: () => void;
  onAdd: (product: StoreProduct, selections: ProductSelection, quantity: number) => void;
};

export function ProductQuickView({ product, onClose, onAdd }: Props) {
  const [selections, setSelections] = useState<ProductSelection>({});
  const [quantity, setQuantity] = useState(1);
  const closeButton = useRef<HTMLButtonElement>(null);
  const dialog = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!product) return;
    setSelections(Object.fromEntries(product.options.map((option) => [option.label, option.values[0]])));
    setQuantity(1);
    closeButton.current?.focus();
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = dialog.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[65] flex items-center justify-center p-0 sm:p-5">
          <motion.button
            type="button"
            aria-label="Close product details"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-0 cursor-default bg-slate-950/55 backdrop-blur-[2px]"
          />
          <motion.div
            ref={dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-dialog-title"
            initial={reduceMotion ? false : { opacity: 0, y: 22, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.98 }}
            transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 grid h-[100dvh] w-full max-w-[920px] grid-rows-[auto_1fr_auto] overflow-hidden bg-white shadow-2xl sm:h-auto sm:max-h-[min(90vh,760px)] sm:rounded-[26px] sm:grid-rows-[1fr]"
          >
            <button
              ref={closeButton}
              type="button"
              onClick={onClose}
              aria-label="Close product options"
              className="absolute right-4 top-4 z-20 grid h-10 w-10 place-items-center rounded-full border border-slate-200 bg-white/95 text-slate-700 transition hover:bg-slate-100"
            >
              <X size={18} />
            </button>

            <div className="drawer-scroll grid min-h-0 overflow-y-auto sm:grid-cols-[0.94fr_1.06fr]">
              <div className="relative min-h-[230px] bg-canvas sm:min-h-[590px]">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 640px) 100vw, 45vw"
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-5 pt-16 sm:p-7 sm:pt-20">
                  <p className="max-w-[360px] text-sm font-bold leading-6 text-white">{product.imageAlt}</p>
                </div>
              </div>

              <div className="p-5 sm:px-8 sm:py-8">
                <p className="text-xs font-bold uppercase tracking-[0.13em] text-forest">{product.category}</p>
                <h2 id="product-dialog-title" className="mt-2 pr-7 text-2xl font-black tracking-tight text-ink sm:text-[2rem]">{product.name}</h2>
                <p className="mt-2 text-sm leading-6 text-body">{product.description}</p>

                <div className="mt-6 grid gap-5">
                  {product.options.map((option) => (
                    <fieldset key={option.label}>
                      <legend className="mb-2 text-xs font-extrabold text-ink">{option.label}</legend>
                      <div className="flex flex-wrap gap-2">
                        {option.values.map((value) => {
                          const selected = selections[option.label] === value;
                          return (
                            <button
                              key={value}
                              type="button"
                              aria-pressed={selected}
                              onClick={() => setSelections((current) => ({ ...current, [option.label]: value }))}
                              className={`min-h-10 rounded-lg border px-3 text-xs font-bold transition ${
                                selected
                                  ? "border-forest bg-emerald-50 text-forest"
                                  : "border-slate-200 text-slate-600 hover:border-forest/50"
                              }`}
                            >
                              {value}
                            </button>
                          );
                        })}
                      </div>
                    </fieldset>
                  ))}
                </div>

                <p className="mt-5 text-xs leading-5 text-slate-500">
                  Brand, scent and colour choices vary by delivery. We&apos;ll confirm the current shelf options with your branch.
                </p>
              </div>
            </div>

            <div className="grid gap-3 border-t border-slate-200 bg-white p-4 sm:hidden">
              <MobileAddControls quantity={quantity} setQuantity={setQuantity} onAdd={() => onAdd(product, selections, quantity)} />
            </div>
            <div className="hidden items-center justify-between gap-4 border-t border-slate-200 bg-white px-8 py-4 sm:flex">
              <QuantityControls quantity={quantity} setQuantity={setQuantity} />
              <button
                type="button"
                onClick={() => onAdd(product, selections, quantity)}
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-forest px-5 text-sm font-extrabold text-white transition hover:bg-forest-deep"
              >
                <ShoppingBasket size={17} /> Add to shopping list
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function QuantityControls({ quantity, setQuantity }: { quantity: number; setQuantity: (quantity: number) => void }) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-bold text-slate-600">Quantity</span>
      <div className="flex h-10 items-center rounded-xl border border-slate-200">
        <button type="button" aria-label="Decrease quantity" disabled={quantity <= 1} onClick={() => setQuantity(Math.max(1, quantity - 1))} className="grid h-10 w-10 place-items-center rounded-l-xl text-slate-600 transition hover:bg-slate-50 disabled:opacity-40"><Minus size={14} /></button>
        <span aria-live="polite" className="w-8 text-center text-sm font-bold text-ink">{quantity}</span>
        <button type="button" aria-label="Increase quantity" onClick={() => setQuantity(quantity + 1)} className="grid h-10 w-10 place-items-center rounded-r-xl text-slate-600 transition hover:bg-slate-50"><Plus size={14} /></button>
      </div>
    </div>
  );
}

function MobileAddControls({ quantity, setQuantity, onAdd }: { quantity: number; setQuantity: (quantity: number) => void; onAdd: () => void }) {
  return (
    <div className="flex items-center gap-3">
      <QuantityControls quantity={quantity} setQuantity={setQuantity} />
      <button type="button" onClick={onAdd} className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-forest px-3 text-sm font-extrabold text-white transition hover:bg-forest-deep">
        <ShoppingBasket size={17} /> Add to list
      </button>
    </div>
  );
}
