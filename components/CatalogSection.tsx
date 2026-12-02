"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import type { Department, StoreProduct } from "@/data/storeData";
import { locations, products } from "@/data/storeData";

const tabs: { label: string; value: Department | "all" }[] = [
  { label: "Everything", value: "all" },
  { label: "Groceries", value: "retail" },
  { label: "Bulk & wholesale", value: "bulk" },
  { label: "Kitchenware", value: "kitchenware" },
];

type Props = {
  initialDepartment: Department | "all";
  onOpenProduct: (product: StoreProduct) => void;
  onDepartmentChange: (department: Department | "all") => void;
  variant?: "departments" | "hampers";
};

export function CatalogSection({
  initialDepartment,
  onOpenProduct,
  onDepartmentChange,
  variant = "departments",
}: Props) {
  const [query, setQuery] = useState("");
  const reduceMotion = useReducedMotion();
  const isHampers = variant === "hampers";
  const visibleProducts = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return products.filter((product) => {
      const inDepartment = initialDepartment === "all" || product.departments.includes(initialDepartment);
      const searchable = `${product.name} ${product.category} ${product.description} ${product.options.flatMap((option) => option.values).join(" ")}`.toLowerCase();
      return inDepartment && (!normalizedQuery || searchable.includes(normalizedQuery));
    });
  }, [initialDepartment, query]);

  return (
    <section id={isHampers ? "weekly-hampers" : "departments"} className="bg-canvas py-10 sm:py-14">
      <div className="section-wrap">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <span className="section-eyebrow"><span className="h-1.5 w-1.5 rounded-full bg-forest" /> {isHampers ? "Weekly Hampers" : "Shop the shelves"}</span>
            <h2 className="mt-4 text-3xl font-black tracking-[-0.045em] text-ink sm:text-[2.6rem]">
              {isHampers ? "Build your weekly hamper." : "Pick up everything for the week."}
            </h2>
            <p className="mt-3 max-w-[560px] leading-7 text-body">
              {isHampers
                ? "Choose the household groceries you need, then send your list to your preferred Norton branch. Stock and brands are confirmed by the shop."
                : "Choose the groceries and kitchen essentials you need. Open any product to see available sizes, colours and preferences."}
            </p>
          </div>
          <div className="relative w-full md:max-w-[320px]">
            <label htmlFor="product-search" className="sr-only">Search products and options</label>
            <Search size={18} aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search mealie meal, cups, oil..."
              className="h-12 w-full rounded-xl border border-slate-200 bg-white pl-11 pr-4 text-sm text-ink outline-none transition placeholder:text-slate-400 focus:border-forest focus:ring-2 focus:ring-forest/10"
            />
          </div>
        </div>

        {!isHampers && (
          <div className="drawer-scroll mt-7 flex gap-6 overflow-x-auto border-b border-slate-200" role="tablist" aria-label="Filter products by department">
            {tabs.map((tab) => (
              <button
                key={tab.value}
                type="button"
                role="tab"
                aria-selected={initialDepartment === tab.value}
                onClick={() => onDepartmentChange(tab.value)}
                className={`min-h-11 shrink-0 border-b-2 px-0.5 text-sm font-bold transition ${
                  initialDepartment === tab.value
                    ? "border-forest text-forest"
                    : "border-transparent text-slate-500 hover:text-forest"
                }`}
              >
                {tab.label}
              </button>
            ))}
            <span className="ml-auto hidden shrink-0 self-center pb-2 text-xs text-slate-500 sm:block">
              {visibleProducts.length} {visibleProducts.length === 1 ? "item" : "items"}
            </span>
          </div>
        )}

        {visibleProducts.length ? (
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visibleProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} reduceMotion={!!reduceMotion} onOpen={onOpenProduct} />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center">
            <Search size={25} className="mx-auto text-slate-400" aria-hidden="true" />
            <p className="mt-3 font-bold text-ink">No matches just yet</p>
            <p className="mt-1 text-sm text-slate-500">Try another search or choose a different department.</p>
          </div>
        )}
        <p className="mt-5 text-xs leading-5 text-slate-500">Photos show representative products. Brands and today&apos;s stock can vary by branch.</p>
      </div>
    </section>
  );
}

function ProductCard({
  product,
  index,
  reduceMotion,
  onOpen,
}: {
  product: StoreProduct;
  index: number;
  reduceMotion: boolean;
  onOpen: (product: StoreProduct) => void;
}) {
  const branchNames = product.branches
    .map((id) => locations.find((location) => location.id === id)?.area)
    .filter((area, index, list): area is NonNullable<typeof area> => Boolean(area) && list.indexOf(area) === index);

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.38, delay: reduceMotion ? 0 : (index % 3) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="product-card group flex min-h-[372px] flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition duration-200 hover:-translate-y-1 hover:border-forest/30 hover:shadow-card"
    >
      <button
        type="button"
        onClick={() => onOpen(product)}
        aria-label={`View ${product.name} sizes and options`}
        className="relative mx-3 mt-3 block h-[218px] overflow-hidden rounded-xl bg-slate-100 text-left focus-visible:outline-forest"
      >
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="product-photo object-cover"
        />
        <span className="absolute bottom-3 right-3 grid h-10 w-10 place-items-center rounded-full bg-white text-forest shadow-lg transition group-hover:scale-105">
        <ArrowUpRight size={19} aria-hidden="true" />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-4">
        <button type="button" onClick={() => onOpen(product)} className="w-fit text-left text-lg font-extrabold tracking-tight text-ink decoration-forest/40 underline-offset-4 hover:underline">
          {product.name}
        </button>
        <p className="mt-1.5 min-h-10 text-[13px] leading-5 text-body">{product.description}</p>
        <div className="mt-2 text-[11px] leading-4 text-slate-500">{branchNames.join(" · ")}</div>
        <button
          type="button"
          onClick={() => onOpen(product)}
          className="mt-4 inline-flex min-h-12 items-center justify-between gap-2 rounded-xl bg-forest px-4 text-sm font-extrabold text-white transition hover:bg-forest-deep"
        >
          Choose size &amp; options <ArrowUpRight size={17} aria-hidden="true" />
        </button>
      </div>
    </motion.article>
  );
}
