"use client"

import { HeartIcon } from "@/icons"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useToggleFavorite } from "@/hooks/use-favorites"
import { ContentType } from "@/lib/api/favorites"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"

interface FavoriteToggleProps {
  contentType: ContentType
  objectId: number
  isFavorite: boolean
  size?: "sm" | "md" | "lg"
  variant?: "icon" | "button"
  className?: string
  showText?: boolean
}

export function FavoriteToggle({
  contentType,
  objectId,
  isFavorite,
  size = "md",
  variant = "icon",
  className,
  showText = false,
}: FavoriteToggleProps) {
  const { mutate: toggleFavorite, isPending } = useToggleFavorite()
  const session = useSession()

  const router = useRouter()

  const handleToggle = () => {
    if (session.status === "unauthenticated") return router.push("/login")

    toggleFavorite({ contentType, objectId, currentIsFavorite: isFavorite })
  }

  const sizeClasses = {
    sm: "size-8",
    md: "size-10",
    lg: "size-12",
  }

  const iconSizes = {
    sm: 18,
    md: 22,
    lg: 26,
  }

  // if (session.status === "unauthenticated") {
  //   return null;
  // }

  if (variant === "button") {
    return (
      <Button
        variant="ghost"
        size={size === "sm" ? "sm" : size === "lg" ? "lg" : "default"}
        className={cn(
          "bg-neutral-50 flex items-center gap-2 transition-colors",
          isFavorite && "",
          isPending && "opacity-50 cursor-not-allowed",
          className
        )}
        onClick={handleToggle}
        disabled={isPending}
      >
        <HeartIcon
          width={iconSizes[size]}
          height={iconSizes[size]}
          color={isFavorite ? "#ef4444" : "#1A1A1A"}
          className={cn(isFavorite && "fill-error-300 text-error-300")}
        />
        {showText && (
          <span>
            {isFavorite ? "حذف از علاقه‌مندی‌ها" : "افزودن به علاقه‌مندی‌ها"}
          </span>
        )}
      </Button>
    )
  }

  return (
    <Button
      size="icon"
      variant="link"
      className={cn(
        sizeClasses[size],
        "bg-gray-100 transition-colors",
        isFavorite && "text-red-500",
        isPending && "opacity-50 cursor-not-allowed",
        className
      )}
      onClick={handleToggle}
      disabled={isPending}
    >
      <HeartIcon
        width={iconSizes[size]}
        height={iconSizes[size]}
        color={isFavorite ? "#ef4444" : "#1A1A1A"}
        className={cn(isFavorite && "fill-current")}
      />
    </Button>
  )
}
