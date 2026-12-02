"use client";

import { useEffect, useState } from "react";
import { ArrowUpRight, Clock3, Menu, MessageCircle, ShoppingBasket, X } from "lucide-react";
import { storeContact } from "@/data/storeData";

type Props = {
  itemCount: number;
  onOpenDrawer: () => void;
};

function isStoreOpen() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: storeContact.timezone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const hour = Number(parts.find((part) => part.type === "hour")?.value ?? 0);
  return hour >= 8 && hour < 18;
}

export function Navbar({ itemCount, onOpenDrawer }: Props) {
  const [open, setOpen] = useState(false);
  const [storeOpen, setStoreOpen] = useState(false);

  useEffect(() => {
    const update = () => setStoreOpen(isStoreOpen());
    update();
    const timer = window.setInterval(update, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="bg-forest-deep text-white">
        <div className="section-wrap flex min-h-9 items-center justify-between gap-2 text-[11px] font-medium sm:text-xs">
          <div className="flex items-center gap-2">
            <span className={`h-2 w-2 rounded-full ${storeOpen ? "bg-emerald-300" : "bg-amber-300"}`} />
            <span className="font-bold">{storeOpen ? "Open now" : "Closed now"}</span>
            <span className="hidden text-white/75 sm:inline">· Open daily {storeContact.openTime} – {storeContact.closeTime}</span>
          </div>
          <span className="truncate text-white/80">Serving Norton · Katanga · Govans · Knowe</span>
        </div>
      </div>
      <div className="border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="section-wrap flex h-[68px] items-center justify-between gap-3">
          <a href="#home" aria-label="Tashinga Investments home" className="flex min-w-0 items-center gap-2.5">
            <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest text-white">
              <span className="absolute left-[8px] top-[8px] h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
              <span className="absolute bottom-[8px] right-[8px] h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
              <span className="h-[2px] w-5 rotate-45 rounded bg-white" />
            </span>
            <span className="min-w-0 leading-tight">
              <span className="block truncate text-[15px] font-extrabold tracking-[-0.04em] text-forest sm:text-base">TASHINGA</span>
              <span className="block text-[9px] font-bold tracking-[0.24em] text-slate-500">INVESTMENTS</span>
            </span>
          </a>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            <a className="text-sm font-semibold text-slate-600 transition hover:text-forest" href="#departments">Departments</a>
            <a className="text-sm font-semibold text-slate-600 transition hover:text-forest" href="#wholesale">Bulk & Wholesale</a>
            <a className="text-sm font-semibold text-slate-600 transition hover:text-forest" href="#weekly-hampers">Weekly Hampers</a>
            <a className="text-sm font-semibold text-slate-600 transition hover:text-forest" href="#locations">Our Norton Shops</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenDrawer}
              aria-label={`Open inquiry list, ${itemCount} items`}
              className="relative grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-ink transition hover:border-forest hover:text-forest"
            >
              <ShoppingBasket size={19} aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-forest px-1 text-[10px] font-bold text-white">
                  {itemCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={onOpenDrawer}
              className="hidden min-h-11 items-center gap-2 rounded-xl bg-forest px-4 text-sm font-bold text-white transition hover:bg-forest-deep sm:flex"
            >
              <MessageCircle size={16} aria-hidden="true" />
              <span>Place order</span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={open ? "Close navigation" : "Open navigation"}
              aria-expanded={open}
              onClick={() => setOpen(!open)}
              className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-ink lg:hidden"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
        {open && (
          <nav aria-label="Mobile navigation" className="border-t border-slate-100 bg-white px-5 py-3 lg:hidden">
            {[
              ["Departments", "#departments"],
              ["Bulk & Wholesale", "#wholesale"],
              ["Weekly Hampers", "#weekly-hampers"],
              ["Our Norton Shops", "#locations"],
            ].map(([label, href]) => (
              <a key={label} href={href} onClick={() => setOpen(false)} className="flex min-h-12 items-center justify-between border-b border-slate-100 text-sm font-semibold text-ink last:border-0">
                {label}<ArrowUpRight size={15} className="text-slate-400" />
              </a>
            ))}
            <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
              <Clock3 size={14} /> Open daily {storeContact.openTime} – {storeContact.closeTime}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
