"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import {
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Menu,
  MessageCircle,
  MapPin,
  PackageCheck,
  ShoppingBasket,
  Store,
  X,
  type LucideIcon,
} from "lucide-react";
import type { Department, StoreProduct } from "@/data/storeData";
import { storeContact } from "@/data/storeData";
import { ProductQuickView, type ProductSelection } from "@/components/ProductQuickView";
import { Footer } from "@/components/Footer";
import { Hero } from "@/components/Hero";
import { BulkWholesaleBanner } from "@/components/BulkWholesaleBanner";
import { BranchDirectory } from "@/components/BranchDirectory";
import { CatalogSection } from "@/components/CatalogSection";
import { InquiryDrawer, type InquiryLine } from "@/components/InquiryDrawer";

type StorePage = "departments" | "wholesale" | "weekly-hampers" | "locations";

const pageLinks: { id: StorePage; label: string; icon: LucideIcon }[] = [
  { id: "departments", label: "Departments", icon: ShoppingBasket },
  { id: "wholesale", label: "Bulk & Wholesale", icon: PackageCheck },
  { id: "weekly-hampers", label: "Weekly Hampers", icon: CalendarDays },
  { id: "locations", label: "Our Norton Shops", icon: MapPin },
];

function pageFromHash(hash: string): StorePage | null {
  const page = hash.replace(/^#/, "");
  return pageLinks.some((link) => link.id === page) ? (page as StorePage) : null;
}

function StoreMark() {
  return (
    <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-forest text-white">
      <span className="absolute left-[8px] top-[8px] h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
      <span className="absolute bottom-[8px] right-[8px] h-3 w-3 rotate-45 rounded-[2px] border-2 border-white" />
      <span className="h-[2px] w-5 rotate-45 rounded bg-white" />
    </span>
  );
}

function StoreNavigation({
  activePage,
  onNavigate,
}: {
  activePage: StorePage;
  onNavigate: (page: StorePage) => void;
}) {
  return (
    <nav aria-label="Store sections" className="grid gap-1">
      <p className="mb-2 px-3 text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
        Browse the store
      </p>
      {pageLinks.map(({ id, label, icon: Icon }) => {
        const active = activePage === id;
        return (
          <button
            key={id}
            type="button"
            aria-current={active ? "page" : undefined}
            onClick={() => onNavigate(id)}
            className={`group flex min-h-12 items-center gap-3 rounded-xl px-3 text-left text-sm font-bold transition duration-200 ${
              active
                ? "bg-emerald-50 text-forest"
                : "text-slate-600 hover:bg-slate-50 hover:text-forest"
            }`}
          >
            <Icon size={18} aria-hidden="true" className={active ? "text-forest" : "text-slate-400 group-hover:text-forest"} />
            <span className="min-w-0 flex-1">{label}</span>
            {active && <span className="h-1.5 w-1.5 rounded-full bg-forest" />}
          </button>
        );
      })}
    </nav>
  );
}

export default function Storefront() {
  const [lines, setLines] = useState<InquiryLine[]>([]);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<StoreProduct | null>(null);
  const [selectedBranch, setSelectedBranch] = useState("knowe");
  const [initialDepartment, setInitialDepartment] = useState<Department | "all">("all");
  const [notice, setNotice] = useState("");
  const [insideStore, setInsideStore] = useState(false);
  const [activePage, setActivePage] = useState<StorePage>("departments");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const mobileMenuTriggerRef = useRef<HTMLButtonElement>(null);
  const mobileMenuCloseRef = useRef<HTMLButtonElement>(null);
  const mobileMenuPanelRef = useRef<HTMLElement>(null);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const closeProduct = useCallback(() => setSelectedProduct(null), []);

  useEffect(() => {
    const syncPageFromUrl = () => {
      const page = pageFromHash(window.location.hash);
      if (page) {
        setActivePage(page);
        setInsideStore(true);
      } else {
        setInsideStore(false);
      }
    };
    syncPageFromUrl();
    window.addEventListener("popstate", syncPageFromUrl);
    window.addEventListener("hashchange", syncPageFromUrl);
    return () => {
      window.removeEventListener("popstate", syncPageFromUrl);
      window.removeEventListener("hashchange", syncPageFromUrl);
    };
  }, []);

  useEffect(() => {
    if (!mobileNavOpen) return;
    const trigger = mobileMenuTriggerRef.current;
    mobileMenuCloseRef.current?.focus();
    const handleMenuKeys = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileNavOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = mobileMenuPanelRef.current?.querySelectorAll<HTMLElement>(
        "button:not([disabled]), a[href], [tabindex]:not([tabindex='-1'])",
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
    window.addEventListener("keydown", handleMenuKeys);
    return () => {
      window.removeEventListener("keydown", handleMenuKeys);
      trigger?.focus();
    };
  }, [mobileNavOpen]);

  const navigateTo = useCallback((page: StorePage, department?: Department | "all") => {
    setActivePage(page);
    if (department !== undefined) setInitialDepartment(department);
    setInsideStore(true);
    setMobileNavOpen(false);
    if (window.location.hash !== `#${page}`) {
      window.history.pushState(null, "", `#${page}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const enterStore = useCallback(() => navigateTo("departments", "all"), [navigateTo]);

  const changeDepartment = useCallback((department: Department | "all") => {
    if (department === "bulk") {
      navigateTo("wholesale");
      return;
    }
    navigateTo("departments", department);
  }, [navigateTo]);

  const openInquiryFromLanding = useCallback(() => {
    navigateTo("departments", "all");
    setDrawerOpen(true);
  }, [navigateTo]);

  function addProduct(product: StoreProduct, options: ProductSelection, quantity: number) {
    const key = `${product.id}:${JSON.stringify(options)}`;
    setLines((current) => {
      const existing = current.find((line) => line.key === key);
      if (existing) {
        return current.map((line) =>
          line.key === key ? { ...line, quantity: line.quantity + quantity } : line,
        );
      }
      return [...current, { key, product, quantity, options }];
    });
    setNotice(`${product.name} added to your shopping list`);
    window.setTimeout(() => setNotice(""), 3000);
    closeProduct();
  }

  function openBranch(branchId: string) {
    setSelectedBranch(branchId);
    navigateTo("locations");
    setDrawerOpen(true);
  }

  function goToLanding() {
    setInsideStore(false);
    setMobileNavOpen(false);
    window.history.pushState(null, "", "#home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const itemCount = lines.reduce((total, line) => total + line.quantity, 0);

  return (
    <div className="min-h-screen overflow-x-clip bg-canvas">
      {!insideStore ? (
        <>
          <header className="border-b border-slate-200 bg-white">
            <div className="section-wrap flex min-h-[72px] items-center justify-between gap-3">
              <button
                type="button"
                onClick={goToLanding}
                aria-label="Tashinga Investments home"
                className="flex min-w-0 items-center gap-2.5 text-left"
              >
                <StoreMark />
                <span className="min-w-0 leading-tight">
                  <span className="block truncate text-[15px] font-extrabold tracking-[-0.04em] text-forest">TASHINGA</span>
                  <span className="block text-[9px] font-bold tracking-[0.24em] text-slate-500">INVESTMENTS</span>
                </span>
              </button>
              <div className="hidden items-center gap-2 text-xs font-semibold text-slate-500 sm:flex">
                <Clock3 size={15} aria-hidden="true" className="text-forest" />
                Open daily {storeContact.openTime} – {storeContact.closeTime}
              </div>
              <button
                type="button"
                onClick={enterStore}
                className="inline-flex min-h-11 shrink-0 items-center gap-2 rounded-xl bg-forest px-4 text-xs font-extrabold text-white transition hover:bg-forest-deep sm:px-5 sm:text-sm"
              >
                Enter store <ArrowUpRight size={16} aria-hidden="true" />
              </button>
            </div>
          </header>
          <main>
            <Hero
              onChooseDepartment={changeDepartment}
              onEnterStore={enterStore}
              onOpenInquiry={openInquiryFromLanding}
            />
          </main>
        </>
      ) : (
        <div className="min-h-screen">
          <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
            <div className="bg-forest-deep text-white">
              <div className="section-wrap flex min-h-8 items-center justify-between gap-3 text-[11px] font-semibold">
                <span>Open daily {storeContact.openTime} – {storeContact.closeTime}</span>
                <span className="truncate text-white/75">Serving Katanga · Govans · Knowe</span>
              </div>
            </div>
            <div className="section-wrap flex h-[66px] items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2.5">
                <button
                  type="button"
                  aria-label="Open store navigation"
                  aria-expanded={mobileNavOpen}
                  aria-controls="mobile-store-navigation"
                  ref={mobileMenuTriggerRef}
                  onClick={() => setMobileNavOpen(true)}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-slate-200 text-ink transition hover:border-forest hover:text-forest md:hidden"
                >
                  <Menu size={20} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goToLanding}
                  aria-label="Back to Tashinga Investments welcome page"
                  className="flex min-w-0 items-center gap-2.5 text-left"
                >
                  <span className="hidden sm:block"><StoreMark /></span>
                  <span className="min-w-0 leading-tight">
                    <span className="block truncate text-[14px] font-extrabold tracking-[-0.04em] text-forest sm:text-[15px]">TASHINGA</span>
                    <span className="block text-[9px] font-bold tracking-[0.2em] text-slate-500">INVESTMENTS</span>
                  </span>
                </button>
              </div>
              <div className="hidden min-w-0 flex-1 px-6 md:block">
                <p className="truncate text-xs font-semibold text-slate-500">Shop local in Norton</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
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
                  onClick={() => setDrawerOpen(true)}
                  className="hidden min-h-11 items-center gap-2 rounded-xl bg-forest px-4 text-sm font-bold text-white transition hover:bg-forest-deep sm:inline-flex"
                >
                  <MessageCircle size={16} aria-hidden="true" />
                  Place order
                  <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </div>
          </header>

          <div className="mx-auto flex min-h-[calc(100vh-98px)] max-w-[1600px]">
            <aside className="sticky top-[98px] hidden h-[calc(100vh-98px)] w-[248px] shrink-0 flex-col border-r border-slate-200 bg-white px-4 py-6 md:flex lg:w-[272px] lg:px-5">
              <StoreNavigation activePage={activePage} onNavigate={(page) => navigateTo(page)} />
              <div className="mt-auto rounded-2xl bg-canvas p-4">
                <div className="flex items-center gap-2 text-xs font-extrabold text-ink">
                  <Store size={16} className="text-forest" aria-hidden="true" />
                  Need help choosing?
                </div>
                <p className="mt-2 text-xs leading-5 text-slate-500">Send your list to the branch and confirm today&apos;s stock.</p>
                <button
                  type="button"
                  onClick={() => setDrawerOpen(true)}
                  className="mt-3 inline-flex min-h-10 w-full items-center justify-center gap-2 rounded-lg bg-white px-3 text-xs font-extrabold text-forest transition hover:bg-emerald-50"
                >
                  Open shopping list <ArrowUpRight size={14} aria-hidden="true" />
                </button>
              </div>
            </aside>

            <main id="store-content" className="min-w-0 flex-1 overflow-x-clip">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={activePage}
                  initial={reduceMotion ? false : { opacity: 0, x: -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, x: 22 }}
                  transition={{ duration: reduceMotion ? 0 : 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="min-h-full"
                >
                  {activePage === "departments" && (
                    <CatalogSection
                      initialDepartment={initialDepartment}
                      onOpenProduct={setSelectedProduct}
                      onDepartmentChange={setInitialDepartment}
                    />
                  )}
                  {activePage === "wholesale" && <BulkWholesaleBanner />}
                  {activePage === "weekly-hampers" && (
                    <CatalogSection
                      variant="hampers"
                      initialDepartment="retail"
                      onOpenProduct={setSelectedProduct}
                      onDepartmentChange={() => undefined}
                    />
                  )}
                  {activePage === "locations" && <BranchDirectory onShopBranch={openBranch} />}
                  <Footer
                    onChooseDepartment={changeDepartment}
                    onShopBranch={openBranch}
                    onPlaceOrder={() => setDrawerOpen(true)}
                  />
                </motion.div>
              </AnimatePresence>
            </main>
          </div>

          <AnimatePresence>
            {mobileNavOpen && (
              <motion.div
                className="fixed inset-0 z-50 md:hidden"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <button
                  type="button"
                  aria-label="Close store navigation"
                  onClick={() => setMobileNavOpen(false)}
                  className="absolute inset-0 h-full w-full bg-slate-950/45"
                />
                <motion.aside
                  id="mobile-store-navigation"
                  role="dialog"
                  aria-modal="true"
                  aria-labelledby="mobile-store-navigation-title"
                  ref={mobileMenuPanelRef}
                  initial={reduceMotion ? false : { x: "-100%" }}
                  animate={{ x: 0 }}
                  exit={reduceMotion ? undefined : { x: "-100%" }}
                  transition={{ duration: reduceMotion ? 0 : 0.28, ease: [0.16, 1, 0.3, 1] }}
                  className="absolute inset-y-0 left-0 flex w-[min(84vw,340px)] flex-col border-r border-slate-200 bg-white p-5 shadow-2xl"
                >
                  <div className="mb-8 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <StoreMark />
                      <span id="mobile-store-navigation-title" className="leading-tight">
                        <span className="block text-sm font-extrabold tracking-tight text-forest">TASHINGA</span>
                        <span className="block text-[9px] font-bold tracking-[0.2em] text-slate-500">INVESTMENTS</span>
                      </span>
                    </div>
                    <button
                      type="button"
                      aria-label="Close store navigation"
                      ref={mobileMenuCloseRef}
                      onClick={() => setMobileNavOpen(false)}
                      className="grid h-11 w-11 place-items-center rounded-xl border border-slate-200 text-ink"
                    >
                      <X size={19} aria-hidden="true" />
                    </button>
                  </div>
                  <StoreNavigation
                    activePage={activePage}
                    onNavigate={(page) => navigateTo(page)}
                  />
                  <div className="mt-auto border-t border-slate-100 pt-4 text-xs leading-5 text-slate-500">
                    <p className="flex items-center gap-2 font-bold text-ink">
                      <Clock3 size={15} className="text-forest" aria-hidden="true" />
                      Open daily {storeContact.openTime} – {storeContact.closeTime}
                    </p>
                    <p className="mt-1">Katanga · Govans · Knowe</p>
                  </div>
                </motion.aside>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      <InquiryDrawer
        open={drawerOpen}
        onClose={closeDrawer}
        lines={lines}
        setLines={setLines}
        selectedBranch={selectedBranch}
        setSelectedBranch={setSelectedBranch}
      />
      <ProductQuickView product={selectedProduct} onClose={closeProduct} onAdd={addProduct} />
      <div
        aria-live="polite"
        role="status"
        className={`fixed bottom-5 left-1/2 z-[80] -translate-x-1/2 rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white shadow-xl transition-all ${
          notice ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        {notice}
      </div>
    </div>
  );
}
