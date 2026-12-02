"use client";

import { ArrowUpRight, Clock3, MapPin, MessageCircle } from "lucide-react";
import type { Department } from "@/data/storeData";
import { locations, storeContact } from "@/data/storeData";

type Props = {
  onChooseDepartment: (department: Department | "all") => void;
  onShopBranch: (branchId: string) => void;
  onPlaceOrder: () => void;
};

export function Footer({ onChooseDepartment, onShopBranch, onPlaceOrder }: Props) {
  return (
    <footer className="bg-forest-deep text-white">
      <div className="section-wrap py-12 sm:py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_0.8fr_1fr_1fr]">
          <div>
            <a href="#home" className="inline-flex items-center gap-2.5">
              <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/20 bg-white/10">
                <span className="h-4 w-4 rotate-45 rounded-[3px] border-2 border-white" />
              </span>
              <span><span className="block text-sm font-black tracking-[0.04em]">TASHINGA</span><span className="block text-[9px] font-bold tracking-[0.24em] text-white/60">INVESTMENTS</span></span>
            </a>
            <p className="mt-4 max-w-[270px] text-sm leading-6 text-white/65">Good value for everyday. More stock for everyone in Norton, Zimbabwe.</p>
            <button type="button" onClick={onPlaceOrder} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-white px-4 text-xs font-extrabold text-forest-deep transition hover:bg-emerald-50">
              <MessageCircle size={15} aria-hidden="true" /> Place order <ArrowUpRight size={13} aria-hidden="true" />
            </button>
            <div className="mt-3 text-xs text-white/65">{storeContact.displayPhone}</div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-emerald-200">Departments</h2>
            <div className="mt-4 grid gap-3">
              {[
                ["Retail groceries", "retail"],
                ["Bulk & wholesale", "bulk"],
                ["Kitchenware & home", "kitchenware"],
              ].map(([label, department]) => (
                <button key={department} type="button" onClick={() => onChooseDepartment(department as Department)} className="w-fit text-left text-sm text-white/70 transition hover:text-white">{label}</button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-emerald-200">Our Norton shops</h2>
            <div className="mt-4 grid gap-3">
              {locations.map((location) => (
                <button key={location.id} type="button" onClick={() => onShopBranch(location.id)} className="flex w-fit items-center gap-2 text-left text-sm text-white/70 transition hover:text-white">
                  <MapPin size={13} className="shrink-0 text-emerald-300" />{location.name.replace(" — ", " · ")}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-xs font-extrabold uppercase tracking-[0.12em] text-emerald-200">Come by today</h2>
            <div className="mt-4 flex items-start gap-2 text-sm text-white/70"><Clock3 size={16} className="mt-0.5 shrink-0 text-emerald-300" /><span>Open daily<br />8:00 AM – 6:00 PM</span></div>
            <p className="mt-4 text-xs leading-5 text-white/50">Serving Katanga, Govans and Knowe.</p>
          </div>
        </div>
        <div className="mt-11 flex flex-col justify-between gap-2 border-t border-white/15 pt-5 text-[11px] text-white/50 sm:flex-row">
          <span>© {new Date().getFullYear()} Tashinga Investments. All rights reserved.</span>
          <span>Locally serving Norton, Zimbabwe.</span>
        </div>
      </div>
    </footer>
  );
}
