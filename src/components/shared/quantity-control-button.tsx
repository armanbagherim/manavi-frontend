"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  useAddToBasket,
  useIsProductInBasket,
  useIsCourseInBasket,
} from "@/hooks/use-basket"
import {
  Check,
  Loader2,
  Minus,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Trash2,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { toast } from "sonner"
import { useEffect } from "react"
import { toPersianDigits } from "../ui/input"

interface QuantityControlButtonProps {
  itemId: number
  className?: string
  size?: "default" | "sm" | "lg" | "icon"
  variant?:
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link"
  // Configurable text content
  addButtonText: string
  loadingText: string
  cancelButtonText?: string
  type?: "product" | "course"
  productType?: "physical" | "digital"
  maxQuantity?: number // Maximum available quantity for the product
}

export function QuantityControlButton({
  itemId,
  className,
  size = "lg",
  variant = "default",
  addButtonText,
  loadingText,
  cancelButtonText = "لغو",
  type = "product",
  productType = "physical",
  maxQuantity,
}: QuantityControlButtonProps) {
  const addToBasketMutation = useAddToBasket()

  // Use appropriate hook based on type
  const productBasketState = useIsProductInBasket(itemId)
  const courseBasketState = useIsCourseInBasket(itemId)

  const { isInBasket, quantity } =
    type === "product" ? productBasketState : courseBasketState

  // Handle error states
  useEffect(() => {
    if (addToBasketMutation.isError && addToBasketMutation.error) {
      const errorMessage = addToBasketMutation.error.message

      // Show error toast
      toast.error(errorMessage, {
        description: "لطفاً دوباره تلاش کنید",
        duration: 5000,
      })
    }
  }, [addToBasketMutation.isError, addToBasketMutation.error])

  const handleAdd = () => {
    if (type === "product") {
      addToBasketMutation.mutate({
        type: "product",
        data: {
          product_id: itemId,
          quantity: 1,
          action: "add",
        },
      })
    } else {
      addToBasketMutation.mutate({
        type: "course",
        data: {
          course_id: itemId,
          action: "add",
        },
      })
    }
  }

  const handleSubtract = () => {
    if (type === "product") {
      addToBasketMutation.mutate({
        type: "product",
        data: {
          product_id: itemId,
          quantity: 1,
          action: "subtract",
        },
      })
    } else {
      addToBasketMutation.mutate({
        type: "course",
        data: {
          course_id: itemId,
          action: "subtract",
        },
      })
    }
  }

  const isLoading = addToBasketMutation.isPending
  const removeFromBasketLabel =
    cancelButtonText === "لغو" ? "حذف از سبد خرید" : cancelButtonText

  // If item is not in basket, show the primary purchase action.
  if (!isInBasket) {
    const AddIcon = type === "course" ? ShoppingBag : ShoppingCart

    return (
      <Button
        size={size}
        variant={variant}
        className={cn(
          "group relative h-12 w-full overflow-hidden rounded-full bg-gradient-to-l from-primary via-primary to-primary/85 px-6 text-sm font-extrabold text-white shadow-[0_18px_38px_-16px_rgba(14,180,141,0.85)] transition duration-300 hover:-translate-y-0.5 hover:shadow-[0_22px_45px_-16px_rgba(14,180,141,0.9)] active:translate-y-0 active:shadow-[0_12px_28px_-14px_rgba(14,180,141,0.85)] disabled:translate-y-0",
          className
        )}
        onClick={handleAdd}
        disabled={isLoading || (maxQuantity !== undefined && maxQuantity <= 0)}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-l from-white/0 via-white/20 to-white/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        />
        {isLoading ? (
          <Loader2 className="size-5 animate-spin" />
        ) : (
          <AddIcon className="size-5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        )}
        <span className="relative">{isLoading ? loadingText : addButtonText}</span>
      </Button>
    )
  }

  // Courses are binary: show a clear in-basket state plus a subtle remove action.
  if (type === "course") {
    return (
      <div className={cn("flex w-full items-center gap-2", className)}>
        <Button
          asChild
          size={size}
          className={cn(
            "h-12 flex-1 rounded-full border border-primary/25 bg-primary/10 px-5 text-sm font-extrabold text-primary shadow-none transition duration-300 hover:border-primary/40 hover:bg-primary/15",
            isLoading && "pointer-events-none opacity-60"
          )}
        >
          <Link href="/basket" aria-label="مشاهده سبد خرید">
            <span className="flex size-6 items-center justify-center rounded-full bg-primary text-white">
              {isLoading ? (
                <Loader2 className="size-3.5 animate-spin" />
              ) : (
                <Check className="size-3.5" strokeWidth={3} />
              )}
            </span>
            <span>در سبد خرید</span>
            <span className="hidden text-[11px] font-bold opacity-70 sm:inline">
              مشاهده سبد
            </span>
          </Link>
        </Button>
        <Button
          type="button"
          size="icon"
          variant="outline"
          onClick={handleSubtract}
          disabled={isLoading}
          aria-label={removeFromBasketLabel}
          title={removeFromBasketLabel}
          className="size-12 shrink-0 rounded-full border-neutral-200 bg-white text-neutral-500 shadow-sm transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          {isLoading ? (
            <Loader2 className="size-5 animate-spin" />
          ) : (
            <Trash2 className="size-5" />
          )}
        </Button>
      </div>
    )
  }

  // For products, show quantity controls in a compact pill.
  return (
    <div
      className={cn(
        "flex h-12 w-full items-center gap-1.5 rounded-full border border-primary/15 bg-primary/5 p-1.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.7)]",
        className
      )}
    >
      {/* Plus button - only show for physical products */}
      {productType === "physical" && (
        <Button
          size="icon"
          variant="default"
          onClick={handleAdd}
          disabled={
            isLoading || (maxQuantity !== undefined && quantity >= maxQuantity)
          }
          aria-label="افزایش تعداد"
          className="size-9 shrink-0 rounded-full bg-gradient-to-l from-primary to-primary/85 text-white shadow-[0_10px_20px_-10px_rgba(14,180,141,0.9)] transition duration-300 hover:-translate-y-px"
        >
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : (
            <Plus className="size-4" />
          )}
        </Button>
      )}

      {/* Quantity display */}
      <div className="flex min-w-16 flex-1 items-center justify-center gap-2 text-center">
        <ShoppingCart className="size-4 text-primary" />
        <span className="text-base font-extrabold text-neutral-900">
          {toPersianDigits(quantity.toString())}
        </span>
        <span className="text-[11px] font-bold text-neutral-400">در سبد</span>
      </div>

      {/* Minus button */}
      <Button
        size="icon"
        variant="outline"
        onClick={handleSubtract}
        disabled={isLoading}
        aria-label={quantity === 1 ? "حذف از سبد خرید" : "کاهش تعداد"}
        className="size-9 shrink-0 rounded-full border-neutral-200 bg-white text-neutral-600 shadow-sm transition duration-300 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
      >
        {isLoading ? (
          <Loader2 className="size-4 animate-spin" />
        ) : quantity === 1 ? (
          <Trash2 className="size-4" />
        ) : (
          <Minus className="size-4" />
        )}
      </Button>
    </div>
  )
}
