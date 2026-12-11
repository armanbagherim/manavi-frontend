"use client"
import { Badge } from '@/components/ui/badge'
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { useMemo, useState } from "react"
import { FavoriteToggle } from "@/components/shared/favorite-toggle"
import { formatNumber, formatPrice } from '@/lib/utils'
import { QuantityControlButton } from "@/components/shared/quantity-control-button"
import { MarketplaceProductDetail } from "@/types/marketplace"

interface ProductDetailsSectionProps {
  product: MarketplaceProductDetail
  id?: string
}

export default function ProductDetailsSection({
  product,
  id,
}: ProductDetailsSectionProps) {
  const [imageError, setImageError] = useState(false)

  const discountPercent = useMemo(() => {
    if (!product.price) return 0
    return Math.round(((product.price - product.final_price) / product.price) * 100)
  }, [product.price, product.final_price])


  return (
    <Card id={id} className="relative flex flex-col gap-8 overflow-hidden rounded-3xl border-primary/15 bg-gradient-to-br from-white via-white to-primary/5 p-5 shadow-[0_24px_70px_-40px_rgba(14,180,141,0.45)] lg:flex-row lg:p-7">
      {/* Product Image */}
      <div className="w-full lg:w-[46%] lg:flex-shrink-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-neutral-200/70 bg-neutral-100">
          {product.image_url && !imageError ? (
            <Image
              src={product.image_url}
              alt={product.title}
              fill
              className="object-contain"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-sm lg:text-base">
              تصویر محصول موجود نیست
            </div>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="flex min-w-0 w-full flex-col justify-between gap-6 lg:flex-1">
        {/* First child: Title and favorite */}
        <div className="flex flex-row justify-between items-start gap-4">
          {/* Left: Title and category */}
          <div className="flex flex-col gap-3">
            <h1 className="text-2xl font-extrabold leading-9 text-neutral-900 sm:text-3xl">
              {product.title}
            </h1>

            <div className="flex items-center gap-2 flex-wrap">
              {product.category && (
                <span className="rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-bold text-primary">{product.type === "digital" ? "محصول دیجیتال" : "محصول فیزیکی"}</span>
              )}
            </div>
          </div>

          <FavoriteToggle
            contentType="product"
            objectId={product.id}
            isFavorite={product.is_favorite}
            variant="button"
            showText={true}
            size="md"
          />
        </div>

        {/* Second child: Product details/meta info */}
        <div className="text-sm text-neutral-700 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            {product.sub_title && (
              <p className="text-base sm:text-lg text-muted-foreground mb-4">
                {product.sub_title}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            {product.description && (
              <div className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                <div
                  className="overflow-hidden"
                  style={{
                    lineHeight: "1.5",
                    position: "relative",
                  }}
                >
                  <div
                    dangerouslySetInnerHTML={{ __html: product.description }}
                    style={{
                      wordBreak: "break-word",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      display: "-webkit-box",
                      WebkitLineClamp: "7",
                      WebkitBoxOrient: "vertical",
                    }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Third child: Pricing and purchase button */}
        <div className="flex w-full flex-col gap-4 rounded-3xl border border-neutral-200/70 bg-white p-4 shadow-[0_16px_45px_-36px_rgba(15,23,42,0.5)] sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0 flex-1">
            {product.has_discount && product.price ? (
                  <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2">
                  <Badge className="rounded-sm bg-neutral-900 text-white px-3 py-1">{formatNumber(discountPercent)}٪</Badge>
                  <span className="text-base line-through">
                    {formatPrice(product.price)} تومان
                  </span>
                </div>
                <span className="font-bold text-base sm:text-base text-left">
                  {formatPrice(product.final_price)}{" "}
                  <span className="text-xs">تومان</span>
                </span>
              </div>
            ) : (
              <div className="text-left">
                {product.final_price > 0 ? (
                  <span className="font-medium text-base sm:text-base md:text-base">
                    {formatPrice(product.final_price)} تومان
                  </span>
                ) : (
                  <span className="text-base">رایگان</span>
                )}
              </div>
            )}
          </div>
          {/* Add to Basket Button */}
          {!product.has_bought && (
            <QuantityControlButton
              itemId={product.id}
              addButtonText="افزودن به سبد"
              loadingText="در حال افزودن..."
              type="product"
              productType={product.type}
              maxQuantity={product.type === "physical" ? product.quantity : undefined}
              className="w-full sm:w-auto sm:min-w-[200px]"
            />
          )}
        </div>
      </div>
    </Card >
  )
}
