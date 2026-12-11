import { Breadcrumb } from "@/components/ui/breadcrumb";
import { BackButton } from "@/components/shared";
import React from "react";
import { BasketPageWrapper } from "./_components/basket-page-wrapper";
import { ShoppingBag } from "lucide-react";

export default function BasketPage() {
  const breadcrumbItems = [
    { label: "خانه", href: "/" },
    { label: "سبد خرید", isActive: true },
  ];

  return (
    <main className="container min-h-dvh pb-16">
      {/* Breadcrumbs and Back Button Section */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 pt-6">
        <Breadcrumb items={breadcrumbItems} />

        <BackButton useStoredPath={true} fallbackPath="/" variant="link" />
      </div>

      <section className="relative mb-8 overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-6 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] sm:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -left-16 -top-20 size-52 rounded-full bg-primary/10 blur-3xl" />
        <div className="relative">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary"><ShoppingBag className="size-4" /> سبد خرید</span>
          <h1 className="mt-4 text-2xl font-extrabold text-neutral-900 sm:text-3xl">انتخاب‌های شما</h1>
          <p className="mt-2 text-sm leading-7 text-neutral-500">محصولات و دوره‌های انتخاب‌شده را بررسی کنید و خریدتان را ادامه دهید.</p>
        </div>
      </section>
      <BasketPageWrapper />
    </main>
  );
}
