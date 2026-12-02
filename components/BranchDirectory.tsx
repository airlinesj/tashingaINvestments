"use client";

import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, MapPin, Navigation, Store } from "lucide-react";
import type { Department } from "@/data/storeData";
import { departmentNames, locations } from "@/data/storeData";

type Props = { onShopBranch: (branchId: string) => void };
type AreaFilter = "All Norton" | "Katanga" | "Govans" | "Knowe";

const areas: AreaFilter[] = ["All Norton", "Katanga", "Govans", "Knowe"];
const departmentOrder: Department[] = ["retail", "bulk", "kitchenware"];

export function BranchDirectory({ onShopBranch }: Props) {
  const [area, setArea] = useState<AreaFilter>("All Norton");
  const reduceMotion = useReducedMotion();
  const filtered = useMemo(
    () => locations.filter((location) => area === "All Norton" || location.area === area),
    [area],
  );

  return (
    <section id="locations" className="bg-canvas py-16 sm:py-20">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-[600px]">
            <span className="section-eyebrow"><MapPin size={14} /> Close to home</span>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-ink sm:text-[2.6rem]">Five Norton shops. Your neighbourhood.</h2>
            <p className="mt-3 leading-7 text-body">Choose the branch that suits your shop. Every location is open daily from 8:00 AM to 6:00 PM.</p>
          </div>
          <div className="drawer-scroll flex gap-5 overflow-x-auto border-b border-slate-200 pb-0" role="group" aria-label="Filter branches by area">
            {areas.map((item) => (
              <button key={item} type="button" aria-pressed={area === item} onClick={() => setArea(item)} className={`min-h-10 shrink-0 border-b-2 px-0.5 text-xs font-bold transition ${area === item ? "border-forest text-forest" : "border-transparent text-slate-500 hover:text-forest"}`}>
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((location, index) => {
            const flagship = location.id === "knowe";
            return (
              <motion.article
                key={location.id}
                initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.35, delay: reduceMotion ? 0 : (index % 3) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`relative flex min-h-[267px] flex-col rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:shadow-card ${flagship ? "border-forest/30" : "border-slate-200"}`}
              >
                <div className="flex items-start gap-3">
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-emerald-50 text-forest"><Store size={20} /></span>
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">{location.area}, Norton</div>
                    <h3 className="mt-1 text-base font-extrabold leading-5 text-ink">{location.name}</h3>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-body">{location.description}</p>
                <p className="mt-3 text-xs font-semibold text-slate-500">
                  {departmentOrder.filter((department) => location.departments.includes(department)).map((department) => departmentNames[department]).join(" · ")}
                </p>
                <div className="mt-auto pt-5">
                  <div className="mb-3 flex items-start gap-2 border-t border-slate-100 pt-3 text-[11px] leading-4 text-slate-500">
                    <Navigation size={13} className="mt-0.5 shrink-0 text-forest" />
                    <span>{location.directions}</span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold text-slate-500">Daily · 8:00 AM – 6:00 PM</span>
                    <button onClick={() => onShopBranch(location.id)} type="button" className="inline-flex min-h-10 items-center gap-1 rounded-lg px-2.5 text-xs font-extrabold text-forest transition hover:bg-emerald-50">
                      Shop this branch <ArrowUpRight size={14} />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
