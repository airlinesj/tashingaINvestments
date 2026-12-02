"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Boxes,
  CookingPot,
  MessageCircle,
  ShoppingBasket,
  type LucideIcon,
} from "lucide-react";
import type { Department } from "@/data/storeData";

type Props = {
  onChooseDepartment: (department: Department | "all") => void;
  onEnterStore: () => void;
  onOpenInquiry: () => void;
};

const paths: {
  title: string;
  text: string;
  department: Department;
  icon: LucideIcon;
}[] = [
  { title: "Retail groceries", text: "Everyday pantry and household essentials.", department: "retail", icon: ShoppingBasket },
  { title: "Bulk & wholesale", text: "Larger quantities for shops and events.", department: "bulk", icon: Boxes },
  { title: "Kitchenware & home", text: "Cookware, cups and practical home finds.", department: "kitchenware", icon: CookingPot },
];

const headline = ["Everyday", "groceries,", "mealie", "meal", "&", "kitchenware", "for", "Norton."];

export function Hero({ onChooseDepartment, onEnterStore, onOpenInquiry }: Props) {
  const reduceMotion = useReducedMotion();
  let characterIndex = 0;
  return (
    <section id="home" className="relative overflow-hidden bg-forest-deep text-white">
      <div className="hero-grid-pattern pointer-events-none absolute inset-0 opacity-50" />
      <div className="pointer-events-none absolute -right-32 -top-44 h-[460px] w-[460px] rounded-full border border-white/10 sm:right-0" />
      <div className="pointer-events-none absolute right-[-110px] top-[-100px] h-[360px] w-[360px] rounded-full border border-white/10" />
      <div className="section-wrap relative pb-14 pt-12 sm:pb-20 sm:pt-16 lg:pb-[88px] lg:pt-[72px]">
        <div className="grid items-center gap-10 lg:grid-cols-[0.94fr_1.06fr] lg:gap-9">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="mb-5 text-xs font-extrabold uppercase tracking-[0.18em] text-emerald-200">
              Welcome to Tashinga Investments
            </div>
            <h1
              aria-label="Everyday groceries, mealie meal and kitchenware for Norton."
              className="max-w-[680px] text-[2.8rem] font-black leading-[1.02] tracking-[-0.06em] sm:text-6xl lg:text-[4.25rem]"
            >
              {headline.map((word, wordIndex) => {
                const highlighted = word === "Norton.";
                const renderedWord = (
                  <span key={word} aria-hidden="true" className={`inline-block whitespace-nowrap ${highlighted ? "text-emerald-300" : ""}`}>
                    {Array.from(word).map((character) => {
                      const index = characterIndex++;
                      return (
                        <motion.span
                          key={`${word}-${index}`}
                          className="inline-block"
                          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: reduceMotion ? 0 : 0.18 + index * 0.012, duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                        >
                          {character}
                        </motion.span>
                      );
                    })}
                  </span>
                );
                return (
                  <span key={word}>
                    {renderedWord}
                    {wordIndex < headline.length - 1 ? " " : null}
                  </span>
                );
              })}
            </h1>
            <p className="mt-6 max-w-[530px] text-base leading-7 text-white/75 sm:text-lg sm:leading-8">
              Pantry staples, bulk stock and useful kitchenware for households, tuck shops and gatherings across Katanga, Govans and Knowe.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={onEnterStore}
                className="inline-flex min-h-14 items-center justify-center gap-2.5 rounded-xl bg-emerald-300 px-6 text-sm font-black text-forest-deep shadow-lg shadow-black/10 transition duration-200 hover:-translate-y-0.5 hover:bg-emerald-200"
              >
                <ShoppingBasket size={18} aria-hidden="true" />
                Enter the store
                <ArrowRight size={17} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onOpenInquiry}
                className="inline-flex min-h-14 items-center justify-center gap-2 rounded-xl border border-white/25 px-5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Build a shopping list
                <ArrowDown size={16} aria-hidden="true" />
              </button>
            </div>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-white/70">
              <span className="flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-emerald-300" /> Open daily, 8:00 AM – 6:00 PM</span>
              <span>Five branches in Norton</span>
            </div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 25, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ delay: 0.12, duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="relative mx-auto w-full max-w-[650px]"
          >
            <div className="relative h-[330px] overflow-hidden rounded-[26px] border border-white/15 bg-emerald-950 sm:h-[440px] lg:h-[520px]">
              <Image
                src="/products/grocery-shelves.jpg"
                alt="Shelves stocked with a variety of grocery products"
                fill
                sizes="(max-width: 1024px) 100vw, 55vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#092516]/80 via-[#092516]/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-7">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-emerald-200">A little more in every aisle</span>
                <div className="mt-2 text-2xl font-black leading-tight tracking-tight text-white sm:text-3xl">Groceries for today.<br />Bulk for what&apos;s next.</div>
              </div>
            </div>

            <motion.div
              aria-hidden="true"
              animate={reduceMotion ? undefined : {
                x: [0, -5, -2, 4, 0],
                y: [0, -7, -13, -7, 0],
                rotate: [0, -1.5, 0, 1.5, 0],
              }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -left-2 top-7 hidden w-[138px] overflow-hidden rounded-2xl border-4 border-white shadow-2xl sm:block lg:-left-12 lg:top-12 lg:w-[166px]"
            >
              <div className="relative h-[102px]">
                <Image src="/products/bulk-grains.jpg" alt="" fill sizes="166px" className="object-cover" />
              </div>
              <div className="bg-white px-3 py-2.5 text-ink">
                <span className="block text-xs font-extrabold">Mealie-meal</span>
                <span className="mt-0.5 block text-[10px] text-slate-500">Everyday or bulk</span>
              </div>
            </motion.div>

            <motion.div
              animate={reduceMotion ? undefined : { y: [0, -4, -8, -4, 0], rotate: [0, 1, 0, -1, 0] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.4 }}
              className="absolute -bottom-5 right-3 rounded-2xl border border-white/20 bg-white px-4 py-3 text-ink shadow-xl sm:right-6"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-emerald-50 text-forest"><ShoppingBasket size={19} /></span>
                <span><span className="block text-xs font-extrabold">Shop local in Norton</span><span className="mt-0.5 block text-[10px] text-slate-500">Katanga · Govans · Knowe</span></span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="mt-14 grid gap-3 border-t border-white/15 pt-5 sm:grid-cols-3 sm:gap-5 lg:mt-16">
          {paths.map((path, index) => {
            return (
              <motion.button
                key={path.department}
                type="button"
                onClick={() => onChooseDepartment(path.department)}
                initial={reduceMotion ? false : { opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: reduceMotion ? 0 : index * 0.07, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                className="group flex min-h-[72px] items-center gap-3 rounded-xl text-left transition hover:bg-white/[0.06] sm:px-3"
              >
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald-200 transition group-hover:bg-emerald-300 group-hover:text-forest-deep">
                  <path.icon size={22} strokeWidth={1.8} aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1"><span className="block text-sm font-extrabold text-white">{path.title}</span><span className="mt-1 block text-xs text-white/55">{path.text}</span></span>
                <ArrowRight size={16} className="shrink-0 text-white/40 transition group-hover:translate-x-1 group-hover:text-white" />
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
