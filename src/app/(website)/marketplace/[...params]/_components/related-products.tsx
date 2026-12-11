"use client"

import React from "react"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel"
import { MarketplaceProduct } from "@/types/marketplace"
import { LoadingState } from "@/components/shared"
import { useSession } from "next-auth/react"
import { getSessionId } from "@/lib/client-cookies"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Image from "next/image"
import Link from "next/link"
import { Heart } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn, formatPrice } from "@/lib/utils"
import { useToggleFavorite } from "@/hooks/use-favorites"

interface RelatedProductsProps {
  currentProductId: string
}

// Custom ProductItem component for related products that handles favorite toggle
interface RelatedProductItemProps {
  product: MarketplaceProduct
  onFavoriteToggle: (productId: number, newFavoriteState: boolean) => void
}

const RelatedProductItem: React.FC<RelatedProductItemProps> = ({
  product,
  onFavoriteToggle,
}) => {
  const { mutate: toggleFavorite, isPending } = useToggleFavorite()

  // Generate SEO-friendly URL with ID and slug
  const generateProductUrl = () => {
    if (product.slug) {
      return `/marketplace/${product.id}/${product.slug}`
    }
    return `/marketplace/${product.id}`
  }

  const handleToggle = () => {
    const newFavoriteState = !product.is_favorite
    // Update local state immediately for optimistic UI
    onFavoriteToggle(product.id, newFavoriteState)
    // Call the API
    toggleFavorite({
      contentType: "product",
      objectId: product.id,
      currentIsFavorite: product.is_favorite,
    })
  }

  return (
    <div className="relative h-full">
      <Link href={generateProductUrl()}>
        <Card className="flex flex-col w-full h-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-3 hover:shadow-sm transition-shadow duration-200 cursor-pointer">
          <CardContent className="p-2 h-full flex flex-col">
            {/* Digital Product Badge */}
            {product.type === "digital" && (
              <div className="absolute top-2 right-2 z-10">
                <Badge className="rounded-sm text-xs" variant={"black"}>
                  محصول دیجیتال
                </Badge>
              </div>
            )}

            {/* Favorite Toggle */}
            <div className="absolute top-3 left-3 z-10">
              <div onClick={(e) => e.preventDefault()}>
                <Button
                  size="icon"
                  variant="link"
                  className={cn(
                    "size-8 bg-gray-100 transition-colors",
                    product.is_favorite && "text-red-500",
                    isPending && "opacity-50 cursor-not-allowed"
                  )}
                  onClick={handleToggle}
                  disabled={isPending}
                >
                  <Heart
                    size={16}
                    className={cn(product.is_favorite && "fill-current")}
                  />
                </Button>
              </div>
            </div>

            {/* Image placeholder area */}
            <div className="h-28 sm:h-32 md:h-36 lg:h-40 xl:h-[188.5px] w-full bg-gray-100 rounded-lg mb-2 sm:mb-3 flex items-center justify-center flex-shrink-0">
              {product.image_url ? (
                <Image
                  src={product.image_url}
                  alt={product.title}
                  className="w-full h-full object-cover rounded-lg"
                  width={400}
                  height={300}
                />
              ) : (
                <div className="text-gray-400 text-xs sm:text-sm">تصویر</div>
              )}
            </div>

            {/* Content area */}
            <div className="flex flex-col w-full space-y-2 sm:space-y-3 flex-1">
              {/* Title */}
              <div className="p-2">
                <h3 className="font-bold text-[#1a1a1a] text-sm sm:text-base leading-normal text-right line-clamp-2">
                  {product.title}
                </h3>
              </div>

              {/* Price */}
              <div className="px-2 pt-1 self-end">
                {product.has_discount && product.price ? (
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs line-through">
                        {formatPrice(product.price)} تومان
                      </span>
                    </div>
                    <span className="font-bold text-sm sm:text-base text-left">
                      {formatPrice(product.final_price)}{" "}
                      <span className="text-xs">تومان</span>
                    </span>
                  </div>
                ) : (
                  <div className="text-left">
                    {product.final_price > 0 ? (
                      <span className="font-medium text-xs sm:text-sm md:text-base">
                        {formatPrice(product.final_price)} تومان
                      </span>
                    ) : (
                      <span className="text-sm">رایگان</span>
                    )}
                  </div>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </Link>
    </div>
  )
}

export const RelatedProducts: React.FC<RelatedProductsProps> = ({
  currentProductId,
}) => {
  const { data: session } = useSession()
  const [relatedProducts, setRelatedProducts] = React.useState<
    MarketplaceProduct[]
  >([])
  const [isLoading, setIsLoading] = React.useState(true)

  // Handle favorite toggle for related products
  const handleFavoriteToggle = React.useCallback(
    (productId: number, newFavoriteState: boolean) => {
      setRelatedProducts((prev) =>
        prev.map((product) =>
          product.id === productId
            ? { ...product, is_favorite: newFavoriteState }
            : product
        )
      )
    },
    []
  )

  // Fetch related products directly without caching
  React.useEffect(() => {
    const fetchRelatedProducts = async () => {
      try {
        setIsLoading(true)

        const headers: Record<string, string> = {
          "Content-Type": "application/json",
        }

        // Add Authorization header if user is authenticated
        if (session?.accessToken) {
          headers.Authorization = `Bearer ${session.accessToken}`
        }

        // Add session ID if available
        const sessionId = getSessionId()
        if (sessionId) {
          headers["x-session-id"] = sessionId
        }

        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_V1}/shop/products/related/${currentProductId}/?page=1`,
          { headers }
        )

        if (!response.ok) {
          throw new Error("Failed to fetch related products")
        }

        const data = await response.json()
        // Take only the first 4 items
        setRelatedProducts(data.results.slice(0, 4))
      } catch (error) {
        console.error("Error fetching related products:", error)
        setRelatedProducts([])
      } finally {
        setIsLoading(false)
      }
    }

    fetchRelatedProducts()
  }, [currentProductId, session?.accessToken])

  // Loading state
  if (isLoading) {
    return (
      <div className="w-full">
        <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-8">
          محصولات مشابه
        </h2>
        <LoadingState
          skeletonCount={4}
          skeletonComponent={<ProductItemSkeleton />}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
        />
      </div>
    )
  }

  // Don't show if no related products
  if (relatedProducts.length === 0) {
    return null
  }

  return (
    <div className="w-full">
      {/* Section Header */}
      <h2 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 mb-8">
        محصولات مشابه
      </h2>

      {/* Carousel Container */}
      <div className="w-full">
        {/* Desktop Carousel */}
        <div className="hidden lg:block">
          <Carousel
            opts={{
              align: "start",
              loop: false,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4 pb-4">
              {relatedProducts.slice(0, 4).map((product) => (
                <CarouselItem
                  key={product.id}
                  className="pl-4 basis-1/2 xl:basis-1/4"
                >
                  <RelatedProductItem
                    product={product}
                    onFavoriteToggle={handleFavoriteToggle}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>

        {/* Mobile/Tablet Grid Fallback */}
        <div className="lg:hidden grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {relatedProducts.slice(0, 4).map((product) => (
            <RelatedProductItem
              key={product.id}
              product={product}
              onFavoriteToggle={handleFavoriteToggle}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// Product item skeleton component
const ProductItemSkeleton = () => (
  <div className="flex flex-col w-full rounded-lg sm:rounded-xl overflow-hidden bg-white pt-0 pb-4 shadow-sm animate-pulse">
    <div className="p-2 sm:p-3">
      {/* Image skeleton */}
      <div className="h-28 sm:h-32 md:h-36 lg:h-40 xl:h-[188.5px] w-full bg-gray-200 rounded-lg mb-2 sm:mb-3" />

      {/* Content skeleton */}
      <div className="flex flex-col w-full space-y-2 sm:space-y-3">
        <div className="p-2">
          <div className="h-4 bg-gray-200 rounded mb-2" />
          <div className="h-4 bg-gray-200 rounded w-3/4" />
        </div>
        <div className="px-2">
          <div className="h-3 bg-gray-200 rounded w-1/2" />
        </div>
      </div>
    </div>
  </div>
)
