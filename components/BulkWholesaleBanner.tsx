"use client";

import { FormEvent, useState } from "react";
import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, PackageCheck, Store, Truck } from "lucide-react";
import { locations, storeContact } from "@/data/storeData";

export function BulkWholesaleBanner() {
  const [error, setError] = useState("");
  const reduceMotion = useReducedMotion();

  function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") ?? "").trim();
    const business = String(formData.get("business") ?? "").trim();
    const items = String(formData.get("items") ?? "").trim();
    const branchId = String(formData.get("branch") ?? "katanga-wholesale");
    const branch = locations.find((location) => location.id === branchId);
    if (!name || !business || !items || !branch) {
      setError("Please complete each field before requesting your quote.");
      return;
    }

    const message = [
      "Hello Tashinga Investments, please prepare a bulk quote for my requested catalogue items.",
      "",
      `Name: ${name}`,
      `Business / event: ${business}`,
      `Items needed: ${items}`,
      `Preferred branch: ${branch.name}`,
      "",
      "Please confirm availability, final pricing, and whether collection or delivery is available, including any delivery fee. I'll confirm whether to proceed after reviewing the quote.",
    ].join("\n");
    window.location.href = `https://wa.me/${storeContact.whatsappNumber}?text=${encodeURIComponent(message)}`;
  }

  return (
    <section id="wholesale" className="bg-white py-16 sm:py-20">
      <div className="section-wrap">
        <div className="relative overflow-hidden rounded-[28px] bg-forest-deep px-5 py-9 text-white sm:px-9 sm:py-12 lg:px-12">
          <div className="pointer-events-none absolute -right-14 -top-20 h-72 w-72 rounded-full border border-white/10" />
          <div className="pointer-events-none absolute -right-2 -top-9 h-48 w-48 rounded-full border border-white/10" />
          <div className="relative grid gap-9 lg:grid-cols-[1fr_0.8fr] lg:gap-12">
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-[540px]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-300/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-emerald-200">
                <PackageCheck size={14} /> Made for bigger baskets
              </span>
              <h2 className="mt-5 text-3xl font-black leading-tight tracking-[-0.04em] sm:text-[2.55rem]">Your next big shop starts here.</h2>
              <p className="mt-4 text-sm leading-7 text-white/75 sm:text-base">
                Tuck shops, schools, caterers, churches and family events — get in touch for case pricing and dependable bulk stock in Norton.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <Benefit icon={<Store size={17} />} title="Reliable local stock" text="Visit Katanga Wholesale or Knowe." />
                <Benefit icon={<Truck size={17} />} title="Plan with confidence" text="Share your list and preferred branch." />
                <Benefit icon={<Check size={17} />} title="Volume-value options" text="Ask us about case and larger quantities." />
                <Benefit icon={<PackageCheck size={17} />} title="Built around your needs" text="For business, school and special events." />
              </div>
            </motion.div>

            <motion.form
              initial={reduceMotion ? false : { opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ delay: reduceMotion ? 0 : 0.08, duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              onSubmit={submitQuote}
              className="relative rounded-2xl border border-white/15 bg-white p-5 text-ink shadow-xl shadow-black/10 sm:p-6"
            >
              <div className="mb-5">
                <div className="text-xs font-extrabold uppercase tracking-[0.12em] text-forest">Bulk quote request</div>
                <h3 className="mt-1 text-xl font-black tracking-tight">Tell us what you need.</h3>
                <p className="mt-1 text-xs leading-5 text-slate-500">We&apos;ll open a WhatsApp message with your request ready to send.</p>
              </div>
              <div className="grid gap-3">
                <Field label="Your name" name="name" placeholder="e.g. Tariro M." />
                <Field label="Business or event type" name="business" placeholder="Tuck shop, school, wedding..." />
                <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                  Items needed
                  <textarea name="items" required rows={3} placeholder="Products, quantities or case sizes" className="resize-y rounded-xl border border-slate-200 px-3 py-2.5 text-sm font-normal text-ink outline-none placeholder:text-slate-400 focus:border-forest focus:ring-2 focus:ring-forest/10" />
                </label>
                <label className="grid gap-1.5 text-xs font-bold text-slate-700">
                  Preferred branch
                  <select name="branch" defaultValue="katanga-wholesale" className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm font-medium text-ink outline-none focus:border-forest focus:ring-2 focus:ring-forest/10">
                    {locations.filter((location) => location.departments.includes("bulk")).map((location) => (
                      <option key={location.id} value={location.id}>{location.name}</option>
                    ))}
                  </select>
                </label>
                {error && <p role="alert" className="text-xs font-semibold text-red-700">{error}</p>}
                <button type="submit" className="mt-1 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-forest px-4 text-sm font-extrabold text-white transition hover:bg-forest-deep">
                  Request a bulk quote <ArrowRight size={16} />
                </button>
              </div>
            </motion.form>
          </div>
        </div>
      </div>
    </section>
  );
}

function Benefit({ icon, title, text }: { icon: ReactNode; title: string; text: string }) {
  return (
    <div className="flex gap-2.5 rounded-xl border border-white/10 bg-white/[0.06] p-3">
      <span className="mt-0.5 text-emerald-300">{icon}</span>
      <span><span className="block text-xs font-bold text-white">{title}</span><span className="mt-0.5 block text-[11px] leading-4 text-white/60">{text}</span></span>
    </div>
  );
}

function Field({ label, name, placeholder }: { label: string; name: string; placeholder: string }) {
  return (
    <label className="grid gap-1.5 text-xs font-bold text-slate-700">
      {label}
      <input name={name} required placeholder={placeholder} className="h-11 rounded-xl border border-slate-200 px-3 text-sm font-normal text-ink outline-none placeholder:text-slate-400 focus:border-forest focus:ring-2 focus:ring-forest/10" />
    </label>
  );
}
