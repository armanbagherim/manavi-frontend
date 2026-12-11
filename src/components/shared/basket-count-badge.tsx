"use client";

import { Badge } from "@/components/ui/badge";
import { useBasketCount } from "@/hooks/use-basket";
import { cn } from "@/lib/utils";
import { toPersianDigits } from "../ui/input";

interface BasketCountBadgeProps {
  className?: string;
  showBadge?: boolean;
}

export function BasketCountBadge({
  className,
  showBadge = true,
}: BasketCountBadgeProps) {
  const basketCount = useBasketCount();

  if (!showBadge || basketCount === 0) {
    return null;
  }

  return (
    <Badge
      className={cn(
        "absolute -top-1 -right-1 size-5 rounded-full p-0 text-xs font-medium flex items-center justify-center",
        className
      )}
    >
      {basketCount > 99 ? "99+" : toPersianDigits(basketCount.toString())}
    </Badge>
  );
}
