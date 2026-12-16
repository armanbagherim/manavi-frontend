"use client"

import { useBasket, useAddToBasket } from "@/hooks/use-basket"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CreditCard, ShieldCheck, ReceiptText } from "lucide-react"
import { toPersianDigits } from "@/components/ui/input"
import { useRouter } from "next/navigation"
import { useTransition } from "react"

export default function BasketStatistic({
  checkoutMode = false,
  checkoutPending = false,
}: {
  checkoutMode?: boolean
  checkoutPending?: boolean
}) {
  const { data: basket } = useBasket()
  const addToBasketMutation = useAddToBasket()
  const [isPending, startTransition] = useTransition()
  const router = useRouter()

  const isMutationPending = addToBasketMutation.isPending || isPending

  // Check if basket has any items at all (including those with quantity 0)
  const hasAnyItems =
    basket && (basket.courses.length > 0 || basket.products.length > 0)

  // Don't render if no basket data or no items, unless a mutation is pending
  // Also render if we have any items (even with quantity 0) during mutations
  if (
    !basket ||
    (basket.items_count === 0 && !isMutationPending && !hasAnyItems)
  ) {
    return null
  }

  const hasDiscount = basket.total_discount > 0

  return (
    <Card className="w-full overflow-hidden rounded-3xl border border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)]">
      <CardHeader className="p-0">
        <div className="pb-3">
          <CardTitle className="flex items-center gap-2 text-lg font-extrabold text-neutral-900">
            <span className="flex size-10 items-center justify-center rounded-2xl bg-primary/10 text-primary"><ReceiptText className="size-5" /></span>
            خلاصه سفارش
          </CardTitle>
        </div>
      </CardHeader>
      <CardContent className="p-0 flex flex-col gap-2">
        {/* Basket Amount */}
        <div className="flex justify-between items-center gap-2 py-2">
          <span className="text-sm text-neutral-700">مبلغ سبد خرید</span>
          <span className="font-bold text-neutral-800">
            {toPersianDigits(
              (basket.total_original_price).toLocaleString()
            )}{" "}
            <span className="text-xs font-medium text-neutral-600">تومان</span>
          </span>
        </div>

        {/* Discount Amount */}
        <div className="flex justify-between items-center gap-2 py-2">
          <span className="text-sm text-neutral-700">مبلغ تخفیف</span>
          <span className="text-neutral-800 font-bold">
            {hasDiscount
              ? toPersianDigits((basket.total_discount).toLocaleString())
              : toPersianDigits("0")}{" "}
            <span className="text-xs font-medium text-neutral-600">تومان</span>
          </span>
        </div>

        {/* Separator and Final Amount */}
        <div className="my-2 flex justify-between items-center gap-2 rounded-2xl border border-primary/15 bg-white px-4 py-4">
          <span className="text-sm text-neutral-800">جمع مبلغ پرداختی</span>
          <span className="font-bold text-neutral-800">
            {toPersianDigits((basket.total_price).toLocaleString())}{" "}
            <span className="text-xs font-medium text-neutral-600">تومان</span>
          </span>
        </div>

        {/* Checkout Button */}
        <div className="px-1 pb-3">
          {checkoutMode ? (
            <Button
              type="submit"
              form="payment-form"
              className="h-12 w-full rounded-full text-sm font-extrabold"
              disabled={checkoutPending}
            >
              {checkoutPending ? "در حال انتقال به درگاه..." : "پرداخت و رفتن به درگاه"}
            </Button>
          ) : (
            <Button
              className="h-12 w-full rounded-full text-sm font-extrabold"
              onClick={() => startTransition(() => router.push("/payment"))}
              disabled={isMutationPending}
            >
              <CreditCard className="w-4 h-4 ml-2" />
              تکمیل خرید و پرداخت
            </Button>
          )}
        </div>
        <p className="flex items-center justify-center gap-1.5 text-xs leading-6 text-neutral-400">
          <ShieldCheck className="size-4 text-primary" />
          {checkoutMode ? "هزینه نهایی پس از انتخاب ارسال و تخفیف به‌روزرسانی می‌شود" : "ورود به حساب برای تکمیل خرید لازم است"}
        </p>
      </CardContent>
    </Card>
  )
}
