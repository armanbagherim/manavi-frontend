"use client"

import Image from "next/image"
import Link from "next/link"
import { BookOpen, Minus, Package, Plus, Trash2 } from "lucide-react"
import { useEffect } from "react"
import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { useAddToBasket } from "@/hooks/use-basket"
import type { BasketItem as BasketItemType } from "@/types/basket"

export function BasketItem({ item }: { item: BasketItemType }) {
  const mutation = useAddToBasket()
  useEffect(() => {
    if (mutation.isError && mutation.error) toast.error(mutation.error.message, { description: "لطفاً دوباره تلاش کنید" })
  }, [mutation.isError, mutation.error])

  const change = (action: "add" | "subtract", quantity = 1) => {
    if (item.type === "product") {
      mutation.mutate({ type: "product", data: { product_id: item.original_object_pk, quantity, action } })
    } else if (action === "subtract") {
      mutation.mutate({ type: "course", data: { course_id: item.original_object_pk, action } })
    }
  }
  if (item.quantity === 0 && !mutation.isPending) return null
  if (item.quantity === 0) return <div className="h-32 animate-pulse rounded-3xl bg-neutral-100" />

  const href = `/${item.type === "course" ? "courses" : "marketplace"}/${item.original_object_pk}${item.slug ? `/${item.slug}` : ""}`
  const Icon = item.type === "course" ? BookOpen : Package
  return (
    <article className="rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_20px_60px_-50px_rgba(14,180,141,0.5)] sm:p-5">
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link href={href} className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-2xl bg-neutral-100 sm:aspect-square sm:w-32">
          {item.image ? <Image src={item.image} alt={item.title} fill sizes="(max-width: 640px) 100vw, 128px" className="object-cover" /> : <span className="flex h-full items-center justify-center text-neutral-400"><Icon className="size-8" /></span>}
        </Link>
        <div className="flex min-w-0 flex-1 flex-col gap-3">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-[11px] font-bold text-primary"><Icon className="size-3.5" /> {item.type === "course" ? "دوره آموزشی" : item.item_type === "digital" ? "محصول دیجیتال" : "محصول فیزیکی"}</span>
              <Link href={href} className="mt-2 block text-base font-extrabold leading-7 text-neutral-900 hover:text-primary">{item.title}</Link>
            </div>
            <Button type="button" size="icon" variant="ghost" onClick={() => change("subtract", item.quantity)} disabled={mutation.isPending} aria-label={`حذف ${item.title} از سبد خرید`} className="size-10 shrink-0 rounded-full text-neutral-400 hover:bg-red-50 hover:text-red-600"><Trash2 className="size-4" /></Button>
          </div>
          <div className="mt-auto flex flex-wrap items-end justify-between gap-4 border-t border-neutral-100 pt-3">
            {item.type === "product" && item.item_type !== "digital" ? (
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-primary/5 p-1">
                <Button type="button" size="icon" onClick={() => change("add")} disabled={mutation.isPending} aria-label="افزایش تعداد" className="size-9 rounded-full"><Plus className="size-4" /></Button>
                <span className="min-w-8 text-center text-sm font-bold text-neutral-800">{item.quantity.toLocaleString("fa-IR")}</span>
                <Button type="button" size="icon" variant="outline" onClick={() => change("subtract")} disabled={mutation.isPending} aria-label={item.quantity === 1 ? "حذف محصول" : "کاهش تعداد"} className="size-9 rounded-full bg-white">{item.quantity === 1 ? <Trash2 className="size-4" /> : <Minus className="size-4" />}</Button>
              </div>
            ) : <span className="text-xs text-neutral-400">تعداد: {item.quantity.toLocaleString("fa-IR")}</span>}
            <div className="text-left">
              {item.final_price < item.original_price && <span className="block text-xs text-neutral-400 line-through">{item.original_price.toLocaleString("fa-IR")} تومان</span>}
              <span className="text-base font-extrabold text-neutral-900">{item.final_price.toLocaleString("fa-IR")} <span className="text-xs font-medium text-neutral-400">تومان</span></span>
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}
