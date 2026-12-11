"use client"

import { Button } from "@/components/ui/button"
import { ShoppingCartIcon } from "@/icons"
import Link from "next/link"
import { cn } from "@/lib/utils"
import { usePathname } from "next/navigation"
import { BasketCountBadge } from "@/components/shared/basket-count-badge"

interface BasketButtonProps {
  isMainPage?: boolean
}

export default function BasketButton({
  isMainPage = false,
}: BasketButtonProps) {
  const pathname = usePathname()

  // Check if current path includes basket
  const isBasketActive = pathname.includes("/basket")

  return (
    <Link href={"/basket"} className="relative">
      <Button
        className={cn(
          "size-10 shrink-0 rounded-xl border-none",
          isBasketActive
            ? "bg-secondary-200"
            : isMainPage
              ? "bg-white/40 hover:bg-secondary-100"
              : "bg-[#FDF8ED] hover:bg-secondary-100"
        )}
        variant={"outline"}
        size={"icon"}
      >
        <ShoppingCartIcon color="#000" className="size-5" />
      </Button>
      <BasketCountBadge />
    </Link>
  )
}
