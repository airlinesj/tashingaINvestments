"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { MessageCircle, Minus, Plus, ShoppingBasket, Trash2, X } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { StoreProduct } from "@/data/storeData";
import { locations, storeContact } from "@/data/storeData";

export type InquiryLine = {
  key: string;
  product: StoreProduct;
  quantity: number;
  options: Record<string, string>;
};
type OrderType = "standard" | "bulk";
type FulfilmentType = "collection" | "delivery";

type Props = {
  open: boolean;
  onClose: () => void;
  lines: InquiryLine[];
  setLines: Dispatch<SetStateAction<InquiryLine[]>>;
  selectedBranch: string;
  setSelectedBranch: (id: string) => void;
};

export function InquiryDrawer({ open, onClose, lines, setLines, selectedBranch, setSelectedBranch }: Props) {
  const [orderType, setOrderType] = useState<OrderType>("standard");
  const [fulfilment, setFulfilment] = useState<FulfilmentType>("collection");
  const [deliveryArea, setDeliveryArea] = useState("");
  const [error, setError] = useState("");
  const closeButton = useRef<HTMLButtonElement>(null);
  const drawer = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const branch = useMemo(() => locations.find((location) => location.id === selectedBranch) ?? locations[0], [selectedBranch]);
  const totalItems = lines.reduce((total, line) => total + line.quantity, 0);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    closeButton.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = drawer.current?.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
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
  }, [open, onClose]);

  function updateQuantity(productId: string, delta: number) {
    setLines((current) =>
      current
        .map((line) => line.key === productId ? { ...line, quantity: line.quantity + delta } : line)
        .filter((line) => line.quantity > 0),
    );
  }

  function sendOrder() {
    setError("");
    if (!lines.length) {
      setError("Add at least one item to your list first.");
      return;
    }
    if (orderType === "bulk" && !branch.departments.includes("bulk")) {
      setError("This branch does not carry wholesale stock. Choose Katanga Wholesale or Knowe.");
      return;
    }
    if (fulfilment === "delivery" && !deliveryArea.trim()) {
      setError("Enter your delivery area or suburb so the shop can check delivery availability.");
      return;
    }
    const orderLabel = orderType === "bulk" ? "Bulk quote" : "Standard order";
    const fulfilmentLabel = fulfilment === "delivery"
      ? `Delivery to ${deliveryArea.trim()}`
      : `Collection from ${branch.name}`;
    const confirmationRequest = fulfilment === "delivery"
      ? `Kindly confirm item availability, unit prices, the final total, and whether delivery to ${deliveryArea.trim()} is available. Please include any delivery fee. I will confirm the order after reviewing the details.`
      : "Kindly confirm item availability, unit prices, and the final total. I will confirm the order after reviewing the details.";
    const itemLines = lines.flatMap(({ product, quantity, options }, index) => [
      `${index + 1}. ${product.name} — Quantity: ${quantity}`,
      ...Object.entries(options).map(([label, value]) => `  ${label}: ${value}`),
    ]);
    const message = [
      "Good day, Tashinga Investments.",
      "",
      "I would like to place an order from your online catalogue. Please review my requested items:",
      "",
      "CATALOGUE LIST",
      ...itemLines,
      "",
      `Preferred branch: ${branch.name}`,
      `Order type: ${orderLabel}`,
      `Collection / delivery: ${fulfilmentLabel}`,
      "",
      confirmationRequest,
      "",
      "Thank you.",
    ].join("\n");
    window.location.href = `https://wa.me/${storeContact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  return (
    <AnimatePresence>
    {open && <motion.div key="inquiry-drawer" className="fixed inset-0 z-[70] flex justify-end">
      <motion.button
        type="button"
        aria-label="Close inquiry list"
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.18, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 cursor-default bg-slate-950/45 backdrop-blur-[2px]"
      />
      <motion.aside
        ref={drawer}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        initial={reduceMotion ? false : { x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
        className="relative flex h-full w-full max-w-[480px] flex-col overflow-hidden bg-white shadow-2xl"
      >
        <div className="z-10 flex shrink-0 items-center justify-between border-b border-slate-200 bg-white px-5 py-4 sm:px-7">
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.14em] text-forest">Tashinga Investments</div>
            <h2 id="drawer-title" className="mt-1 text-xl font-black tracking-tight text-ink">Your shopping list <span className="text-slate-400">({totalItems})</span></h2>
          </div>
          <button ref={closeButton} type="button" aria-label="Close shopping list" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-slate-600 transition hover:bg-slate-50 hover:text-ink"><X size={19} /></button>
        </div>

        {lines.length ? (
          <div className="drawer-scroll min-h-0 flex-1 overflow-y-auto px-5 py-4 sm:px-7">
            <p className="text-sm leading-6 text-slate-500">Your catalogue selections will be included in a message. The shop will confirm stock and pricing before you commit.</p>
            <div className="mt-5 divide-y divide-slate-100">
              {lines.map(({ key, product, quantity, options }) => (
                <div key={key} className="flex gap-3 py-4">
                  <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-emerald-50 text-forest"><ShoppingBasket size={21} /></div>
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-bold text-ink">{product.name}</div>
                    <div className="mt-1 grid gap-0.5 text-[11px] leading-4 text-slate-500">
                      {Object.entries(options).map(([label, value]) => <span key={label}>{label}: {value}</span>)}
                    </div>
                    <div className="mt-2 flex items-center gap-1">
                      <button type="button" aria-label={`Remove one ${product.name}`} onClick={() => updateQuantity(key, -1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><Minus size={13} /></button>
                      <span aria-label={`${quantity} requested`} className="min-w-8 text-center text-sm font-bold text-ink">{quantity}</span>
                      <button type="button" aria-label={`Add one ${product.name}`} onClick={() => updateQuantity(key, 1)} className="grid h-8 w-8 place-items-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"><Plus size={13} /></button>
                    </div>
                  </div>
                  <button type="button" aria-label={`Remove ${product.name} from list`} onClick={() => setLines((current) => current.filter((line) => line.key !== key))} className="grid h-9 w-9 shrink-0 place-items-center rounded-lg text-slate-400 transition hover:bg-red-50 hover:text-red-700"><Trash2 size={16} /></button>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-8 py-12 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-emerald-50 text-forest"><ShoppingBasket size={29} /></div>
            <h3 className="mt-5 text-lg font-extrabold text-ink">Your list is waiting.</h3>
            <p className="mt-2 max-w-[290px] text-sm leading-6 text-slate-500">Add groceries, bulk staples or kitchenware and we&apos;ll help you check them with your branch.</p>
            <button type="button" onClick={onClose} className="mt-5 min-h-11 rounded-xl bg-forest px-5 text-sm font-bold text-white hover:bg-forest-deep">Browse departments</button>
          </div>
        )}

        <div className="shrink-0 border-t border-slate-200 bg-white px-5 py-5 sm:px-7">
          <label className="grid gap-1.5 text-xs font-bold text-slate-700">
            Preferred Norton branch
            <select value={selectedBranch} onChange={(event) => setSelectedBranch(event.target.value)} className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10">
              {locations.map((location) => <option key={location.id} value={location.id}>{location.name}</option>)}
            </select>
          </label>
          <div className="mt-4">
            <div className="mb-2 text-xs font-bold text-slate-700">Order type</div>
            <div className="grid grid-cols-2 gap-2">
              <Choice label="Standard order" selected={orderType === "standard"} onSelect={() => setOrderType("standard")} />
              <Choice label="Bulk quote" selected={orderType === "bulk"} onSelect={() => setOrderType("bulk")} />
            </div>
          </div>
          <div className="mt-3">
            <div className="mb-2 text-xs font-bold text-slate-700">How would you like to receive it?</div>
            <div className="grid grid-cols-2 gap-2">
              <Choice label="Collect from branch" selected={fulfilment === "collection"} onSelect={() => setFulfilment("collection")} />
              <Choice label="Request delivery" selected={fulfilment === "delivery"} onSelect={() => setFulfilment("delivery")} />
            </div>
          </div>
          {fulfilment === "delivery" && (
            <label className="mt-3 grid gap-1.5 text-xs font-bold text-slate-700">
              Delivery area or suburb
              <input
                type="text"
                required
                value={deliveryArea}
                onChange={(event) => setDeliveryArea(event.target.value)}
                placeholder="e.g. Knowe, Norton"
                className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-normal text-ink outline-none placeholder:text-slate-400 focus:border-forest focus:ring-2 focus:ring-forest/10"
              />
            </label>
          )}
          {error && <p role="alert" className="mt-3 text-xs font-semibold text-red-700">{error}</p>}
          <button type="button" onClick={sendOrder} className="mt-4 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-forest px-4 text-sm font-extrabold text-white transition hover:bg-forest-deep">
            <MessageCircle size={17} aria-hidden="true" />
            Place order
          </button>
          <p className="mt-2 text-center text-[10px] leading-4 text-slate-500">This sends your request only. The shop confirms availability, pricing and delivery before you confirm.</p>
        </div>
      </motion.aside>
    </motion.div>}
    </AnimatePresence>
  );
}

function Choice({
  label,
  selected,
  onSelect,
}: {
  label: string;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <button type="button" aria-pressed={selected} onClick={onSelect} className={`min-h-11 rounded-xl border px-2 text-xs font-bold transition ${selected ? "border-forest bg-emerald-50 text-forest" : "border-slate-200 text-slate-500 hover:border-slate-300"}`}>
      {label}
    </button>
  );
}
